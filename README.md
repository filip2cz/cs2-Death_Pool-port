# Death Pool — port do CS2

Zdrojová mapa: [Death Pool na Steam Workshopu](https://steamcommunity.com/sharedfiles/filedetails/?id=631383537). Cílový addon má název `death_pool_port`.

## Stav portu

Mapa je převedená a zkompilovaná pro CS2.

- [Zdrojový VMF](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmf) je dekompilovaná Source 1 mapa s portovacími úpravami.
- [Zdrojový VMAP](content/csgo_addons/death_pool_port/maps/fy_death_pool.vmap) je aktuální mapa pro Source 2 Hammer. Její prefabové závislosti jsou v `maps/prefabs/fy_death_pool/`.
- [Runtime VPK](game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk) obsahuje zkompilovanou mapu a její mapové zdroje.
- [Zkompilované assety addonu](game/csgo_addons/death_pool_port/) obsahují materiály, modely, zvuky a postprocess.

ResourceCompiler dokončil 90 souborů bez chyb a vytvořil VPK o velikosti 9,18 MB. Kompilace trvala 66 minut; na této VM běžel Vulkan přes softwarový renderer Mesa llvmpipe.

## Úpravy mapy

Původní BSP se dekompiloval na 981 brushů a 505 entit. Portovací úpravy zahrnují nastavení 114 světel, 8 doplněných spawnů pro 20 hráčů v každém týmu a opravu 4 tenkých `trigger_push` padů.

## Známá omezení výstupu

- Kompilátor nevytvořil navigační oblasti: hlásil, že nenašel walkable seeds, a výsledný `.nav` má 0 oblastí. Hráči se mohou spawnovat, ale boti nemají navigační síť.
- Mapa nemá `toolslightmapres` volume. Světla jsou upečená, ale kompilátor upozornil na suboptimální rozlišení lightmap.
- Fyzikální hull se nepodařilo vytvořit pro dvě převedené entity (`unnamed_3_1306` a `unnamed_3_1308`). Zbytek kompilace doběhl úspěšně.

## Otevření a spuštění

V CS2 Workshop Tools otevři addon `death_pool_port` a v Hammeru načti `maps/fy_death_pool.vmap`. Zkompilovanou mapu lze spustit příkazem `map fy_death_pool` v herní konzoli.