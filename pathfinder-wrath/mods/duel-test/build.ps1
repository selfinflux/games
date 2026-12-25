# Compiles the mod: .\build.ps1  (set the two paths to your own game folder and C# compiler)
$m="D:\SteamLibrary\steamapps\common\Pathfinder Second Adventure\Wrath_Data\Managed"
$csc="C:\Program Files (x86)\Microsoft Visual Studio\2022\BuildTools\MSBuild\Current\Bin\Roslyn\csc.exe"
$refs = Get-ChildItem $m -Filter *.dll | Where-Object { $_.Name -notin '0Harmony.dll' } | ForEach-Object { "/r:`"$($_.FullName)`"" }
$refs += "/r:`"$m\UnityModManager\0Harmony.dll`"","/r:`"$m\UnityModManager\UnityModManager.dll`""
$rsp = Join-Path $PSScriptRoot "build.rsp"
(@("/noconfig","/nostdlib+","/target:library","/langversion:latest","/nologo","/optimize+","/debug:pdbonly","/nowarn:1701,1702","/out:`"$PSScriptRoot\DuelTest.dll`"") + $refs + "`"$PSScriptRoot\DuelTest.cs`"" + "`"$PSScriptRoot\Turns.cs`"" + "`"$PSScriptRoot\Ground.cs`"" + "`"$PSScriptRoot\Hunts.cs`"" + "`"$PSScriptRoot\Gear.cs`"") | Set-Content -Encoding utf8 $rsp
& $csc "/noconfig" "@$rsp" | Select-Object -First 40
