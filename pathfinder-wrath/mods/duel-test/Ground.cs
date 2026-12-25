// The part of Duel Test that knows the ground: which places a unit can walk to in a turn, and from which of them a spell takes the enemy in.
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using HarmonyLib;
using Kingmaker.EntitySystem.Entities;
using Kingmaker.View;
using Owlcat.Runtime.Visual.RenderPipeline.RendererFeatures.FogOfWar;
using Pathfinding;
using UnityEngine;

namespace DuelTest {
    // All ways of one unit, on the grid on which the game itself walks in turn-based mode. The grid knows 8 directions, so a way on it is a little longer than the walk: Slack.
    public sealed class Field {
        public const float Slack = 0.95f;
        static readonly MethodInfo TagsOf = AccessTools.Method(typeof(UnitMovementAgent), "ConstructTags");
        public readonly List<int> Order = new List<int>();             // every place within the limit, the nearest first
        readonly GridGraph grid = Grid; readonly GridNode[] nodes; readonly float[] far; readonly bool[] done; readonly int tags; readonly HashSet<int> freed = new HashSet<int>();
        int[] heap = new int[1024]; float[] key = new float[1024]; int count;

        public static GridGraph Grid => AstarPath.active.graphs.OfType<GridGraph>().First();

        Field(UnitEntityData u) {
            nodes = grid.nodes; far = new float[nodes.Length]; for (int i = 0; i < far.Length; i++) far[i] = float.MaxValue;
            done = new bool[nodes.Length]; tags = (int)TagsOf.Invoke(u.View.AgentASP, null);
        }

        // From where the unit stands. The game closes the squares under everybody whose turn it is not and cuts them off from the squares around them: for the unit itself they are open, and so
        // are those under somebody who will have gone away by then.
        public Field(UnitEntityData u, float limit, Vector3? gone = null) : this(u) {
            foreach (var p in gone == null ? new[] { u.Position } : new[] { u.Position, gone.Value }) freed.UnionWith(Around(p, 1.3f).Where(i => nodes[i].StaticWalkable));
            foreach (int i in Around(u.Position, Mathf.Max(u.View.Corpulence, grid.nodeSize * 1.5f))) if (Open(i)) Put(i, Flat(At(i) - u.Position).magnitude / Slack);
            Spread(limit / Slack);
        }

        Field(UnitEntityData u, Field like, List<(int Place, float Far)> starts, float limit) : this(u) { freed.UnionWith(like.freed); foreach (var s in starts) Put(s.Place, s.Far); Spread(limit / Slack); }

        // The same ways with one teleport of this range somewhere on them. "back": they are the ways of somebody else to this unit, so that he has to see the place to jump to, not it him:
        // one can jump down from a cliff, but not up to where nothing can be seen from below.
        public Field WithJump(UnitEntityData u, float range, float limit, bool back = false, int start = -1) {
            var here = start < 0 ? u.Position : At(start); var starts = new List<(int Place, float Far)> { (Index(here), 0) }; Leaps(here, 0, range, null, starts, back); int n = starts.Count;
            var first = new Field(u, this, starts, limit);
            foreach (int p in Order) { if (Far(p) > limit) break; if (Picked(p, 2f)) Leaps(At(p), far[p], range, first, starts, back); }
            return starts.Count == n ? first : new Field(u, this, starts, limit);
        }

        // The places that a teleport from here reaches, if it saves more than 3 metres of walking against the ways already known.
        void Leaps(Vector3 from, float walked, float range, Field known, List<(int, float)> into, bool back) {
            foreach (int q in Around(from, range, 2f))
                if ((known == null || walked < known.far[q] - 3f) && Open(q) && ObstacleAnalyzer.IsPointInsideNavMesh(back ? from : At(q)) && (back ? Route.Sees(At(q), from) : Route.Sees(from, At(q)))) into.Add((q, walked));
        }

        // The ways of somebody who would stand at this place.
        public Field From(UnitEntityData u, int place, float limit) => new Field(u, this, new List<(int, float)> { (place, 0) }, limit);

        // From many places at once: how far each place is from the nearest of them.
        public Field(UnitEntityData u, IEnumerable<int> goals, float limit) : this(u) { foreach (int i in goals) Put(i, 0); Spread(limit / Slack); }

        static Vector3 Flat(Vector3 v) => new Vector3(v.x, 0, v.z);
        public Vector3 At(int i) => (Vector3)nodes[i].position;
        public float Far(int i) => far[i] == float.MaxValue ? 1e6f : far[i] * Slack;
        public float Far(Vector3 p) => Far(Index(p));

        public int Index(Vector3 p) { var q = grid.transform.InverseTransform(p); return Mathf.Clamp((int)q.z, 0, grid.depth - 1) * grid.width + Mathf.Clamp((int)q.x, 0, grid.width - 1); }

        // One place of every square of this size.
        public bool Picked(int i, float metres) { int n = Mathf.Max(1, Mathf.RoundToInt(metres / grid.nodeSize)); return i % grid.width % n == 0 && i / grid.width % n == 0; }

        // The squares around a point; with a mesh width only those that Picked names.
        public IEnumerable<int> Around(Vector3 p, float radius, float metres = 0) {
            int c = Index(p), cx = c % grid.width, cz = c / grid.width, n = Mathf.CeilToInt(radius / grid.nodeSize), s = Mathf.Max(1, Mathf.RoundToInt(metres / grid.nodeSize));
            for (int z = (Mathf.Max(0, cz - n) + s - 1) / s * s; z <= Mathf.Min(grid.depth - 1, cz + n); z += s) for (int x = (Mathf.Max(0, cx - n) + s - 1) / s * s; x <= Mathf.Min(grid.width - 1, cx + n); x += s) {
                int i = z * grid.width + x; if (Flat(At(i) - p).sqrMagnitude <= radius * radius) yield return i;
            }
        }

