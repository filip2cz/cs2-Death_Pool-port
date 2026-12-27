# Death Pool — CS2 port

Source map: [Death Pool on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537). The target add-on is named `death_pool_port`; the map is `fy_death_pool`.

## Port status

The Workshop map loads and renders normally in CS2. The latest update aligns all eight rotating doors and their collision meshes with the frames. Door movement still needs an in-game check.

- [Source VMF](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf) is the decompiled Source 1 map with porting changes.
- [Source VMAP](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap) is the current editable Source 2 Hammer map. Its prefab dependencies are in `maps/prefabs/fy_death_pool/`.
- The [shared door model](content/csgo_addons/death_pool_port/models/props_downtown/door_interior_112_01.vmdl) imports separate render and collision meshes from the two adjacent SMD files.
- [Runtime VPK](game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk) contains the compiled map and its map resources.
- [Compiled add-on assets](game/csgo_addons/death_pool_port/) include models, materials, sounds, and post-processing.

ResourceCompiler completed the map build with 90 compiled files and no errors. It created a 9,177,875-byte VPK. Compilation took 66 minutes on the VM using Mesa llvmpipe through Vulkan. The door-only model rebuild did not change the map VPK.

## Map changes

The original BSP was decompiled into 981 brushes and 505 entities. Porting changes include configuring 114 lights, adding 8 spawns for 20 players per team, and fixing 4 thin `trigger_push` pads.

## Known output limitations

- The compiler created no navigation areas: it found no walkable seeds, so the resulting `.nav` has 0 areas. Players can spawn, but bots have no navigation mesh.
- The map has no `toolslightmapres` volume. Lighting was baked, but the compiler warned that lightmap resolution may be suboptimal.
- Physics hull creation failed for two converted entities (`unnamed_3_1306` and `unnamed_3_1308`). The rest of the map compile completed successfully.

## Install and run in CS2

### Steam Workshop

1. Subscribe to [Death Pool (CS2 port)](https://steamcommunity.com/sharedfiles/filedetails/?id=3864593697). The item is **Unlisted**, so use this direct link.
2. Let Steam finish downloading the Workshop content. Restart CS2 if it was open during the update.
3. Choose **Play → Workshop Maps → Death Pool**, or run this in the CS2 console.

```text
map_workshop 3864593697 fy_death_pool
```

The door alignment update was published on 2026-12-27 at 21:00 CET. Its Steam manifest is `6642531044983931463`. Both door updates show 18.77 MB in Steam. On Linux, you can identify the new download by running this command from the Steam library that contains CS2.

```bash
sha256sum steamapps/workshop/content/730/3864593697/3864593697_000.vpk
```

The expected SHA-256 is `b8e94cc086e76f208551f6d0fe5c02a17de5e91283e0d912dcd3529af7206a21`. If Steam still has the previous version, close CS2, unsubscribe, restart Steam and subscribe again.

### Local ZIP

The portable runtime package is [dist/death_pool_port-runtime.zip](dist/death_pool_port-runtime.zip). It uses standard `/` path separators and can be extracted on Windows or Linux.

1. Find the CS2 install directory in your Steam library. A common Linux path is `~/.local/share/Steam/steamapps/common/Counter-Strike Global Offensive`; on Windows, it is usually `Steam\steamapps\common\Counter-Strike Global Offensive`. Your Steam library may be elsewhere.
2. Extract the ZIP into that install's `game/csgo_addons` directory. The map should end up at `.../game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk`.
3. Enable the developer console in **Settings → Keyboard/Mouse → Toggle Console**, then open it.

The local ZIP launch method is still unresolved. On the Linux test PC, `map fy_death_pool` returned `invalid map name`, and `map_workshop death_pool_port fy_death_pool` reported that the map was not installed. The Workshop steps above worked on that PC.

## Publishing updates

Steam must be running and signed into the publishing account before using the portable uploader at `C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe`. Updates should keep the existing ID and pass Unlisted visibility explicitly:

```powershell
& 'C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe' upload --addon death_pool_port --id 3864593697 --visibility unlisted --changenote 'Align doors and collision meshes with their frames'
```

The published package and the local ZIP each contain 86 add-on files. Only the compiled door model changed between the two Workshop releases.

## Rendering and door status

The user confirmed normal rendering after the compiled `lighting/postprocessing/fy_death_pool/fy_death_pool.vpost_c` dependency was added to the runtime add-on.

The first door fix made the panels stand upright, but closed doors pointed 90° away from their frames. The new model rotates the visible panel and collision mesh 90° counterclockwise about the vertical hinge axis as viewed from above. Both meshes use 99% scale to clear the latch side and top of the frame. The map still allows a 90° swing in either direction.

To check the update, approach a closed restroom door. It should fill the frame and block passage. Open it from each side, closing it between attempts. The opening should be clear in both cases.

The Workshop Tools launcher's **Launch Tools** button crashes in this VM before the Asset Browser opens. The latest CS2 dump reports an access violation in Windows' `d3d10warp.dll` software renderer. The VM also cannot run the normal CS2 client, so it cannot validate the door in-game.

## Open the source in Workshop Tools

To edit the map, open the `death_pool_port` add-on in CS2 Workshop Tools and load `maps/fy_death_pool.vmap` in Hammer. Recompile the VMAP after map changes. For a model-only change, recompile that model, sync its compiled `.vmdl_c` into `game/csgo_addons/death_pool_port/`, rebuild the runtime ZIP, and update the existing Workshop item.
