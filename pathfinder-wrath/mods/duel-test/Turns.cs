// The part of Duel Test that lets the two fight in turn-based mode.
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Reflection;
using HarmonyLib;
using Kingmaker;
using Kingmaker.Blueprints;
using Kingmaker.Controllers;
using Kingmaker.Controllers.Combat;
using Kingmaker.EntitySystem.Entities;
using Kingmaker.Items;
using Kingmaker.Settings;
using Kingmaker.UnitLogic;
using Kingmaker.UnitLogic.Abilities;
using Kingmaker.UnitLogic.Abilities.Components;
using Kingmaker.UnitLogic.Abilities.Components.Base;
using Kingmaker.UnitLogic.ActivatableAbilities;
using Kingmaker.UnitLogic.Buffs;
using Kingmaker.UnitLogic.Commands;
using Kingmaker.UnitLogic.Commands.Base;
using Kingmaker.UnitLogic.Groups;
using Kingmaker.Utility;
using Kingmaker.View;
using Owlcat.Runtime.Visual.RenderPipeline.RendererFeatures.FogOfWar;
using Pathfinding;
using TurnBased.Controllers;
using UnityEngine;

namespace DuelTest {
    // The game's own turn-based mode, for one duel only: the player's setting is not touched. Wrath Tactics cannot play in it, because its clock is the time of the game, which stands
    // still during a turn. So each side has a plan (LichPlan, AngelPlan) that is asked for the next thing to do whenever the last one has taken effect. How an order is carried out
    // is the same code for both, and so are the moments at which a turn ends.
    public static class Turns {
        public static bool On;
        static readonly Dictionary<UnitEntityData, Plan> plans = new Dictionary<UnitEntityData, Plan>();
        static TurnController turn;
        static float orderedAt, lookedAt; static int calm, still, orders;
        public static float Speed = 1f;                                // duel.json: how fast the duel is shown. Turns know only actions and metres, so it changes nothing else
        static float normalSpeed = 1f, normalBetween = 3f;
        static readonly AccessTools.FieldRef<AbilityExecutionController, List<AbilityExecutionProcess>> Running =
            AccessTools.FieldRefAccess<AbilityExecutionController, List<AbilityExecutionProcess>>("m_Abilities");

        static CombatController Fight => Game.Instance.TurnBasedCombatController;

        public static void Begin() {
            var p = Game.Instance.Player;
            p.IsTurnBasedStateMandatory = true; p.MandatoryTurnBasedModeState = true;
            Fight.UpdateMandatoryTurnBasedModeState();
            plans.Clear(); plans[Duel.Host] = Plan.For(Duel.Host, Duel.Guest); plans[Duel.Guest] = Plan.For(Duel.Guest, Duel.Host);
            turn = null; On = true; NoSurprise();
            var time = Game.Instance.TimeController; normalSpeed = time.DebugTimeScale; normalBetween = Fight.TimeScaleBetweenTurns; time.DebugTimeScale = Speed; Fight.TimeScaleBetweenTurns = Mathf.Max(1f, 3f / Speed);    // the game itself shows the time between two turns 3 times as fast
            var g = Field.Grid; Duel.Log($"ground of {g.width} x {g.depth} squares of {g.nodeSize:F2} m");
            Duel.Log("turn-based mode on: host by " + plans[Duel.Host].GetType().Name + ", guest by " + plans[Duel.Guest].GetType().Name);
        }

        public static void Finish() {
            if (!On) return;
            On = false; turn = null; plans.Clear(); Game.Instance.TimeController.DebugTimeScale = normalSpeed;
            var p = Game.Instance.Player; if (p == null) return;
            Fight.TimeScaleBetweenTurns = normalBetween;
            p.MandatoryTurnBasedModeState = false; p.IsTurnBasedStateMandatory = false;
            Fight.HandleTurnBasedModeStateChanged(SettingsRoot.Game.TurnBased.EnableTurnBasedMode);
        }

        public static bool Plays(UnitEntityData u) => On && u != null && plans.ContainsKey(u);
        public static bool MayGoOn(UnitEntityData u) => u.IsInCombat && u.IsAbleToAct();
        public static bool OneAction(UnitEntityData u) => plans[u].OneActionOnly;
        // Both are alive and in the fight, and this group is one of theirs.
        public static bool Fighting(UnitGroup g) => On && (g == Duel.Host.Group || g == Duel.Guest.Group) && plans.Keys.All(u => u.IsInCombat && !u.Descriptor.State.IsDead);

        // A fight that begins within 6 seconds of a "surprise" gives the player's side an extra turn, and the game compares only the seconds of the two times, not the minutes: in 1 fight
        // out of 10 the host would get that turn for nothing.
        static void NoSurprise() { foreach (var u in plans.Keys) u.CombatState.LastSurpriseActionTime = Game.Instance.TimeController.GameTime - TimeSpan.FromSeconds(30); }

        public static void Tick() {
            if (!On || Game.Instance.IsPaused) return;
            float now = Time.realtimeSinceStartup;
            var t = Game.Instance.Player.IsInCombat ? Fight.CurrentTurn : null;
            if (t == null) {
                turn = null; if (!Game.Instance.Player.IsInCombat) NoSurprise();
                if (!Game.Instance.Player.IsInCombat && now - lookedAt > 0.3f) { lookedAt = now; foreach (var p in plans.Values) p.Between(); }
                return;
            }
            if (t.Status != TurnController.TurnStatus.Preparing && t.Status != TurnController.TurnStatus.Acting) return;
            var me = t.Rider;
            if (!plans.TryGetValue(me, out var plan)) return;
            if (t != turn) {
                turn = t; orders = calm = still = 0; orderedAt = now;
                Duel.Log($"-- round {Fight.RoundNumber}, turn of {me.CharacterName}{(Fight.IsSurprising(me) ? " (surprising)" : "")}{(Fight.IsSurprised(me) ? " (surprised)" : "")}");
                plan.NewTurn(t);
            }
            if (Walks(me, t)) return;
            bool busy = Busy(me);
            if (busy && now - orderedAt < 10f) { calm = 0; return; }
            if (busy) Duel.Log("   still busy after 10 s, going on: " + string.Join(", ", me.Commands.Raw.Where(c => c != null).Select(c => c.ToString())));
            if (++calm < 8) return;                                    // an effect lands a few frames after the order
            calm = 0; orderedAt = now;
            string did = me.IsAbleToAct() && orders++ < 40 ? plan.Next() : null;
            if (did != null) { Duel.Log("   " + did); return; }
            plan.EndTurn();
            Duel.Log($"   end of the turn: {(me.IsAbleToAct() ? "" : "cannot act, ")}unused{(me.HasSwiftAction() ? " swift" : "")}{(me.HasStandardAction() ? " standard" : "")}{(me.HasMoveAction() ? " move" : "")}");
            t.ForceToEnd();
        }

        static bool Busy(UnitEntityData u) => !u.Commands.Empty || u.Commands.Queue.Count > 0 || Running(Game.Instance.AbilityExecutor).Any(p => !p.IsEnded && p.Context.MaybeCaster == u)
            || Game.Instance.ProjectileController.HasLaunchedProjectile(u.Descriptor, null);

        // A walk is over when the way or the time for it is: the game would leave the unit standing there with the order still open.
        static bool Walks(UnitEntityData u, TurnController t) {
            var walk = u.Commands.Raw.OfType<UnitMoveTo>().FirstOrDefault();
            if (walk == null) return false;
            bool spent = t.GetRemainingMovementTime(u, true, t.GetEnabledSingleActionMove(u)) <= 0.0005f;    // total: at the border between the two move actions the other number is 0 for a moment
            still = u.HasMotionThisTick ? 0 : still + 1;
            if (!spent && still < 40) return true;
            if (!spent) Duel.Log($"   the walk ends early at {u.Position}, {t.GetRemainingMovementTime(u, true, t.GetEnabledSingleActionMove(u)):F2} s left");
            u.Commands.InterruptAll(); u.View.StopMoving(); still = 0;
            var c = u.CombatState.Cooldown; if (c.MoveAction > 3f && c.MoveAction < 3.01f) c.MoveAction = 3f;    // rounding of the seconds walked must not cost the second action
            return true;
        }
    }