        public bool Open(int i) { var n = nodes[i]; return n.StaticWalkable && (((tags >> (int)n.Tag) & 1) != 0 && n.DynamicBlocked == 0 || freed.Contains(i)); }

        void Put(int i, float d) {
            if (d >= far[i]) return;
            far[i] = d; if (count == heap.Length) { Array.Resize(ref heap, count * 2); Array.Resize(ref key, count * 2); }
            int at = count++; while (at > 0) { int up = (at - 1) / 2; if (key[up] <= d) break; heap[at] = heap[up]; key[at] = key[up]; at = up; }
            heap[at] = i; key[at] = d;
        }

        int Take() {
            int top = heap[0]; int last = heap[--count]; float k = key[count]; int at = 0;
            while (true) { int c = at * 2 + 1; if (c >= count) break; if (c + 1 < count && key[c + 1] < key[c]) c++; if (key[c] >= k) break; heap[at] = heap[c]; key[at] = key[c]; at = c; }
            heap[at] = last; key[at] = k; return top;
        }

        void Spread(float limit) {
            while (count > 0) {
                int i = Take(); if (done[i]) continue;
                done[i] = true; Order.Add(i); var n = nodes[i];
                for (int k = 0; k < 8; k++) {
                    int j = i + grid.neighbourOffsets[k];
                    if (!n.HasConnectionInDirection(k) && (freed.Count == 0 || !freed.Contains(i) && !freed.Contains(j) || Flat(At(j) - At(i)).magnitude > grid.nodeSize * 1.5f)) continue;
                    if (done[j] || !Open(j)) continue;
                    float d = far[i] + grid.neighbourCosts[k] * 0.001f; if (d <= limit) Put(j, d);
                }
            }
        }
    }

    // Somebody who stands (or would stand) at a spot, and the points on the ground from which an area of this radius takes him in: under him, or somewhat to the side, also round a corner.
    public sealed class Mark {
        public readonly Vector3 Spot; public readonly float Range, Radius; readonly List<Vector3> points = new List<Vector3>();
        static readonly Vector3 Eye = LineOfSightGeometry.EyeShift;

        public Mark(Vector3 spot, float range, float radius) {
            Spot = spot; Range = range; Radius = radius; points.Add(spot);
            foreach (var (share, n) in new[] { (0.35f, 6), (0.7f, 10), (0.97f, 16) }) for (int a = 0; a < n; a++) {
                var p = spot + Quaternion.Euler(0, 360f * a / n, 0) * Vector3.forward * radius * share;
                if (Clear(p, spot)) points.Add(p);
            }
        }

        public static bool Clear(Vector3 from, Vector3 to) => !LineOfSightGeometry.Instance.HasObstacle(from, to, 0f);
        static float Sqr(Vector3 a, Vector3 b) { float x = a.x - b.x, z = a.z - b.z; return x * x + z * z; }

        // The point at which somebody who stands here would aim; none if the spell does not get there.
        public Vector3? From(Vector3 here) {
            if (Sqr(here, Spot) > (Range + Radius) * (Range + Radius)) return null;
            foreach (var p in points) if (Sqr(here, p) <= Range * Range && Clear(here + Eye, p)) return p;
            return null;
        }

        // The nearest place of the field from which the spell takes him in; -1 if there is none within the limit.
        public int Nearest(Field f, float limit) {
            float reach = (Range + Radius) * (Range + Radius);
            foreach (int i in f.Order) { if (f.Far(i) > limit) break; if (f.Picked(i, 1f) && Sqr(f.At(i), Spot) <= reach && From(f.At(i)) != null) return i; }
            return -1;
        }

        public IEnumerable<int> Places(Field f, float metres) => f.Around(Spot, Range + Radius, metres).Where(i => f.Open(i) && From(f.At(i)) != null);
    }

    // A walk with a teleport on the way: to From, over to To, and on for the rest of the walk.
    public struct Route {
        public bool Found; public Vector3 From, To; public float Walk;

        // The shortest walk to one of the goals with one teleport of this range on the way. The place to go to has to be in sight, as for a player.
        public static Route Find(Field f, UnitEntityData u, IEnumerable<int> goals, float range, float limit) {
            var r = new Route { Walk = limit }; var back = new Field(u, goals, limit); if (back.Order.Count == 0) return r;
            foreach (int p in f.Order) {
                float here = f.Far(p); if (here >= r.Walk) break; if (!f.Picked(p, 2f)) continue; var from = f.At(p);
                foreach (int q in f.Around(from, range, 2f)) {
                    float all = here + back.Far(q); if (all >= r.Walk - 0.5f) continue;
                    var to = f.At(q); if (!Sees(from, to) || !ObstacleAnalyzer.IsPointInsideNavMesh(to)) continue;
                    r = new Route { Found = true, From = from, To = to, Walk = all };
                }
            }
            return r;
        }

        // The game's rule for a teleport, that the place must not lie in the fog of war, with the caster himself as the only one who lifts it.
        public static bool Sees(Vector3 from, Vector3 to) => Mark.Clear(to, from) && Mark.Clear(from + LineOfSightGeometry.EyeShift, to);
    }
}
