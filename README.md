# Death Pool — CS2 port

Play [Death Pool for CS2 on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3864593697). This is a port of the [original CS:GO map](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537). The add-on is `death_pool_port` and the map is `fy_death_pool`.

## Port status

The latest update adds CS2's wooden door sounds to all eight rotating doors. Players have confirmed that the Workshop map loads and the rendering, door alignment, water and diving boards work. A local CS2 dedicated server running Casual filled both teams automatically and accepted manual bot additions. See [Casual with bots](#casual-with-bots).

- [Source VMF](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf) is the decompiled Source 1 map with porting changes.
- [Source VMAP](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap) is the current editable Source 2 Hammer map. Its prefab dependencies are in `maps/prefabs/fy_death_pool/`.
- The [navigation prefab](content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/fy_death_pool_nav_prefab.vmap) contains the walkable seeds. The [gameplay prefab](content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/fy_death_pool_gameplay.vmap) contains the team spawns and diving board triggers.
- The [shared door model](content/csgo_addons/death_pool_port/models/props_downtown/door_interior_112_01.vmdl) imports separate render and collision meshes from the two adjacent SMD files.
- The [environment prefab](content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/fy_death_pool_environment_prefab.vmap) assigns the built-in movement, fully open and fully closed sounds to each door. No extra audio download is needed.
- The [pool material](content/csgo_addons/death_pool_port/materials/death_pool/pool_water.vmat) uses a pair of height and normal textures for ripples. The [underwater profile](content/csgo_addons/death_pool_port/lighting/postprocessing/fy_death_pool/underwater.vpost) applies a cool tint within the water volumes.
- [Runtime VPK](game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk) contains the compiled map and its map resources.
- [Compiled add-on assets](game/csgo_addons/death_pool_port/) include models, materials, sounds, and post-processing.

The incremental door sound build took 52.8 seconds. ResourceCompiler reported 33 compiled, 0 failed and 1 skipped. It wrote and checked an 8,267,246-byte map VPK. The spawn positions, navigation mesh, diving boards, lighting, visibility and world geometry are unchanged.

## Map changes

The original BSP was decompiled into 981 brushes and 505 entities. Porting changes include configuring 114 lights and tuning the four `trigger_push` entities that control the 16 boards.

Each board uses the same horizontal push along its own axis. Walk or run straight out onto the board without pressing Jump. The four highest boards should carry you to the middle-level roofs near the semi-automatic sniper rifles. Normal fall damage still applies. Jumping or steering in midair can change where you land.

On a local Casual server, bots reached the intended roof at full health in all 92 upper-board trials. The other 12 boards also launched bots forward. The user confirmed the diving board fix in game.

Each team has 20 distinct starts, ten on each spawn floor. All starts now sit one unit above the floor, leaving enough room for a standing player when CS2 raises the spawn position. The update preserves team assignments, horizontal positions and facing directions. All 40 starts remain connected to every opposing start on the 1,787-area navigation mesh.

In a local Casual stress test, bots occupied selected starts as the next round began. The old spawn heights produced 65 stuck players in 751 checks. The new heights produced zero in 751 checks. All 40 starts also passed a movement test at three starting heights. The user reports that the spawn issue appears resolved.

The water update keeps all six swimming volumes. Only the main pool and the two side shafts have visible surfaces. The material renders from both sides with a gentler depth tint. The visibility calculation now ignores water meshes so the hall and the connecting tunnels can remain visible underwater.

The compiled visibility data now allows all 420 sampled views from the main pool to the hall, up from 105. It also allows all 36 sampled views through the tunnels into the basin, up from zero. These checks cover what the engine can draw. They cannot confirm how the water looks in CS2.

## Known output limitations

- Ten of the twelve ladders have incomplete navigation links. Bots can reach the opposing starts without ladders, but may skip some ladder routes.
- The map supplies weapons on the ground and has no buy zones. The server logs a warning when a bot spawns outside a buy zone.
- The map has no `toolslightmapres` volume. Lighting was baked, but the compiler warned that lightmap resolution may be suboptimal.
- The compiler warned about a hull on the upper pool volume (`unnamed_3_1306`). The compiled map retains all six main water hulls.

## Install and run in CS2

### Steam Workshop