    public abstract class Plan {
        public const string MaskSpell = "40d4548a8b1f42ba92f70fcc1c50b491", LastStand = "f419534f15255be49a4f0117bc727cad", LastStandReady = "c5455f88975e16648b4abc47a28fa120",
            Silence = "f23c2a086af9ccd45b8d1903601b9a99", PhoenixGift = "9988e25ec217c0249a28213e7dc0017c", BackFromDeath = "12f2f2cf326dfd743b2cce5b14e99b3c";
        public const string Quicken = "fca35196b3b23c346a7d1b1ce20c6f1c", Masterpiece = "afb2e1f96933c22469168222f7dab8fb", Hat = "2d60b74423b441e78d49dd295115cc03";
        static readonly string[] Rods = { Quicken, Masterpiece, Hat };

        protected enum Act { None, Free, Swift, Standard }

        protected readonly UnitEntityData Me, Foe;
        protected TurnController Turn;
        protected bool NoFree, NoSwift, NoStandard;                    // nothing useful for it in this turn
        public bool OneActionOnly;                                     // the walk now under way may use one move action only

        protected Plan(UnitEntityData me, UnitEntityData foe) { Me = me; Foe = foe; }

        public static Plan For(UnitEntityData me, UnitEntityData foe) =>
            Find(me, LichPlan.Feast1) != null ? (Plan)new LichPlan(me, foe) : Find(me, AngelPlan.Storm) != null ? new AngelPlan(me, foe) : throw new Exception("no plan for " + me.CharacterName);

        public abstract string Next();                                 // does one thing and says what; null: the turn is over
        public virtual void EndTurn() { }
        public virtual void Between() { }                              // no fight for the moment: the other one is dead and may come back
        public virtual void NewTurn(TurnController t) { Turn = t; NoFree = NoSwift = NoStandard = planned = walked = false; mine = null; land = null; choices.Clear(); Duel.Log("   " + Say(Me) + "; " + Say(Foe) + $"; apart {Apart:F1} m, in sight {Me.HasLOS(Foe)}"); }

        string Say(UnitEntityData u) => $"{u.CharacterName} HP {u.HPLeft} + {u.Stats.TemporaryHitPoints.ModifiedValue}"
            + (Has(u, LastStand) ? $", Last Stand {Left(u, LastStand):F1} s" : Has(u, LastStandReady) ? ", Last Stand ready" : "") + (Has(u, Silence) ? $", silenced {Left(u, Silence):F1} s" : "")
            + (Has(u, PhoenixGift) ? ", Phoenix Gift" : "") + (Has(u, BackFromDeath) ? $", back from death {Left(u, BackFromDeath):F1} s" : "") + (Has(u, MaskSpell) ? ", free spell" : "");

        // ---- what is the case ----

        protected static Buff Find(UnitEntityData u, BlueprintBuffId id) => u.Buffs.RawFacts.FirstOrDefault(b => b.Active && b.Blueprint.AssetGuid.ToString() == id.Id);
        protected struct BlueprintBuffId { public string Id; }
        protected static bool Has(UnitEntityData u, string buff) => Find(u, new BlueprintBuffId { Id = buff }) != null;
        protected static float Left(UnitEntityData u, string buff) { var b = Find(u, new BlueprintBuffId { Id = buff }); return b == null ? 0 : b.IsPermanent ? 1e6f : (float)b.TimeLeft.TotalSeconds; }

        protected Act Open => !NoFree && Has(Me, MaskSpell) ? Act.Free : !NoSwift && Me.HasSwiftAction() ? Act.Swift : !NoStandard && Me.HasStandardAction() ? Act.Standard : Act.None;
        protected void Skip(Act a) { if (a == Act.Free) NoFree = true; else if (a == Act.Swift) NoSwift = true; else NoStandard = true; }

        protected float Apart => Flat(Foe.Position - Me.Position).magnitude;
        protected static Vector3 Flat(Vector3 v) => new Vector3(v.x, 0, v.z);
        protected bool FoeThere => !Foe.Descriptor.State.IsDead && Foe.IsInCombat && !Has(Foe, BackFromDeath) && !Foe.Descriptor.State.Features.IsUntargetable;

        // ---- what can be done ----

        protected static AbilityData Find(UnitEntityData u, string key) => WrathTacticsBridge.FindSpell(u, key);
        protected AbilityData Ready(string key) { var s = Find(Me, key); return s != null && s.IsAvailableForCast && s.GetAvailableForCastCount() != 0 ? s : null; }

        protected int Charges(string rod) => Me.ActivatableAbilities.RawFacts.Where(a => a.Blueprint.AssetGuid.ToString() == rod).Sum(a => a.ResourceCount ?? (a.IsAvailable ? 1 : 0));

        // The rods wanted on, all others off. False if one of them has no charge left.
        protected bool Rod(params string[] want) {
            var mine = Me.ActivatableAbilities.RawFacts.Where(a => Rods.Contains(a.Blueprint.AssetGuid.ToString())).ToList(); var on = new List<ActivatableAbility>();
            foreach (var w in want) {
                var one = mine.Where(a => a.Blueprint.AssetGuid.ToString() == w && (a.ResourceCount ?? 1) > 0 && a.IsAvailable).OrderBy(a => a.ResourceCount ?? 1).FirstOrDefault();
                if (one == null) return false;
                on.Add(one);
            }
            foreach (var a in mine) if (!on.Contains(a) && (a.IsOn || a.IsStarted)) { a.IsOn = false; if (a.IsStarted) a.Stop(); }
            foreach (var a in on) { if (!a.IsOn) a.IsOn = true; if (!a.IsStarted) a.TryStart(); if (!a.IsStarted) return false; }
            return true;
        }

        static float Radius(AbilityData s) => s.Blueprint.GetComponent<IAbilityAoERadiusProvider>()?.AoERadius.Meters ?? 0;
        protected static Mark At(AbilityData s, Vector3 spot) => new Mark(spot, s.GetApproachDistance(null) - 0.2f, Radius(s) + 0.1f);
        protected Vector3? Aim(AbilityData s) => At(s, Foe.Position).From(Me.Position);

        // An area on the ground, never on the enemy himself: his mask would turn it back.
        protected string CastAtFoe(string key, params string[] rods) { var s = Ready(key); if (s == null) return null; var p = Aim(s); return p == null ? null : Cast(s, new TargetWrapper(p.Value), rods); }
        protected string CastOnMe(string key, params string[] rods) { var s = Ready(key); return s == null ? null : Cast(s, new TargetWrapper(Me), rods); }

        protected virtual void Casting() { }                           // the last moment before a spell goes off

        string Cast(AbilityData s, TargetWrapper at, string[] rods) {
            var act = Open; if (!Rod(rods)) return null;
            var type = s.RuntimeActionType; var wanted = act == Act.Free ? UnitCommand.CommandType.Free : act == Act.Swift ? UnitCommand.CommandType.Swift : UnitCommand.CommandType.Standard;
            if (type != wanted || (act == Act.Standard && s.RequireFullRoundAction && !Me.HasFullRoundAction())) return null;
            if (!s.CanTarget(at)) { Duel.Log("   " + s.Blueprint.name + " cannot be aimed there"); return null; }
            Casting(); Me.Commands.Run(UnitUseAbility.CreateCastCommand(s, at));
            return $"{type}{(s.RequireFullRoundAction ? " (full round)" : "")}: {s.Blueprint.name} {s.SpellLevel}{(rods.Length > 0 ? " + " + string.Join(" + ", rods.Select(r => r == Quicken ? "Greater Quicken" : r == Masterpiece ? "Grandmaster's" : "Draven's Hat")) : "")}"
                + $"{(at.Unit != null ? " on " + at.Unit.CharacterName : "")}, apart {Apart:F1} m{(Me.Commands.Empty ? " REFUSED" : "")}";
        }

