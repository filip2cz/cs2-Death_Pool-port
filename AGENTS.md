# AGENTS.md — Death Pool for CS2

## Goal and names

This repository contains a port of the Death Pool map from the [CS:GO Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537) to CS2. The add-on is `death_pool_port`; the map is `fy_death_pool`.

## Project layout

- `content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap` — current editable Source 2 input. ResourceCompiler builds this file.
- `content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf` — decompiled and modified Source 1 VMF kept for reference. It is not a Source 2 map and ResourceCompiler cannot compile it directly.
- `content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/` — the six prefabs referenced by the VMAP. Keep all six when editing. The `fy_death_pool_nav_prefab.vmap` file contains the navigation seeds, exclusion volumes, route markup and the bot script entity. The file `fy_death_pool_gameplay.vmap` contains the team spawns and diving board triggers.
- `content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/fy_death_pool_environment_prefab.vmap` — the rotating doors, their sound overrides, frames and pool geometry.
- `content/csgo_addons/death_pool_port/materials/death_pool/` — the pool material, ripple height texture and matching normal texture. The lighting prefab also uses `lighting/postprocessing/fy_death_pool/underwater.vpost`.
- `content/csgo_addons/death_pool_port/models/props_downtown/door_interior_112_01.vmdl` — shared by all eight rotating doors. It imports the render source `door_interior_112_01.smd` and the collision source `door_interior_112_01_physics.smd`. The matching frame is `door_metal_112.vmdl`.
- `content/csgo_addons/death_pool_port/materials/`, `models/`, `sounds/`, `soundevents/`, and `lighting/postprocessing/` — source add-on assets.
- `content/csgo_addons/death_pool_port/maps/scripts/death_pool_bots.js` — server-side edge and spawn ladder avoidance and upper stair routes. Ship the compiled `maps/scripts/death_pool_bots.vjs_c` beside the map in the add-on.
- `game/csgo_addons/death_pool_port/` — compiled runtime add-on, including `addoninfo.txt`, compiled assets, and `maps/fy_death_pool.vpk`.
- `dist/death_pool_port-runtime.zip` — portable runtime package for another PC. The archive has a `death_pool_port` folder at its root and uses portable `/` path separators. Extract it into `<CS2>/game/csgo_addons/`. It contains 93 runtime files, including the map VPK, bot script, compiled door model, water material, ripple texture and both map post-processing profiles.
- `.work/` — ignored local working files, original source backup, build logs, and diagnostics. It is not needed for a normal build.

Edit source files under `content/`. Files under `game/` and the ZIP under `dist/` are build outputs; regenerate them after source changes.

## Documentation maintenance

After every project change, update **both this `AGENTS.md` and `README.md`** so they reflect the actual state. Include relevant changes to sources, build outputs, launch instructions, and known limitations. Do not describe planned or unverified work as complete.

The reusable English porting guide now lives in a separate checkout at `C:\Users\admin\git\AI-CSGOtoCS2-MAP-PORT-PROMPT\CSGO-to-CS2-Map-Porting-Guide-for-AI-Agents.md`. Sections 8 and 12 cover match duration and Workshop mode selection.

## Build status

