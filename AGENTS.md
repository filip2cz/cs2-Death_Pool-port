# AGENTS.md — Death Pool for CS2

## Goal and names

This repository contains a port of the Death Pool map from the [CS:GO Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537) to CS2. The add-on is `death_pool_port`; the map is `fy_death_pool`.

## Project layout

- `content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap` — current editable Source 2 input. ResourceCompiler builds this file.
- `content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf` — decompiled and modified Source 1 VMF kept for reference. It is not a Source 2 map and ResourceCompiler cannot compile it directly.
- `content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/` — the six prefabs referenced by the VMAP; keep them when editing the map.
- `content/csgo_addons/death_pool_port/models/props_downtown/door_interior_112_01.smd` — render source for the restroom door. Its companion `door_interior_112_01_physics.smd` supplies the collision mesh.
- `content/csgo_addons/death_pool_port/materials/`, `models/`, `sounds/`, `soundevents/`, and `lighting/postprocessing/` — source add-on assets.
- `game/csgo_addons/death_pool_port/` — compiled runtime add-on, including `addoninfo.txt`, compiled assets, and `maps/fy_death_pool.vpk`.
- `dist/death_pool_port-runtime.zip` — portable runtime package for another PC. The archive has a `death_pool_port` folder at its root and uses portable `/` path separators. Extract it into `<CS2>/game/csgo_addons/`. It contains 86 runtime files, including the map VPK, compiled door model, and manually compiled map post-processing dependency.
- `.work/` — ignored local working files, original source backup, build logs, and diagnostics. It is not needed for a normal build.

Edit source files under `content/`. Files under `game/` and the ZIP under `dist/` are build outputs; regenerate them after source changes.

## Documentation maintenance

After every project change, update **both this `AGENTS.md` and `README.md`** so they reflect the actual state. Include relevant changes to sources, build outputs, launch instructions, and known limitations. Do not describe planned or unverified work as complete.

## Build status

ResourceCompiler built the map with **90 compiled, 0 failed, 0 skipped**. `fy_death_pool.vpk` is 9,177,875 bytes; its MD5 is `1ba238a2eeb69055a58e6e0f94ac7e26`. The build took 66:34, mostly VIS and lighting bake. The user confirmed that the Workshop version now renders normally after the compiled post-processing dependency was added.

A later in-game walk-through found restroom door panels flat on the floor. The render SMD bounds had height along X (`0.24` to `111.371`) while the physics SMD had height along Z (`0.24` to `111.371`). The render mesh was rotated with positions `(x,y,z) -> (-z,y,x)` and normals `(-nz,ny,nx)` for all 2,484 vertices. The door model compiled successfully, its `.vmdl_c` is 19,757 bytes, and the corrected runtime package was uploaded to the existing Unlisted Workshop item at 20:42 on 2026-12-27. The user still needs to verify the door in-game.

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

The Workshop item is ID `3864593697`, title `Death Pool (CS2 port)`, tags `[Cs2, Map, Custom]`, and visibility **Unlisted**. The initial upload was 18.64 MB. The map and post-processing update was uploaded at 20:19, and the door model update was uploaded at 20:42 on 2026-12-27. The CLI `list` command confirmed the latest item as Unlisted at 18.77 MB. A previous update briefly changed visibility to Private; it was corrected immediately. Always include `--visibility unlisted`, keep using item ID `3864593697`, and verify with `list` after uploads.

```powershell
& 'C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe' upload --addon death_pool_port --id 3864593697 --visibility unlisted --changenote 'Fix door model orientation'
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

The model-only fix does not require baking the map again. Copy the edited render SMD from the repository into the matching Steam `content/csgo_addons/death_pool_port/models/props_downtown/` folder, then compile its `.vmdl`:

```powershell
$mesa='C:\Users\admin\scoop\apps\mesa3d\current\x64'
$env:PATH="$mesa;$env:PATH"
$env:VK_ICD_FILENAMES="$mesa\lvp_icd.x86_64.json"
$env:VK_DRIVER_FILES="$mesa\lvp_icd.x86_64.json"
& '<SteamRoot>\game\bin\win64\resourcecompiler.exe' -vulkan -threads 3 -f -i '<SteamRoot>\content\csgo_addons\death_pool_port\models\props_downtown\door_interior_112_01.vmdl' -game '<SteamRoot>\game\csgo' -nop4
```

Copy the resulting `game/csgo_addons/death_pool_port/models/props_downtown/door_interior_112_01.vmdl_c` into the repository runtime add-on. Rebuild `dist/death_pool_port-runtime.zip` with `/` separators and update item `3864593697` using `--visibility unlisted`.

## Test on another PC

Extract `dist/death_pool_port-runtime.zip` into the CS2 `game/csgo_addons/` directory and verify `.../game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk` exists.

The local ZIP launch path remains unresolved. On the Linux test PC, `map fy_death_pool` returned `invalid map name`; `map_workshop death_pool_port fy_death_pool` then reported that the map was not installed. Do not claim that the local ZIP method works yet.

The Unlisted Workshop item is `3864593697`. Use `map_workshop 3864593697 fy_death_pool` or open its link, subscribe, and start it from the Workshop Maps menu. The user confirmed that the latest tested version renders correctly. The door orientation correction has been uploaded, but its in-game result is not yet confirmed. Refresh the subscribed Workshop item before testing the door.

The ZIP uses standard `/` separators and contains the map VPK. Add `-condebug` to Steam Launch Options to save diagnostics; the log is at `<CS2>/game/csgo/console.log`.