        // From the belt; the next potion goes from the pack into the empty place, as a player may do in a fight.
        protected string Drink(string item) {
            var slot = Me.Body.QuickSlots.FirstOrDefault(q => q.HasItem && q.Item.Blueprint.AssetGuid.ToString() == item);
            if (slot == null) {
                var potion = Me.Inventory.Items.OfType<ItemEntityUsable>().FirstOrDefault(i => i.HoldingSlot == null && i.Blueprint.AssetGuid.ToString() == item);
                slot = Me.Body.QuickSlots.FirstOrDefault(q => !q.HasItem);
                if (potion == null || slot == null || !slot.CanInsertItem(potion) || !slot.InsertItem(potion)) return null;
            }
            var s = slot.Item.Ability?.Data; if (s == null || !s.IsAvailableForCast) return null;
            var type = s.RuntimeActionType; if (type == UnitCommand.CommandType.Move && !Me.HasMoveAction()) return null;
            Me.Commands.Run(UnitUseAbility.CreateCastCommand(s, new TargetWrapper(Me)));
            return $"{type}: {slot.Item.Blueprint.name}{(Me.Commands.Empty ? " REFUSED" : "")}";
        }

        // ---- walking ----

        Field mine; Vector3 mineFrom; float mineLimit;
        // The ways open to me from where I stand now.
        protected Field Mine(float limit) {
            if (mine == null || mineLimit < limit || Flat(mineFrom - Me.Position).magnitude > 0.2f) { mine = new Field(Me, limit); mineFrom = Me.Position; mineLimit = limit; }
            return mine;
        }

        static float Length(Path p) { float sum = 0; for (int i = 1; i < p.vectorPath.Count; i++) sum += Vector3.Distance(p.vectorPath[i - 1], p.vectorPath[i]); return sum; }

        // What can still be walked in this turn; before a standard action only the rest of the first move action.
        protected float Walkable(Act before) {
            if (!Me.Descriptor.State.CanMove) return 0;                // not HasMoveAction: it is false as soon as the second move action has begun, but its rest can be walked, also after a spell
            float time = Turn.GetRemainingTime(Me); if (before == Act.Standard) time = Mathf.Min(time, 3f - Me.CombatState.Cooldown.MoveAction);
            return Mathf.Max(0, time * Me.CurrentSpeedMps - 0.3f);
        }

        float WayTo(Vector3 to) { var way = Me.View.AgentASP.FindPath(to, _ => { }, 0.3f, false); if (way == null) return 1e6f; AstarPath.BlockUntilCalculated(way); return way.error || way.vectorPath == null || way.vectorPath.Count == 0 ? 1e6f : Length(way); }

        // On the way that the game finds. A walk that fits into one move action keeps to it, so that the standard action is not lost.
        protected string Walk(Vector3 to, float radius, float limit, string why) {
            if (Walkable(Act.None) < 0.5f) return null;
            var way = Me.View.AgentASP.FindPath(to, _ => { }, radius, false); if (way == null) return null;
            AstarPath.BlockUntilCalculated(way); if (way.error || way.vectorPath == null || way.vectorPath.Count == 0) return null;
            float l = Length(way); if (l < 0.3f) return null; if (l > limit) { Duel.Log($"   no walk of {l:F1} m, {why}: {limit:F1} m at most"); return null; }
            OneActionOnly = Me.HasStandardAction() && l <= Walkable(Act.Standard); Turn.SetMovementLimit(OneActionOnly ? TurnController.MovementLimit.OneAction : TurnController.MovementLimit.TwoActions);
            Me.Commands.Run(new UnitMoveTo(to, radius, true) { NeedLoS = false, ForcedPath = way });
            return $"Move: {why}, {l:F1} m{(l > Walkable(Act.None) ? $", of which {Walkable(Act.None):F1} m now" : "")}, apart {Apart:F1} m{(Me.Commands.Empty ? " REFUSED" : "")}";
        }

        // To the enemy, who may be farther away than this turn's walk. The way that the game finds to a far place can end somewhere else, so the goal is the place within the walk from which the
        // rest of the way is the shortest.
        protected string Toward(float within, string why) {
            float walk = Walkable(Act.None); if (walk < 0.5f) return null;
            var f = Mine(walk + 1f); var goals = f.Around(Foe.Position, within + 1f).Where(i => f.Open(i)).ToList();
            if (goals.Count > 0 && goals.All(i => f.Far(i) > walk)) {
                var rest = new Field(Me, goals, 1000f); int best = -1; foreach (int i in f.Order) if (f.Far(i) <= walk && (best < 0 || rest.Far(i) < rest.Far(best))) best = i;
                if (best >= 0 && rest.Far(best) < 1e6f) return Walk(f.At(best), 0.3f, 1e6f, $"{why}, {rest.Far(best):F0} m more after that");
            }
            return Walk(Foe.Position, within, 1e6f, why);
        }

        // To the nearest place from which the spell takes the enemy in, if there is time for the walk before this action.
        protected string ComeNear(AbilityData s, Act before) {
            float limit = Walkable(before); if (limit < 0.5f) return null;
            var f = Mine(limit + 2f); int i = At(s, Foe.Position).Nearest(f, limit + 1f);
            return i < 0 ? null : Walk(f.At(i), 0.3f, limit + 0.25f, "to have " + Foe.CharacterName + " in reach of " + s.Blueprint.name);
        }

        // ---- teleports ----

        protected static float JumpRange(AbilityData s) => s == null ? 0 : s.GetApproachDistance(null) - 0.5f;

        bool Fits(AbilityData s, Vector3 to) { var at = new TargetWrapper(ObstacleAnalyzer.GetNearestNode(to).position); return Flat(at.Point - Me.Position).magnitude <= s.GetApproachDistance(null) - 0.1f && s.CanTarget(at); }

        protected string JumpTo(AbilityData s, Vector3 to) {
            var at = new TargetWrapper(ObstacleAnalyzer.GetNearestNode(to).position);
            if (!Fits(s, to)) { Duel.Log($"   no {s.Blueprint.name} to there: {Flat(at.Point - Me.Position).magnitude:F1} m, sees it {Route.Sees(Me.Position, at.Point)}"); return null; }
            var type = s.RuntimeActionType; float apart = Apart; Casting(); Me.Commands.Run(UnitUseAbility.CreateCastCommand(s, at));
            return $"{type}: {s.Blueprint.name}, {Flat(at.Point - Me.Position).magnitude:F1} m, from {apart:F1} m apart to {Flat(at.Point - Foe.Position).magnitude:F1} m{(Me.Commands.Empty ? " REFUSED" : "")}";
        }

        // ---- keeping away ----

        // What to keep away from: the spell that has to be feared, a lesser one that comes second, and a teleport with the share of the walk that is left to its user if he still wants to cast.
        public struct Danger { public AbilityData Spell, Lesser; public float Jump, Share; public bool Kills; }    // Kills: with one hit

        // How many spells the other one can cast at somebody who stands there in his next turn: 4 for all three, 3 for two (he needs both moves), 2 or 1 if he has to teleport.
        float Reach => 6f * Foe.CurrentSpeedMps + 0.5f;                // how far he can walk in a turn, with a margin
        int Threat(AbilityData spell, Vector3 spot, Field his, Field leaping, out float way) {
            float move = Reach; var m = new Mark(spot, spell.GetApproachDistance(null) + 0.3f, Radius(spell) + 0.3f); int i = m.Nearest(his, move); way = i < 0 ? Mathf.Max(move, his.Far(spot)) : his.Far(i);
            if (i >= 0) return way <= move / 2 ? 4 : 3;
            int j = leaping == null ? -1 : m.Nearest(leaping, move); return j < 0 ? 0 : leaping.Far(j) <= move / 2 ? 2 : 1;
        }

        readonly List<(Vector3 Stand, Vector3? Land)> choices = new List<(Vector3, Vector3?)>(); Vector3? land; bool planned, walked, looked;    // where to walk to, and where to jump to from there; looked: the jump has been chosen anew
        Vector3 goal; int again;                                       // the place now walked to, and how often the walk was taken up again
        protected bool Cornered, Safe;                                 // he can cast all his spells at every place within my reach; none at the place where I am
        bool hunts;                                                    // the places chosen are near him, not away from him

        protected void Plot(AbilityData jump, Danger d, bool near, int most) { if (!planned) { planned = true; walked = looked = false; again = 0; Hide(jump, d, near, most); } }

