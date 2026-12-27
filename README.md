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

## Přidání do CS2 a spuštění

Hotový runtime addon je připravený v [ZIP balíčku](dist/death_pool_port-runtime.zip). ZIP používá přenosné `/` oddělovače cest, takže ho lze rozbalit ve Windows i Linuxu. Na cílovém PC:

1. Najdi instalační složku CS2 ve své Steam knihovně. Na Linuxu bývá `~/.local/share/Steam/steamapps/common/Counter-Strike Global Offensive`; na Windows `Steam\steamapps\common\Counter-Strike Global Offensive`. Steam knihovnu můžeš mít i jinde.
2. Rozbal ZIP do podsložky `game/csgo_addons` uvnitř této složky. Výsledná cesta k mapě musí být například `.../Counter-Strike Global Offensive/game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk`.
3. Spusť CS2 běžným způsobem, otevři vývojářskou konzoli a zadej:

   ```text
   map_workshop death_pool_port fy_death_pool
   ```

Příkaz má tvar `map_workshop <addon> <map>`. Konzoli případně zapni v **Nastavení → Klávesnice/myš → Toggle Console**. Pro spuštění hotové mapy nejsou Workshop Tools potřeba. Pokud chceš uložit výpis konzole, přidej do Steam launch options `-condebug`; log se vytvoří v `<CS2>/game/csgo/console.log`.

Jestli konzole vypíše `invalid map name`, ověř, že VPK leží přesně v `game/csgo_addons/death_pool_port/maps/fy_death_pool.vpk` a že jsi zadal celý příkaz `map_workshop death_pool_port fy_death_pool`.

## Otevření zdroje ve Workshop Tools

Pro úpravy mapy otevři v CS2 Workshop Tools addon `death_pool_port` a v Hammeru načti `maps/fy_death_pool.vmap`. Po změnách zkompiluj VMAP znovu; runtime ZIP v `dist/` se po buildu musí také aktualizovat.
