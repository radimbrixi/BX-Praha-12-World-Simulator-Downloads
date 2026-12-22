[← Domů](../README.md)

# Hraní na druhém počítači

**Windows x64 · vývojová alfa 0.26.12.22.1**

**Přechod na alfu 0.26.12.22.1** — Ve hře otevři **Ctrl + U** a klávesou **G** přejdi na GitHub. Zálohuj složku `Saves`, ukonči hru a stáhni ZIP nebo MSI. Automatický instalátor přes **U → Enter** přijímá jen stabilní vydání.

**Stav testování**

Na testovacím počítači prošlo spuštění z nově rozbaleného ZIPu, výběr auta, jízda a načtení uloženého postupu v novém procesu. Instalace a odinstalace aktuální verze MSI na čistém systému Windows dosud čekají na ověření.

Při zkoušce ZIPu verze 0.26.12.18.1 v čistém prostředí Windows se zapnutou funkcí Smart App Control systém zablokoval knihovnu `GodotPlugins.dll` před otevřením nabídky. Stejnou blokaci jsme zaznamenali u verze 0.26.12.17.1. U vydání 0.26.12.22.1 zatím nemáme ověřené spuštění na čistých Windows 11 se zapnutou ochranou. Pokud ji uvidíš, nech ochranu zapnutou. Mezitím můžeš použít [webovou betu](web.md). Přibalený .NET ani přeinstalace WebView2 tuto blokaci nevyřeší.

## Přenosná hra v ZIPu