        // Out of the other one's reach, as far as that is possible; "near" means no farther than necessary. The jump is the last step. With "most" it is the other way round: after him, as near
        // as I get without his having more than that threat to me there (see Threat).
        protected string Away(AbilityData jump, Danger d, bool near, int most = -1) {
            Plot(jump, d, near, most); string why = hunts ? "after " + Foe.CharacterName : "away";
            if (!walked && choices.Count > 0) {
                walked = true; float limit = Walkable(Act.None) + 0.5f, least = float.MaxValue; int best = 0;
                for (int i = 0; i < choices.Count; i++) {    // the first one that can be reached in this turn, or else the one with the least missing
                    float l = Flat(choices[i].Stand - Me.Position).magnitude < 0.6f ? 0 : WayTo(choices[i].Stand); if (l < least) { least = l; best = i; } if (l <= limit) break;
                }
                land = choices[best].Land; goal = choices[best].Stand; again = 2;
                if (least > 0) { var go = Walk(goal, 0.3f, 1e6f, land != null ? why + ", to where the jump begins" : why); if (go != null) return go; }
            }
            if (again-- > 0 && Flat(goal - Me.Position).magnitude > 1.5f) { var on = Walk(goal, 0.3f, 1e6f, why + ", the rest of the way"); if (on != null) return on; }
            if (jump == null) return null;
            // Not quite where the jump was to begin, or none was planned: the best one from here.
            if (!looked && (land == null || !Fits(jump, land.Value))) { looked = true; Hide(jump, d, near, most); if (near && Safe && !hunts) return null; walked = false; return Away(jump, d, near, most); }
            if (land == null) return null;
            var to = land.Value; land = null; again = 0; return JumpTo(jump, to);
        }

        // Whether a walk from this place, with the other one next to me, ends where he can cast no more than two spells.
        bool Goes(AbilityData spell, int place) {
            float walk = 6f * Me.CurrentSpeedMps - 0.3f; var f = new Field(Me, new[] { place }, Mathf.Max(walk, Reach)); int looked = 0;
            for (int n = f.Order.Count - 1; n >= 0 && looked < 60; n--) {
                int q = f.Order[n]; if (f.Far(q) > walk || !f.Picked(q, 4f)) continue; if (f.Far(q) < Reach / 2) break;
                looked++; if (Threat(spell, f.At(q), f, null, out _) < 4) return true;
            }
            return false;
        }

        // Before a spell that kills with one hit it is not enough that he cannot cast it at me in his next turn: he comes as near as he can, and I have to get away from him again and again. How many
        // turns that goes well from this place, as far as I look ahead; "jumps" is how many teleports I have left.
        int Lasts(Danger d, int place, Field his, int hisPlace, int jumps, float range, int ahead) {
            float walk = 6f * Me.CurrentSpeedMps - 0.3f, move = Reach; var to = his.From(Foe, place, 1000f); int at = -1; var reach = d.Jump > 0 ? his.WithJump(Foe, d.Jump, move, false, hisPlace) : his;
            foreach (int i in reach.Order) { if (reach.Far(i) > move) break; if (at < 0 || to.Far(i) < to.Far(at)) at = i; }
            if (at < 0) return ahead;
            var next = his.From(Foe, at, 1000f); var leaping = d.Jump > 0 ? next.WithJump(Foe, d.Jump, move * d.Share, false, at) : null;
            var plain = his.From(Me, place, walk); var f = jumps > 0 && range > 0 ? plain.WithJump(Me, range, walk, false, place) : plain; int looked = 0, best = 0; var taken = new List<int>();
            foreach (int p in f.Order.Where(p => f.Picked(p, 4f)).OrderBy(p => plain.Far(p) <= walk ? 0 : 1).ThenByDescending(p => next.Far(p))) {
                if (++looked > 80) break; if (taken.Any(o => Flat(f.At(o) - f.At(p)).sqrMagnitude < 144f) || Threat(d.Spell, f.At(p), next, leaping, out _) > 0) continue;
                taken.Add(p); best = Mathf.Max(best, 1 + (ahead > 1 ? Lasts(d, p, next, at, plain.Far(p) <= walk ? jumps : jumps - 1, range, ahead - 1) : 0)); if (best == ahead || taken.Count == 3) break;
            }
            return best;
        }

        static readonly string[] Harm = { "nothing there", "only the lesser spell", "one spell after a teleport", "", "two spells after a teleport", "", "two spells", "", "three spells" };

        // The places, within this turn's walk and one jump, at which the other one can do me the least in his next turn, the best ones first.
        void Hide(AbilityData jump, Danger d, bool near, int most) {
            var clock = System.Diagnostics.Stopwatch.StartNew(); choices.Clear(); hunts = false; float walk = Walkable(Act.None), range = JumpRange(jump), move = Reach;
            var f = Mine(walk + 1f); var his = new Field(Foe, 1000f, Me.Position); var leaping = d.Jump > 0 ? his.WithJump(Foe, d.Jump, move * d.Share) : null; long ways = clock.ElapsedMilliseconds;
            var from = new Dictionary<int, int> { [f.Index(Me.Position)] = -1 };
            foreach (int i in f.Order) if (f.Far(i) <= walk && f.Picked(i, 2f)) from[i] = -1;
            if (range > 0) foreach (int p in from.Keys.ToList()) foreach (int q in f.Around(f.At(p), range, 2f))
                if (!from.ContainsKey(q) && f.Open(q) && ObstacleAnalyzer.IsPointInsideNavMesh(f.At(q)) && Route.Sees(f.At(p), f.At(q))) from[q] = p;
            if (most >= 0) {    // how near a place is to him counts with one jump of mine on the way
                var ways2 = range > 0 ? his.WithJump(Foe, range, 1000f, true) : his;
                foreach (int i in from.Keys.OrderBy(i => ways2.Far(i)).ThenBy(i => Flat(f.At(i) - Foe.Position).magnitude)) {
                    if (from[i] >= 0 && his.Far(i) >= 1e6f || choices.Any(c => Flat((c.Land ?? c.Stand) - f.At(i)).sqrMagnitude < 9f)) continue;
                    if (Threat(d.Spell, f.At(i), his, leaping, out _) > most) continue;
                    if (choices.Count == 0) Duel.Log($"   comes nearer: {ways2.Far(i):F1} m to him from there, {ways} + {clock.ElapsedMilliseconds - ways} ms{(from[i] >= 0 ? ", with a jump" : "")}");
                    choices.Add(from[i] < 0 ? (f.At(i), (Vector3?)null) : (f.At(from[i]), (Vector3?)f.At(i))); if (choices.Count == 10) break;
                }
                if (choices.Count > 0) { hunts = true; Cornered = Safe = false; return; }
            }
            var rated = new List<(int Place, int Harm, float Way)>();
            foreach (int i in from.Keys.OrderByDescending(i => his.Far(i))) {
                if (from[i] >= 0 && his.Far(i) >= 1e6f || rated.Any(r => Flat(f.At(r.Place) - f.At(i)).sqrMagnitude < 9f)) continue;    // a jump to where nobody can walk is a jump into a trap
                int h = 2 * Threat(d.Spell, f.At(i), his, leaping, out float way); if (h == 0 && d.Lesser != null && Threat(d.Lesser, f.At(i), his, leaping, out _) > 0) h = 1;
                rated.Add((i, h, way));
            }
            int least = rated.Min(r => r.Harm); Cornered = least == 8; Safe = Threat(d.Spell, Me.Position, his, leaping, out _) == 0 && (d.Lesser == null || Threat(d.Lesser, Me.Position, his, leaping, out _) == 0); var sorted = (near && least == 0 ? rated.Where(r => r.Harm == 0).OrderBy(r => his.Far(r.Place)) : rated.OrderBy(r => r.Harm).ThenByDescending(r => r.Way)).ToList();
            if (d.Kills && !near && least == 0) {    // a teleport that costs a spell slot only where a walk does not do
                var chase = d.Jump > 0 ? his.WithJump(Foe, d.Jump, 1000f) : his; int jumps = jump == null ? 0 : jump.GetAvailableForCastCount(), best = -1, first = 0; if (jumps < 0) jumps = 99; var tried = new List<int>();
                sorted = sorted.OrderBy(r => r.Harm).ThenBy(r => from[r.Place] < 0 ? 0 : 1).ThenByDescending(r => chase.Far(r.Place)).ToList(); int here = f.Index(Me.Position);
                if (looked && Safe) {    // after the walk of this turn: away from here only if that is better
                    sorted.RemoveAll(r => r.Place == here); sorted.Insert(0, (here, 0, his.Far(here))); tried.Add(here); best = Lasts(d, here, his, his.Index(Foe.Position), jumps, range, 3);
                }
                foreach (bool leap in new[] { false, true }) {
                    int n = 0;
                    foreach (var r in sorted.Where(r => r.Harm == 0 && from[r.Place] >= 0 == leap)) {
                        if (best == 3 || n == 6) break; if (tried.Any(o => Flat(f.At(o) - f.At(r.Place)).sqrMagnitude < 144f)) continue;
                        tried.Add(r.Place); n++; int lasts = Lasts(d, r.Place, his, his.Index(Foe.Position), leap ? jumps - 1 : jumps, range, 3); if (lasts > best) { best = lasts; first = sorted.IndexOf(r); }
                    }
                }
                if (first > 0) { var r = sorted[first]; sorted.RemoveAt(first); sorted.Insert(0, r); }
                Duel.Log($"   looks ahead: {best} more turns out of reach from there, the best of {tried.Count} places, {jumps} teleports left, {clock.ElapsedMilliseconds - ways} ms");
            }
            if (least > 0 && !looked) {    // of the places that are equally good now, the farthest one from which she or he can run on in the next turn
                var tried = new List<(int Place, int Harm, float Way)>(); int good = -1;
                foreach (var r in sorted.Where(r => r.Harm == least)) {
                    if (tried.Any(o => Flat(f.At(o.Place) - f.At(r.Place)).sqrMagnitude < 64f)) continue;
                    tried.Add(r); if (Goes(d.Spell, r.Place)) { good = sorted.IndexOf(r); break; }
                    if (tried.Count == 10) break;
                }
                if (good > 0) { var r = sorted[good]; sorted.RemoveAt(good); sorted.Insert(0, r); }
                Duel.Log($"   the way on from there: {(good < 0 ? "none is good" : good == 0 ? "good" : $"good from the {tried.Count}th place looked at")}, {clock.ElapsedMilliseconds - ways} ms");
            }
            foreach (var r in sorted.Take(10)) choices.Add(from[r.Place] < 0 ? (f.At(r.Place), (Vector3?)null) : (f.At(from[r.Place]), (Vector3?)f.At(r.Place)));
            Duel.Log($"   hides: {rated.Count} places, {sorted.Count(r => r.Harm == least)} of them as good as it gets, {ways} + {clock.ElapsedMilliseconds - ways} ms; the other one can cast {Harm[least]}, {his.Far(sorted[0].Place):F1} m for him to walk{(near && least == 0 ? ", the nearest of them" : "")}{(choices[0].Land != null ? ", with a jump" : "")}");
        }
    }

