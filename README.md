# Fresh Greens

Jednostránkový web pro fiktivní obchod na SkimoRP. Bez instalace, sestavování nebo vlastního serveru.

## 1. Publikování na GitHub Pages

1. V GitHubu vytvoř nový veřejný repozitář, například `fresh-greens`.
2. Rozbal stažený ZIP a do kořenové složky repozitáře nahraj **všechny soubory** (index.html, catalog.js, hero.webp a README.md). Nedávej je do další podsložky.
3. V repozitáři otevři Settings → Pages. Vyber Deploy from a branch, větev main a složku / (root), poté Save.
4. Po dokončení nasazení otevři adresu, kterou GitHub zobrazí v sekci Pages.
5. Odkaz na tuto jedinou stránku použij v Leosightu. Navigace nevyžaduje žádné další stránky.

## 2. Správa sortimentu a dostupnosti

Otevři v repozitáři soubor **catalog.js** a klikni na tužku (Edit this file). Uprav hodnotu `status` u daného zboží a změny ulož tlačítkem Commit changes. Po nasazení GitHub Pages uvidí změnu všichni návštěvníci.

| Hodnota status | Význam na webu |
| --- | --- |
| `"available"` | Skladem |
| `"limited"` | Omezené množství |
| `"unavailable"` | Vyprodáno |
| `"unknown"` | Dostupnost nepotvrzena |

Například:
```js
{ id: "apple", name: "Jablka", category: "Ovoce", unit: "kg", status: "available", price: null, icon: "🍎" },
```

- `name` je název, `unit` jednotka, `price` je cena za jednotku v Kč (např. `120`), nebo `null`, pokud má být cena na dotaz.
- `id` musí být unikátní pro každý produkt.
- `updated` může obsahovat datum/čas poslední aktualizace, např. `"17. 12. 2026"`.
- `location` a `hours` doplň podle skutečnosti.
- Výchozí data jsou **ukázková**. Nejdříve je uprav podle skutečného skladu, poté změň `demo: true` na `demo: false`.

Dostupnost nesnižuje košík automaticky; po vyřízení objednávky ji uprav ručně. Změny na GitHubu může provádět jen člověk, který má právo zápisu do repozitáře.

## 3. Objednávky e-mailem

GitHub Pages samotné e-maily neodesílá. Web využívá externí službu FormSubmit (https://formsubmit.co/).

1. V catalog.js je již nastavený e-mail Fresh Greens. Veřejný zdrojový kód GitHubu jej bude obsahovat. Po aktivaci jej můžeš nahradit anonymním tokenem.
2. Nejprve publikuj s `demo: true`, aby byly všechny objednávky označeny jako zkušební.
3. Vyzkoušej testovací objednávku. Při prvním použití FormSubmit zašle žádost o potvrzení adresy. Otevři potvrzovací e-mail a potvrď adresu.
4. Pokud ti potvrzení poskytne anonymní token pro skrytí adresy, nahraď jím hodnotu orderRecipient a změnu publikuj.
5. Znovu vyzkoušej testovací objednávku a ověř, že ji opravdu obdržíš. Teprve poté uprav skutečný sortiment, nastav `demo: false`, publikuj a sdílej odkaz s hráči.

FormSubmit je externí poskytovatel; jeho aktuální podmínky, limity, ochranu proti spamu a doručování je nutné ověřit při nasazení. Formulář předává jméno herní postavy, IC telefon, objednané potraviny a nepovinnou poznámku. Nežádej skutečné osobní údaje hráčů.
Objednávka neprovádí platbu ani automatickou rezervaci. Vyřizuješ ji ručně.

Dokumentace: https://formsubmit.co/documentation
AJAX: https://formsubmit.co/ajax-documentation

## 4. Lokální náhled

Rozbal soubory, ponech je pohromadě a otevři index.html v běžném prohlížeči. Ukázkový režim umožňuje testovat katalog, košík a označené zkušební objednávky; doručování ověř až na publikovaném webu.
