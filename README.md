# Death Pool — CS2 port

Source map: [Death Pool on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537). The target add-on is named `death_pool_port`; the map is `fy_death_pool`.

## Port status

The map has been converted and compiled for CS2. The user confirmed that its 3D scene now renders normally. A door model correction has been uploaded to the existing Unlisted Workshop item and needs an in-game retest.

- [Source VMF](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf) is the decompiled Source 1 map with porting changes.
- [Source VMAP](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap) is the current editable Source 2 Hammer map. Its prefab dependencies are in `maps/prefabs/fy_death_pool/`.
- The restroom door render source is `content/csgo_addons/death_pool_port/models/props_downtown/door_interior_112_01.smd`; its collision source is `door_interior_112_01_physics.smd`.
- [Runtime VPK](game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk) contains the compiled map and its map resources.
- [Compiled add-on assets](game/csgo_addons/death_pool_port/) include models, materials, sounds, and post-processing.

ResourceCompiler completed the map build with 90 compiled files and no errors. It created a 9,177,875-byte VPK. Compilation took 66 minutes on the VM using Mesa llvmpipe through Vulkan. The door-only model rebuild did not change the map VPK.

The door render SMD originally had height along X while its collision SMD had height along Z, leaving the visible door panel flat on the floor. All 2,484 render vertices and normals have been rotated into the collision mesh's axis basis. The corrected model has been compiled, packaged, and uploaded; the user has not yet confirmed the in-game result.

## Map changes

The original BSP was decompiled into 981 brushes and 505 entities. Porting changes include configuring 114 lights, adding 8 spawns for 20 players per team, and fixing 4 thin `trigger_push` pads.

## Known output limitations

- The compiler created no navigation areas: it found no walkable seeds, so the resulting `.nav` has 0 areas. Players can spawn, but bots have no navigation mesh.
- The map has no `toolslightmapres` volume. Lighting was baked, but the compiler warned that lightmap resolution may be suboptimal.
- Physics hull creation failed for two converted entities (`unnamed_3_1306` and `unnamed_3_1308`). The rest of the map compile completed successfully.

## Install and run in CS2

The portable runtime package is [dist/death_pool_port-runtime.zip](dist/death_pool_port-runtime.zip). It uses standard `/` path separators and can be extracted on Windows or Linux.

1. Find the CS2 install directory in your Steam library. A common Linux path is `~/.local/share/Steam/steamapps/common/Counter-Strike Global Offensive`; on Windows, it is usually `Steam\steamapps\common\Counter-Strike Global Offensive`. Your Steam library may be elsewhere.
2. Extract the ZIP into that install's `game/csgo_addons` directory. The map should end up at `.../game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk`.
3. Enable the developer console in **Settings → Keyboard/Mouse → Toggle Console**, then open it.

The local ZIP launch method is still unresolved. On the Linux test PC, `map fy_death_pool` returned `invalid map name`, and `map_workshop death_pool_port fy_death_pool` reported that the map was not installed. For a known launch path, subscribe to the Workshop item and run:

```text
map_workshop 3864593697 fy_death_pool
```

## Workshop item

The existing item is **3864593697**, [Death Pool (CS2 port)](https://steamcommunity.com/sharedfiles/filedetails/?id=3864593697). Its current visibility is **Unlisted**. The latest update was uploaded on 2026-12-27 at 20:42; the Workshop Manager reports 18.77 MB and 86 files.

Steam must be running and signed into the publishing account before using the portable uploader at `C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe`. Updates should keep the existing ID and pass Unlisted visibility explicitly:

```powershell
& 'C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe' upload --addon death_pool_port --id 3864593697 --visibility unlisted --changenote 'Fix door model orientation'
```

To test the latest update on another PC, let Steam finish updating the subscribed Workshop item, then start it from **Play → Workshop Maps** or use the console command above.

## Rendering and door status

The user confirmed normal rendering after the compiled `lighting/postprocessing/fy_death_pool/fy_death_pool.vpost_c` dependency was added to the runtime add-on. The current door correction changes only the render model; the map VPK did not need to be rebuilt. The updated Workshop item still needs an in-game check to confirm that the door now stands and swings correctly.

The Workshop Tools launcher's **Launch Tools** button crashes in this VM before the Asset Browser opens. The latest CS2 dump reports an access violation in Windows' `d3d10warp.dll` software renderer. The VM also cannot run the normal CS2 client, so it cannot validate the door in-game.

## Open the source in Workshop Tools

To edit the map, open the `death_pool_port` add-on in CS2 Workshop Tools and load `maps/fy_death_pool.vmap` in Hammer. Recompile the VMAP after map changes. For a model-only change, recompile that model, sync its compiled `.vmdl_c` into `game/csgo_addons/death_pool_port/`, rebuild the runtime ZIP, and update the existing Workshop item.