    // His rounds of Deadly Magic (5 a day) against the 1 to 3 of her turns that one roll silences: whether the next spell should silence her, and whether she should die now. She comes back to
    // life once, 6 seconds after her death, and can act 6 seconds later: only a roll of 3 in the turn in which she dies covers that. Worked out backwards over the turns to come.
    public static class Odds {
        public enum Do { Rest, Roll, Kill, KillAndRoll }
        static readonly float[] Share = { 0.3f, 0.5f, 0.2f };          // how often he has time for 1, 2 or 3 spells in a turn
        static readonly float[] Bare = { 0.1f, 0.5f, 0.65f, 0.7f, 0.75f, 0.75f };    // what her death is worth if she can cast as soon as she is back, by the rounds he has left then
        const float Open = 0.05f, Protected = 0.9f, Sure = 0.97f; const int Patience = 6;    // a turn in which she can cast at him, the same if his Last Stand covers it, her death with the silence settled
        static readonly Dictionary<int, float> known = new Dictionary<int, float>();
        public static bool Hasty;                                      // duel.json, for comparison: he kills her as soon as he can, whatever the silence is

        public static Do Best(int turns, int covered, int rounds, int casts, bool paid, bool safe, bool returns) { known.Clear(); return Look(-turns, Mathf.Min(covered, 3), Mathf.Min(rounds, 5), casts, paid, safe, returns).Step; }

        // k: his turn, counted from the first in which she can die; c: her coming turns that are silenced; r: rounds left; n: spells left in this turn; paid: the round of this turn is.
        static (Do Step, float Worth) Look(int k, int c, int r, int n, bool paid, bool safe, bool returns) {
            var best = (Step: Do.Rest, Worth: c == 0 ? (safe ? Protected * Value(k + 1, 0, r, returns) : Open) : k >= Patience ? Open : Value(k + 1, c - 1, r, returns));
            int left = paid ? r : r - 1; bool can = n > 0 && left >= 0;
            if (k >= 0 && n > 0) {
                float w = !returns || c == 3 ? Sure : Bare[r]; if (w > best.Worth - 0.001f) best = (Do.Kill, w);    // as good as waiting: now
                if (can && returns) { w = (Sure + 2 * Bare[left]) / 3; if (w > best.Worth) best = (Do.KillAndRoll, w); }    // the spell that kills her silences her as well
            }
            if (Hasty && k >= 0 && n > 0) return (Do.Kill, Sure);
            if (can) { float w = 0; for (int roll = 1; roll <= 3; roll++) w += Look(k, roll, left, n - 1, true, safe, returns).Worth / 3; if (w > best.Worth + 0.001f) best = (Do.Roll, w); }
            return best;
        }

        static float Value(int k, int c, int r, bool returns) {
            int key = ((k + 8) * 4 + c) * 6 + r; if (known.TryGetValue(key, out float v)) return v;
            v = 0; for (int n = 1; n <= 3; n++) v += Share[n - 1] * Look(k, c, r, n, false, false, returns).Worth; return known[key] = v;
        }
    }

    // Fan Lich: the silence first, the damage second. The amounts are those of the duels in real time: a Feast of Blood with the Grandmaster's Rod takes 322 from her, 236 without the feat
    // Bolster Spell on it, a quick Feast 2 between 188 and 260, a plain one between 69 and 99.
    public sealed class LichPlan : Plan {
        const string Feast = "edf6e91ca5a468849b8326bcc9c569b2", Restore = "a9dbff7a630003d4eafa6c9dd203cb7e@L7", Eruption = "5c377ad96e3fc4f4d9b74eba9d38f4f8@L9",
            Slow = "f492622e473d34747806bdb39356eb89@L3", Door = "4a648b57935a59547b7a2ee86fb4f26a@L4", DoorForOne = "a9b8be9b87865744382f7c64e599aeb2",
            DeadlyMagic = "e72727ff8f28cae47a4cd56655ce7b10", HasteSpell = "486eaff58293f6441a5c2759c4872f98@L3", HasteBuff = "03464790f40c3c24aa684b57155f3280";
        public const string Feast1 = Feast + "@L7", Sunburst = "e96424f70ff884947b06f41a765b7658@L8";
        // Sunburst does not hurt her, but silences her as long as he has a round of Deadly Magic left.
        public static Danger DangerOf(UnitEntityData u) => new Danger { Spell = Find(u, Feast1), Lesser = RoundsOf(u) > 0 ? Find(u, Sunburst) : null, Jump = JumpRange(Find(u, Door)), Share = 1f };
        public static bool Spent;                                      // duel.json, for a test only: from her return to life on he has no Deadly Magic
        public static int RoundsOf(UnitEntityData u) => Spent && !Returns(u == Duel.Host ? Duel.Guest : Duel.Host) ? 0 : u.ActivatableAbilities.RawFacts.FirstOrDefault(a => a.Blueprint.AssetGuid.ToString() == DeadlyMagic)?.ResourceCount ?? 0;
        const string Feast2 = Feast + "@L8#513", Feast3 = Feast + "@L7#512";
        const float Backlash = 205f;                                   // her Phoenix Gift strikes back with up to 200
        bool silencing;                                                // the next spell is to silence her
        Route route;                                                   // the way through a Dimension Door that he is on
        bool allIn;                                                    // this turn's three spells bring her down although her Phoenix Gift fills her up once

