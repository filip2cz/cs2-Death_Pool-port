# Death Pool — CS2 port

Source map: [Death Pool on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537). The target add-on is named `death_pool_port`.

## Port status

The map has been converted and compiled for CS2.

- [Source VMF](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf) is the decompiled Source 1 map with porting changes.
- [Source VMAP](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap) is the current editable Source 2 Hammer map. Its prefab dependencies are in `maps/prefabs/fy_death_pool/`.
- [Runtime VPK](game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk) contains the compiled map and its map resources.
- [Compiled add-on assets](game/csgo_addons/death_pool_port/) include materials, models, sounds, and post-processing.

ResourceCompiler completed 90 files with no errors and created a 9.18 MB VPK. Compilation took 66 minutes; Vulkan ran through the Mesa llvmpipe software renderer on the build VM.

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
3. Start CS2 normally, open the developer console, and enter:

   ```text
   map_workshop death_pool_port fy_death_pool
   ```

The command format is `map_workshop <addon> <map>`. Enable the console in **Settings → Keyboard/Mouse → Toggle Console** if needed. Workshop Tools are not required to run the compiled add-on. To save console output, add `-condebug` to the Steam launch options; the log is written to `<CS2>/game/csgo/console.log`.

If the console reports `invalid map name`, verify that the VPK is at `game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk` and that you entered the full `map_workshop death_pool_port fy_death_pool` command.

## Open the source in Workshop Tools

To edit the map, open the `death_pool_port` add-on in CS2 Workshop Tools and load `maps/fy_death_pool.vmap` in Hammer. Recompile the VMAP after making changes, then update the runtime ZIP in `dist/`.