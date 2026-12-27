# Death Pool — CS2 port

Source map: [Death Pool on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537). The target add-on is named `death_pool_port`.

## Port status

The map has been converted and compiled for CS2.

- [Source VMF](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf) is the decompiled Source 1 map with porting changes.
- [Source VMAP](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap) is the current editable Source 2 Hammer map. Its prefab dependencies are in `maps/prefabs/fy_death_pool/`.
- [Runtime VPK](game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk) contains the compiled map and its map resources.
- [Compiled add-on assets](game/csgo_addons/death_pool_port/) include materials, models, sounds, and post-processing.

ResourceCompiler completed 90 files with no errors and created a 9.18 MB VPK. Compilation took 66 minutes; Vulkan ran through the Mesa llvmpipe software renderer on the build VM.

The map has loaded successfully from its Workshop item on another PC. The user-reported in-game screenshots showed the entire 3D scene in magenta and black. A missing compiled post-processing dependency has since been added and uploaded; the rendering still needs to be retested.

## Map changes

The original BSP was decompiled into 981 brushes and 505 entities. Porting changes include configuring 114 lights, adding 8 spawns for 20 players per team, and fixing 4 thin `trigger_push` pads.

## Known output limitations

- The compiler created no navigation areas: it found no walkable seeds, so the resulting `.nav` has 0 areas. Players can spawn, but bots have no navigation mesh.
- The map has no `toolslightmapres` volume. Lighting was baked, but the compiler warned that lightmap resolution may be suboptimal.
- Physics hull creation failed for two converted entities (`unnamed_3_1306` and `unnamed_3_1308`). The rest of the compile completed successfully.

## Install and run in CS2

The finished runtime add-on is in the [ZIP package](dist/death_pool_port-runtime.zip). It uses portable `/` path separators and can be extracted on Windows or Linux.

1. Find the CS2 install directory in your Steam library. A common Linux path is `~/.local/share/Steam/steamapps/common/Counter-Strike Global Offensive`; on Windows, it is usually `Steam\steamapps\common\Counter-Strike Global Offensive`. Your Steam library may be elsewhere.
2. Extract the ZIP into the `game/csgo_addons` directory inside that install directory. The map file should end up at a path like `.../Counter-Strike Global Offensive/game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk`.
3. Enable the developer console in **Settings → Keyboard/Mouse → Toggle Console**, then open it.

The local ZIP launch has not been confirmed yet. On the Linux test PC, `map fy_death_pool` returned `invalid map name`, and `map_workshop death_pool_port fy_death_pool` reported that the map was not installed. The VPK path was checked in the package, but CS2 did not mount the local add-on.

```text
map_workshop 3864593697 fy_death_pool
```

### Workshop item and VM upload workaround

The CS2 Workshop Tools launcher's **Launch Tools** button currently crashes in this VM before the Asset Browser opens. The latest CS2 dump reports an access violation in Windows' `d3d10warp.dll` software renderer. This is a VM graphics limitation; the map VPK itself is present and matches the compiled build.

A portable, GUI-free workaround is installed outside this repository at `C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe`. It uses the running Steam client, so Steam must be open and signed into the account that owns the item. The initial upload contained 85 files (18.64 MB); the current local package contains 86 files (18.77 MB), including `maps/fy_death_pool.vpk`.

The map was uploaded on 2026-12-27. Steam Workshop ID: **3864593697** — [Death Pool (CS2 port)](https://steamcommunity.com/sharedfiles/filedetails/?id=3864593697). The current uploaded version is 18.77 MB and the CLI confirms **Unlisted** visibility. The user chose to leave it Unlisted.

```powershell
& 'C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe' upload --addon death_pool_port --id 3864593697 --visibility unlisted --changenote 'Map update'
```

The command above updates the existing Workshop item after a future rebuild. To test it on another PC, open the item link, subscribe, and start it from **Play → Workshop Maps**.

### Pink-and-black rendering diagnosis

The map's lighting prefab references `lighting/postprocessing/fy_death_pool/fy_death_pool.vpost`, but the original map build did not produce the compiled `.vpost_c` resource. I compiled that resource separately and added it to the runtime add-on and ZIP. The local package now contains 86 files (18.77 MB before ZIP compression).

The screenshots' magenta-and-black rendering is consistent with unresolved materials or textures, but the missing post-processing resource is only a confirmed packaging defect, not yet a confirmed cause of the color issue. After the user signed in to Steam again, the update uploaded successfully. The item briefly showed Private after upload; it was set back to Unlisted, and the CLI confirms the current 18.77 MB version is Unlisted.

To identify the remaining runtime error, restart CS2 so Steam can download the latest Workshop version, then load the map again. If it is still magenta and black, attach the current `<CS2>/game/csgo/console.log` after enabling `-condebug` in Steam launch options. If the in-game console accepts it, run `mat_print_error_materials` while the map is open and include its output.

## Open the source in Workshop Tools

To edit the map, open the `death_pool_port` add-on in CS2 Workshop Tools and load `maps/fy_death_pool.vmap` in Hammer. Recompile the VMAP after making changes, then update the runtime ZIP in `dist/`.
