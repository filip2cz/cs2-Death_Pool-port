# AGENTS.md — Death Pool for CS2

## Goal and names

This repository contains a port of the Death Pool map from the [CS:GO Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537) to CS2. The add-on is named `death_pool_port`; the map name is `fy_death_pool`.

## Project layout

- `content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap` — current editable Source 2 input. ResourceCompiler builds this file.
- `content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf` — decompiled and modified Source 1 VMF kept for reference. It is not a Source 2 map and ResourceCompiler cannot compile it directly.
- `content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/` — the six prefabs referenced by the VMAP; keep them when editing the map.
- `content/csgo_addons/death_pool_port/materials/`, `models/`, `sounds/`, `soundevents/`, and `lighting/postprocessing/` — source add-on assets.
- `game/csgo_addons/death_pool_port/` — compiled runtime add-on, including `addoninfo.txt`, compiled assets, and `maps/fy_death_pool.vpk`.
- `dist/death_pool_port-runtime.zip` — portable runtime package for another PC. The archive has a `death_pool_port` folder at its root and uses portable `/` path separators. Extract it into `<CS2>/game/csgo_addons/`. It contains all 85 runtime files, including the map VPK.
- `.work/` — local working files, original BSP, and diagnostics. Git ignores this directory; it is not needed for a normal build.

Edit source files under `content/`. Files under `game/` and the ZIP under `dist/` are build outputs; regenerate them after source changes.

## Documentation maintenance

After every project change, update **both this `AGENTS.md` and `README.md`** so they reflect the actual state. Include relevant changes to sources, build outputs, launch instructions, and known limitations. Do not describe planned or unverified work as complete.

## Build status

ResourceCompiler successfully built the map: **90 compiled, 0 failed, 0 skipped**. The resulting `fy_death_pool.vpk` is 9,177,875 bytes. Its MD5 (`1ba238a2eeb69055a58e6e0f94ac7e26`) matches the build log. The last build took 66:34, with VIS computation and lighting bake taking most of that time. The map has not yet been tested in the game client.

### Build warnings and limitations

- The generated `.nav` has 0 areas because the compiler found no walkable seeds. Players can spawn, but bots have no navigation mesh.
- The map has no `toolslightmapres` volume. Lighting was baked, but the compiler warned that lightmap resolution may be suboptimal.
- Physics hull creation failed for two converted entities: `unnamed_3_1306` and `unnamed_3_1308`.
- VRAD printed non-fatal assert messages while using the software Vulkan renderer. ResourceCompiler still exited with code 0 and wrote and checked the VPK.

## Porting changes

The original BSP was decompiled into 981 brushes and 505 entities. The VMF includes, among other changes, 114 configured lights, 8 added spawns for 20 players per team, and fixes for four thin `trigger_push` pads. Source1Import removed `func_areaportal`, `shadow_control`, and `water_lod_control`.

## Build environment and failure history

The build ran in a Windows VM with Steam installed at:

```text
C:\Program Files (x86)\Steam\steamapps\common\Counter-Strike Global Offensive
```

On this VM, `source1import.exe` and ResourceCompiler crashed when using Microsoft Basic Render Driver/WARP. The port compiled successfully through Mesa3D llvmpipe (Vulkan). Mesa was installed with Scoop; the compilers used process-local `PATH`, `VK_ICD_FILENAMES`, `VK_DRIVER_FILES`, and `-vulkan`. Do not set unnecessary global environment variables. Try a normal GPU renderer first on other PCs; software llvmpipe is slow.

Build `content/.../maps/fy_death_pool.vmap` with the add-on game root at `game/csgo`. The last build used these main options:

```text
-vulkan -threads 3 -fshallow -maxtextureres 256 -dxlevel 110 -unbufferedio
-noassert -world -bakelighting -lightmapMaxResolution 512 -lightmapDoWeld
-lightmapVRadQuality 1 -lightmapLocalCompile -phys -vis -nav -lightmapcpu
-retail -breakpad -nop4
```

Set `-i <SteamRoot>/content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap` and `-game <SteamRoot>/game/csgo`. Do not use an old `.work` log as the source of truth for future builds; check the current exit code and VPK output. Do not copy temporary VRAD data (`_vrad3`) into the repository.

## Test on another PC

Extract `dist/death_pool_port-runtime.zip` into the CS2 `game/csgo_addons/` directory. Start CS2 and run this in the console:

```text
map_workshop death_pool_port fy_death_pool
```

The command format is `map_workshop <addon> <map>`. Workshop Tools are not required to run the compiled add-on. Add `-condebug` to Steam Launch Options to save diagnostics; the log is at `<CS2>/game/csgo/console.log`.

A Linux test log showed the `-addon death_pool_port` argument, but the host loop reported `addons []`; a subsequent bare `map fy_death_pool` returned `invalid map name`. Use `map_workshop death_pool_port fy_death_pool` to load the local add-on map instead of relying on the bare `map` command. The original PowerShell ZIP also stored Windows backslashes as entry separators, which may not extract into directories on Linux. The archive has been rebuilt with standard `/` separators. Verify that the extracted file is exactly at `.../game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk`.