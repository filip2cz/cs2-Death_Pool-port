# Death Pool — CS2 port

The original [Death Pool for CS:GO](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537) is available as an [Unlisted CS2 port](https://steamcommunity.com/sharedfiles/filedetails/?id=3864593697). The add-on is `death_pool_port` and the map is `fy_death_pool`.

## Port status

Players have confirmed that the Workshop map loads, the global rendering issue is fixed and the restroom doors work. Swimming and surfacing worked before the water changes. The new water visuals still need an in-game check.

- [Source VMF](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf) is the decompiled Source 1 map with porting changes.
- [Source VMAP](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap) is the current editable Source 2 Hammer map. Its prefab dependencies are in `maps/prefabs/fy_death_pool/`.
- The [shared door model](content/csgo_addons/death_pool_port/models/props_downtown/door_interior_112_01.vmdl) imports separate render and collision meshes from the two adjacent SMD files.
- The [pool material](content/csgo_addons/death_pool_port/materials/death_pool/pool_water.vmat) uses a pair of height and normal textures for ripples. The [underwater profile](content/csgo_addons/death_pool_port/lighting/postprocessing/fy_death_pool/underwater.vpost) applies a cool tint within the water volumes.
- [Runtime VPK](game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk) contains the compiled map and its map resources.
- [Compiled add-on assets](game/csgo_addons/death_pool_port/) include models, materials, sounds, and post-processing.

ResourceCompiler reported 92 compiled, 0 failed and 1 skipped. It wrote and checked a 7,937,504-byte map VPK. This build took 78 minutes and 12 seconds on the VM using Mesa llvmpipe through Vulkan.

## Map changes

The original BSP was decompiled into 981 brushes and 505 entities. Porting changes include configuring 114 lights, adding 8 spawns for 20 players per team, and fixing 4 thin `trigger_push` pads.

The water update keeps all six swimming volumes. Only the main pool and the two side shafts have visible surfaces. The material renders from both sides with a gentler depth tint. The visibility calculation now ignores water meshes so the hall and the connecting tunnels can remain visible underwater.

The compiled visibility data now allows all 420 sampled views from the main pool to the hall, up from 105. It also allows all 36 sampled views through the tunnels into the basin, up from zero. These checks cover what the engine can draw. They cannot confirm how the water looks in CS2.

## Known output limitations

- The compiler found no walkable seeds. Players can spawn, but bots have no navigation mesh.
- The map has no `toolslightmapres` volume. Lighting was baked, but the compiler warned that lightmap resolution may be suboptimal.
- The compiler warned about a hull on the upper pool volume (`unnamed_3_1306`). All six main water hulls match the previous build. Removing the hidden tunnel surfaces also removed thin extra hulls at both tunnel ceilings. Swimming through both passages still needs a playtest.

## Install and run in CS2

### Steam Workshop

1. Subscribe to [Death Pool (CS2 port)](https://steamcommunity.com/sharedfiles/filedetails/?id=3864593697). The item is **Unlisted**, so use this direct link.
2. Let Steam finish downloading the Workshop content. Restart CS2 if it was open during the update.
3. Choose **Play → Workshop Maps → Death Pool**, or run this in the CS2 console.

```text
map_workshop 3864593697 fy_death_pool
```

The water update was published on 2026-12-27 at 22:46 CET. Steam reports 17.81 MB and manifest `4074303028684429979`. On Linux, run this command from the Steam library containing CS2 to verify the downloaded Workshop package.

```bash
sha256sum steamapps/workshop/content/730/3864593697/3864593697_000.vpk
```

The expected SHA-256 of `3864593697_000.vpk` is `8a4bdea5d96b1f071a12d8a01c8ef8ef3e195b87dfbf37f2e220a62e5706f1c7`. If Steam still has the previous version, close CS2, unsubscribe, restart Steam and subscribe again.

### Local ZIP

The portable runtime package is [dist/death_pool_port-runtime.zip](dist/death_pool_port-runtime.zip). It uses standard `/` path separators and can be extracted on Windows or Linux.

1. Find the CS2 install directory in your Steam library. A common Linux path is `~/.local/share/Steam/steamapps/common/Counter-Strike Global Offensive`; on Windows, it is usually `Steam\steamapps\common\Counter-Strike Global Offensive`. Your Steam library may be elsewhere.
2. Extract the ZIP into that install's `game/csgo_addons` directory. The map should end up at `.../game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk`.
3. Enable the developer console in **Settings → Keyboard/Mouse → Toggle Console**, then open it.

The local ZIP launch method is still unresolved. On the Linux test PC, `map fy_death_pool` returned `invalid map name`, and `map_workshop death_pool_port fy_death_pool` reported that the map was not installed. The Workshop steps above worked on that PC.

## Publishing updates

Steam must be running and signed into the publishing account before using the portable uploader at `C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe`. Keep the existing ID, set Unlisted visibility explicitly and use a change note describing the update.

```powershell
& 'C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe' upload --addon death_pool_port --id 3864593697 --visibility unlisted --changenote 'Update pool surfaces and underwater visibility'
```

The Workshop package, repository runtime and ZIP contain the same 92 files. Their paths, sizes and SHA-256 hashes were checked after publishing. The ZIP is 13,626,747 bytes.

## Rendering and in-game checks

The user confirmed normal rendering after the compiled `lighting/postprocessing/fy_death_pool/fy_death_pool.vpost_c` dependency was added to the runtime add-on.

The confirmed door fix rotates the visible panel and collision mesh 90° counterclockwise about the vertical hinge axis as viewed from above. Both meshes use 99% scale to clear the latch side and top of the frame. The map still allows a 90° swing in either direction.

To check the water update, stand near the pool ladder and look across the surface for dark patches. Dive below the shallow ledge, then look up at the ceiling and diving boards. Swim through both tunnels and look back into the pool. Check for any patches of sky inside the building. The underwater tint should clear as you surface in each shaft and in the main pool.

The Workshop Tools launcher's **Launch Tools** button crashes in this VM before the Asset Browser opens. The CS2 dump reports an access violation in Windows' `d3d10warp.dll` software renderer. The normal CS2 client also fails to start here. Visual checks require another PC.

## Open the source in Workshop Tools

To edit the map, open the `death_pool_port` add-on in CS2 Workshop Tools and load `maps/fy_death_pool.vmap` in Hammer. Recompile the VMAP after map changes. For a model-only change, recompile the model independently. Follow the [build notes](AGENTS.md#map-build) to include the water material, its textures and both post-processing profiles before rebuilding the ZIP and updating the existing Workshop item.
