# AGENTS.md — Death Pool for CS2

## Goal and names

This repository contains a port of the Death Pool map from the [CS:GO Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537) to CS2. The add-on is `death_pool_port`; the map is `fy_death_pool`.

## Project layout

- `content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap` — current editable Source 2 input. ResourceCompiler builds this file.
- `content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf` — decompiled and modified Source 1 VMF kept for reference. It is not a Source 2 map and ResourceCompiler cannot compile it directly.
- `content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/` — the six prefabs referenced by the VMAP; keep them when editing the map.
- `content/csgo_addons/death_pool_port/models/props_downtown/door_interior_112_01.vmdl` — shared by all eight rotating doors. It imports the render source `door_interior_112_01.smd` and the collision source `door_interior_112_01_physics.smd`. The matching frame is `door_metal_112.vmdl`.
- `content/csgo_addons/death_pool_port/materials/`, `models/`, `sounds/`, `soundevents/`, and `lighting/postprocessing/` — source add-on assets.
- `game/csgo_addons/death_pool_port/` — compiled runtime add-on, including `addoninfo.txt`, compiled assets, and `maps/fy_death_pool.vpk`.
- `dist/death_pool_port-runtime.zip` — portable runtime package for another PC. The archive has a `death_pool_port` folder at its root and uses portable `/` path separators. Extract it into `<CS2>/game/csgo_addons/`. It contains 86 runtime files, including the map VPK, compiled door model, and manually compiled map post-processing dependency.
- `.work/` — ignored local working files, original source backup, build logs, and diagnostics. It is not needed for a normal build.

Edit source files under `content/`. Files under `game/` and the ZIP under `dist/` are build outputs; regenerate them after source changes.

## Documentation maintenance

After every project change, update **both this `AGENTS.md` and `README.md`** so they reflect the actual state. Include relevant changes to sources, build outputs, launch instructions, and known limitations. Do not describe planned or unverified work as complete.

## Build status

ResourceCompiler built the map with **90 compiled, 0 failed, 0 skipped**. `fy_death_pool.vpk` is 9,177,875 bytes; its MD5 is `1ba238a2eeb69055a58e6e0f94ac7e26`. The build took 66:34, mostly VIS and lighting bake. The user confirmed that the Workshop version now renders normally after the compiled post-processing dependency was added.

The user confirmed that the 20:42 update made the door panels stand upright. The user then reported that closed doors were rotated 90° clockwise, so one open position covered the doorway and the other went into the wall. The 21:00 update realigns both meshes. ResourceCompiler reported **1 compiled, 0 failed, 0 skipped** for the model. The latest `.vmdl_c` is 19,598 bytes. The in-game swing and collision check is still outstanding.

The map lighting prefab references `lighting/postprocessing/fy_death_pool/fy_death_pool.vpost`. The map build omitted the compiled `.vpost_c`, so that source was compiled separately and added to the runtime add-on and ZIP. The user then confirmed normal rendering. The source `.vpost` has an empty layer list.

### Build warnings and limitations

- The generated `.nav` has 0 areas because the compiler found no walkable seeds. Players can spawn, but bots have no navigation mesh.
- The map has no `toolslightmapres` volume. Lighting was baked, but the compiler warned that lightmap resolution may be suboptimal.
- Physics hull creation failed for two converted entities: `unnamed_3_1306` and `unnamed_3_1308`.
- VRAD printed non-fatal assert messages while using the software Vulkan renderer. ResourceCompiler exited with code 0 and wrote and checked the VPK.

## Porting changes

The original BSP was decompiled into 981 brushes and 505 entities. The VMF includes 114 configured lights, 8 added spawns for 20 players per team, and fixes for four thin `trigger_push` pads. Source1Import removed `func_areaportal`, `shadow_control`, and `water_lod_control`.

## Build environment and failure history

The build ran in a Windows VM with Steam installed at:

```text
C:\Program Files (x86)\Steam\steamapps\common\Counter-Strike Global Offensive
```

On this VM, `source1import.exe` and ResourceCompiler crashed using Microsoft Basic Render Driver/WARP. The map compiled through Mesa3D llvmpipe (Vulkan). Mesa was installed with Scoop; compilers used process-local `PATH`, `VK_ICD_FILENAMES`, `VK_DRIVER_FILES`, and `-vulkan`. Do not set unnecessary global environment variables. Try a normal GPU renderer first on other PCs; software llvmpipe is slow.

The normal CS2 client cannot render on this VM: DirectX selected Microsoft Basic Render Driver and exited; a `-vulkan` launch using Mesa llvmpipe reported no display adapters. A headless CS2 server starts, but `-addon death_pool_port +map fy_death_pool` reports an invalid map with `addons []`. The headless `map_workshop` startup command did not produce a map load. Do not treat these VM attempts as a successful in-game test.

The Workshop Tools launcher's **Launch Tools** button crashes before the Asset Browser opens. The latest CS2 minidump (`game/bin/win64/cs2_2026_1227_194541_0_accessviolation.mdmp`) reports exception `0xC0000005` with the faulting address in Windows `d3d10warp.dll`. Treat this as a VM graphics failure, not a map-specific failure.

A portable CS2 Workshop Manager CLI v1.5.0 is installed outside the repository at `C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe`. It talks to the running Steam client and does not need the CS2 renderer. Steam must be running and logged into the intended publishing account. `contents --addon death_pool_port` reports 86 files / 18.77 MB, including the current `maps/fy_death_pool.vpk` and door model; temporary `_vrad3` outputs are excluded.

