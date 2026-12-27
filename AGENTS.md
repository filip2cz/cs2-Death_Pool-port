# AGENTS.md — Death Pool pro CS2

## Cíl a názvy

Tento repozitář obsahuje port mapy Death Pool z [CS:GO Workshopu](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537) do CS2. Název addonu je `death_pool_port`; jméno mapy pro Hammer i příkaz `map` je `fy_death_pool`.

## Kde co je

- `content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap` — aktuální editovatelný Source 2 vstup. Ten se předává ResourceCompileru.
- `content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf` — dekompilovaný a upravený Source 1 VMF pro referenci. Není to Source 2 mapa a ResourceCompiler ho přímo nekompiluje.
- `content/csgo_addons/death_pool_port/maps/prefabs/fy_death_pool/` — šest prefabů, na které odkazuje `.vmap`; při úpravě mapy je zachovej.
- `content/csgo_addons/death_pool_port/materials/`, `models/`, `sounds/`, `soundevents/` a `lighting/postprocessing/` — zdrojové assety addonu.
- `game/csgo_addons/death_pool_port/` — zkompilovaný runtime addon včetně `addoninfo.txt`, assetů a `maps/fy_death_pool.vpk`.
- `dist/death_pool_port-runtime.zip` — přenosný runtime balíček pro jiné PC. ZIP má v kořeni složku `death_pool_port` a používá přenosné `/` oddělovače cest; rozbal ji do `<CS2>/game/csgo_addons/`. Obsahuje všech 85 runtime souborů včetně mapového VPK.
- `.work/` — lokální pracovní data, původní BSP a diagnostika. Je ignorovaná Gitem a není potřeba pro běžný build.

Upravuj zdrojové soubory pod `content/`. Soubory pod `game/` a ZIP v `dist/` jsou build výstup; po změně zdroje je znovu vytvoř.

## Pravidla údržby dokumentace

Po každé změně projektu aktualizuj **tento `AGENTS.md` i `README.md`**, aby oba popisovaly aktuální realitu. Zahrň relevantní změny zdrojů, build výstupů, postupu spuštění a známých omezení; neuváděj plánované nebo neověřené věci jako hotové.

## Stav sestavení

ResourceCompiler mapu úspěšně sestavil: **90 zkompilovaných souborů, 0 chyb, 0 přeskočených**, výstupní `fy_death_pool.vpk` má 9 177 875 bajtů. MD5 VPK (`1ba238a2eeb69055a58e6e0f94ac7e26`) odpovídá hodnotě z build logu. Poslední běh trval 66:34; velkou část času zabral výpočet VIS a pečení světel. Samotné spuštění mapy v herním klientu zatím ověřené není.

### Omezení z build logu

- Výsledný `.nav` má 0 oblastí, protože kompilátor nenašel walkable seeds. Hráči se mohou spawnovat, ale boti nemají navigační síť.
- Mapa nemá `toolslightmapres` volume. Světla se upekla, ale kompilátor upozornil na suboptimální rozlišení lightmap.
- Fyzikální hull se nepodařilo vytvořit pro dvě převedené entity: `unnamed_3_1306` a `unnamed_3_1308`.
- VRAD při sestavení přes softwarový Vulkan renderer vypsal nefatální assert zprávy, ale ResourceCompiler doběhl s návratovým kódem 0 a VPK zapsal i zkontroloval.

## Portovací změny

Původní BSP se dekompiloval na 981 brushů a 505 entit. VMF obsahuje mimo jiné úpravy 114 světel, 8 doplněných spawnů pro 20 hráčů na tým a opravu čtyř tenkých `trigger_push` padů. Source1Import odstranil `func_areaportal`, `shadow_control` a `water_lod_control`.

## Build prostředí a historie problému

Build se prováděl na Windows VM se Steam instalací v:

```text
C:\Program Files (x86)\Steam\steamapps\common\Counter-Strike Global Offensive
```

Na této VM se `source1import.exe` i ResourceCompiler při použití Microsoft Basic Render Driver/WARP hroutily. Port se podařilo zkompilovat přes Mesa3D llvmpipe (Vulkan). Mesa bylo nainstalováno přes Scoop; běh kompilátorů používal process-local `PATH`, `VK_ICD_FILENAMES`, `VK_DRIVER_FILES` a `-vulkan`. Nepotřebné globální proměnné nenastavuj. Na jiném PC nejdřív zkus normální GPU renderer; softwarový llvmpipe je pomalý.

Mapu sestavuj z `content/.../maps/fy_death_pool.vmap`, s addon game rootem `game/csgo`. Poslední build použil tyto hlavní volby:

```text
-vulkan -threads 3 -fshallow -maxtextureres 256 -dxlevel 110 -unbufferedio
-noassert -world -bakelighting -lightmapMaxResolution 512 -lightmapDoWeld
-lightmapVRadQuality 1 -lightmapLocalCompile -phys -vis -nav -lightmapcpu
-retail -breakpad -nop4
```

Přidej `-i <SteamRoot>/content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap` a `-game <SteamRoot>/game/csgo`. Pro další buildy nepoužívej starý `.work` log jako zdroj pravdy; sleduj návratový kód a aktuální výstup VPK. Do repozitáře nekopíruj dočasná VRAD data (`_vrad3`).

## Test na jiném PC

Na cílovém PC rozbal `dist/death_pool_port-runtime.zip` do složky CS2 `game/csgo_addons/`. Pak spusť CS2 a v konzoli načti místní addon map příkazem:

```text
map_workshop death_pool_port fy_death_pool
```

Syntaxe je `map_workshop <addon> <map>`. Workshop Tools nejsou pro spuštění už zkompilovaného runtime addonu nutné. Pro ukládání diagnostiky přidej do Launch Options `-condebug`; log pak leží v `<CS2>/game/csgo/console.log`.

Při testu na Linuxu uživatelův log ukázal argument `-addon death_pool_port`, ale host loop hlásil `addons []` a následný holý `map fy_death_pool` skončil `invalid map name`. Doporučený příkaz pro místní addon je `map_workshop death_pool_port fy_death_pool`; neopakuj samotné `map fy_death_pool` jako jediný způsob připojení addonu. Původní PowerShell ZIP navíc ukládal Windows zpětná lomítka jako oddělovače položek, což se na Linuxu nemusí rozbalit jako adresáře. Archiv byl znovu vytvořen se standardními `/`; ověř cestu `.../game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk`.
