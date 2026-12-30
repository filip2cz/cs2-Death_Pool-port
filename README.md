# Death Pool — CS2 port

Play [Death Pool for CS2 on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3864593697). This is a port of the [original CS:GO map](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537). The add-on is `death_pool_port` and the map is `fy_death_pool`.

The [square Workshop thumbnail](https://images.steamusercontent.com/ugc/11158016069578489333/E569A30C7FE8573CAD1C7E4503DD2CD4F6DF767D/) is a 1080 × 1080 crop of the first gallery screenshot. It retains the CS2 timer, score, health and team emblem. Both original widescreen screenshots remain in the gallery. The thumbnail update requires no map download.

## Port status

Bots now route around the four ladders by the pool at the team spawns. They also avoid the water and all 16 diving boards. They can take either staircase to the upper hall with the small house. The AWP roof above it stays off their routes. Players can still swim, use the boards and climb the original ladders. Players have confirmed that the Workshop map loads and that rendering, door alignment, door sounds, water and diving boards work. A local CS2 dedicated server running Casual filled both teams automatically and accepted manual bot additions. See [Casual with bots](#casual-with-bots).

- [Source VMF](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf) is the decompiled Source 1 map with porting changes.
- [Source VMAP](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap) is the current editable Source 2 Hammer map. Its prefab dependencies are in `maps/prefabs/fy_death_pool/`.
- The [navigation prefab](content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/fy_death_pool_nav_prefab.vmap) contains the walkable seeds, navigation volumes and a reference to the [bot script](content/csgo_addons/death_pool_port/maps/scripts/death_pool_bots.js). The [gameplay prefab](content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/fy_death_pool_gameplay.vmap) contains the team spawns and diving board triggers.
- The [shared door model](content/csgo_addons/death_pool_port/models/props_downtown/door_interior_112_01.vmdl) imports separate render and collision meshes from the two adjacent SMD files.
- The [environment prefab](content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/fy_death_pool_environment_prefab.vmap) assigns the built-in movement, fully open and fully closed sounds to each door. No extra audio download is needed.
- The [pool material](content/csgo_addons/death_pool_port/materials/death_pool/pool_water.vmat) uses a pair of height and normal textures for ripples. The [underwater profile](content/csgo_addons/death_pool_port/lighting/postprocessing/fy_death_pool/underwater.vpost) applies a cool tint within the water volumes.
- [Runtime VPK](game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk) contains the compiled map and its map resources.
- [Compiled add-on assets](game/csgo_addons/death_pool_port/) include the bot script, models, materials, sounds and post-processing.

The incremental ladder navigation build took 67.2 seconds. ResourceCompiler reported 77 compiled, 0 failed and 1 skipped. It checked the 8,449,801-byte map VPK. The bot script compiles separately. The spawn positions, ladder geometry, board triggers, water, lighting and visibility are unchanged.

## Map changes

The original BSP was decompiled into 981 brushes and 505 entities. Porting changes include configuring 114 lights and tuning the four `trigger_push` entities that control the 16 boards.

Each board uses the same horizontal push along its own axis. Walk or run straight out onto the board without pressing Jump. The four highest boards should carry you to the middle-level roofs near the semi-automatic sniper rifles. Normal fall damage still applies. Jumping or steering in midair can change where you land.

During the earlier diving board tests, bots placed on the boards reached the intended roof at full health in all 92 upper-board trials. The other 12 boards also launched bots forward. The user confirmed the diving board fix in game.

Each team has 20 distinct starts, ten on each spawn floor. All starts now sit one unit above the floor, leaving enough room for a standing player when CS2 raises the spawn position. The update preserves team assignments, horizontal positions and facing directions. All 40 starts remain connected to every opposing start on the 1,822-area navigation mesh.

In a local Casual stress test, bots occupied selected starts as the next round began. The old spawn heights produced 65 stuck players in 751 checks. The new heights produced zero in 751 checks. All 40 starts also passed a movement test at three starting heights. The user reports that the spawn issue appears resolved.

The water update keeps all six swimming volumes. Only the main pool and the two side shafts have visible surfaces. The material renders from both sides with a gentler depth tint. The visibility calculation now ignores water meshes so the hall and the connecting tunnels can remain visible underwater.

The compiled visibility data now allows all 420 sampled views from the main pool to the hall, up from 105. It also allows all 36 sampled views through the tunnels into the basin, up from zero. These checks cover what the engine can draw. They cannot confirm how the water looks in CS2.

## Bot navigation

Bots sometimes stopped halfway up the ladders near the team spawns. Their routes now bypass both ends of those four ladders. The map also keeps bot routes away from the pool, the openings in both side shafts and all board approaches. An extra check slows bots that strafe toward the ladders or exposed edges in combat. The script skips human players and bots under human control.

In five local Casual rounds with 86 bot starts, no bot caught a spawn ladder, entered the water, touched a diving board trigger or reached the AWP roof. Bots reached the upper house seven times and went inside three times. Both stairways saw use. The test ran on a dedicated server. Climbing while controlling a bot still needs a client check.

In 56 additional tests, bots approached all four ladders from the ground and the upper landing at two speeds. They kept clear of the ladder in every test. A separate set of 56 attempts covered all 16 boards and 12 exposed edges twice. All stayed dry and clear of the launch triggers.

Each stairwell can guide one passing bot per round toward the house. The bot resumes its own route on arrival or if it attacks, takes damage or gets blocked. How often you see bots upstairs depends on which routes they take and how long the round lasts.

All 40 spawn points have a two-way route to the house via either staircase. The AWP roof has no navigation areas. Players can still reach it as before.

## Known output limitations

- The compiler reports incomplete bot navigation links on all 12 ladders. The four by the spawns are intentionally excluded. Bots can reach all opposing starts and the upper house without climbing a ladder.
- The map supplies weapons on the ground and has no buy zones. The server logs a warning when a bot spawns outside a buy zone.
- The map has no `toolslightmapres` volume. Lighting was baked, but the compiler warned that lightmap resolution may be suboptimal.
- The compiler warned about a hull on the upper pool volume (`unnamed_3_1306`). The compiled map retains all six main water hulls.

## Install and run in CS2

### Steam Workshop

1. Subscribe to the **Public** [Death Pool (CS2 port)](https://steamcommunity.com/sharedfiles/filedetails/?id=3864593697) Workshop item.
2. Let Steam finish downloading the Workshop content. Restart CS2 if it was open during the update.
3. As the lobby host, open **Play → Workshop Maps**, select **only Death Pool** and press **Go**.
4. Choose **Casual** or **Competitive** and confirm. When several maps are selected, CS2 offers only their common modes. It can skip the prompt if only one mode is available.

| Mode | Wins needed for an outright win | Regulation rounds | Switch sides |
| --- | --- | --- | --- |
| Casual | 8 | Up to 15 | No |
| Competitive | 13 | Up to 24 | After 12 rounds |

These are the stock settings tested on a local CS2 server. Either match can end early once a team clinches the win. Servers can override these rules. Death Pool keeps its weapon pickups and has no buy zones.

**If the mode prompt is missing**, close CS2, restart Steam and try again with just Death Pool selected. On 2026-12-29 the Workshop mode tag changed from `Custom` to `Classic`. Previously CS2 automatically selected Custom, whose five-minute match timer could end a game after just a few rounds. Both Classic modes have that timer disabled. The change only affected Workshop metadata, so the file size and manifest stayed the same. The menu logic was checked against the installed CS2 scripts. The prompt still needs a check on a graphical client.

For a direct console launch, use the following command. Use the Workshop menu above to choose the mode.

```text
map_workshop 3864593697 fy_death_pool
```

Steam published the spawn ladder update on 2026-12-28 at 18:08 CET. The Workshop item is 18.31 MB with manifest `142196308109699070`. On Linux, run this command from the Steam library containing CS2 to verify the downloaded Workshop package.

```bash
sha256sum steamapps/workshop/content/730/3864593697/3864593697_000.vpk
```

The expected SHA-256 of `3864593697_000.vpk` is `2491e7037396090f6421571a9b420413c4fd4738ebfbdf18e27ca3ad750b6bfa`. The file is **19,190,915 bytes**. The previous navigation release was 19,189,224 bytes. Steam displays both as 18.31 MB.

During the first five minutes after publication, some Steam downloads by item ID still returned older copies. Downloading the published manifest directly through SteamCMD returned all 93 expected files. If you have an older copy, close CS2, restart Steam and wait for Workshop downloads to finish. If needed, unsubscribe and subscribe again, then recheck the file before testing the ladders.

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

Steam must be running and signed into the publishing account before using the portable uploader at `C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe`. For content updates, keep the existing ID, Public visibility and `Classic` mode tag. Set `$changeNote` to a description of the release first. For mode changes alone, see [Workshop modes and match length](AGENTS.md#workshop-modes-and-match-length).

```powershell
if ([string]::IsNullOrWhiteSpace($changeNote)) { throw 'Set the release change note first.' }
& 'C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe' upload --addon death_pool_port --id 3864593697 --visibility public --changenote $changeNote
```

The packed Workshop payload, repository runtime and ZIP contain the same 93 files. Their paths, sizes and SHA-256 hashes matched after upload. The ZIP is 13,819,791 bytes.

## Rendering and in-game checks

Play several rounds of Casual with bots on both teams. At the start of each round, check that players on the upper and lower floors settle onto the ground and can move as soon as freeze time ends. Check the spots directly under the ceiling lights as well.

The user confirmed normal rendering after the compiled `lighting/postprocessing/fy_death_pool/fy_death_pool.vpost_c` dependency was added to the runtime add-on.

The confirmed door fix rotates the visible panel and collision mesh 90° counterclockwise about the vertical hinge axis as viewed from above. Both meshes use 99% scale to clear the latch side and top of the frame. The map still allows a 90° swing in either direction.

Press **Use** (default **E**) to open a door, wait for it to stop and press **Use** again to close it. Listen for movement in both directions and a distinct sound at each stop. A local server replay confirmed all four sound events at each of the eight doors. The user also confirmed the doors work in the client.

Watch the pair of ladders by each spawn from the pool deck. Check that bots pass them without hanging halfway up or bunching at the base. Watch both stairways and the upper hall across several rounds. Check that bots keep clear of the main pool, the tunnel exits, the diving boards and the roof above the house. Try climbing the ladders, using the boards and swimming both as a player and after taking over a bot.

For a water regression check, stand near the pool ladder and look across the surface for dark patches. Dive below the shallow ledge, then look up at the ceiling and diving boards. Swim through both tunnels and look back into the pool. The underwater tint should clear as you surface in each shaft and in the main pool.

The Workshop Tools launcher's **Launch Tools** button crashes in this VM before the Asset Browser opens. The CS2 dump reports an access violation in Windows' `d3d10warp.dll` software renderer. The normal CS2 client also fails to start here. Visual checks require another PC.

## Open the source in Workshop Tools

To edit the map, open the `death_pool_port` add-on in CS2 Workshop Tools and load `maps/fy_death_pool.vmap` in Hammer. Recompile the VMAP after map changes. For a model-only change, recompile the model independently. Follow the [build notes](AGENTS.md#map-build) to include the compiled bot script, water material, textures and both post-processing profiles before rebuilding the ZIP and updating the existing Workshop item.