The [Workshop thumbnail](#workshop-thumbnail) changed on 2026-12-30 following the [mode update](#workshop-modes-and-match-length) on 2026-12-29. Neither edit changed the map files. The spawn ladder build remains the current playable content.

The spawn ladder build finished on 2026-12-28 at 18:01 CET. ResourceCompiler reported **77 compiled, 0 failed, 1 skipped** in 67.242 seconds and checked `fy_death_pool.vpk` (8,449,801 bytes, MD5 `f50ccb0ef8632cceee1af637081c8b44`). The separate script build produced the 6,214-byte `death_pool_bots.vjs_c` with no failures. See [Spawn ladders](#spawn-ladders) for the navigation checks and server tests.

The preceding navigation build finished on 2026-12-28 at 17:38 CET. ResourceCompiler reported **73 compiled, 0 failed, 1 skipped** in 93.454 seconds and checked `fy_death_pool.vpk` (8,448,325 bytes, MD5 `9b23a9908bea2f7ab84e76c7198a8e0e`). The user confirmed the new routes work and reported bots occasionally getting stuck on the ladders near the spawns.

The door sound build finished on 2026-12-28 at 13:00 CET with **33 compiled, 0 failed, 1 skipped**. ResourceCompiler wrote and checked `fy_death_pool.vpk` (8,267,246 bytes, MD5 `6b24cb65f68d80f792c787d29a576ec2`). The incremental build took 52.841 seconds. The local server emitted all 32 expected sound events for an open and close cycle across eight doors. The user confirmed the doors now work correctly.

The spawn height build finished on 2026-12-27 at 23:56 CET. Its VPK (MD5 `98f28190b74b9e444f34a4053e53fff7`) was the base for the door sound update. All 120 individual movement checks passed and no player got stuck in 751 local round-start checks. The user reports that the spawn issue appears resolved.

The diving board build finished on 2026-12-27 at 23:40 CET. Its VPK (MD5 `63c475fe5c490b9c0fb62610590e6aa9`) was the base for the spawn fix. The user confirmed the diving boards work in game.

The preceding bot update finished at 23:05 CET. Its 8,267,107-byte VPK (MD5 `270754b2c97c8b91c02a4f268239fb51`) was the base for the board update. A local dedicated server running Casual accepted automatic and manual bot additions.

The preceding full water build took 78 minutes and 12 seconds, including about 58 minutes for VIS and 19 minutes for lighting. The user confirmed that water now works in the Workshop version. The bot build retained the baked lighting, visibility and world geometry from that version.

The user confirmed that the 20:42 update made the door panels stand upright and the 21:00 update fixed the remaining 90° misalignment in game. ResourceCompiler reported **1 compiled, 0 failed, 0 skipped** for the model. The corrected `.vmdl_c` is 19,598 bytes.

The map lighting prefab references `lighting/postprocessing/fy_death_pool/fy_death_pool.vpost`. The map build omitted the compiled `.vpost_c`, so that source was compiled separately and added to the runtime add-on and ZIP. The user then confirmed normal rendering. The source `.vpost` has an empty layer list.

### Build warnings and limitations

- The compiler reported unconnected ladder bottoms for IDs 1–8, 11 and 12, plus unconnected tops on 3, 4, 6–11. The four spawn ladders, upper AWP roof and shaft openings are deliberately excluded from bot routes. No ladder has links at both ends. All opposing spawn routes and both routes up to the house work without ladder edges.
- This weapon pickup map has no buy zones. The dedicated server logged bots spawning outside buy zones and still added them successfully.
- The map has no `toolslightmapres` volume. Lighting was baked, but the compiler warned that lightmap resolution may be suboptimal.
- `ExtrudeReplaceHull` warned about mesh 1307 of `unnamed_3_1306` only. The compiled PHYS data contains the full upper pool hull with its original extents. All six primary water hulls match the preceding release.
- The log also records a missing `scripts/detail_prop_types.vdata_c` and a Fossilize application filter warning. Neither stopped the build.
- VRAD printed non-fatal assert messages while using the software Vulkan renderer. ResourceCompiler exited with code 0 and wrote and checked the VPK.

## Porting changes

The original BSP was decompiled into 981 brushes and 505 entities. The VMF includes 114 configured lights, 8 added spawns for 20 players per team, and 16 diving board pads grouped under four `trigger_push` entities. Source1Import removed `func_areaportal`, `shadow_control`, and `water_lod_control`.

### Door sounds

The imported door model has no default sound assignments. All eight `prop_door_rotating` entities had empty sound overrides and the silent flag was off. The environment prefab now uses the stock wooden door events from CS2's `soundevents/game_sounds_world.vsndevts_c`, matching the rotating wooden door on Inferno.

| Key | CS2 event | When it plays |
| --- | --- | --- |
| `soundmoveoverride` | `Door.wood_start_open` | Movement begins in either direction |
| `soundopenoverride` | `Door.wood_full_open` | Fully open |
| `soundcloseoverride` | `Door.wood_full_close` | Fully closed |

Keep all three keys on nodes 907, 910, 911, 918, 919, 920, 964 and 965. The Source 1 reference VMF, shared door model, physics and add-on sound library were left alone. The door sounds require no additional audio files or scripts.

The local Casual server used a temporary `point_script` with bots as activators. SourceTV replays in `.work/door-sound/` capture a complete open and close cycle on each door. In `control.dem` the old doors moved without generating sound events. In `manual.dem` two `Use` inputs per door produced all 32 events. Explicit `Open` and `Close` inputs in `activation.dem` produced the same result. Check the door state transitions before counting events. A bare `ent_fire` command from the dedicated server console did not move the doors in this VM.

The diagnostic under `.work/door-sound/check/` uses DemoFile.Game.Cs 0.47.1. The event names were checked against individual `server_snd_pos` calls. See `release/manual-events.csv` and `release/activation-events.csv` for the event IDs and positions. The shipped door records match the instrumented build apart from compiler numbering. The test scripts and temporary server copies were removed from the game paths.

### Diving boards

The user wants the four highest boards to reach the middle-level roofs with the G3SG1 and SCAR-20. Use the same push settings on all 16 boards. Keep normal gravity and fall damage. The old pitch of −80° and speed of 2000 launched players almost vertically. A single horizontal impulse on the ground lost speed before the edge.

The gameplay prefab now uses `pushdir = 0 <yaw> 0`, `speed = 480`, `triggeronstarttouch = 0` and the existing `spawnflags = 64`. The trigger pushes during contact. Each 40 × 32 × 8 unit pad moved 10 units along its board so contact continues just past the edge. The speed key is the push setting. Measured flight speed depends on contact time and movement. The board models and weapon positions are unchanged. The reference VMF mirrors the direction, speed and brush positions.

| Gameplay node | Reference VMF entity | Yaw | Child meshes | Shift |
| --- | --- | --- | --- | --- |
| 4 | 97934 | 270° | 5–11 | Y −10 |
| 12 | 97980 | 90° | 13–19 | Y +10 |
| 20 | 98021 | 0° | 21 | X +10 |
| 22 | 98032 | 180° | 23 | X −10 |

Upper meshes 5 and 6 launch toward the G3SG1 at (−8, −884, 776). Meshes 18 and 19 launch toward the SCAR-20 at (4, 1440, 776). The roof surface is at Z = 768. Test both lanes on each side with a straight approach and no manual jump.

The local Casual server used a temporary `point_script` to position bots and record velocity, landing position and HP. The three final series are in `.work/boards/roof480*-console.log` and `.work/boards/release/test-results.csv`. All 46 trials per roof reached the intended surface at 100 HP. All 366 launches had zero upward velocity, including runs with a knife or AWP and starts 12 units off center near the tip. In two additional trials without sustained movement, the bots stopped 0.3–0.4 units before entering the side triggers. Both worked with a running approach. These tests do not cover player-initiated jumps or steering in flight.

The diving board release was rebuilt from the prior bot VPK without the probe. All four trigger models matched the instrumented build byte for byte. The trigger key values matched after ignoring the compiler's entity numbering. The temporary server copies and probe were removed and the prior console log restored. Diving board propulsion still uses only the native triggers.

### Bot routes

The user wants bots to avoid the pool, both side shafts and all 16 boards. The intended top floor is the hall with the small house at Z = 904. Keep the AWP roof at Z = 1104 off the mesh and leave its short ladders as they are for players.

The navigation prefab contains 15 walkable seeds, 44 `func_nav_markup` volumes and one `point_script`. Nodes 14–16 seed both upper landings and the house. The 29 `NONAV` boxes remove the spawn ladders, pool perimeter, open shaft edges, launch approaches, exposed bridge edges, stair rails and roof from pathfinding. The 5 `AVOID` and 10 `SPLIT` regions mark alternate routes and subdivide the upper hall and stair runs. Preserve the dry ramps across the side shafts. The environment and gameplay prefabs are unchanged.

`death_pool_bots.js` checks both the bot controller and the pawn's current controller to skip humans and bot takeovers. It limits movement toward exposed edges because a bot strafing during combat can leave the mesh. It can guide one moving bot per stairwell per round from the lower approach to the upper hall near the house. The west route is the east route rotated 180° around (0, 256). Guidance stops on attack input, damage, takeover, a blocked route or timeout. All changes use horizontal velocity. The script leaves position, aim, vertical velocity, team rules and bot quota to the engine. Keep the script coordinates and markup in sync when changing geometry.

The checks in `.work/ladders/release/routes.log` cover reciprocal routes from all 40 starts to the house through each staircase separately. They found no navigation polygons intersecting the four ladder approaches, main pool margin, four open sections of the shafts or 16 trigger boxes expanded for a standing player. The highest NAV vertex is at Z = 950. The independent graph check in `release/reachability.log` found 800/800 opposing start paths without ladder links.

#### Spawn ladders

The four poolside ladders by the spawns are environment nodes 250–253 and NAV ladders 7–10. In the previous build only the CT pair (9 and 10) had links at both ends. In `.work/nav2/casual-console.log`, bots on both CT ladders stopped at (±304, 1213, 120) for up to 9.63 seconds at a time. This is the height at which the standing hull meets the underside of the landing. The longest continuous stay in the immediate ladder area was 16.62 seconds.

In the navigation prefab, nodes 97, 99, 101 and 103 each use one `NONAV` box centered at X = ±304, Y = −723 or 1235 and Z = 149. Half extents are (64, 62, 111). A smaller test box with half extents (40, 41, 111) still let CS2 connect ladder 10 across the gap. Check both the polygon overlap and the ladder links after regenerating NAV. Ladders 7 and 8 have no links. Ladders 9 and 10 each retain one bottom link and no top link.

The bot script also limits horizontal movement into the ladder mounts from the deck or landing during combat. Its smaller rectangles use the same centers with 40 units on either side along X and 34 along Y. It leaves human controls and the physical ladder brushes alone. In `.work/ladders/old-console.log` and `direct-console.log`, a diagnostic drove bots at all four ladders from seven directions and heights at two speeds. The old bots reached the contact region in all 56 runs. The new bots stayed at least 15 units outside the ladder bounds expanded by the pawn radius in all 56 runs. This test applied velocity with normal bot movement paused, so it measured clearance only.

In `.work/ladders/casual-console.log`, rounds 2–6 after warmup recorded 86 bot starts with up to 19 bots and a 58-second cap per round. No bot touched a spawn ladder, entered water, touched a launch trigger or visited the AWP roof. Both stairs saw use. Bots reached the house seven times and entered three times. See `release/observations.log` and `release/stats.log`. Within 63 units along X and 57 along Y of each ladder center, the longest sampled standstill was 1.75 seconds. The previous five-round test recorded 11 stops longer than two seconds in those regions. These are separate matches, and brief stops can be normal in combat.

The repeat test in `edges-console.log` covered all 16 boards and 12 exposed edges twice. All 56 runs stayed dry and clear of the launch triggers. The instrumented build adds only a temporary probe entity to the 368 release entities, ignoring compiler numbering. The NAV and compiled models match the release by SHA-256. The release without the probe loaded in local Casual with five bots per side (`shipping-console.log`). The temporary server copies were removed and the prior console log restored. A live client check of human ladder use during a bot takeover remains open.

#### Earlier navigation tests

On the original bot mesh, 13 of 82 bot starts after warmup ended up in water at least once. One bot still fell off the bridge with only the navigation edits. In five Casual rounds with the release NAV and bot script, 86 bot starts yielded nine arrivals near the upper house, including three entries through the doorway. Bots used both stairs. No water entries, board trigger contacts or AWP roof visits were recorded. These are observations from two separate local matches with different bot counts and round durations. The final test used up to 19 bots and capped each round at 58 seconds. See `.work/nav2/casual-console.log` and `.work/nav2/release/observations.log` for rounds 2–6 after warmup.

The separate `pressureFinal-console.log` test drove bots at all 16 board approaches and 12 exposed edges twice. All 56 runs stayed dry and clear of the launch triggers. Both tests used the same instrumented map with a separate probe script. Its NAV, bot script and all compiled models match the release byte for byte. Keep `spawn_probe_tmp` and other diagnostics out of both add-on trees. The shipped map has only the `death_pool_bots` script. It loaded in local Casual with five bots per side. The temporary server copies were removed and the prior console log restored. A human takeover still needs a client check.

The headless server logged the same three lightmap texture warnings as the baseline. All four baked lightmap textures match the previous release by SHA-256.

### Workshop thumbnail

On 2026-12-30 at 12:16:13 CET Steam accepted the [square thumbnail](https://images.steamusercontent.com/ugc/11158016069578489333/E569A30C7FE8573CAD1C7E4503DD2CD4F6DF767D/) for public item `3864593697`. Preview ID `11158016069578489333` replaced the earlier widescreen preview `13728929661800249726`. The source is the [first gallery screenshot](https://images.steamusercontent.com/ugc/12410996430691500574/A9ACE364837D3CE3455BF19B8407316016619924/), `20261227225054_1.jpg`, listed at index 0 by Manager CLI v1.5.0 with `previews --id 3864593697`.

Use the full height of the 1920 × 1080 original to preserve the timer, score, health and team emblem. Windows `System.Drawing.Bitmap.Clone` cropped 420 pixels from each side with rectangle `(420, 0, 1080, 1080)`. All 1,166,400 PNG pixels matched the source region. The command `edit --id 3864593697 --thumbnail <local-png> --visibility public` updated only the main preview. Leave `--thumbnail` out of future content uploads to keep it.

Steam's published file details returned the new preview ID. The downloaded JPEG retained the square dimensions and HUD after compression. The public listing initially showed the previous thumbnail. Check the preview URL separately from the listing before retrying. Both gallery entries retained their order and URLs. The title, description, Public visibility, `Classic` tag and content manifest `142196308109699070` stayed the same. See `.work/workshop-thumbnail/death-pool-square-hud.png`, `published-square-hud.jpg` and `after-square.json` for the local crop, downloaded image and Steam metadata.

### Workshop modes and match length

On 2026-12-29 at 23:56:35 CET Steam accepted an edit to public item `3864593697`. The user wants the lobby host to pick a classic game mode. The previous `Custom` tag caused CS2 to start Custom automatically. Its five-minute limit for the entire match explains why the number of short rounds could vary. The add-on's `cfg/maps/death_pool_port.cfg` contains only a comment. Neither the map entities nor the bot script set a round or match limit.

The following command changed the mode tag without uploading the map. In Manager CLI v1.5.0, `edit --tags` replaces the set of game modes and keeps the other tags. Keep `Classic` on future releases.

```powershell
& 'C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe' edit --id 3864593697 --tags Classic --visibility public
```

The CLI and Steam's published file details confirmed `[Cs2, Map, Classic]`, Public visibility and the same title. The manifest stayed at `142196308109699070`. The description, preview ID and package size matched the previous item. No source, runtime, Workshop content or ZIP rebuild was needed. Check the live tags to verify this change. A VPK hash alone cannot identify the menu choices.

The installed `game/csgo/pak01_dir.vpk` contains `panorama/scripts/mainmenu_play.vts_c` and `panorama/scripts/popups/popup_workshop_mode_select.vts_c`. The first expands `Classic` to `casual,competitive` and intersects modes across selected maps. The popup applies a single mode automatically. In a test with simulated Panorama widgets and lobby callbacks, the installed functions skipped the dialog for the old tags, offered both choices for the live tags and submitted the selected mode in each case. See `.work/rounds/{before/public,current,menu-test}.json`. A real lobby still needs a graphical client check.

| Mode | `game_type` / `game_mode` | `mp_timelimit` (minutes) | `mp_maxrounds` | Observed transition to intermission |
| --- | --- | --- | --- | --- |
| Custom (previous) | 3 / 0 | 5 | 0 | Fifth round ended at 3–2, about 329 seconds after warmup |
| Casual | 0 / 0 | 0 | 15 | 8–0, no side switch |
| Competitive | 0 / 1 | 0 | 24 | Switched sides after 12 rounds, then 13–0 |

These are controlled local server runs. A temporary script awarded points and ended individual rounds. Custom alternated wins about 66 seconds apart. The Classic tests shortened delays and awarded every round to the same team across side changes. CS2 decided when to end the match with its own limits and `mp_match_can_clinch` enabled. Neither Classic mode has the Custom match timer. Both allow map weapons. Server overrides can change these defaults.

See `.work/rounds/timeCustom-console.log`, `matchCasual-console.log` and `matchCompetitive-console.log`. Compare the first live round, scores and `Going to intermission`. The clean release also started under both mode configs in `shippingCasual-console.log` and `shippingCompetitive-console.log`. These local loads used `+map fy_death_pool`. The test server was stopped, probe files and temporary copies removed, and the original console log restored.

### Casual bots and spawn positions

The original 834-byte NAV had zero areas. The first bot release added 12 `point_nav_walkable` entities and 1,787 areas. The current prefab keeps all 12 and adds three on the upper floor. The analyzed version 36.1 NAV embedded in the current VPK has 1,822 areas for one hull (332,465 bytes).

The eight extra starts originally shared the position of T spawn 100, including four CT starts. Gameplay nodes 142–145 use X = ±224, Y = -896 with yaw 90°. Nodes 146–149 use X = ±224, Y = 1408 with yaw 270°. The corresponding VMF entities are 100317–100324. The 32 original starts retain their XY positions, facing directions and team assignments. There are 20 distinct starts per side, ten on each spawn floor.

All 40 starts in the gameplay prefab and reference VMF now sit one unit above the measured floor. Lower-floor Z changed from 84 to 65 over a floor at 64. Upper-floor Z changed from 232 to 209 over a floor at 208. The empty positions had enough room, but when a spawn was occupied during a round reset, CS2 could raise a player by 32.2 units above the authored origin. The old positions then put the standing hull into the upper ceiling or a low fixture. The new positions leave at least 13 units of headroom even at that offset.

The local Casual test in `.work/spawns/` used a temporary `point_script` to move bots onto selected starts before round changes. Compare `old-crowd-console.log` and `fixed-crowd-console.log`. In 40 rounds per build, the previous version had 65 stuck players in 751 checks (49 upstairs, 16 downstairs). The fixed version had zero in 751. These counts come from a deliberate stress test.

The separate `old-movement-console.log` and `fixed-movement-console.log` cover all 40 points at the authored height and with offsets of +16.1 and +32.2. At +32.2 the old map trapped players at 24 points. All 120 updated cases settled on the floor, stood upright and moved forward. The release was rebuilt without the probe. Its 40 spawn records match the test build apart from compiler numbering. The local server, temporary copies and test script were removed from the game paths and the previous console log restored.

The diagnostic in `.work/bots/check/` reads the NAV with ValveResourceFormat 21.2.7894. `.work/bots/built/no-ladder-reachability.log` records 40 starts over 29 navigation areas and 800/800 directed paths from each team's starts to the opposite team's starts, excluding all ladder edges. This checks graph connectivity. It does not simulate bot decisions.

### Pool surfaces and underwater visibility

The user confirmed swimming and surfacing before the visual update and confirmed the water fix after it. The old visibility data excluded the hall when viewed from the lower basin and excluded the basin from both tunnels. The import also put the same water material on six faces at three different heights.

- In `fy_death_pool_environment_prefab.vmap`, keep the six `func_water` entities and their dimensions. The new meshes have `visexclude=1` and shadows disabled. Only nodes 1306, 1312 and 1314 draw a surface at Z = 52. Node 1308 ends at Z = 0 and connectors 1310 and 1316 end at Z = -112. All faces of those three submerged volumes use `toolsnodraw`.
- `materials/death_pool/pool_water.vmat` uses `csgo_water_fancy.vfx` with backfaces, refraction, a 532-unit depth setting and a muted reflection color. The two tileable 256×256 TGA files compile together into one ripple texture.
- In `fy_death_pool_lighting_prefab.vmap`, the original global profile remains on node 4. Nodes 6, 8, 10, 12, 14 and 16 are local `post_processing_volume` entities matching the six water boxes in order. They use `underwater.vpost`, the same exposure limits as the master, and a 0.12-second fade. Node 18 is a map-wide 32-unit `visibility_hint` for the VIS rebuild. Keep VIS enabled.

The compiled map contains three water quads at Z = 52. All six `func_water` origins and primary PHYS hulls match the previous build. Each underwater color volume has the same origin and bounds as its corresponding water box. Removing the two hidden tunnel surfaces also removed their one-unit auxiliary hulls at Z = -112 to -111. The compiled collision group for 1310 and 1316 changed from `conditionallysolid` with a water interaction tag to `default`, matching the two main basin volumes.

The local diagnostic under `.work/water/visibility/` uses the Scoop .NET SDK and ValveResourceFormat 21.2.7894 to query `world_visibility.vvis_c`. These tools are optional for building the map. In `.work/water/built/pvs-results.txt`, the new potentially visible set allows 420/420 sampled views from the main pool to the hall (previously 105/420), 36/36 through the tunnels into the basin (previously 0/36), and 108/108 looking up in each side shaft. The reverse directions also passed. This checks visibility culling only. The VM cannot confirm surface shading or the underwater fade.

## Build environment and failure history

The build ran in a Windows VM with Steam installed at:

```text
C:\Program Files (x86)\Steam\steamapps\common\Counter-Strike Global Offensive
```

On this VM, `source1import.exe` and ResourceCompiler crashed using Microsoft Basic Render Driver/WARP. The map compiled through Mesa3D llvmpipe (Vulkan). Mesa was installed with Scoop; compilers used process-local `PATH`, `VK_ICD_FILENAMES`, `VK_DRIVER_FILES`, and `-vulkan`. Do not set unnecessary global environment variables. Try a normal GPU renderer first on other PCs; software llvmpipe is slow.

The normal CS2 client cannot render on this VM. DirectX selected Microsoft Basic Render Driver and exited. A `-vulkan` launch using Mesa llvmpipe reported no display adapters. Earlier dedicated server launches with `-addon death_pool_port +map fy_death_pool` or startup `map_workshop` did not load the map.

For the successful local bot test, the compiled map VPK was temporarily copied to `game/csgo/maps/` and the add-on's 87 compiled assets to their matching paths under `game/csgo/`. Existing files were left alone. All test copies were removed after stopping the server. The server used `-dedicated -insecure -ip 127.0.0.1 -port 27391 +sv_lan 1 +sv_hibernate_when_empty 0 +game_type 0 +game_mode 0 +bot_join_after_player 0 +bot_quota_mode fill +bot_quota 10 +map fy_death_pool`. The empty-server overrides were for this local test only.

The log under `.work/bots/verify/console.txt` shows `gamemode_casual.cfg` and five bots on each team. After `bot_kick`, `bot_quota_mode normal` and `bot_quota 0`, `status` showed zero. `bot_add_ct` and `bot_add_t` produced one bot per side. Fill mode with quota 20 reached 19 bots, and quota 10 returned to ten. The control build stayed at zero. This test did not use a graphical client or the Steam download.

The Workshop Tools launcher's **Launch Tools** button crashes before the Asset Browser opens. The latest CS2 minidump (`game/bin/win64/cs2_2026_1227_194541_0_accessviolation.mdmp`) reports exception `0xC0000005` with the faulting address in Windows `d3d10warp.dll`. Treat this as a VM graphics failure, not a map-specific failure.

A portable CS2 Workshop Manager CLI v1.5.0 is installed outside the repository at `C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe`. It talks to the running Steam client and does not need the CS2 renderer. Steam must be running and logged into the intended publishing account. The current Workshop payload contains 93 files. Temporary `_vrad3` outputs are excluded.

The [Workshop item](https://steamcommunity.com/sharedfiles/filedetails/?id=3864593697) is ID `3864593697`, title `Death Pool (CS2 port)`, tags `[Cs2, Map, Classic]`, and visibility **Public**. The user explicitly requested keeping it Public. On 2026-12-27 the post-processing fix was published at 20:19 CET, the upright door at 20:42, the frame alignment at 21:00, the water update at 22:46, the bot update at 23:12 and the diving board update at 23:42. On 2026-12-28 Steam confirmed the spawn fix at 12:45 CET and the door sound fix at 13:08 CET under manifest `36274754187043486`. Steam confirmed the navigation update at 17:48:55 CET under manifest `794116224408542960`. Steam confirmed the spawn ladder update at 18:08:16 CET under manifest `142196308109699070`. The CLI `list` command confirmed Public visibility and 18.31 MB.

For content updates, set `$changeNote` first. The uploader preserves existing tags when updating by ID without `--tags`. Verify the ID, Public visibility and `Classic` with `list` after uploading.

```powershell
if ([string]::IsNullOrWhiteSpace($changeNote)) { throw 'Set the release change note first.' }
& 'C:\programs\CS2WorkshopManager\v1.5.0\CS2WorkshopManager-CLI.exe' upload --addon death_pool_port --id 3864593697 --visibility public --changenote $changeNote
```

### Map build

For an incremental entity build, back up the full working VPK first. Copy the edited prefab into the matching Steam add-on path. Use the environment prefab for door sound changes and the gameplay prefab for spawn or diving board changes. Leave the last full working VPK in the Steam runtime and set the process-local Mesa variables shown in the door section. All three builds used these options.

```powershell
$cs = 'C:\Program Files (x86)\Steam\steamapps\common\Counter-Strike Global Offensive'
$map = "$cs\content\csgo_addons\death_pool_port\maps\fy_death_pool.vmap"
& "$cs\game\bin\win64\resourcecompiler.exe" -vulkan -threads 3 -fshallow -maxtextureres 256 -dxlevel 110 -unbufferedio -noassert -entities -vpkincr -retail -breakpad -nop4 -i $map -game "$cs\game\csgo"
if ($LASTEXITCODE -ne 0) { throw 'Map build failed' }
```

Compare VPK entries before and after the incremental build. The door sound update changed only `maps/fy_death_pool.vmap_c` and `maps/fy_death_pool/entities/default_ents.vents_c`. The decoded entity data differs in exactly 24 sound fields. All 93 other entries retained their SHA-256 hashes, including the NAV and diving board models. See `.work/door-sound/release/` for the previous dump and hashes. The preceding `.work/spawns/release/reachability.log` records 800 directed paths between opposing starts without ladders.

For the current navigation build, sync all six prefabs and the bot script to Steam. Compile the script separately and add `-nav` alongside `-entities -vpkincr` in the map command above. With the same Mesa environment and `$cs` as above, use the following command for script-only changes.

```powershell
$scriptFile = "$cs\content\csgo_addons\death_pool_port\maps\scripts\death_pool_bots.js"
& "$cs\game\bin\win64\resourcecompiler.exe" -vulkan -threads 3 -fshallow -i $scriptFile -game "$cs\game\csgo" -nop4 -noassert
if ($LASTEXITCODE -ne 0) { throw 'Bot script build failed' }
```

Copy `maps/scripts/death_pool_bots.vjs_c` from the Steam runtime to the repository runtime after compiling. The spawn ladder build used the previous navigation VPK as its base. It changed only the NAV, map metadata and default entities among the 135 previous entries and added four markup models. All 132 other entries kept their hashes, including world physics, lighting, visibility and the diving board models. All 364 previous entity records retained their key values after ignoring compiler numbering. See `.work/ladders/release/files.csv` and `delta.csv`. Check the graph as well as the area count. A trial mesh connected the house to every spawn through only one staircase.

For a clean build or changes to geometry, physics, baked lighting or visibility, build `content/.../maps/fy_death_pool.vmap` with the game root at `game/csgo`. The last full map build used these main options.

```text
-vulkan -threads 3 -fshallow -maxtextureres 256 -dxlevel 110 -unbufferedio
-noassert -world -bakelighting -lightmapMaxResolution 512 -lightmapDoWeld
-lightmapVRadQuality 1 -lightmapLocalCompile -phys -vis -nav -lightmapcpu
-retail -breakpad -nop4
```

Set `-i <SteamRoot>/content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap` and `-game <SteamRoot>/game/csgo`. Check the current exit code and VPK output; do not use an old `.work` log as the source of truth. Do not copy temporary VRAD data (`_vrad3`) into the repository.

Compile `materials/death_pool/pool_water.vmat` before the map. Compile the two profiles separately because the map build can omit them. On this VM, set the process-local Mesa variables shown in the door section. With `$cs` set to the Steam game installation directory, run the following for the individual assets.

```powershell
$src = "$cs\content\csgo_addons\death_pool_port"
$assets = @(
    'materials\death_pool\pool_water.vmat'
    'lighting\postprocessing\fy_death_pool\fy_death_pool.vpost'
    'lighting\postprocessing\fy_death_pool\underwater.vpost'
)
foreach ($asset in $assets) {
    & "$cs\game\bin\win64\resourcecompiler.exe" -vulkan -threads 3 -fshallow -i "$src\$asset" -game "$cs\game\csgo" -nop4 -noassert
    if ($LASTEXITCODE -ne 0) { throw "Compile failed for $asset" }
}
```

Sync the compiled map, both `.vpost_c` files, the `.vmat_c` and every texture it references into the repository runtime. The material currently needs the ripple texture under `materials/death_pool/` and three compiler-generated textures under `materials/default/`. Inspect the material's `DATA` block with `resourceinfo.exe` if the names change. Rebuild the ZIP and check the package with `upload --addon death_pool_port --id 3864593697 --visibility public --stage_only` before publishing.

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

Copy the resulting `game/csgo_addons/death_pool_port/models/props_downtown/door_interior_112_01.vmdl_c` into the repository runtime add-on. Rebuild `dist/death_pool_port-runtime.zip` with `/` separators and update item `3864593697` using `--visibility public`.

### Package verification

The spawn ladder update changed the inner map VPK and the bot script. All 93 paths, sizes and SHA-256 hashes matched across the packed Workshop payload, Steam add-on, repository runtime and ZIP. The ZIP is 13,819,791 bytes. The Workshop data file `game/csgo_addons/vpks/3864593697/3864593697_000.vpk` is 19,190,915 bytes, SHA-256 `2491e7037396090f6421571a9b420413c4fd4738ebfbdf18e27ca3ad750b6bfa`. Refresh the file hash and Steam manifest ID after each upload.

At 18:09 CET the Steam subscription in this VM still had the previous navigation release. Between 18:11 and 18:13 three fresh anonymous SteamCMD downloads by item ID returned the earlier door sound release. The public Steam API `ISteamRemoteStorage/GetPublishedFileDetails/v1` reported `hcontent_file = 142196308109699070`. At 18:12 an anonymous download of that exact manifest matched both packed VPKs and `publish_data.txt` byte for byte. All 93 extracted entries matched the runtime. See `.work/ladders/release/steam-public.json` and `downloaded-files.csv`. The VM's subscription files were left under Steam's control.

SteamCMD was installed via Scoop (`extras/steamcmd`) for this optional check. Use the current published manifest for future releases. The command below downloaded the ladder release to SteamCMD's `steamapps/content/app_730/depot_730/` directory, separate from the Steam desktop subscription.

```powershell
steamcmd +login anonymous +download_depot 730 730 142196308109699070 +quit
```

## Test on another PC

Extract `dist/death_pool_port-runtime.zip` into the CS2 `game/csgo_addons/` directory and verify `.../game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk` exists.

The local ZIP launch path remains unresolved. On the Linux test PC, `map fy_death_pool` returned `invalid map name`; `map_workshop death_pool_port fy_death_pool` then reported that the map was not installed. Do not claim that the local ZIP method works yet.

Subscribe to item `3864593697`, wait for Steam and check the installed version using README. As host, select **only Death Pool** under **Play → Workshop Maps** and press **Go**. Check for both Casual and Competitive. Start each in a fresh lobby and compare the active settings with the table above. If the picker is missing, restart CS2 and Steam and recheck the published tags. A direct `map_workshop 3864593697 fy_death_pool` launch skips the menu test.

In a local Casual match, join a team and check both automatic filling and the manual `bot_add_ct` and `bot_add_t` commands. Across several rounds, check both spawn floors for players suspended under lights or trapped in ceilings after freeze time. Watch both stairways, the house, the pool edges, the narrow bridges and the diving board approaches. Check that bots bypass both pairs of spawn ladders. Try climbing, swimming and using a board both as a player and while controlling a bot. Check the pool, diving boards and doors for regressions.

The ZIP uses standard `/` separators and contains the map VPK. Add `-condebug` to Steam Launch Options to save diagnostics; the log is at `<CS2>/game/csgo/console.log`.