The [Workshop item](https://steamcommunity.com/sharedfiles/filedetails/?id=3864593697) is ID `3864593697`, title `Death Pool (CS2 port)`, tags `[Cs2, Map, Custom]`, and visibility **Unlisted**. On 2026-12-27 the post-processing fix was published at 20:19 CET, the upright door at 20:42 and the frame alignment at 21:00. Steam logged successful upload of manifest `6642531044983931463`. The CLI `list` command confirmed Unlisted visibility and 18.77 MB. A previous update briefly changed visibility to Private. Always include `--visibility unlisted`, keep using item ID `3864593697`, and verify with `list` after uploads.

```powershell
& 'C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe' upload --addon death_pool_port --id 3864593697 --visibility unlisted --changenote 'Align doors and collision meshes with their frames'
```

### Map build

Build `content/.../maps/fy_death_pool.vmap` with the add-on game root at `game/csgo`. The last full map build used these main options:

```text
-vulkan -threads 3 -fshallow -maxtextureres 256 -dxlevel 110 -unbufferedio
-noassert -world -bakelighting -lightmapMaxResolution 512 -lightmapDoWeld
-lightmapVRadQuality 1 -lightmapLocalCompile -phys -vis -nav -lightmapcpu
-retail -breakpad -nop4
```

Set `-i <SteamRoot>/content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap` and `-game <SteamRoot>/game/csgo`. Check the current exit code and VPK output; do not use an old `.work` log as the source of truth. Do not copy temporary VRAD data (`_vrad3`) into the repository.

After compiling the map, compile the referenced post-processing source separately because the map build did not produce it:

```text
<SteamRoot>/game/bin/win64/resourcecompiler.exe -i <SteamRoot>/content/csgo_addons/death_pool_port/lighting/postprocessing/fy_death_pool/fy_death_pool.vpost -game <SteamRoot>/game/csgo -nop4
```

Copy the resulting `game/csgo_addons/death_pool_port/lighting/postprocessing/fy_death_pool/fy_death_pool.vpost_c` into the repository runtime add-on before rebuilding the ZIP and uploading.

### Door model build

The environment prefab pairs each `prop_door_rotating` with a static frame at the same XY and yaw. The door origin is one unit above the frame origin. All eight use `spawnpos 0`, `distance 90` and `opendir 0`. Use `dmxconvert.exe -i <prefab.vmap> -o <scratch.kv2> -oe keyvalues2 -of vmap -nop4` to inspect the prefab without overwriting it.

The first correction mapped render positions and normals from `(x,y,z)` to `(-z,y,x)` to put height on Z. The subsequent yaw correction mapped both meshes from `(x,y,z)` to `(-y,x,z)` around the hinge, including normals. These rotations are already in the SMD files. Setting only ModelDoc's render `import_rotation` had no effect on the compiled render bounds here. Keep the physics `offset_angles` at zero.

At full scale the upright panel extended slightly beyond the latch side and lintel. Both VMDL `import_scale` values are now `0.99`. The compiled panel spans local Y from 0.764 to 54.712 and reaches Z 110.257 relative to the hinge. In frame coordinates the top is at Z 111.257, just under the lintel at 111.437. The frame opens along +Y. Inspect the render and physics bounds with `resourceinfo.exe -i <door.vmdl_c> -all` after a rebuild.

For door-only changes, copy both SMD files and the VMDL into the matching Steam `content/csgo_addons/death_pool_port/models/props_downtown/` folder. Compile the model independently of the map bake.

```powershell
$mesa='C:\Users\admin\scoop\apps\mesa3d\current\x64'
$env:PATH="$mesa;$env:PATH"
$env:VK_ICD_FILENAMES="$mesa\lvp_icd.x86_64.json"
$env:VK_DRIVER_FILES="$mesa\lvp_icd.x86_64.json"
& '<SteamRoot>\game\bin\win64\resourcecompiler.exe' -vulkan -threads 3 -fshallow -i '<SteamRoot>\content\csgo_addons\death_pool_port\models\props_downtown\door_interior_112_01.vmdl' -game '<SteamRoot>\game\csgo' -nop4 -noassert
```

Copy the resulting `game/csgo_addons/death_pool_port/models/props_downtown/door_interior_112_01.vmdl_c` into the repository runtime add-on. Rebuild `dist/death_pool_port-runtime.zip` with `/` separators and update item `3864593697` using `--visibility unlisted`.

The 21:00 Workshop upload changed only the compiled door model relative to 20:42. The repository runtime and ZIP also picked up the previously published `materials/models/props_downtown/door01.vmat_c` so their 86 files match the Workshop payload. The inner map VPK is unchanged. For the Linux download check in README, use the SHA-256 of `game/csgo_addons/vpks/3864593697/3864593697_000.vpk` after packing. Refresh that hash and the Steam manifest ID after each upload.

## Test on another PC

Extract `dist/death_pool_port-runtime.zip` into the CS2 `game/csgo_addons/` directory and verify `.../game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk` exists.

The local ZIP launch path remains unresolved. On the Linux test PC, `map fy_death_pool` returned `invalid map name`; `map_workshop death_pool_port fy_death_pool` then reported that the map was not installed. Do not claim that the local ZIP method works yet.

For the confirmed launch path, subscribe to item `3864593697`, wait for Steam to finish downloading and start it from Workshop Maps or use `map_workshop 3864593697 fy_death_pool`. Check the installed version using README. Verify that a closed door fills the frame and blocks passage. Open it from each side, closing it between attempts, and check that players can pass. The VM cannot confirm in-game movement.

The ZIP uses standard `/` separators and contains the map VPK. Add `-condebug` to Steam Launch Options to save diagnostics; the log is at `<CS2>/game/csgo/console.log`.