        public LichPlan(UnitEntityData me, UnitEntityData foe) : base(me, foe) { }

        ActivatableAbility Deadly => Me.ActivatableAbilities.RawFacts.First(a => a.Blueprint.AssetGuid.ToString() == DeadlyMagic);
        int Rounds => RoundsOf(Me);
        bool Set(bool on) {
            var a = Deadly;
            if (!on) { a.IsOn = false; if (a.IsStarted) a.Stop(); return true; }
            if (a.IsStarted) return true;
            if (Rounds < 1) return false;
            a.IsOn = true; if (!a.IsStarted) a.TryStart(); return a.IsStarted;
        }

        // How many of her coming turns the silence takes away.
        int Covered { get { float left = Left(Foe, Silence), next = Foe.GetTimeToNextTurn(); int n = 0; while (left > next + 6f * n + 0.05f) n++; return n; } }

        public override void NewTurn(TurnController t) {
            base.NewTurn(t); route = default(Route); allIn = false; Duel.Log($"   Deadly Magic {Rounds} rounds, silence covers {Covered} of her turns, rods {Charges(Masterpiece)} Grandmaster's, {Charges(Quicken)} Greater Quicken, hat {Charges(Hat)}");
        }

        // Nothing can kill him in her next turn.
        bool Protected => Left(Me, LastStand) > Foe.GetTimeToNextTurn() + 0.05f;

        // Final Revelation brings her back once a day.
        static bool Returns(UnitEntityData u) { var r = ResourcesLibrary.TryGetBlueprint<BlueprintAbilityResource>("d19c2e7ec505b734a973ce8d0986f4d6"); return r != null && u.Descriptor.Resources.ContainsResource(r) && u.Descriptor.Resources.GetResourceAmount(r) > 0; }

        public override void EndTurn() => Set(false);
        protected override void Casting() { if (!Set(silencing)) Duel.Log("   Deadly Magic does not start"); }    // not a moment earlier: its round is paid when it is switched on

        public override string Next() {
            if (!FoeThere) return Alone();
            if (route.Found) { var go = Follow(); if (go != null) return go; }
            // He can neither silence her nor kill her now: only distance helps.
            float walk = Walkable(Act.Free); bool bare = Covered == 0 && Rounds == 0 && !Deadly.IsStarted && !Protected; if (bare && !allIn && Through()) { allIn = true; Duel.Log("   three spells bring her down in this turn, through her Phoenix Gift"); }
            bool lost = bare && !allIn && (See(Open).Turns > 0 || At(Find(Me, Feast1), Foe.Position).Nearest(Mine(walk + 1f), walk) < 0);
            if (!lost) for (var act = Open; act != Act.None; act = Open) { var did = Use(act); if (did != null) return did; Skip(act); }
            return Covered > 0 || Protected ? Near() : Flee() ?? Mend() ?? Hurry();
        }

        // The free spell has to set her Phoenix Gift off, and the two others have to take all her HP after that.
        bool Through() {
            if (Open != Act.Free || !Has(Foe, PhoenixGift) || Has(Foe, LastStand) || Has(Foe, LastStandReady) || Me.HPLeft + Me.Stats.TemporaryHitPoints.ModifiedValue <= Backlash) return false;
            var her = See(Act.Free); if (her.Casts < 3) return false;
            int gm = Charges(Masterpiece); bool full = Aim(Find(Me, Feast1)) != null && Me.HasFullRoundAction();
            float free = gm > 0 ? 322f : 188f; gm = Mathf.Max(0, gm - 1); float swift = gm > 0 && Charges(Hat) > 0 ? 322f : 188f; if (swift > 188f) gm--;
            return free >= her.Rest && swift + (full ? gm > 0 ? 322f : 188f : gm > 0 ? 236f : 69f) >= Foe.MaxHP;
        }

        // With nothing else to do: Haste again when it has run out.
        string Hurry() {
            silencing = false; if (Has(Me, HasteBuff)) return null; NoFree = NoSwift = NoStandard = false;    // Draven's Hat makes Haste a swift action
            for (var act = Open; act != Act.None; act = Open) { var did = CastOnMe(HasteSpell); if (did != null) return did; Skip(act); }
            return null;
        }

        // She will be able to cast in her next turn: out of reach of her Storms, but as near to her as that allows while he can still silence her.
        string Flee() { silencing = false; return Away(Has(Me, MaskSpell) && Rod() ? door : null, AngelPlan.DangerOf(Foe), Rounds > 0); }

        string Mend() {
            silencing = false; if (Me.HPLeft >= Me.MaxHP) return null;
            if (Has(Me, MaskSpell)) { NoFree = false; var free = CastOnMe(Restore); if (free != null) return free; }
            if (!Me.HasStandardAction()) return null;
            NoFree = NoSwift = true; NoStandard = false; return Open == Act.Standard ? CastOnMe(Restore) : null;
        }

        // How things stand with her: what the spells left in this turn take from her at the least, how many of them it needs to bring her down, and in how many turns she can die at the earliest.
        // Deadly: she is dead only at her Constitution below 0 HP, unconscious before that. Later: what the spells after the next one take from her.
        struct State { public bool Lasts, Fading, Gift; public float Rest, Deadly, Later; public int Casts, Turns; }
        State See(Act act) {
            var s = new State { Lasts = Has(Foe, LastStand), Gift = Has(Foe, PhoenixGift), Rest = Foe.HPLeft + Foe.Stats.TemporaryHitPoints.ModifiedValue }; float ends = Left(Foe, LastStand); s.Fading = s.Lasts && ends <= 0.05f;
            s.Deadly = s.Rest + Foe.Stats.Constitution.ModifiedValue * (Foe.Descriptor.State.Features.MythicHardToKill ? 2 : 1);
            float blows = Blows(act, false, out s.Casts); s.Later = Blows(act, true, out _); bool enough = blows >= s.Rest;
            s.Turns = s.Lasts ? (int)(ends / 6f + 0.01f) + 1 : Has(Foe, LastStandReady) ? (enough && !s.Gift ? 3 : 4) : s.Gift ? (enough ? 1 : 2) : blows >= s.Deadly ? 0 : 1; return s;
        }

        // What the spells left in this turn take from her at the least, and how many they are; later: without the one for this action. The Grandmaster's Rod has few charges, a full-round
        // cast is only for him who stands in reach already, a long walk costs the standard action, and a Dimension Door the free spell.
        float Blows(Act act, bool later, out int casts) {
            float low = 0, walk = Walkable(Act.None), way = 1e6f; var more = new List<float>(); casts = 0; var feast = Find(Me, Feast1); if (feast == null) return 0;
            if (Aim(feast) != null) way = 0; else if (walk > 0.5f) { var f = Mine(walk + 1f); int i = At(feast, Foe.Position).Nearest(f, walk); if (i >= 0) way = f.Far(i); }
            if (!NoStandard && Me.HasStandardAction() && way <= Walkable(Act.Standard) && !(later && act == Act.Standard)) { casts++; bool full = way == 0 && Me.HasFullRoundAction(); low += full ? 188f : 69f; more.Add(full ? 134f : 167f); }
            if (!NoSwift && Me.HasSwiftAction() && !(later && act == Act.Swift)) { casts++; low += 188f; if (Charges(Hat) > 0) more.Add(134f); }
            if (act == Act.Free && way < 1e6f && !later) { casts++; low += 188f; more.Add(134f); }
            return low + more.OrderByDescending(m => m).Take(Charges(Masterpiece)).Sum();
        }