1. Subscribe to the **Public** [Death Pool (CS2 port)](https://steamcommunity.com/sharedfiles/filedetails/?id=3864593697) Workshop item.
2. Let Steam finish downloading the Workshop content. Restart CS2 if it was open during the update.
3. Choose **Play → Workshop Maps → Death Pool**, or run this in the CS2 console.

```text
map_workshop 3864593697 fy_death_pool
```

The door sound fix was published on 2026-12-28 at 13:08 CET. Steam reports 18.13 MB and manifest `36274754187043486`. On Linux, run this command from the Steam library containing CS2 to verify the downloaded Workshop package.

```bash
sha256sum steamapps/workshop/content/730/3864593697/3864593697_000.vpk
```

The expected SHA-256 of `3864593697_000.vpk` is `dfd305c1cb5c37151c568b3f463b92c9d97a64ca8a115cb6cf495569e0febd99`. If Steam still has the previous version, close CS2, unsubscribe, restart Steam and subscribe again.

### Casual with bots

Start a local Workshop match in **Casual** and join a team. If you have an empty game, run these commands in the host console to fill the match to ten players, including humans.

```text
bot_quota_mode fill
bot_quota 10
```

For manual control, the following commands first remove all current bots, then add one to each team. Repeat the last two commands as needed. Use `status` to check the bot count.

```text
bot_kick
bot_quota_mode normal
bot_quota 0
bot_add_ct
bot_add_t
```

These settings apply to the session. The map leaves the host's bot quota and team rules alone. A full team or a full server can prevent additional bots from joining.

### Local ZIP

The portable runtime package is [dist/death_pool_port-runtime.zip](dist/death_pool_port-runtime.zip). It uses standard `/` path separators and can be extracted on Windows or Linux.

1. Find the CS2 install directory in your Steam library. A common Linux path is `~/.local/share/Steam/steamapps/common/Counter-Strike Global Offensive`; on Windows, it is usually `Steam\steamapps\common\Counter-Strike Global Offensive`. Your Steam library may be elsewhere.
2. Extract the ZIP into that install's `game/csgo_addons` directory. The map should end up at `.../game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk`.
3. Enable the developer console in **Settings → Keyboard/Mouse → Toggle Console**, then open it.

The local ZIP launch method is still unresolved. On the Linux test PC, `map fy_death_pool` returned `invalid map name`, and `map_workshop death_pool_port fy_death_pool` reported that the map was not installed. The Workshop steps above worked on that PC.

## Publishing updates

Steam must be running and signed into the publishing account before using the portable uploader at `C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe`. Keep the existing ID, set Public visibility explicitly and use a change note describing the update.

```powershell
& 'C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe' upload --addon death_pool_port --id 3864593697 --visibility public --changenote 'Restore wood door movement, opening and closing sounds on all eight doors.'
```

The packed Workshop payload, repository runtime and ZIP contain the same 92 files. Their paths, sizes and SHA-256 hashes were checked after publishing. The ZIP is 13,816,907 bytes.

## Rendering and in-game checks

Play several rounds of Casual with bots on both teams. At the start of each round, check that players on the upper and lower floors settle onto the ground and can move as soon as freeze time ends. Check the spots directly under the ceiling lights as well.

The user confirmed normal rendering after the compiled `lighting/postprocessing/fy_death_pool/fy_death_pool.vpost_c` dependency was added to the runtime add-on.

The confirmed door fix rotates the visible panel and collision mesh 90° counterclockwise about the vertical hinge axis as viewed from above. Both meshes use 99% scale to clear the latch side and top of the frame. The map still allows a 90° swing in either direction.

Press **Use** (default **E**) to open a door, wait for it to stop and press **Use** again to close it. Listen for movement in both directions and a distinct sound at each stop. A local server replay confirmed all four sound events at each of the eight doors. Playback and volume still need a listening check in the game client.

For a water regression check, stand near the pool ladder and look across the surface for dark patches. Dive below the shallow ledge, then look up at the ceiling and diving boards. Swim through both tunnels and look back into the pool. The underwater tint should clear as you surface in each shaft and in the main pool.

The Workshop Tools launcher's **Launch Tools** button crashes in this VM before the Asset Browser opens. The CS2 dump reports an access violation in Windows' `d3d10warp.dll` software renderer. The normal CS2 client also fails to start here. Visual checks require another PC.

## Open the source in Workshop Tools

To edit the map, open the `death_pool_port` add-on in CS2 Workshop Tools and load `maps/fy_death_pool.vmap` in Hammer. Recompile the VMAP after map changes. For a model-only change, recompile the model independently. Follow the [build notes](AGENTS.md#map-build) to include the water material, its textures and both post-processing profiles before rebuilding the ZIP and updating the existing Workshop item.