1. Otevři [veřejné vydání](https://github.com/radimbrixi/BX-Praha-12-World-Simulator-Downloads/releases/tag/0.26.12.22.1). Hru i návody získáš bez účtu na GitHubu.
2. V oddílu **Assets** stáhni [BX-Praha-12-Simulator-0.26.12.22.1-Windows-x64.zip](https://github.com/radimbrixi/BX-Praha-12-World-Simulator-Downloads/releases/download/0.26.12.22.1/BX-Praha-12-Simulator-0.26.12.22.1-Windows-x64.zip). Vedle je malý soubor s koncovkou `.sha256` pro kontrolu stažení.
3. ZIP má asi **2,11 GB** a rozbalená hra zabere dalších **2,22 GB**. Na disku si nech alespoň 5 GB volného místa. V Průzkumníku klikni na ZIP pravým tlačítkem a vyber **Extrahovat vše**. Pro každou verzi použij novou složku, kam můžeš zapisovat.
4. Uvnitř najdeš **BX Praha 12 Simulator.cmd**. Spusť ho dvojklikem. Součástí je **.NET 8.0.34 pro Windows x64**. U čisté instalace Windows může být při prvním spuštění potřeba připojení k internetu kvůli ověření podpisu. Ochranu Windows nech zapnutou. Při načítání se sestavuje terén, doprava i fasády. Další kopii hry mezitím nespouštěj.
5. Až uvidíš nabídku, stiskni **Enter** nebo **F1**. Přes **Esc** zobrazíš nápovědu, v této pauze hru ukončíš klávesou **Q**.

![Úvodní nabídka hry](../snimky/online-uvod.png)

Na úvodní obrazovce zvol **C** a potvrď auto klávesou **Enter**. K rozjezdu drž **W**, přes **A** a **D** zatáčej a přes **S** brzdi. Další možnosti najdeš v [průvodci hrou](pruvodce.md). Přes **Ctrl + U** otevřeš [aktualizace a statistiky](pruvodce.md#aktualizace-a-soukromí). Hlášení statistik je výchozím nastavením zapnuté, přes **S** ho vypneš.

## Testovací instalátor MSI

**[Stáhnout testovací MSI · 1,81 GB](https://github.com/radimbrixi/BX-Praha-12-World-Simulator-Downloads/releases/download/0.26.12.22.1/BX-Praha-12-0.26.12.22.1-x64.msi)** · [Kontrolní součet MSI](https://github.com/radimbrixi/BX-Praha-12-World-Simulator-Downloads/releases/download/0.26.12.22.1/BX-Praha-12-0.26.12.22.1-x64.msi.sha256)

**MSI není digitálně podepsané.** Instaluje stejnou hru jako ZIP. Ke hraní stačí jedna z těchto dvou variant. U vydání 0.26.12.22.1 odpovídá všech 935 souborů v soupisu instalátoru obsahu ZIPu včetně velikostí a otisků SHA-256. Instalaci, opravu a odinstalaci v čistém Windows Sandboxu jsme vyzkoušeli u verze 0.26.12.18.1. Při spuštění ze zástupce zablokoval Smart App Control knihovnu `GodotPlugins.dll`. Pokud chceš zachovat stávající rozehranou instalaci, nejprve si uschovej kopii složky **Saves**. Při hlášení o blokaci ochranu nevypínej.

1. Zkontroluj otisk MSI podle pokynů níže. Spusť instalátor a přečti si podmínky.
2. Po instalaci najdeš **BX Praha 12 World Simulator** v nabídce Start i na ploše. Hra se instaluje pro aktuálního uživatele do `%LOCALAPPDATA%\Programs\BX Praha 12 Simulator`.
3. Při odinstalaci použij **Nastavení → Aplikace → Nainstalované aplikace**. Složku s postupem zálohuj před opravou i odinstalací.

## Kino a výuka jazyků

Pro video v [Kině Modřany](skore.md#72-kino-modřany) a web Dente di Leone na počítači přes **F2 → 2** potřebuješ internet a **Microsoft Edge WebView2 Runtime**. Pokud obě služby fungují, nic nedoinstalovávej.

Pokud hra hlásí chybějící WebView2, ukonči ji. Ve složce hry spusť přibalený instalátor **Runtime/MicrosoftEdgeWebView2RuntimeInstallerX64.exe**, dokonči instalaci a znovu spusť hru. U instalace přes MSI najdeš složku `Runtime` v `%LOCALAPPDATA%\Programs\BX Praha 12 Simulator`. Jde o ruční zálohu pro počítače bez WebView2. Ochrany Windows nevypínej. Když je nedostupný samotný jazykový web, můžeš si [procvičit slovíčka bez internetu](hry.md#výuka-jazyků-a-procvičování-bez-internetu).

## Uložený postup

Po ukončení hry si z původní složky zkopíruj celou složku **Saves** vedle složky **Game** v novém umístění. Pokud už jsi hrál na obou počítačích, nejdřív si obě složky zálohuj. Hra automaticky neslučuje dva různé postupy. Přes **F1 → S** po spuštění ověř počet činností a XP. ZIP je bez osobního postupu hráče.

## Když se hra nespustí

| Co vidíš | Co zkontrolovat |
|---|---|
| Jen návod a obrázky | Vrať se k vydání a vyber soubor s koncovkou **Windows-x64.zip**. |
| Hlášku o chybějících souborech | Rozbal celý archiv včetně **Runtime**, **.data** a **Game**. Nepřenášej samotný spouštěč. |
| Potíže se zápisem skóre | Přesuň rozbalenou hru do vlastní složky v Dokumentech. |
| Prázdné okno nebo pád | Zkontroluj, že jde o 64bitová Windows. Při hlášení připoj model grafiky, verzi ovladače a přesný text chyby. |

Ve Windows může ochrana počítače odmítnout nepodepsanou vývojovou verzi. V takovém případě nech zabezpečení zapnuté a nahlas přesné znění chyby.

## Kontrola ZIPu nebo instalátoru

| Soubor | SHA-256 |
| --- | --- |
| ZIP | `2e088960308a57028eb3ab14e60b9a3164c412d8da697d3946ea8e5325999f07` |
| MSI | `85cfb6b3187293cfe0556482105bd9978846182a0f6931b4087b03ef3bdb0312` |

Ulož vedle staženého souboru také [otisk ZIPu](https://github.com/radimbrixi/BX-Praha-12-World-Simulator-Downloads/releases/download/0.26.12.22.1/BX-Praha-12-Simulator-0.26.12.22.1-Windows-x64.zip.sha256) nebo [otisk MSI](https://github.com/radimbrixi/BX-Praha-12-World-Simulator-Downloads/releases/download/0.26.12.22.1/BX-Praha-12-0.26.12.22.1-x64.msi.sha256) ze stejného vydání.

Ve složce se staženými soubory otevři PowerShell. Pro instalátor nahraď název na prvním řádku názvem `BX-Praha-12-0.26.12.22.1-x64.msi`. Výsledkem musí být **True**. Pokud vyjde **False**, soubor nespouštěj.

```powershell
$soubor = 'BX-Praha-12-Simulator-0.26.12.22.1-Windows-x64.zip'
(Get-FileHash -LiteralPath $soubor -Algorithm SHA256).Hash -eq ((Get-Content -LiteralPath "$soubor.sha256") -split '\s+')[0]
```

[První jízda](mesto.md) · [Vlaky a metro](koleje.md) · [Služby a výlety](sluzby.md)