        string Use(Act act) {
            var her = See(act); float rest = her.Rest; int covered = Covered; var none = new string[0]; var quick = new[] { Quicken }; var gm = new[] { Masterpiece }; bool swift = act == Act.Swift, grand = Charges(Masterpiece) > 0;
            int low = Find(Me, Feast1)?.GetAvailableForCastCount() ?? 0; var full7 = low > 4 ? new[] { Feast3, Feast2 } : new[] { Feast2, Feast3 };    // two slots of level 7 stay for Restore Undead
            var step = her.Turns == 0 && !Returns(Foe) ? Odds.Do.Kill : Odds.Best(her.Turns, covered, Rounds, her.Casts, Deadly.IsStarted, Protected, Returns(Foe)); bool roll = step == Odds.Do.Roll, drain = her.Fading && rest > 60;    // what he takes from her in the last turn of her Last Stand stays taken

            if (!her.Lasts && her.Gift && rest <= 330 && !Has(Me, LastStand) && Me.HPLeft + Me.Stats.TemporaryHitPoints.ModifiedValue <= Backlash && act != Act.Standard) {
                silencing = false; var heal = swift ? CastOnMe(Restore, Quicken) : CastOnMe(Restore); if (heal != null) return heal;    // under Deadly Magic it would silence him
            }
            // Nothing hurts her now, and no Feast is wasted on her: full HP again, with the free spell or the standard action.
            // But first the way to her: far away he could neither silence nor hurt her in his next turn, and then no number of HP saves him.
            if (her.Lasts && !drain && !roll) { if (act == Act.Free && FindDoor()) return Follow(); if (swift || Me.HPLeft >= Me.MaxHP || act == Act.Standard && Apart > Walkable(Act.Standard) + 3f) return null; silencing = false; return CastOnMe(Restore); }

            var spells = new List<(string Key, string[] Rods)>(); string note = roll || step == Odds.Do.KillAndRoll ? ", silencing" : "";
            if (her.Turns == 0 && (roll || step == Odds.Do.Rest)) {
                // She could die, but the silence would not outlast her return: she lives a little longer, on as few HP as possible.
                if (!roll && !swift && Me.HPLeft < Me.MaxHP) { silencing = false; var heal = CastOnMe(Restore); if (heal != null) return heal; }
                bool spare = Charges(Masterpiece) > 2, full = act == Act.Free || Me.HasFullRoundAction();
                if (roll && her.Later >= her.Deadly) spells.Add((Slow, none));
                if (swift) { if (rest > 290) spells.Add((Feast2, quick)); }
                else { if (rest > 325 && spare && full) foreach (var f in full7) spells.Add((f, gm)); if (rest > 240 && spare && low > 2) spells.Add((Feast1, gm)); }
                if (rest > 130 && low > 2) spells.Add((Feast1, swift ? quick : none));
                if (roll) { spells.Add((Slow, none)); spells.Add((Feast1, swift ? quick : none)); }
                note += $" (she may live: the silence covers {covered})"; if (spells.Count == 0) return null;
            }
            else if (her.Lasts && !drain) { spells.Add((Slow, none)); spells.Add((Feast1, swift ? quick : none)); }    // to silence, not to hurt
            else if (swift) {
                if (her.Deadly > 185 && her.Deadly <= 322 && Charges(Hat) > 0 && grand) { spells.Add((Feast2, new[] { Hat, Masterpiece })); spells.Add((Feast3, new[] { Hat, Masterpiece })); }
                bool little = (her.Turns == 0 ? her.Deadly : rest) <= 65; foreach (var f in little && low > 2 ? new[] { Feast1, Feast3, Feast2 } : new[] { Feast2, Feast3, Feast1 }) { spells.Add((f, quick)); spells.Add((f, new[] { Hat })); }
            } else {
                bool little = (her.Turns == 0 ? her.Deadly : rest) <= 65; var rod = grand && !little ? gm : none;
                if (little) spells.Add((Feast1, rod));
                if (act == Act.Free || Me.HasFullRoundAction()) foreach (var f in full7) spells.Add((f, rod));
                spells.Add((Feast1, rod));
            }
            silencing = note.StartsWith(", sil"); var did = Try(act, spells);
            // Out of reach in this turn: Sunburst reaches 12 m farther and silences as well.
            if (did == null && silencing) did = Try(act, new[] { (Sunburst, swift ? quick : none) });
            return Told(did, note);
        }

        // To say it only where it is so: a door or a walk silences nobody.
        static string Told(string did, string mark) => did == null || did.StartsWith("Move") || did.Contains("DimensionDoor") ? did : did + mark;

        // The first of the spells that can be cast now. If none reaches her: the walk that brings the first one into reach, or the walk with a Dimension Door in it, which is his free spell then.
        string Try(Act act, IEnumerable<(string Key, string[] Rods)> spells) {
            foreach (var s in spells) { var did = CastAtFoe(s.Key, s.Rods); if (did != null) return did; }
            var one = spells.Select(s => Ready(s.Key)).FirstOrDefault(s => s != null); if (one == null || Aim(one) != null) return null;
            var walk = ComeNear(one, act); if (walk != null || act != Act.Free || door == null) return walk;
            float limit = Walkable(act) - 1f; var f = Mine(limit + 2f); route = Route.Find(f, Me, At(one, Foe.Position).Places(f, 1.5f), JumpRange(door), limit);
            if (route.Found) Duel.Log($"   a way with a Dimension Door: {route.Walk:F1} m to walk until {one.Blueprint.name} reaches her");
            return route.Found ? Follow() : null;
        }

        AbilityData door => Ready(Door)?.GetConversions().FirstOrDefault(c => c.Blueprint.AssetGuid.ToString() == DoorForOne);

        string Follow() {
            if (Flat(route.From - Me.Position).magnitude > 1f) { var go = Walk(route.From, 0.3f, Walkable(Act.Free), "to the place for the door"); if (go != null) return go; }
            var to = route.To; route = default(Route); silencing = false; var d = door; return d == null || !Has(Me, MaskSpell) || !Rod() ? null : JumpTo(d, to);
        }

        // With the rest of the turn: next to her, so that she has as little of a start as possible.
        string Near() {
            if (Apart <= 3.5f) return null;
            return FindDoor() ? Follow() : Toward(2.5f, "after her");
        }

        // A Dimension Door on the way to her, if he does not get there in this turn without it and it saves him more than 8 metres.
        bool FindDoor() {
            if (!Has(Me, MaskSpell) || door == null || route.Found) return false;
            float left = Walkable(Act.None); var f = new Field(Me, 400f); var goals = f.Around(Foe.Position, 4f).Where(i => f.Picked(i, 1f) && f.Open(i)).ToList(); float way = goals.Count == 0 ? 0 : goals.Min(i => f.Far(i));
            if (way <= left + 3f) return false;
            route = Route.Find(f, Me, goals, JumpRange(door), Mathf.Min(way, 400f) - 8f);
            if (route.Found && f.Far(route.From) <= left) { Duel.Log($"   a Dimension Door makes the way to her {way - route.Walk:F1} m shorter"); return true; }
            route = default(Route); return false;
        }

        // She is back, but nothing can touch her before her next turn. If the silence does not last until then, that turn of hers must not find him.
        string Alone() {
            silencing = false; Set(false);
            if (!Foe.Descriptor.State.IsDead && Covered == 0) return Flee() ?? Mend();
            for (var act = Open; act != Act.None && Me.HPLeft < Me.MaxHP; act = Open) { var heal = act == Act.Swift ? null : CastOnMe(Restore); if (heal != null) return heal; Skip(act); }
            return Apart > 3.5f ? Toward(2.5f, "to where she is") : null;
        }

        float fell = -1f;                                              // the second of the game in which she died

        public override void Between() {
            float now = (float)Game.Instance.TimeController.GameTime.TotalSeconds; if (!Foe.Descriptor.State.IsDead) fell = -1f; else if (fell < 0) fell = now;
            Set(false); if (!Me.Commands.Empty || !Me.Descriptor.State.CanAct || Me.Descriptor.State.IsDead) return;
            // First the spell, so that its 6 seconds are over when she is back.
            if (Me.HPLeft < Me.MaxHP) { var heal = Ready(Restore); if (heal != null) { Me.Commands.Run(UnitUseAbility.CreateCastCommand(heal, new TargetWrapper(Me))); Duel.Log("   between the fights: Restore Undead"); return; } }
            // She can act 12 seconds after her death. Next to her only if she is silenced by then; if not, he keeps the distance that he has.
            if (Apart > 5f && fell >= 0 && Left(Foe, Silence) > 12.3f - (now - fell)) { Me.Commands.Run(new UnitMoveTo(Foe.Position, 4f)); Duel.Log("   between the fights: he walks to her"); }
        }
    }

