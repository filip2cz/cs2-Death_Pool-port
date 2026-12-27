# AGENTS.md — Death Pool for CS2

## Goal and names

This repository contains a port of the Death Pool map from the [CS:GO Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537) to CS2. The add-on is named `death_pool_port`; the map name is `fy_death_pool`.

## Project layout

- `content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap` — current editable Source 2 input. ResourceCompiler builds this file.
- `content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf` — decompiled and modified Source 1 VMF kept for reference. It is not a Source 2 map and ResourceCompiler cannot compile it directly.
- `content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/` — the six prefabs referenced by the VMAP; keep them when editing the map.
- `content/csgo_addons/death_pool_port/materials/`, `models/`, `sounds/`, `soundevents/`, and `lighting/postprocessing/` — source add-on assets.
- `game/csgo_addons/death_pool_port/` — compiled runtime add-on, including `addoninfo.txt`, compiled assets, and `maps/fy_death_pool.vpk`.
- `dist/death_pool_port-runtime.zip` — portable runtime package for another PC. The archive has a `death_pool_port` folder at its root and uses portable `/` path separators. Extract it into `<CS2>/game/csgo_addons/`. It contains 86 runtime files, including the map VPK and the manually compiled map post-processing dependency.
- `.work/` — local working files, original BSP, and diagnostics. Git ignores this directory; it is not needed for a normal build.

Edit source files under `content/`. Files under `game/` and the ZIP under `dist/` are build outputs; regenerate them after source changes.

## Documentation maintenance

After every project change, update **both this `AGENTS.md` and `README.md`** so they reflect the actual state. Include relevant changes to sources, build outputs, launch instructions, and known limitations. Do not describe planned or unverified work as complete.

## Build status

ResourceCompiler successfully built the map: **90 compiled, 0 failed, 0 skipped**. The resulting `fy_death_pool.vpk` is 9,177,875 bytes. Its MD5 (`1ba238a2eeb69055a58e6e0f94ac7e26`) matches the build log. The last build took 66:34, with VIS computation and lighting bake taking most of that time. The map now loads through its Workshop item on the user's other PC, but its 3D scene renders magenta and black.

The lighting prefab references `lighting/postprocessing/fy_death_pool/fy_death_pool.vpost`. The map build omitted the compiled `.vpost_c`, although the source `.vpost` exists. This resource was compiled separately and added to `game/csgo_addons/death_pool_port/lighting/postprocessing/fy_death_pool/fy_death_pool.vpost_c` and the runtime ZIP. The local add-on now contains 86 files / 18.77 MB before ZIP compression. This missing dependency is a confirmed packaging defect, but it is not confirmed as the cause of the magenta-and-black rendering; the `.vpost` source has an empty layer list.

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

The normal CS2 client cannot render on this VM: DirectX selected Microsoft Basic Render Driver and exited; a `-vulkan` launch using Mesa llvmpipe reported no display adapters. A headless CS2 server starts, but `-addon death_pool_port +map fy_death_pool` reports an invalid map with `addons []`. The headless `map_workshop` startup command did not produce a map load. Do not treat these VM attempts as a successful in-game test.

The Workshop Tools launcher's **Launch Tools** button also crashes before the Asset Browser opens. The latest CS2 minidump (`game/bin/win64/cs2_2026_1227_194541_0_accessviolation.mdmp`) reports exception `0xC0000005` with the faulting address in Windows `d3d10warp.dll`, the software Direct3D renderer. Treat this as a VM graphics failure, not a map-specific failure.

A portable CS2 Workshop Manager CLI v1.5.0 is installed outside the repository at `C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe`. Its release came from `Angel-foxxo/CS2-Workshop-Manager`; it talks to the running Steam client and does not need the CS2 renderer. Steam must be running and logged into the intended publishing account. `contents --addon death_pool_port` now reports 86 files / 18.77 MB, including the current `maps/fy_death_pool.vpk`; the packer excludes the temporary `_vrad3` outputs.

With explicit user approval, the map was uploaded on 2026-12-27: ID `3864593697`, title `Death Pool (CS2 port)`, initial size 18.64 MB. After the user signed in to Steam again, the 18.77 MB update uploaded successfully at 20:19. The CLI confirms the current visibility is `Unlisted`; the user chose to leave it Unlisted. The upload briefly changed visibility to `Private`, which was immediately corrected with `edit --id 3864593697 --visibility unlisted`. Tags are `[Cs2, Map, Custom]`. Link: `https://steamcommunity.com/sharedfiles/filedetails/?id=3864593697`. For future uploads, include `--visibility unlisted` explicitly, keep using this existing item ID, and preserve Unlisted visibility.

Build `content/.../maps/fy_death_pool.vmap` with the add-on game root at `game/csgo`. The last build used these main options:

```text
-vulkan -threads 3 -fshallow -maxtextureres 256 -dxlevel 110 -unbufferedio
-noassert -world -bakelighting -lightmapMaxResolution 512 -lightmapDoWeld
-lightmapVRadQuality 1 -lightmapLocalCompile -phys -vis -nav -lightmapcpu
-retail -breakpad -nop4
```

Set `-i <SteamRoot>/content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap` and `-game <SteamRoot>/game/csgo`. Do not use an old `.work` log as the source of truth for future builds; check the current exit code and VPK output. Do not copy temporary VRAD data (`_vrad3`) into the repository.

After compiling the map, compile the referenced post-processing source separately because the map build did not produce it:

```text
<SteamRoot>/game/bin/win64/resourcecompiler.exe -i <SteamRoot>/content/csgo_addons/death_pool_port/lighting/postprocessing/fy_death_pool/fy_death_pool.vpost -game <SteamRoot>/game/csgo -nop4
```

Copy the resulting `game/csgo_addons/death_pool_port/lighting/postprocessing/fy_death_pool/fy_death_pool.vpost_c` into the repository runtime add-on before rebuilding the ZIP and uploading.

## Test on another PC

Extract `dist/death_pool_port-runtime.zip` into the CS2 `game/csgo_addons/` directory and verify the resulting path `.../game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk`.

The local launch path is unresolved. On the Linux test PC, `map fy_death_pool` returned `invalid map name`; `map_workshop death_pool_port fy_death_pool` then reported that the map was not installed. Its console log showed `-addon death_pool_port` in the command line but `addons []` in the host loop. Do not claim that the local ZIP method works yet.

The Unlisted Workshop item is `3864593697`. Use `map_workshop 3864593697 fy_death_pool` or open its link, subscribe, and start it from the Workshop Maps menu. The user confirmed the prior version loads, but the 3D scene is magenta and black. The updated version now includes the compiled post-processing dependency and needs a fresh test. The local ZIP launch path remains unresolved.

The image is consistent with a material or texture resolution problem, but the current client log is needed to identify the exact failing resource. Ask the user to attach `<CS2>/game/csgo/console.log` after a fresh run with `-condebug`. If available, `mat_print_error_materials` run in the loaded map can list unresolved materials. Do not claim the separately compiled empty `.vpost` fixed the visual issue until the user retests it.

The original PowerShell ZIP stored Windows backslashes as entry separators, which may not extract into directories on Linux. It has been rebuilt with standard `/` separators and validated to contain the map VPK. Add `-condebug` to Steam Launch Options to save diagnostics; the log is at `<CS2>/game/csgo/console.log`.