    // Fan Angel: a Storm whenever he can be hurt, and out of his reach whenever he cannot or she cannot cast.
    public sealed class AngelPlan : Plan {
        const string Justice = "b118f142f9bc88a44acbba737a135382", Gift = "af92783492851f445abb2c01d346c376@L10", Heal = "5da172c4c89f9eb4cbb614f3a67357d3@L6", Potion = "f3132b08c5942ba4db998b8dcc794409",
            Cloak = "7633d9742b854c30bae4160c9b83663b", Sword = "9efd605503f248a428df32e20b3152a6", Haste = "17113651fa8b40c2a7bbf9721462e646";
        public const string Storm = Justice + "@L8";
        const string Storm8 = Justice + "@L8#512", Storm9 = Justice + "@L9#513";
        bool walking;                                                  // she has chosen to run in this turn
        public static bool Stays;                                      // duel.json, for comparison: she stands and drinks instead of running

        public AngelPlan(UnitEntityData me, UnitEntityData foe) : base(me, foe) { }

        public override void NewTurn(TurnController t) { base.NewTurn(t); walking = false; Duel.Log($"   rods {Charges(Masterpiece)} Grandmaster's, {Charges(Quicken)} Greater Quicken, potions {Potions}"); }

        int Potions => Me.Inventory.Items.Where(i => i.Blueprint.AssetGuid.ToString() == Potion).Sum(i => i.Count);

        public override string Next() {
            if (!FoeThere) return null;
            bool speaks = !Has(Me, Silence), lasts = Has(Foe, LastStand);
            if (speaks) {
                if (!lasts) for (var act = Open; act != Act.None; act = Open) { var did = Attack(act); if (did != null) return did; Skip(act); }
                // His Last Stand is over before he acts again: what he has drunk from her is gone by then, and so is his HP but for 1.
                else if (Open == Act.Free && Left(Foe, LastStand) <= Foe.GetTimeToNextTurn() + 0.05f) { var strip = CastAtFoe(Storm8, Masterpiece) ?? CastAtFoe(Storm); if (strip != null) return strip; }
                NoFree = false; var renewed = Renew(); if (renewed != null) return renewed;
            }
            var drink = Drink(false); if (drink != null) return drink;
            var sword = CallSword(); if (sword != null) return sword;
            // He cannot silence her any more: after him, but no nearer than to where he could bring her down in his next turn. That takes him three spells while she has her Phoenix Gift, two
            // without it, and one when she has few HP.
            int most = !speaks || lasts || LichPlan.RoundsOf(Foe) > 0 ? -1 : Has(Me, PhoenixGift) ? 3 : Me.HPLeft > 330 ? 1 : 0;
            if (!Stays) { var away = Away(speaks && !lasts, most); if (away != null) return away; }
            return Drink(true);
        }

        // Her death takes Haste from her. The Sword of Heaven gives it back when it is called again, even while she is silenced.
        string CallSword() {
            if (Has(Me, Haste) || !Me.HasStandardAction()) return null;
            var s = Own(Me, Sword); if (s == null || !s.IsAvailableForCast || !Rod()) return null;
            Me.Commands.Run(UnitUseAbility.CreateCastCommand(s, new TargetWrapper(Me))); return $"{s.RuntimeActionType}: Sword of Heaven{(Me.Commands.Empty ? " REFUSED" : "")}";
        }

        string Attack(Act act) {
            var none = new string[0]; var spells = new List<(string, string[])>();
            if (act == Act.Swift) foreach (var s in new[] { Storm9, Storm8, Storm }) spells.Add((s, new[] { Quicken }));
            else {
                var gm = Charges(Masterpiece) > 0 ? new[] { Masterpiece } : none;
                if (act == Act.Free || Me.HasFullRoundAction()) { spells.Add((Storm8, gm)); spells.Add((Storm9, gm)); }
                spells.Add((Storm, gm));
            }
            foreach (var s in spells) { var did = CastAtFoe(s.Item1, s.Item2); if (did != null) return did; }
            var one = spells.Select(s => Ready(s.Item1)).FirstOrDefault(s => s != null); return one == null || Aim(one) != null ? null : ComeNear(one, act);
        }

        // He cannot be hurt or reached and she can cast: a new Phoenix Gift if hers is gone and her own Last Stand is spent (before that it would go off during Last Stand and be wasted), and a Heal.
        string Renew() {
            if (Open == Act.Free && !Has(Me, PhoenixGift) && !Has(Me, LastStandReady)) { var gift = CastOnMe(Gift); if (gift != null) return gift; }
            if (Open == Act.Free && Me.HPLeft < Me.MaxHP - 140) { var heal = CastOnMe(Heal); if (heal != null) return heal; }
            return null;
        }

        // Not while her Last Stand lasts beyond his next turn: he takes it all away again. The first one is free, more of them only when she does not run.
        string Drink(bool moves) {
            if (Me.HPLeft > Me.MaxHP - 100 || Left(Me, LastStand) > Foe.GetTimeToNextTurn() + 0.05f || (Has(Me, MaskSpell) ? moves : !moves)) return null;
            return Drink(Potion);
        }

        static AbilityData Own(UnitEntityData u, string ability) => u.Abilities.RawFacts.FirstOrDefault(a => a.Active && a.Blueprint.AssetGuid.ToString() == ability)?.Data;
        // Her cloak costs her the free spell and the swift action: a spell after the jump is a standard one, so only half of the walk is left.
        public static Danger DangerOf(UnitEntityData u) => new Danger { Spell = Find(u, Storm), Jump = JumpRange(Own(u, Cloak)), Share = 0.5f, Kills = true };

        // To the place at which he can do her the least in his next turn: his Feasts first, the silence of a Sunburst second. When she can cast herself, no farther away than that needs.
        string Away(bool near, int most) {
            var cloak = Me.HasSwiftAction() ? Own(Me, Cloak) : null; if (cloak != null && !cloak.IsAvailableForCast) cloak = null;
            Plot(cloak, LichPlan.DangerOf(Foe), near, most); if (Cornered && !near && !walking) { var drink = Drink(true); if (drink != null) return drink; }
            walking = true; return Away(cloak, LichPlan.DangerOf(Foe), near, most);
        }
    }

    // ---- the game's turn, for the two duelists only ----

    // A turn ends when the plan says so. The game would end the guest's turn after a moment without an order.
    [HarmonyPatch(typeof(TurnController), "ContinueActing")]
    static class TurnEndsByPlan { static bool Prefix(UnitEntityData unit, ref bool __result) { if (!Turns.Plays(unit)) return true; __result = Turns.MayGoOn(unit); return false; } }

    [HarmonyPatch(typeof(TurnController), nameof(TurnController.OnInterruptCommand))]
    static class NoEndByInterruption { static bool Prefix() => !Turns.On; }

    // How far a walk may go is set by the plan, not by where the player's mouse happens to be.
    [HarmonyPatch(typeof(TurnController), nameof(TurnController.GetEnabledSingleActionMove))]
    static class WalkByPlan { static bool Prefix(UnitEntityData unit, ref bool __result) { if (!Turns.Plays(unit)) return true; __result = Turns.OneAction(unit); return false; } }

    [HarmonyPatch(typeof(TurnController), nameof(TurnController.GetEnabledFiveFootStep))]
    static class NoFiveFootStep { static bool Prefix(UnitEntityData unit, ref bool __result) { if (!Turns.Plays(unit)) return true; __result = false; return false; } }

    // A duel is not over because the two have not seen each other for 9 seconds.
    [HarmonyPatch(typeof(UnitCombatLeaveController), "ShouldLeaveCombat")]
    static class NoEndByHiding { static bool Prefix(UnitGroup group, ref bool __result) { if (!Turns.Fighting(group)) return true; __result = false; return false; } }

    // A teleport may go to a place that the caster himself sees. The game asks for the fog of war of the player's side, and the guest would depend on what the host sees.
    [HarmonyPatch(typeof(AbilityCustomDimensionDoor), nameof(AbilityCustomDimensionDoor.IsTargetRestrictionPassed))]
    static class OwnEyes {
        static bool Prefix(UnitEntityData caster, TargetWrapper target, ref bool __result) {
            if (!Turns.Plays(caster)) return true;
            __result = ObstacleAnalyzer.IsPointInsideNavMesh(target.Point) && Mark.Clear(target.Point, caster.Position); return false;
        }
    }
}
