
 // Źródło: Twoje pliki Excel i PDF, z poprawkami opisanymi w czacie.
// DAWKOWANIE: z notatek pochodzi tylko ASA i metoprolol. Resztę sprawdź z ChPL/wykładem.
const DRUGS = [
  {
    nazwa: "Kwas acetylosalicylowy", lacina: "Acidum acetylsalicylicum", grupa: "NLPZ, lek przeciwpłytkowy",
    postac: ["Tabletki"],
    mechanizm: "Nieodwracalnie hamuje COX-1 i COX-2, zmniejsza syntezę prostaglandyn i tromboksanu A2; hamuje agregację płytek na cały okres ich życia (7–10 dni)",
    dawkowanie: "Doustnie, dorośli: przeciwbólowo i przeciwgorączkowo 300–1000 mg jednorazowo; kardiologicznie 75–150 mg na dobę",
    wskazania: ["Ból o małym lub umiarkowanym nasileniu", "Gorączka", "Zawał serca i prewencja wtórna po zawale", "Choroba wieńcowa"],
    przeciwwskazania: ["Nadwrażliwość na salicylany", "Czynna choroba wrzodowa żołądka lub dwunastnicy", "Skaza krwotoczna", "Ciężka niewydolność wątroby, nerek lub serca", "Wiek poniżej 12 lat (ryzyko zespołu Reye'a)", "III trymestr ciąży"],
    efekty_uboczne: ["Krwawienia z przewodu pokarmowego", "Choroba wrzodowa", "Astma aspirynowa", "Szumy uszne", "Uszkodzenie wątroby i nerek", "Zespół Reye'a u dzieci"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Budezonid", lacina: "Budesonidum", grupa: "Glikokortykosteroid wziewny",
    postac: ["Zawiesina do nebulizacji"],
    mechanizm: "Wiąże się z receptorem glikokortykosteroidowym, pobudza syntezę lipokortyny hamującej fosfolipazę A2 i zmniejsza wytwarzanie cytokin, prostaglandyn i leukotrienów",
    dawkowanie: "Nebulizacja: krup 2 mg jednorazowo (lub 2 × 1 mg co 30 min); astma: dorośli 1–2 mg, dzieci 0,5–1 mg",
    wskazania: ["Astma oskrzelowa", "Zespół krupu", "POChP w wybranych sytuacjach"],
    przeciwwskazania: ["Nadwrażliwość na budezonid", "Czynna gruźlica płuc (szczególna ostrożność)"],
    efekty_uboczne: ["Kandydoza jamy ustnej i gardła", "Kaszel", "Chrypka", "Paradoksalny skurcz oskrzeli", "Zapalenie płuc u chorych na POChP"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Kaptopryl", lacina: "Captoprilum", grupa: "Inhibitor konwertazy angiotensyny (ACE)",
    postac: ["Tabletki"],
    mechanizm: "Hamuje ACE i przekształcanie angiotensyny I w II, przez co rozszerza naczynia i zmniejsza wydzielanie aldosteronu; zwiększa stężenie bradykininy",
    dawkowanie: "Doustnie, dorośli z nadciśnieniem: początkowo 25–50 mg na dobę w 2 dawkach, maksymalnie 150 mg na dobę",
    wskazania: ["Nadciśnienie tętnicze", "Przewlekła niewydolność serca", "Stan po zawale serca", "Nefropatia cukrzycowa"],
    przeciwwskazania: ["Obrzęk naczynioruchowy po inhibitorze ACE w wywiadzie", "II i III trymestr ciąży", "Obustronne zwężenie tętnic nerkowych"],
    efekty_uboczne: ["Suchy kaszel", "Hiperkaliemia", "Hipotonia", "Zaburzenia smaku", "Obrzęk naczynioruchowy", "Zawroty głowy"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Klemastyna", lacina: "Clemastinum", grupa: "Lek przeciwhistaminowy H1 I generacji",
    postac: ["Tabletki", "Syrop", "Roztwór do wstrzykiwań"],
    mechanizm: "Blokuje receptory histaminowe H1 obwodowo i w OUN, co łagodzi objawy alergii i wywołuje sedację",
    dawkowanie: "Doustnie, dorośli i młodzież powyżej 12 lat: 1 mg 2 razy na dobę",
    wskazania: ["Reakcje alergiczne", "Pokrzywka i świąd", "Katar sienny", "Obrzęk naczynioruchowy (wspomagająco)"],
    przeciwwskazania: ["Jaskra z zamkniętym kątem przesączania", "Przerost prostaty z zaleganiem moczu", "Jednoczesne stosowanie inhibitorów MAO", "Karmienie piersią", "Małe dzieci (granica wieku zależy od preparatu)"],
    efekty_uboczne: ["Senność i sedacja", "Zaburzenia koordynacji", "Suchość w ustach", "Zaparcia", "Zawroty głowy"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Drotaweryna", lacina: "Drotaverini hydrochloridum", grupa: "Spazmolityk miotropowy",
    postac: ["Tabletki", "Czopki", "Roztwór do wstrzykiwań"],
    mechanizm: "Hamuje fosfodiesterazę 4 (PDE4), zwiększa stężenie cAMP i powoduje rozkurcz mięśni gładkich",
    dawkowanie: "Doustnie, dorośli: 120–240 mg na dobę w 2–3 dawkach podzielonych",
    wskazania: ["Skurcze dróg żółciowych", "Skurcze dróg moczowych i kolka nerkowa", "Skurcze przewodu pokarmowego", "Bolesne miesiączkowanie"],
    przeciwwskazania: ["Ciężka niewydolność wątroby, nerek lub serca", "Blok przedsionkowo-komorowy II–III stopnia", "Wiek poniżej 6 lat", "Okres porodu"],
    efekty_uboczne: ["Ból i zawroty głowy", "Bezsenność", "Kołatanie serca", "Niedociśnienie", "Nudności", "Zaparcia"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Furosemid", lacina: "Furosemidum", grupa: "Diuretyk pętlowy",
    postac: ["Tabletki", "Roztwór do wstrzykiwań"],
    mechanizm: "Hamuje kotransporter Na+/K+/2Cl- w ramieniu wstępującym pętli Henlego, zwiększając wydalanie jonów i wody",
    dawkowanie: "Doustnie, dorośli z obrzękami: zwykle początkowo 40 mg rano, następnie dawka dobierana do odpowiedzi",
    wskazania: ["Obrzęki w niewydolności serca, nerek lub wątroby", "Obrzęk płuc", "Nadciśnienie tętnicze", "Wymuszenie diurezy", "Hiperkalcemia"],
    przeciwwskazania: ["Bezmocz", "Hipowolemia i odwodnienie", "Ciężka hipokaliemia", "Ciężka hiponatremia", "Śpiączka wątrobowa", "Nadwrażliwość na furosemid lub sulfonamidy"],
    efekty_uboczne: ["Hipokaliemia", "Hiponatremia", "Odwodnienie", "Ototoksyczność", "Hiperglikemia", "Hiperurykemia"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Nitrogliceryna", lacina: "Glyceroli trinitras", grupa: "Azotan",
    postac: ["Tabletki podjęzykowe", "Aerozol podjęzykowy", "Plastry", "Postać dożylna"],
    mechanizm: "Uwalnia tlenek azotu, aktywuje cyklazę guanylową i zwiększa cGMP; rozszerza głównie żyły, zmniejszając obciążenie wstępne serca",
    dawkowanie: "Podjęzykowo, dorośli: 0,4 mg aerozolu w napadzie dławicy, w razie potrzeby co 5 min do 3 dawek",
    wskazania: ["Napad dławicy piersiowej", "Zapobieganie dławicy przed wysiłkiem", "Ostre zespoły wieńcowe", "Kardiogenny obrzęk płuc"],
    przeciwwskazania: ["Stosowanie inhibitorów PDE5, np. sildenafilu", "Ciężkie niedociśnienie lub wstrząs", "Hipowolemia", "Kardiomiopatia przerostowa z zawężeniem drogi odpływu", "Zwiększone ciśnienie śródczaszkowe", "Ciężka niedokrwistość"],
    efekty_uboczne: ["Ból głowy", "Hipotonia ortostatyczna", "Tachykardia", "Zawroty głowy", "Zaczerwienienie twarzy"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Glukagon", lacina: "Glucagoni hydrochloridum", grupa: "Hormon hiperglikemizujący",
    postac: ["Proszek i rozpuszczalnik do wstrzykiwań"],
    mechanizm: "Pobudza receptory wątrobowe, zwiększa cAMP i nasila glikogenolizę oraz glukoneogenezę, podnosząc glikemię",
    dawkowanie: "Domięśniowo lub podskórnie w ciężkiej hipoglikemii: dorośli 1 mg, dzieci poniżej 25 kg 0,5 mg",
    wskazania: ["Ciężka hipoglikemia", "Zahamowanie perystaltyki podczas badań diagnostycznych", "Zatrucie beta-blokerami"],
    przeciwwskazania: ["Guz chromochłonny nadnerczy", "Nadwrażliwość na glukagon", "Insulinoma (szczególna ostrożność)"],
    efekty_uboczne: ["Nudności", "Wymioty", "Ból brzucha", "Tachykardia"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Glukoza 5%", lacina: "Glucosum 5%", grupa: "Płyn infuzyjny, roztwór węglowodanów",
    postac: ["Roztwór do wlewu dożylnego"],
    mechanizm: "Dostarcza energii, a po zmetabolizowaniu glukozy pozostaje wolna woda, która przechodzi do komórek i je nawadnia",
    dawkowanie: "Wlew dożylny, dorośli: indywidualnie, orientacyjnie 500–3000 ml na dobę",
    wskazania: ["Odwodnienie hipertoniczne", "Uzupełnianie wody i węglowodanów", "Rozcieńczalnik zgodnych leków"],
    przeciwwskazania: ["Hiperglikemia i niewyrównana cukrzyca", "Przewodnienie", "Hipokaliemia", "Obrzęk płuc", "Świeży uraz głowy lub udar niedokrwienny"],
    efekty_uboczne: ["Hiperglikemia", "Cukromocz", "Hiponatremia z rozcieńczenia", "Hipokaliemia", "Obrzęki", "Zapalenie żyły"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Glukoza 20%", lacina: "Glucosum 20%", grupa: "Płyn infuzyjny, hipertoniczny roztwór glukozy",
    postac: ["Roztwór do wstrzykiwań lub infuzji"],
    mechanizm: "Szybko zwiększa glikemię i dostarcza energii; jako roztwór hipertoniczny przyciąga wodę do naczyń",
    dawkowanie: "Dożylnie w ciężkiej hipoglikemii: 0,2 g glukozy/kg mc., czyli 1 ml/kg mc.",
    wskazania: ["Hipoglikemia", "Żywienie pozajelitowe", "Hiperkaliemia (razem z insuliną)"],
    przeciwwskazania: ["Hiperglikemia", "Śpiączka hiperosmolarna", "Przewodnienie", "Nieleczona hipokaliemia", "Świeży udar mózgu"],
    efekty_uboczne: ["Hiperglikemia", "Glukozuria", "Odwodnienie osmotyczne", "Podrażnienie lub zapalenie żyły", "Zaburzenia elektrolitowe"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Hydrokortyzon", lacina: "Hydrocortisonum", grupa: "Glikokortykosteroid",
    postac: ["Roztwór do wstrzykiwań", "Krem", "Maść", "Tabletki"],
    mechanizm: "Wiąże się z receptorem glikokortykosteroidowym, zmienia ekspresję genów i przez lipokortynę hamuje fosfolipazę A2 oraz syntezę mediatorów zapalenia",
    dawkowanie: "Dożylnie w stanach nagłych, dorośli: zwykle 100–500 mg",
    wskazania: ["Niewydolność kory nadnerczy", "Wstrząs anafilaktyczny (uzupełniająco po adrenalinie)", "Ciężkie zaostrzenie astmy", "Choroby autoimmunologiczne", "Atopowe zapalenie skóry"],
    przeciwwskazania: ["Układowe zakażenie grzybicze", "Nadwrażliwość na hydrokortyzon", "Miejscowo: zakażenia skóry", "Miejscowo: trądzik różowaty"],
    efekty_uboczne: ["Zespół Cushinga", "Zahamowanie czynności nadnerczy", "Hiperglikemia", "Osteoporoza", "Zanik skóry i rozstępy", "Zahamowanie wzrostu u dzieci"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Hydroksyzyna", lacina: "Hydroxyzinum", grupa: "Lek przeciwhistaminowy H1 I generacji, przeciwlękowy",
    postac: ["Tabletki", "Syrop"],
    mechanizm: "Blokuje receptory H1 w OUN i obwodowo oraz działa cholinolitycznie; uspokaja, zmniejsza lęk i świąd",
    dawkowanie: "Doustnie, dorośli w leczeniu lęku: 50 mg na dobę w dawkach podzielonych, maksymalnie 100 mg na dobę",
    wskazania: ["Leczenie lęku", "Świąd i pokrzywka", "Premedykacja przed zabiegiem"],
    przeciwwskazania: ["Wydłużony odstęp QT", "Stosowanie leków wydłużających QT", "Znacząca bradykardia", "Porfiria", "Ciąża i karmienie piersią"],
    efekty_uboczne: ["Senność", "Suchość w jamie ustnej", "Ból głowy", "Zmęczenie", "Zaparcia", "Wydłużenie odstępu QT"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Hioscyna", lacina: "Hyoscini butylbromidum", grupa: "Cholinolityk, lek rozkurczowy",
    postac: ["Tabletki", "Czopki"],
    mechanizm: "Obwodowo blokuje receptory muskarynowe i rozkurcza mięśnie gładkie; jako związek czwartorzędowy słabo przenika do OUN",
    dawkowanie: "Doustnie, dorośli: 10–20 mg 3–5 razy na dobę",
    wskazania: ["Kolka jelitowa", "Kolka żółciowa", "Kolka nerkowa", "Dyskineza dróg żółciowych", "Bolesne miesiączkowanie"],
    przeciwwskazania: ["Jaskra z wąskim kątem przesączania", "Przerost prostaty z zatrzymaniem moczu", "Niedrożność przewodu pokarmowego", "Tachykardia"],
    efekty_uboczne: ["Suchość w jamie ustnej", "Tachykardia", "Zaburzenia widzenia", "Zaparcia", "Zawroty głowy"],
    antidotum: "Fizostygmina"
  },
  {
    nazwa: "Ibuprofen", lacina: "Ibuprofenum", grupa: "NLPZ",
    postac: ["Tabletki"],
    mechanizm: "Odwracalnie hamuje COX-1 i COX-2, zmniejszając syntezę prostaglandyn; słabo i odwracalnie hamuje agregację płytek",
    dawkowanie: "Doustnie, dorośli bez recepty: 200–400 mg co 4–6 h, maksymalnie 1200 mg na dobę",
    wskazania: ["Ból słaby do umiarkowanego", "Gorączka", "Bolesne miesiączkowanie", "Reumatoidalne zapalenie stawów", "Choroba zwyrodnieniowa stawów"],
    przeciwwskazania: ["Czynna choroba wrzodowa", "III trymestr ciąży", "Skaza krwotoczna", "Ciężka niewydolność nerek, wątroby lub serca", "Astma aspirynowa"],
    efekty_uboczne: ["Krwawienie z przewodu pokarmowego", "Nudności i zgaga", "Uszkodzenie nerek", "Wzrost ciśnienia krwi", "Obrzęki"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Ketoprofen", lacina: "Ketoprofenum", grupa: "NLPZ",
    postac: ["Tabletki"],
    mechanizm: "Silnie hamuje COX-1 i COX-2, zmniejszając syntezę prostaglandyn; wpływa też na szlak lipooksygenazy",
    dawkowanie: "Doustnie, dorośli: 50–100 mg jednorazowo, maksymalnie 200 mg na dobę",
    wskazania: ["Reumatoidalne zapalenie stawów", "Choroba zwyrodnieniowa stawów", "Ból pooperacyjny", "Bolesne miesiączkowanie"],
    przeciwwskazania: ["Czynna choroba wrzodowa", "III trymestr ciąży", "Skaza krwotoczna", "Ciężka niewydolność nerek, wątroby lub serca", "Nadwrażliwość na salicylany lub inne NLPZ"],
    efekty_uboczne: ["Krwawienie z przewodu pokarmowego", "Choroba wrzodowa", "Uszkodzenie nerek", "Nadciśnienie", "Skurcz oskrzeli", "Niestrawność"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Lidokaina", lacina: "Lidocaini hydrochloridum", grupa: "Lek miejscowo znieczulający, przeciwarytmiczny klasy IB",
    postac: ["Żel", "Aerozol", "Roztwór do wstrzykiwań"],
    mechanizm: "Odwracalnie blokuje kanały sodowe, hamując przewodzenie bodźców nerwowych; w komorach serca skraca potencjał czynnościowy",
    dawkowanie: "Dożylnie w arytmiach komorowych, dorośli: 1–1,5 mg/kg mc. jako dawka początkowa",
    wskazania: ["Znieczulenie miejscowe", "Komorowe zaburzenia rytmu", "Zmniejszenie dyskomfortu przy sondowaniu"],
    przeciwwskazania: ["Nadwrażliwość na amidowe leki znieczulające", "Dożylnie: zaawansowany blok przedsionkowo-komorowy", "Dożylnie: ciężka bradykardia", "Zespół chorego węzła zatokowego", "Wstrząs kardiogenny"],
    efekty_uboczne: ["Drgawki", "Bradykardia", "Spadek ciśnienia", "Drętwienie i mrowienie", "Senność"],
    antidotum: "Brak swoistego; w ciężkim zatruciu układowym emulsja lipidowa"
  },
  {
    nazwa: "Loperamid", lacina: "Loperamidi hydrochloridum", grupa: "Lek przeciwbiegunkowy, agonista receptorów opioidowych μ",
    postac: ["Tabletki"],
    mechanizm: "Pobudza receptory opioidowe μ w ścianie jelita, hamuje perystaltykę, zwiększa wchłanianie wody i napięcie zwieracza odbytu",
    dawkowanie: "Doustnie, dorośli z ostrą biegunką: 4 mg na początek, potem 2 mg po każdym luźnym stolcu; nie przekraczać maksimum z ulotki",
    wskazania: ["Ostra biegunka", "Przewlekła biegunka", "Biegunkowa postać zespołu jelita drażliwego", "Przetoka jelita krętego"],
    przeciwwskazania: ["Wiek poniżej 6 lat", "Ostra czerwonka", "Ostry rzut wrzodziejącego zapalenia jelita grubego"],
    efekty_uboczne: ["Zaparcia", "Wzdęcia", "Ból głowy", "Nudności"],
    antidotum: "Nalokson"
  },
  {
    nazwa: "Siarczan magnezu", lacina: "Magnesii sulfas", grupa: "Elektrolit, lek przeciwdrgawkowy",
    postac: ["Roztwór do wstrzykiwań"],
    mechanizm: "Jon magnezu działa antagonistycznie do wapnia, hamuje przewodnictwo nerwowo-mięśniowe i rozkurcza mięśnie gładkie",
    dawkowanie: "Dożylnie w rzucawce: 4 g powoli przez 5–15 min, następnie wlew 1 g/h",
    wskazania: ["Rzucawka i stan przedrzucawkowy", "Hipomagnezemia", "Torsade de pointes"],
    przeciwwskazania: ["Hipermagnezemia", "Blok serca", "Ciężka niewydolność nerek", "Znaczna bradykardia"],
    efekty_uboczne: ["Hipotonia", "Zniesienie odruchów ścięgnistych", "Depresja oddechowa", "Uderzenia gorąca", "Nudności i wymioty"],
    antidotum: "Glukonian wapnia lub chlorek wapnia"
  },
  {
    nazwa: "Metamizol", lacina: "Metamizolum natricum", grupa: "Nieopioidowy lek przeciwbólowy, pochodna pirazolonu",
    postac: ["Tabletki", "Czopki", "Krople doustne", "Roztwór do wstrzykiwań"],
    mechanizm: "Hamuje syntezę prostaglandyn i działa ośrodkowo przeciwbólowo oraz przeciwgorączkowo; bezpośrednio rozkurcza mięśnie gładkie",
    dawkowanie: "Doustnie, dorośli: 500–1000 mg jednorazowo, maksymalnie 4 g na dobę",
    wskazania: ["Silny ból", "Kolka nerkowa lub żółciowa", "Gorączka oporna na inne leki"],
    przeciwwskazania: ["Agranulocytoza w wywiadzie", "Zaburzenia czynności szpiku", "Nadwrażliwość na pirazolony", "III trymestr ciąży", "Karmienie piersią", "Astma aspirynowa"],
    efekty_uboczne: ["Agranulocytoza", "Pancytopenia", "Hipotonia", "Wstrząs anafilaktyczny", "Wysypka"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Metamizol + Papaweryna + Atropina", lacina: "Metamizolum natricum + Papaverinum + Atropinum", grupa: "Złożony lek przeciwbólowy i rozkurczowy",
    postac: ["Czopki"],
    mechanizm: "Metamizol działa przeciwbólowo, papaweryna hamuje fosfodiesterazę i zwiększa cAMP, a atropina blokuje receptory muskarynowe",
    dawkowanie: "", // brak w notatkach; uzupełnij według wykładu
    wskazania: ["Ciężka kolka nerkowa", "Ciężka kolka żółciowa", "Silne skurcze przewodu pokarmowego", "Bolesne miesiączkowanie"],
    przeciwwskazania: ["Jaskra z wąskim kątem przesączania", "Przerost prostaty z zatrzymaniem moczu", "Niedrożność przewodu pokarmowego", "Tachykardia", "Agranulocytoza w wywiadzie"],
    efekty_uboczne: ["Tachykardia", "Suchość w ustach", "Hipotonia", "Zaparcia", "Agranulocytoza"],
    antidotum: "Brak jednego dla całej mieszanki"
  },
  {
    nazwa: "Metoklopramid", lacina: "Metoclopramidum", grupa: "Lek przeciwwymiotny i prokinetyczny",
    postac: ["Tabletki"],
    mechanizm: "Blokuje receptory dopaminowe D2 i słabiej serotoninowe 5-HT3; przyspiesza opróżnianie żołądka i perystaltykę",
    dawkowanie: "Doustnie, dorośli: 10 mg do 3 razy na dobę, maksymalnie 30 mg na dobę przez 5 dni",
    wskazania: ["Nudności i wymioty po chemioterapii", "Nudności i wymioty w migrenie", "Nudności i wymioty okołooperacyjne"],
    przeciwwskazania: ["Guz chromochłonny nadnerczy", "Krwawienie z przewodu pokarmowego", "Niedrożność przewodu pokarmowego", "Choroba Parkinsona", "Padaczka"],
    efekty_uboczne: ["Senność", "Objawy pozapiramidowe", "Bradykardia", "Zaburzenia rytmu serca"],
    antidotum: "Biperyden (Akineton) w objawach pozapiramidowych"
  },
  {
    nazwa: "Metoprolol", lacina: "Metoprololi tartras", grupa: "Kardioselektywny beta-bloker",
    postac: ["Tabletki"],
    mechanizm: "Konkurencyjnie i odwracalnie blokuje receptory β1 w sercu, zmniejszając częstość i siłę skurczów oraz zapotrzebowanie na tlen",
    dawkowanie: "Doustnie, dorośli z nadciśnieniem lub dławicą: 100–200 mg na dobę w 1–2 dawkach, maksymalnie 400 mg na dobę",
    wskazania: ["Nadciśnienie tętnicze", "Dławica piersiowa", "Tachyarytmie", "Stan po zawale serca", "Profilaktyka migreny"],
    przeciwwskazania: ["Blok przedsionkowo-komorowy II–III stopnia", "Wstrząs kardiogenny", "Istotna bradykardia", "Ciężka astma", "Niewyrównana niewydolność serca", "Nieleczony guz chromochłonny"],
    efekty_uboczne: ["Bradykardia", "Zmęczenie", "Hipotonia ortostatyczna", "Zimne dłonie i stopy", "Zaburzenia snu", "Zawroty głowy"],
    antidotum: "Glukagon"
  },
  {
    nazwa: "Chlorek sodu 0,9%", lacina: "Natrii chloridum 0,9%", grupa: "Krystaloid izotoniczny",
    postac: ["Roztwór do wlewu dożylnego"],
    mechanizm: "Uzupełnia sód, chlorki i płyn zewnątrzkomórkowy, zwiększając objętość krwi krążącej; nie działa receptorowo",
    dawkowanie: "Wlew dożylny, dorośli: indywidualnie, orientacyjnie 500–3000 ml na dobę; we wstrząsie według stanu pacjenta",
    wskazania: ["Odwodnienie izotoniczne", "Hipowolemia", "Rozpuszczalnik leków dożylnych", "Płukanie ran i cewników"],
    przeciwwskazania: ["Przewodnienie", "Obrzęk płuc", "Ciężka niewydolność serca", "Hipernatremia", "Hiperchloremia"],
    efekty_uboczne: ["Obrzęki", "Hipernatremia", "Kwasica hiperchloremiczna", "Wzrost ciśnienia", "Zapalenie żyły"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Papaweryna", lacina: "Papaverini hydrochloridum", grupa: "Spazmolityk miotropowy",
    postac: ["Roztwór do wstrzykiwań"],
    mechanizm: "Hamuje fosfodiesterazy, zwiększa stężenie cAMP i zmniejsza napływ wapnia, rozkurczając mięśnie gładkie",
    dawkowanie: "Domięśniowo lub podskórnie, dorośli: 40–120 mg, zależnie od wskazania i preparatu",
    wskazania: ["Kolka żółciowa", "Kolka nerkowa", "Skurcze przewodu pokarmowego", "Skurcze dróg moczowych"],
    przeciwwskazania: ["Blok przedsionkowo-komorowy", "Nadwrażliwość na papawerynę", "Ciężka niewydolność wątroby"],
    efekty_uboczne: ["Hipotonia", "Zaburzenia rytmu serca", "Zaczerwienienie twarzy", "Senność", "Zaparcia", "Ból w miejscu wstrzyknięcia"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Paracetamol", lacina: "Paracetamolum", grupa: "Nieopioidowy lek przeciwbólowy i przeciwgorączkowy",
    postac: ["Tabletki", "Czopki", "Syrop", "Roztwór do infuzji"],
    mechanizm: "Hamuje syntezę prostaglandyn głównie w OUN; nie ma istotnego działania przeciwzapalnego",
    dawkowanie: "Doustnie, dorośli powyżej 50 kg: 500–1000 mg co 4–6 h, maksymalnie 4 g na dobę",
    wskazania: ["Ból łagodny i umiarkowany", "Gorączka"],
    przeciwwskazania: ["Nadwrażliwość na paracetamol", "Ciężka niewydolność wątroby", "Choroba alkoholowa"],
    efekty_uboczne: ["Uszkodzenie wątroby przy przedawkowaniu", "Wysypka", "Trombocytopenia", "Nudności i wymioty"],
    antidotum: "N-acetylocysteina (NAC)"
  },
  {
    nazwa: "Płyn wieloelektrolitowy izotoniczny", lacina: "", grupa: "Krystaloid zbilansowany",
    postac: ["Roztwór do wlewu dożylnego"],
    mechanizm: "Uzupełnia płyn zewnątrzkomórkowy i elektrolity; octany lub jabłczany są metabolizowane do wodorowęglanów i przeciwdziałają kwasicy",
    dawkowanie: "Wlew dożylny, dorośli: indywidualnie, orientacyjnie 500–3000 ml na dobę",
    wskazania: ["Odwodnienie izotoniczne", "Hipowolemia", "Płynoterapia okołooperacyjna", "Łagodna kwasica metaboliczna"],
    przeciwwskazania: ["Hiperwolemia", "Ciężka niewydolność nerek", "Hiperkaliemia", "Obrzęk płuc", "Zasadowica metaboliczna"],
    efekty_uboczne: ["Przewodnienie", "Obrzęk płuc", "Hiperkaliemia", "Hipernatremia", "Zapalenie żyły"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Salbutamol", lacina: "Salbutamolum", grupa: "Krótko działający β2-mimetyk",
    postac: ["Roztwór do nebulizacji", "Aerozol wziewny", "Syrop", "Tabletki", "Roztwór do wstrzykiwań"],
    mechanizm: "Pobudza receptory β2, zwiększa stężenie cAMP i rozkurcza mięśnie gładkie oskrzeli",
    dawkowanie: "Nebulizacja: dorośli 2,5–5 mg, dzieci zwykle 2,5 mg; można powtarzać według stanu pacjenta",
    wskazania: ["Astma oskrzelowa", "POChP", "Zapobieganie skurczowi oskrzeli po wysiłku"],
    przeciwwskazania: ["Nadwrażliwość na salbutamol", "Choroby serca (szczególna ostrożność)", "Nadczynność tarczycy (szczególna ostrożność)"],
    efekty_uboczne: ["Drżenie mięśni", "Tachykardia", "Hipokaliemia", "Ból głowy", "Paradoksalny skurcz oskrzeli"],
    antidotum: "Kardioselektywny beta-bloker (metoprolol), bardzo ostrożnie: ryzyko skurczu oskrzeli"
  },
  {
    nazwa: "Czopki glicerolowe", lacina: "Suppositoria glyceroli", grupa: "Lek przeczyszczający doodbytniczy",
    postac: ["Czopki"],
    mechanizm: "Glicerol osmotycznie przyciąga wodę, zmiękcza stolec i drażni odbytnicę, wywołując odruch wypróżnienia",
    dawkowanie: "Doodbytniczo: 1 czopek na dobę; zwykle 2 g u dorosłych i 1 g u dzieci",
    wskazania: ["Zaparcia", "Ułatwienie defekacji u osób leżących"],
    przeciwwskazania: ["Choroby odbytnicy", "Nadwrażliwość na glicerol"],
    efekty_uboczne: ["Podrażnienie odbytnicy", "Pieczenie odbytu"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Płyn Ringera", lacina: "Solutio Ringeri", grupa: "Krystaloid izotoniczny",
    postac: ["Roztwór do wlewu dożylnego"],
    mechanizm: "Uzupełnia płyn zewnątrzkomórkowy oraz jony sodu, potasu, wapnia i chlorkowe",
    dawkowanie: "Wlew dożylny, dorośli: indywidualnie, orientacyjnie 500–3000 ml na dobę",
    wskazania: ["Zasadowica hipochloremiczna", "Utrata chlorków", "Odwodnienie izotoniczne lub hipotoniczne", "Krótkotrwałe uzupełnienie objętości wewnątrznaczyniowej"],
    przeciwwskazania: ["Przewodnienie", "Hiperkaliemia", "Hiperkalcemia", "Hiperchloremia"],
    efekty_uboczne: ["Hiperchloremia", "Przewodnienie", "Kwasica hiperchloremiczna"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Tietylperazyna", lacina: "Thiethylperazinum", grupa: "Lek przeciwwymiotny, pochodna fenotiazyny",
    postac: ["Czopki", "Tabletki"],
    mechanizm: "Blokuje receptory D2 w strefie chemoreceptorowej i działa na ośrodek wymiotny; ma też działanie przeciwhistaminowe i cholinolityczne",
    dawkowanie: "Doustnie lub doodbytniczo, dorośli: 6,5 mg 1–3 razy na dobę",
    wskazania: ["Nudności i wymioty po chemioterapii", "Nudności i wymioty po radioterapii", "Wymioty pooperacyjne", "Zawroty głowy pochodzenia błędnikowego"],
    przeciwwskazania: ["Nadwrażliwość na fenotiazyny", "Śpiączka i ciężka depresja OUN", "Jaskra z wąskim kątem przesączania", "Wiek poniżej 15 lat"],
    efekty_uboczne: ["Senność", "Objawy pozapiramidowe", "Suchość w jamie ustnej", "Hipotonia ortostatyczna", "Nadwrażliwość na światło"],
    antidotum: "Brak swoistego; biperyden w objawach pozapiramidowych"
  },
  {
    nazwa: "Tlen medyczny", lacina: "Oxygenium medicinale", grupa: "Gaz medyczny",
    postac: ["Gaz"],
    mechanizm: "Zwiększa ciśnienie parcjalne tlenu we krwi i wysycenie hemoglobiny, poprawiając utlenowanie tkanek",
    dawkowanie: "Wziewnie, dorośli: przepływ dobierany do SpO2 94–98%, przy ryzyku hiperkapnii 88–92%; w NZK możliwie 100% tlenu",
    wskazania: ["Hipoksemia i niedotlenienie", "Niewydolność oddechowa", "Zatrzymanie krążenia", "Zatrucie tlenkiem węgla"],
    przeciwwskazania: ["Terapia hiperbaryczna: nieleczona odma opłucnowa", "Brak bezwzględnych przeciwwskazań w stanach zagrożenia życia"],
    efekty_uboczne: ["Podrażnienie dróg oddechowych", "Niedodma", "Nasilenie hiperkapnii u podatnych chorych", "Retinopatia wcześniaków", "Drgawki w terapii hiperbarycznej"],
    antidotum: "Brak swoistego"
  },
  {
    nazwa: "Adrenalina", lacina: "Epinephrinum", grupa: "Katecholamina, agonista receptorów α i β",
    postac: ["Roztwór do wstrzykiwań"],
    mechanizm: "Pobudza receptory α1 (skurcz naczyń), β1 (wzrost częstości i siły skurczu serca) i β2 (rozkurcz oskrzeli)",
    dawkowanie: "NZK, dorośli: 1 mg i.v./i.o. co 3–5 min; anafilaksja: dorośli 0,5 mg i.m., dzieci 0,01 mg/kg i.m. (maks. 0,5 mg)",
    wskazania: ["Nagłe zatrzymanie krążenia", "Wstrząs anafilaktyczny", "Ciężka bradykardia oporna na leczenie", "Ciężki napad astmy zagrażający życiu"],
    przeciwwskazania: ["Brak bezwzględnych przeciwwskazań w stanach zagrożenia życia"],
    efekty_uboczne: ["Tachykardia", "Zaburzenia rytmu serca", "Niepokój", "Drżenia", "Ból głowy", "Nadmierna potliwość"],
    antidotum: "Fentolamina"
  }
];// ====== BAZA SCENARIUSZY: BĄCZEK ======
// typ: "lek" = wybór leku, "inne" = mechanizm/działanie (można zmieniać ręcznie)
const BACZEK = [
 {
  "nr": "",
  "scenariusz": "24-letni mężczyzna kilka minut po użądleniu przez osę. Duszność, świszczący oddech, uogólniona pokrzywka, obrzęk warg. RR 80/50 mmHg, HR 130/min, SpO2 89%.",
  "pytanie": "Który lek podasz w pierwszej kolejności?",
  "opcje": [
   "Klemastyna",
   "Adrenalina",
   "Hydrokortyzon",
   "Salbutamol"
  ],
  "poprawna": "Adrenalina",
  "wyjasnienie": "Anafilaksja ze wstrząsem: adrenalina i.m. jest lekiem pierwszego rzutu.",
  "typ": "lek"
 },
 {
  "nr": "",
  "scenariusz": "Około 30-letni mężczyzna znaleziony w toalecie dworca. Nieprzytomny, oddech 4/min, źrenice szpilkowate, obok leży strzykawka.",
  "pytanie": "",
  "opcje": [
   "Flumazenil",
   "Atropina",
   "Midazolam",
   "Nalokson"
  ],
  "poprawna": "Nalokson",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "1",
  "scenariusz": "Pacjent (56 lat) z rozpoznanym nadciśnieniem tętniczym i cukrzycą typu 2 wymaga włączenia leku hamującego układ RAA o działaniu nefroprotekcyjnym. Po 4 tygodniach stosowania Enalaprylu pojawia się u niego uciążliwy, suchy kaszel spowodowany kumulacją bradykininy.",
  "pytanie": "Który lek należy zastosować jako zamianę?",
  "opcje": [
   "Hydrochlorotiazyd",
   "Losartan",
   "Metoprolol",
   "Amlodypina"
  ],
  "poprawna": "Losartan",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "3",
  "scenariusz": "Pacjent (63 lata) zgłasza się do poradni z powodu nowo rozpoznanego nadciśnienia tętniczego oraz dokuczliwych objawów łagodnego rozrostu gruczołu krokowego (osłabiony strumień moczu, nykturia). Lekarz chce zastosować jeden lek obniżający ciśnienie i poprawiający odpływ moczu.",
  "pytanie": "Który lek będzie optymalny?",
  "opcje": [
   "Propranolol",
   "Furosemid",
   "Amlodypina",
   "Doksazosyna"
  ],
  "poprawna": "Doksazosyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "4",
  "scenariusz": "Pacjent (54 lata) trafia na Szpitalny Oddział Ratunkowy z przełomem nadciśnieniowym (220/125 mmHg). Lekarz decyduje o dożylnym podaniu leku blokującego obwodowe receptory alfa-1 oraz pobudzającego ośrodkowe receptory serotoninowe 5-HT1A, co zapobiega odruchowej tachykardii.",
  "pytanie": "Który lek zastosujesz?",
  "opcje": [
   "Metoprolol",
   "Doksazosyna",
   "Urapidyl",
   "Enalapryl"
  ],
  "poprawna": "Urapidyl",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "5",
  "scenariusz": "Pacjent (59 lat) z przewlekłym nadciśnieniem tętniczym i stabilną dławicą piersiową przychodzi na kontrolę z powodu pojawienia się symetrycznych, niebolesnych obrzęków wokół kostek. Przyjmuje długo działającego dihydropirydynowego antagonistę kanałów wapniowych typu L.",
  "pytanie": "Który lek wywołał ten objaw?",
  "opcje": [
   "Amlodypina",
   "Enalapryl",
   "Nitrogliceryna",
   "Metoprolol"
  ],
  "poprawna": "Amlodypina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "6",
  "scenariusz": "Pacjent (68 lat) z przewlekłą niewydolnością serca z obniżoną frakcją wyrzutową wymaga włączenia beta-blokera o dodatkowym działaniu blokującym receptory alfa-1, co zmniejsza opór obwodowy i poprawia funkcję lewej komory.",
  "pytanie": "Który lek należy wybrać?",
  "opcje": [
   "Atenolol",
   "Pindolol",
   "Karwedilol",
   "Propranolol"
  ],
  "poprawna": "Karwedilol",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "7",
  "scenariusz": "Pacjent (48 lat) z nadciśnieniem tętniczym oraz współistniejącą astmą oskrzelową wymaga włączenia leku beta-adrenolitycznego. Aby zminimalizować ryzyko skurczu oskrzeli, należy zastosować lek kardioselektywny (blokujący głównie receptory beta-1).",
  "pytanie": "Który lek wybierzesz?",
  "opcje": [
   "Metoprolol",
   "Nadolol",
   "Propranolol",
   "Timolol"
  ],
  "poprawna": "Metoprolol",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "8",
  "scenariusz": "Pacjent (61 lat) z chorobą niedokrwienną serca odczuwa podczas wysiłku nagły, piekący ból zamostkowy promieniujący do lewego barku. Potrzebuje leku podawanego podjęzykowo, który szybko uwolni tlenek azotu (NO), rozszerzy żyły pojemnościowe i zmniejszy obciążenie wstępne (preload).",
  "pytanie": "Który lek należy podać doraźnie?",
  "opcje": [
   "Nitrogliceryna",
   "Metoprolol",
   "Monoazotan izosorbidu",
   "Amlodypina"
  ],
  "poprawna": "Nitrogliceryna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "9",
  "scenariusz": "Pacjent (66 lat) ze stabilną dławicą piersiową wymaga włączenia leku azotanowego do przewlekłej, doustnej profilaktyki napadów bólu wieńcowego, charakteryzującego się wysoką biodostępnością doustną bez nagłych skoków stężenia.",
  "pytanie": "Który lek zastosujesz?",
  "opcje": [
   "Monoazotan izosorbidu",
   "Adenozyna",
   "Nitroprusydek sodu",
   "Chinidyna"
  ],
  "poprawna": "Monoazotan izosorbidu",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "10",
  "scenariusz": "Pacjent (32 lata) zgłasza się na SOR z napadem częstoskurczu nadkomorowego (SVT) z wąskimi zespołami QRS i częstością akcji serca 185/min. Konieczne jest natychmiastowe, krótkotrwałe zablokowanie przewodzenia w węźle przedsionkowo-komorowym (AV).",
  "pytanie": "Który lek podasz dożylnie w szybkim bolusie?",
  "opcje": [
   "Atropina",
   "Dobutamina",
   "Lidokaina",
   "Adenozyna"
  ],
  "poprawna": "Adenozyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "11",
  "scenariusz": "Pacjent (71 lat) z przewlekłą niewydolnością serca oraz utrwalonym migotaniem przedsionków przyjmuje lek hamujący pompę Na+/K+-ATPazę. Zgłasza się na izbę przyjęć z nudnościami, bradykardią oraz zaburzeniami widzenia barwnego (widzenie na żółto-zielono).",
  "pytanie": "Który lek wywołał objawy toksyczności?",
  "opcje": [
   "Werapamil",
   "Digoksyna",
   "Sotalol",
   "Amiodaron"
  ],
  "poprawna": "Digoksyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "12",
  "scenariusz": "Pacjent (74 lata) po przebytym zawale serca ma groźne komorowe zaburzenia rytmu oraz napady migotania przedsionków. Lekarz decyduje o włączeniu leku przeciwarytmicznego III klasy o szerokim spektrum działania i bardzo długim okresie półtrwania, blokującego głównie kanały potasowe.",
  "pytanie": "Który lek wybierzesz?",
  "opcje": [
   "Diltiazem",
   "Adenozyna",
   "Amiodaron",
   "Flekainid"
  ],
  "poprawna": "Amiodaron",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "14",
  "scenariusz": "Pacjent (62 lata) w przebiegu ostrego zawału ściany dolnej rozwija objawową bradykardię zatokową (HR 36/min) ze spadkiem ciśnienia tętniczego. Konieczne jest zniesienie napięcia nerwu błędnego w sercu.",
  "pytanie": "Który lek należy podać dożylnie?",
  "opcje": [
   "Propranolol",
   "Werapamil",
   "Atropina",
   "Adenozyna"
  ],
  "poprawna": "Atropina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "20",
  "scenariusz": "Pacjent (64 lata) z dławicą piersiową i nawracającymi częstoskurczami nadkomorowymi otrzymuje niedihydropirydynowego antagonistę kanałów wapniowych o silnym działaniu ujemnym inotropowym i chronotropowym, zwalniającego przewodzenie w węźle AV.",
  "pytanie": "Który lek wybrano?",
  "opcje": [
   "Amlodypina",
   "Nifedypina",
   "Werapamil",
   "Nitrogliceryna"
  ],
  "poprawna": "Werapamil",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "21",
  "scenariusz": "Pacjent (67 lat) z przewlekłą niewydolnością serca trafia do szpitala we wstrząsie kardiogennym z niskim rzutem serca. Wymaga krótkotrwałego wlewu dożylnego syntetycznego agonisty głównie receptorów beta-1 o silnym działaniu inotropowym dodatnim.",
  "pytanie": "Który lek należy podać?",
  "opcje": [
   "Dobutamina",
   "Metoprolol",
   "Klonidyna",
   "Salbutamol"
  ],
  "poprawna": "Dobutamina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "27",
  "scenariusz": "Pacjent (52 lata) z marskością wątroby i żylakami przełyku wymaga przewlekłej profilaktyki krwawień z żylaków przełyku poprzez obniżenie ciśnienia wrotnego. Lekarz wybiera nieselektywny beta-bloker.",
  "pytanie": "Który lek będzie właściwy?",
  "opcje": [
   "Amlodypina",
   "Acebutolol",
   "Metoprolol",
   "Propranolol"
  ],
  "poprawna": "Propranolol",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "31",
  "scenariusz": "Pacjent (73 lata) trafia na SOR z ostrym obrzękiem płuc w przebiegu dekompensacji niewydolności serca. Wymaga natychmiastowego dożylnego podania silnego diuretyku pętlowego hamującego symporter Na+/K+/2Cl-.",
  "pytanie": "Który lek podasz?",
  "opcje": [
   "Spironolakton",
   "Hydrochlorotiazyd",
   "Acetazolamid",
   "Furosemid"
  ],
  "poprawna": "Furosemid",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "32",
  "scenariusz": "Pacjent (51 lat) z łagodnym, niepowikłanym nadciśnieniem tętniczym otrzymuje monoterapię diuretykiem tiazydowym hamującym symporter Na+/Cl- w początkowym odcinku kanalika krętego dalszego.",
  "pytanie": "Który lek wybrano?",
  "opcje": [
   "Hydrochlorotiazyd",
   "Acetazolamid",
   "Amilorid",
   "Furosemid"
  ],
  "poprawna": "Hydrochlorotiazyd",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "33",
  "scenariusz": "Pacjent (66 lat) z przewlekłą niewydolnością serca (NYHA III) i hipokaliemią po Furosemidzie wymaga dołączenia diuretyku oszczędzającego potas o działaniu kardioprotekcyjnym, który blokuje receptory dla aldosteronu.",
  "pytanie": "Który lek należy dołączyć?",
  "opcje": [
   "Triamteren",
   "Spironolakton",
   "Klopamid",
   "Metolazon"
  ],
  "poprawna": "Spironolakton",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "38",
  "scenariusz": "Pacjent (55 lat) z nadciśnieniem tętniczym otrzymuje lek moczopędny z grupy tiazydopodobnych, zwiększający wydalanie sodu i wody w kanaliku dalszym (częsty składnik terapii hipotensyjnej w Polsce).",
  "pytanie": "Który lek z listy materiałów należy do tej grupy?",
  "opcje": [
   "Klopamid",
   "Bumetanid",
   "Spironolakton",
   "Triamteren"
  ],
  "poprawna": "Klopamid",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "39",
  "scenariusz": "Pacjent (62 lata) z marskością wątroby i narastającym wodobrzuszem (z wtórnym hiperaldosteronizmem) wymaga włączenia leku moczopędnego stanowiącego podstawę leczenia wodobrzusza w tej chorobie.",
  "pytanie": "Który lek należy podać?",
  "opcje": [
   "Acetazolamid",
   "Spironolakton",
   "Bendroflumetiazyd",
   "Furosemid w monoterapii wysoką dawką"
  ],
  "poprawna": "Spironolakton",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "41",
  "scenariusz": "Pacjent (64 lata) po przebytym zawale serca ma przyjmować przewlekle lek przeciwpłytkowy w dawce 75 mg/dobę, który nieodwracalnie hamuje COX-1 w płytkach krwi, blokując syntezę tromboksanu TXA2.",
  "pytanie": "Który lek należy włączyć?",
  "opcje": [
   "Rozuwastatyna",
   "Kwas acetylosalicylowy",
   "Klopidogrel",
   "Apiksaban"
  ],
  "poprawna": "Kwas acetylosalicylowy",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "42",
  "scenariusz": "Pacjent (61 lat) po angioplastyce wieńcowej ze wszczepieniem stentu wymaga podwójnej terapii przeciwpłytkowej. Oprócz ASA otrzymuje inhibitor receptorów płytkowych P2Y12 blokujący agregację indukowaną przez ADP.",
  "pytanie": "Który lek dołączono?",
  "opcje": [
   "Ezetymib",
   "Heparyna",
   "Klopidogrel",
   "Fenofibrat"
  ],
  "poprawna": "Klopidogrel",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "45",
  "scenariusz": "Pacjent (72 lata) z niezastawkowym migotaniem przedsionków wymaga przewlekłej profilaktyki udaru mózgu doustnym lekiem przeciwzakrzepowym będącym bezpośrednim inhibitorem czynnika Xa.",
  "pytanie": "Który lek przepiszesz?",
  "opcje": [
   "Heparyna",
   "Apiksaban",
   "Fenofibrat",
   "Klopidogrel"
  ],
  "poprawna": "Apiksaban",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "46",
  "scenariusz": "Pacjent (65 lat) z ostrą zatorowością płucną trafia do szpitala i wymaga natychmiastowego podania pozajelitowego (dożylnego lub podskórnego) leku przeciwzakrzepowego działającego poprzez aktywację antytrombiny III.",
  "pytanie": "Który lek zastosujesz?",
  "opcje": [
   "Kwas acetylosalicylowy",
   "Heparyna",
   "Ezetymib",
   "Apiksaban"
  ],
  "poprawna": "Heparyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "47",
  "scenariusz": "Pacjent (54 lata) z wysokim stężeniem cholesterolu LDL oraz podwyższonym ryzykiem sercowo-naczyniowym wymaga włączenia silnej statyny (inhibitora reduktazy HMG-CoA).",
  "pytanie": "Który lek wybierzesz?",
  "opcje": [
   "Klopidogrel",
   "Fenofibrat",
   "Ezetymib",
   "Rozuwastatyna"
  ],
  "poprawna": "Rozuwastatyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "48",
  "scenariusz": "Pacjent (49 lat) z ciężką hipertriglicerydemią (wysokim poziomem trójglicerydów) i niskim cholesterolem HDL wymaga włączenia leku z grupy fibratów.",
  "pytanie": "Który lek zastosujesz?",
  "opcje": [
   "Rozuwastatyna",
   "Ezetymib",
   "Fenofibrat",
   "Ewolokumab"
  ],
  "poprawna": "Fenofibrat",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "49",
  "scenariusz": "Pacjent (58 lat) przyjmuje maksymalną tolerowaną dawkę statyny, ale poziom LDL nadal przekracza cel terapeutyczny. Lekarz dołącza lek hamujący wchłanianie cholesterolu w rąbku szczoteczkowym jelita cienkiego.",
  "pytanie": "Który lek dołączono?",
  "opcje": [
   "Tirofiban",
   "Ezetymib",
   "Fenofibrat",
   "Heparyna"
  ],
  "poprawna": "Ezetymib",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "50",
  "scenariusz": "Pacjent (52 lata) z rodzinną hipercholesterolemią nie osiąga docelowego stężenia LDL mimo leczenia statyną i ezetymibem. Kardiolog kwalifikuje go do podania przeciwciała monoklonalnego – inhibitora PCSK9.",
  "pytanie": "Który lek z listy spełnia to kryterium?",
  "opcje": [
   "Adalimumab",
   "Rozuwastatyna",
   "Apiksaban",
   "Ewolokumab"
  ],
  "poprawna": "Ewolokumab",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "51",
  "scenariusz": "Pacjent (27 lat) po użądleniu przez osę rozwija ciężką reakcję anafilaktyczną: spadek ciśnienia, obrzęk krtani i skurcz oskrzeli. Wymaga natychmiastowej podaży leku I rzutu pobudzającego receptory alfa i beta adrenergiczne.",
  "pytanie": "Który lek podasz domięśniowo?",
  "opcje": [
   "Cetyryzyna",
   "Noradrenalina",
   "Salbutamol",
   "Adrenalina"
  ],
  "poprawna": "Adrenalina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "52",
  "scenariusz": "Pacjent (68 lat) na OIT we wstrząsie septycznym ma głęboką hipotensję mimo płynoterapii. Wymaga silnego leku wazopresyjnego pobudzającego głównie receptory alfa i beta-1, aby obkurczyć naczynia obwodowe i podnieść ciśnienie.",
  "pytanie": "Który lek podasz we wlewie?",
  "opcje": [
   "Izoprenalina",
   "Prazosyna",
   "Salmeterol",
   "Noradrenalina"
  ],
  "poprawna": "Noradrenalina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "56",
  "scenariusz": "Pacjent (65 lat) z ostrym napadem jaskry z zamkniętym kątem przesączania wymaga natychmiastowego podania kropli do oczu wywołujących zwężenie źrenicy (miozę) i ułatwiających odpływ cieczy wodnistej poprzez bezpośrednie pobudzenie receptorów muskarynowych.",
  "pytanie": "Który lek podasz?",
  "opcje": [
   "Pilokarpina",
   "Fenylefryna",
   "Tropikamid",
   "Atropina"
  ],
  "poprawna": "Pilokarpina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "58",
  "scenariusz": "Pacjent (41 lat) rolnik trafia na SOR po przypadkowym zatruciu pestycydem fosforoorganicznym (nieodwracalnym inhibitorem acetylocholinoesterazy). Ma ślinotok, łzawienie, zwężenie źrenic, skurcz oskrzeli i bradykardię.",
  "pytanie": "Który lek podasz jako odtrutkę blokującą receptory muskarynowe?",
  "opcje": [
   "Neostygmina",
   "Pilokarpina",
   "Pirydostygmina",
   "Atropina"
  ],
  "poprawna": "Atropina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "59",
  "scenariusz": "Pacjentka (29 lat) zgłasza silny ból kolkowy w prawym podżebrzu (kolka żółciowa) oraz nudności przed podróżą statkiem. Lekarz podaje antagonistę receptorów muskarynowych o silnym działaniu przeciwskurczowym na narządy jamy brzusznej.",
  "pytanie": "Który lek zastosowano?",
  "opcje": [
   "Neostygmina",
   "Adrenalina",
   "Betanechol",
   "Hioscyna"
  ],
  "poprawna": "Hioscyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "64",
  "scenariusz": "Pacjent (63 lata) po operacji wymaga odwrócenia resztkowego bloku nerwowo-mięśniowego wywołanego niedepolaryzującym lekiem zwiotczającym (bez użycia sugammadeksu). Anestezjolog podaje obwodowy inhibitor acetylocholinoesterazy (w połączeniu z atropiną).",
  "pytanie": "Który lek zastosowano?",
  "opcje": [
   "Neostygmina",
   "Rokuronium",
   "Tropikamid",
   "Suksametonium"
  ],
  "poprawna": "Neostygmina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "66",
  "scenariusz": "Pacjent (39 lat) z zaostrzeniem astmy oskrzelowej potrzebuje szybko działającego leku wziewnego, który wybiórczo pobudzi receptory beta-2 adrenergiczne i natychmiast rozszerzy oskrzela.",
  "pytanie": "Który lek podasz doraźnie?",
  "opcje": [
   "Budezonid",
   "Salmeterol",
   "Salbutamol",
   "Montelukast"
  ],
  "poprawna": "Salbutamol",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "69",
  "scenariusz": "Pacjent (34 lata) zgłasza się na SOR z raną ciętą przedramienia wymagającą zszycia. Lekarz wykonuje znieczulenie nasiękowe, podając klasyczny lek znieczulający miejscowo z grupy amidów o szybkim początku działania.",
  "pytanie": "Który lek wybrano?",
  "opcje": [
   "Lidokaina",
   "Prokaina",
   "Benzokaina",
   "Tetrakaina"
  ],
  "poprawna": "Lidokaina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "73",
  "scenariusz": "Pacjent (48 lat) z ostrym zapaleniem wyrostka robaczkowego wymaga natychmiastowej intubacji dotchawiczej w trybie pilnym (RSI). Anestezjolog wybiera depolaryzujący lek zwiotczający o najszybszym początku i najkrótszym czasie działania (wywołuje przejściowe fascykulacje).",
  "pytanie": "Który lek zastosowano?",
  "opcje": [
   "Wekuronium",
   "Baklofen",
   "Suksametonium",
   "Pankuronium"
  ],
  "poprawna": "Suksametonium",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "75",
  "scenariusz": "Pacjent (36 lat) ze stwardnieniem rozsianym zgłasza bolesną, nasiloną spastyczność kończyn dolnych. Lekarz przepisuje doustny miorelaksant działający ośrodkowo jako agonista receptorów GABA-B w rdzeniu kręgowym.",
  "pytanie": "Który lek wybrano?",
  "opcje": [
   "Tolperyzon",
   "Baklofen",
   "Rokuronium",
   "Suksametonium"
  ],
  "poprawna": "Baklofen",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "76",
  "scenariusz": "Pacjent (43 lata) cierpi na ciężki kurcz powiek (blefarospazm) oraz dystonię szyjną. Neurolog kwalifikuje go do miejscowych wstrzyknięć neurotoksyny bakteryjnej blokującej uwalnianie acetylocholiny w płytce nerwowo-mięśniowej.",
  "pytanie": "Który preparat podano?",
  "opcje": [
   "Neostygmina",
   "Wekuronium",
   "Tyzanidyna",
   "Toksyna botulinowa (A)"
  ],
  "poprawna": "Toksyna botulinowa (A)",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "78",
  "scenariusz": "Pacjent (59 lat) z przewlekłą obturacyjną chorobą płuc (POChP) oraz częstymi zaostrzeniami otrzymuje wziewny glikokortykosteroid o silnym miejscowym działaniu przeciwzapalnym i wysokim efekcie pierwszego przejścia w wątrobie.",
  "pytanie": "Który lek wybrano?",
  "opcje": [
   "Prednizolon",
   "Feksofenadyna",
   "Kromoglikan sodu",
   "Budezonid"
  ],
  "poprawna": "Budezonid",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "80",
  "scenariusz": "Pacjent (66 lat) z ciężkim POChP otrzymuje wziewny lek cholinolityczny (antagonistę receptorów muskarynowych), który rozszerza oskrzela miejscowo bez istotnych działań ogólnoustrojowych.",
  "pytanie": "Który lek wybrano?",
  "opcje": [
   "Montelukast",
   "Ipratropium",
   "Kromoglikan sodu",
   "Atropina"
  ],
  "poprawna": "Ipratropium",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "83",
  "scenariusz": "Pacjentka (29 lat) z zaostrzeniem wrzodziejącego zapalenia jelita grubego wymaga włączenia leku przeciwzapalnego działającego miejscowo w świetle przewodu pokarmowego (kwas 5-aminosalicylowy).",
  "pytanie": "Który lek z Wykładu 3 wybierzesz?",
  "opcje": [
   "Mesalazyna",
   "Deksametazon",
   "Adalimumab",
   "Mometazon"
  ],
  "poprawna": "Mesalazyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "84",
  "scenariusz": "Pacjent (37 lat) z ciężką postacią choroby Leśniowskiego-Crohna lub reumatoidalnego zapalenia stawów nie odpowiada na standardowe leczenie. Zostaje zakwalifikowany do terapii biologicznej (przeciwciało monoklonalne anty-TNF-alfa).",
  "pytanie": "Który lek zastosowano?",
  "opcje": [
   "Metyloprednizolon",
   "Budezonid",
   "Adalimumab",
   "Mesalazyna"
  ],
  "poprawna": "Adalimumab",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "85",
  "scenariusz": "Pacjent (62 lata) z chorobą zwyrodnieniową stawów oraz wywiadem choroby wrzodowej żołądka potrzebuje leku przeciwbólowego i przeciwzapalnego o wybiórczym hamowaniu cyklooksygenazy-2 (COX-2), aby zminimalizować ryzyko krwawień z przewodu pokarmowego.",
  "pytanie": "Który lek wybierzesz?",
  "opcje": [
   "Kwas acetylosalicylowy",
   "Ibuprofen",
   "Celekoksyb",
   "Ketoprofen"
  ],
  "poprawna": "Celekoksyb",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "86",
  "scenariusz": "Pacjent (45 lat) z ciężką niewydolnością nerek i wrzodami żołądka ma gorączkę (39,2°C) oraz ból głowy. Potrzebuje leku przeciwgorączkowego i przeciwbólowego działającego głównie ośrodkowo, pozbawionego istotnego działania przeciwzapalnego i nieuszkadzającego błony śluzowej żołądka.",
  "pytanie": "Który lek będzie najbezpieczniejszy?",
  "opcje": [
   "Diklofenak",
   "Meloksykam",
   "Paracetamol",
   "Nimesulid"
  ],
  "poprawna": "Paracetamol",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "87",
  "scenariusz": "Pacjent (67 lat) z zaawansowaną chorobą nowotworową zgłasza bardzo silny ból (9/10 w skali VAS). Lekarz decyduje o włączeniu silnego opioidu z III szczebla drabiny analgetycznej (np. w postaci przezskórnych plastrów o bardzo dużej sile działania).",
  "pytanie": "Który lek znajduje się w tej grupie?",
  "opcje": [
   "Tramadol",
   "Fentanyl",
   "Paracetamol",
   "Ibuprofen"
  ],
  "poprawna": "Fentanyl",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "88",
  "scenariusz": "Pacjent (29 lat) trafia na SOR nieprzytomny, z bardzo płytkim oddechem (6/min) i szpilkowatymi źrenicami po przedawkowaniu opioidów (morfiny). Wymaga natychmiastowego podania swoistego antagonisty receptorów opioidowych.",
  "pytanie": "Który lek podasz jako antidotum?",
  "opcje": [
   "Ondansetron",
   "Atropina",
   "Klonazepam",
   "Nalokson"
  ],
  "poprawna": "Nalokson",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "89",
  "scenariusz": "Pacjent (54 lata) w trakcie chemioterapii przeciwnowotworowej zgłasza uporczywe, ciężkie nudności i wymioty. Lekarz zleca podanie wybiórczego antagonisty receptorów serotoninowych 5-HT3.",
  "pytanie": "Który lek wybierzesz?",
  "opcje": [
   "Sumatryptan",
   "Nalokson",
   "Ondansetron",
   "Prometazyna"
  ],
  "poprawna": "Ondansetron",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "90",
  "scenariusz": "Pacjentka (34 lata) zgłasza się z ostrym, pulsującym, jednostronnym bólem głowy z towarzyszącą fotofobią i nudnościami (ostry napad migreny). Lekarz przepisuje wybiórczego agonistę receptorów 5-HT1B/1D do doraźnego przerywania napadu.",
  "pytanie": "Który lek przepisano?",
  "opcje": [
   "Paracetamol",
   "Sumatryptan",
   "Tramadol",
   "Pregabalina"
  ],
  "poprawna": "Sumatryptan",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "91",
  "scenariusz": "Pacjent (61 lat) z wieloletnią cukrzycą skarży się na piekący, przeszywający ból stóp (polineuropatia cukrzycowa), na który nie działają zwykłe leki z grupy NLPZ. Lekarz włącza lek pierwszego rzutu w bólu neuropatycznym.",
  "pytanie": "Który lek wybierzesz?",
  "opcje": [
   "Meloksykam",
   "Pregabalina",
   "Metamizol",
   "Ketoprofen"
  ],
  "poprawna": "Pregabalina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "92",
  "scenariusz": "Pacjent (48 lat) z silną kolką nerkową otrzymuje na izbie przyjęć nieopioidowy lek przeciwbólowy i przeciwgorączkowy o dodatkowym działaniu rozkurczowym na mięśnie gładkie (pochodna pirazolonu).",
  "pytanie": "Który lek podano?",
  "opcje": [
   "Oksykodon",
   "Celekoksyb",
   "Ibuprofen",
   "Metamizol"
  ],
  "poprawna": "Metamizol",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "93",
  "scenariusz": "Pacjent (55 lat) z bólem o umiarkowanym nasileniu po zabiegu ortopedycznym otrzymuje lek z II szczebla drabiny analgetycznej, łączący słabe działanie na receptory opioidowe mi z hamowaniem wychwytu zwrotnego serotoniny i noradrenaliny.",
  "pytanie": "Który lek zastosowano?",
  "opcje": [
   "Diklofenak",
   "Morfina",
   "Tramadol",
   "Fentanyl"
  ],
  "poprawna": "Tramadol",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "94",
  "scenariusz": "Pacjent (50 lat) z zapaleniem stawów otrzymuje lek z grupy NLPZ z grupy oksykamów o długim okresie półtrwania i preferencyjnym działaniu na COX-2 (podawany raz na dobę).",
  "pytanie": "Który to lek?",
  "opcje": [
   "Meloksykam",
   "Ketoprofen",
   "Paracetamol",
   "Ibuprofen"
  ],
  "poprawna": "Meloksykam",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "95",
  "scenariusz": "Pacjent (53 lata) z nowo rozpoznaną cukrzycą typu 2 i nadwagą ma rozpocząć leczenie farmakologiczne pierwszego rzutu, które zmniejsza wątrobową produkcję glukozy i poprawia wrażliwość tkanek na insulinę bez wywoływania hipoglikemii i przyrostu masy ciała.",
  "pytanie": "Który lek włączysz jako podstawowy?",
  "opcje": [
   "Metformina",
   "Diazepam",
   "Glukagon",
   "Insulina aspart"
  ],
  "poprawna": "Metformina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "96",
  "scenariusz": "Pacjent (64 lata) z cukrzycą typu 2, przewlekłą niewydolnością serca i przewlekłą chorobą nerek ma otrzymać nowoczesny lek z grupy inhibitorów SGLT2 (flozyn), zwiększający wydalanie glukozy z moczem oraz działający kardio- i nefroprotekcyjnie.",
  "pytanie": "Który lek wybierzesz?",
  "opcje": [
   "Metformina",
   "Empagliflozyna",
   "Semaglutyd",
   "Insulina glargine"
  ],
  "poprawna": "Empagliflozyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "97",
  "scenariusz": "Pacjent (49 lat) z cukrzycą typu 2 i otyłością otrzymuje nowoczesny lek inkretynowy będący podwójnym agonistą receptorów GIP i GLP-1, prowadzący do istotnej redukcji glikemii oraz masy ciała.",
  "pytanie": "Który lek to opisuje?",
  "opcje": [
   "Metformina",
   "Insulina ludzka dwufazowa",
   "Empagliflozyna",
   "Tirzepatyd"
  ],
  "poprawna": "Tirzepatyd",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "98",
  "scenariusz": "Pacjent (24 lata) z cukrzycą typu 1 zostaje znaleziony nieprzytomny w domu z ciężką hipoglikemią (glikemia 28 mg/dl), bez dostępu dożylnego. Rodzina ma w apteczce hormon trzustkowy do podania domięśniowego lub podskórnego w celu szybkiego podniesienia poziomu glukozy.",
  "pytanie": "Który lek należy podać?",
  "opcje": [
   "Insulina aspart",
   "Metformina",
   "Semaglutyd",
   "Glukagon"
  ],
  "poprawna": "Glukagon",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "99",
  "scenariusz": "Pacjent (58 lat) z cukrzycą typu 2 wymaga włączenia długodziałającego, bezszczytowego analogu insuliny bazowej (podawanego raz na dobę) w celu utrzymania prawidłowej glikemii na czczo i między posiłkami.",
  "pytanie": "Który preparat wybierzesz?",
  "opcje": [
   "Tirzepatyd",
   "Insulina aspart",
   "Insulina glargine",
   "Glukagon"
  ],
  "poprawna": "Insulina glargine",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "100",
  "scenariusz": "Pacjent (31 lat) trafia na SOR w stanie padaczkowym (przedłużający się napad drgawek toniczno-klonicznych trwający ponad 5 minut). Wymaga natychmiastowego przerwania napadu dożylnym podaniem benzodiazepiny.",
  "pytanie": "Który lek z listy leków OUN podasz w pierwszej kolejności?",
  "opcje": [
   "Sumatryptan",
   "Pregabalina",
   "Lidokaina",
   "Diazepam"
  ],
  "poprawna": "Diazepam",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "101",
  "scenariusz": "Pacjent (67 lat) z przewlekłą niewydolnością serca przyjmuje jednocześnie Enalapryl oraz Spironolakton.",
  "pytanie": "Podczas rutynowych badań kontrolnych należy u niego szczególnie monitorować stężenie elektrolitów z powodu ryzyka wystąpienia:",
  "opcje": [
   "Hiponatremii z hiperkalcemią",
   "Hipokaliemii",
   "Hiperkaliemii",
   "Kwasicy oddechowej"
  ],
  "poprawna": "Hiperkaliemii",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "109",
  "scenariusz": "Pacjent (55 lat) z nadciśnieniem tętniczym i współistniejącym łagodnym nadciśnieniem wrotnym oraz żylakami przełyku otrzymuje nieselektywny beta-bloker w celu profilaktyki krwawień z żylaków przełyku.",
  "pytanie": "Który to lek?",
  "opcje": [
   "Metoprolol",
   "Klopamid",
   "Propranolol",
   "Amlodypina"
  ],
  "poprawna": "Propranolol",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "111",
  "scenariusz": "Pacjent (59 lat) z łagodnym nadciśnieniem tętniczym otrzymuje sulfonamidowy diuretyk o działaniu tiazydopodobnym, hamujący reabsorpcję Na+ i Cl- w kanaliku dalszym (dostępny na liście wykładowej w grupie diuretyków obok hydrochlorotiazydu).",
  "pytanie": "Który to lek?",
  "opcje": [
   "Klopamid",
   "Bumetanid",
   "Triamteren",
   "Spironolakton"
  ],
  "poprawna": "Klopamid",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "115",
  "scenariusz": "Pacjent (69 lat) z przewlekłą niewydolnością serca leczony Digoksyną oraz Furosemidem zgłasza osłabienie i kołatanie serca.",
  "pytanie": "Dlaczego hipokaliemia wywołana przez Furosemid nasila toksyczność Digoksyny?",
  "opcje": [
   "Furosemid przyspiesza wchłanianie Digoksyny w żołądku",
   "Digoksyna bezpośrednio wypiera Furosemid z receptorów w pętli Henlego",
   "Hipokaliemia blokuje wydalanie Digoksyny z żółcią",
   "Niedobór potasu zwiększa wiązanie Digoksyny z pompą Na+/K+-ATPazą, nasilając jej działanie toksyczne"
  ],
  "poprawna": "Niedobór potasu zwiększa wiązanie Digoksyny z pompą Na+/K+-ATPazą, nasilając jej działanie toksyczne",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "116",
  "scenariusz": "Pacjent (61 lat) z chorobą niedokrwienną serca i spoczynkową tachykardią (HR 98/min) otrzymuje lek zmniejszający częstość akcji serca oraz kurczliwość przez selektywną blokadę receptorów beta-1, co obniża zapotrzebowanie serca na tlen.",
  "pytanie": "Który lek wybrano?",
  "opcje": [
   "Amlodypina",
   "Metoprolol",
   "Doksazosyna",
   "Hydralazyna"
  ],
  "poprawna": "Metoprolol",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "118",
  "scenariusz": "Pacjent (52 lata) z nadciśnieniem tętniczym i częstymi napadami dławicy naczynioskurczowej otrzymuje niehydropirydynowego antagonistę kanałów wapniowych o silnym działaniu ujemnym inotropowym i chronotropowym.",
  "pytanie": "Którego połączenia należy u niego bezwzględnie unikać z powodu ryzyka ciężkiego bloku AV?",
  "opcje": [
   "Połączenia Werapamilu z beta-blokerem (np. Metoprololem)",
   "Połączenia Nitrogliceryny z Kwasem acetylosalicylowym",
   "Połączenia Losartanu z Hydrochlorotiazydem",
   "Połączenia Amlodypiny z Enalaprylem"
  ],
  "poprawna": "Połączenia Werapamilu z beta-blokerem (np. Metoprololem)",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "122",
  "scenariusz": "Pacjent (58 lat) trafia na SOR z groźnymi komorowymi zaburzeniami rytmu w przebiegu świeżego zawału serca. Lekarz podaje dożylnie lek przeciwarytmiczny klasy IB blokujący kanały sodowe, używany też do znieczuleń miejscowych.",
  "pytanie": "Który lek podano?",
  "opcje": [
   "Lidokaina",
   "Adenozyna",
   "Atropina",
   "Chinidyna"
  ],
  "poprawna": "Lidokaina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "123",
  "scenariusz": "Pacjent (64 lata) ma przewlekle podawany doustnie azotan o długim czasie działania w celu profilaktyki dławicy piersiowej.",
  "pytanie": "Dlaczego w terapii azotanami (np. diazotanem izosorbidu) zaleca się zachowanie kilkugodzinnej przerwy nocnej w dawkowaniu?",
  "opcje": [
   "Aby umożliwić regenerację receptorów beta-1",
   "Aby uniknąć kumulacji bradykininy w oskrzelach",
   "Aby zapobiec rozwojowi tolerancji farmakologicznej na azotany",
   "Ponieważ w nocy azotany przekształcają się w kwas moczowy"
  ],
  "poprawna": "Aby zapobiec rozwojowi tolerancji farmakologicznej na azotany",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "126",
  "scenariusz": "Pacjent (62 lata) przeszedł zabieg angioplastyki wieńcowej z implantacją stentu powlekanego lekiem (DES). Lekarz zaleca podwójną terapię przeciwpłytkową (DAPT) na 12 miesięcy.",
  "pytanie": "Które dwa leki z listy wykładowej stanowią standard tego połączenia?",
  "opcje": [
   "Digoksyna oraz Werapamil",
   "Tirofiban oraz Eptifibatyd",
   "Ibuprofen oraz Paracetamol",
   "Kwas acetylosalicylowy (ASA) oraz Klopidogrel"
  ],
  "poprawna": "Kwas acetylosalicylowy (ASA) oraz Klopidogrel",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "129",
  "scenariusz": "Pacjent (70 lat) przyjmuje codziennie 75 mg kwasu acetylosalicylowego w profilaktyce zawału serca.",
  "pytanie": "Dlaczego tak niska dawka wystarcza do zahamowania agregacji płytek przez cały okres ich życia?",
  "opcje": [
   "ASA blokuje receptory P2Y12 na powierzchni erytrocytów",
   "Niskie dawki ASA silniej hamują COX-2 w śródbłonku niż COX-1 w płytkach",
   "ASA gromadzi się w szpiku kostnym i hamuje produkcję płytek",
   "ASA nieodwracalnie acetyluje COX-1 w bezjądrzastych płytkach krwi, które nie potrafią zsyntetyzować nowego enzymu"
  ],
  "poprawna": "ASA nieodwracalnie acetyluje COX-1 w bezjądrzastych płytkach krwi, które nie potrafią zsyntetyzować nowego enzymu",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "130",
  "scenariusz": "Pacjent (61 lat) po przebytym udarze niedokrwiennym mózgu ma ciężką alergię na kwas acetylosalicylowy. Lekarz włącza w monoterapii lek nieodwracalnie blokujący receptor płytkowy P2Y12 dla ADP.",
  "pytanie": "Który lek wybrano?",
  "opcje": [
   "Dipirydamol",
   "Klopidogrel",
   "Tirofiban",
   "Nifedypina"
  ],
  "poprawna": "Klopidogrel",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "131",
  "scenariusz": "Pacjent (68 lat) z bólem zwyrodnieniowym stawów przyjmuje przewlekle Kwas acetylosalicylowy 75 mg kardioprotekcyjnie i doraźnie Ibuprofen.",
  "pytanie": "Dlaczego równoczesne podanie Ibuprofenu przed ASA może osłabić działanie przeciwpłytkowe ASA?",
  "opcje": [
   "Ibuprofen bezpośrednio rozkłada ASA w świetle żołądka",
   "Ibuprofen odwracalnie zajmuje miejsce wiązania w COX-1, blokując dostęp ASA do enzymu",
   "Ibuprofen przyspiesza wydalanie ASA przez nerki w pętli Henlego",
   "Ibuprofen zwiększa syntezę tromboksanu A2 w wątrobie"
  ],
  "poprawna": "Ibuprofen odwracalnie zajmuje miejsce wiązania w COX-1, blokując dostęp ASA do enzymu",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "132",
  "scenariusz": "Pacjent (55 lat) z ostrym bólem w klatce piersiowej (podejrzenie zawału) otrzymuje od zespołu ratownictwa medycznego dawkę nasycającą kwasu acetylosalicylowego (150–300 mg) w tabletce do rozgryzienia.",
  "pytanie": "Jaki jest główny cel tego postępowania?",
  "opcje": [
   "Obniżenie gorączki towarzyszącej martwicy mięśnia sercowego",
   "Rozszerzenie żył pojemnościowych poprzez uwalnianie NO",
   "Zwolnienie przewodzenia w węźle AV",
   "Natychmiastowe zahamowanie syntezy tromboksanu TXA2 i ograniczenie narastania zakrzepu w tętnicy wieńcowej"
  ],
  "poprawna": "Natychmiastowe zahamowanie syntezy tromboksanu TXA2 i ograniczenie narastania zakrzepu w tętnicy wieńcowej",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "133",
  "scenariusz": "Pacjent (74 lata) po zawale serca ma w wywiadzie chorobę wrzodową żołądka, a wymaga profilaktyki przeciwpłytkowej.",
  "pytanie": "Co jest główną przyczyną gastropatii po małych dawkach kwasu acetylosalicylowego?",
  "opcje": [
   "Nadmierne uwalnianie histaminy z komórek tucznych",
   "Pobudzenie receptorów muskarynowych M3 w żołądku",
   "Zahamowanie syntezy ochronnych prostaglandyn (PGE2, PGI2) w błonie śluzowej żołądka zależnych od COX-1",
   "Bezpośrednie zablokowanie pompy sodowo-potasowej w nabłonku"
  ],
  "poprawna": "Zahamowanie syntezy ochronnych prostaglandyn (PGE2, PGI2) w błonie śluzowej żołądka zależnych od COX-1",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "135",
  "scenariusz": "Pacjent (57 lat) przyjmujący przewlekle Klopidogrel ma planowany duży zabieg chirurgiczny z wysokim ryzykiem krwawienia.",
  "pytanie": "Dlaczego lek trzeba odstawić z kilkudniowym wyprzedzeniem (zwykle 5–7 dni)?",
  "opcje": [
   "Ponieważ Klopidogrel nieodwracalnie blokuje receptor P2Y12 i funkcja płytek wraca dopiero po wytworzeniu nowych płytek",
   "Ponieważ Klopidogrel ma okres półtrwania w osoczu wynoszący 14 dni",
   "Ponieważ po odstawieniu Klopidogrelu dochodzi do gwałtownego skoku ciśnienia",
   "Aby uniknąć interakcji z lidokainą podawaną miejscowo"
  ],
  "poprawna": "Ponieważ Klopidogrel nieodwracalnie blokuje receptor P2Y12 i funkcja płytek wraca dopiero po wytworzeniu nowych płytek",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "136",
  "scenariusz": "Pacjent (60 lat) z dławicą piersiową stabilną otrzymuje ASA, Metoprolol oraz Amlodypinę.",
  "pytanie": "Który z tych trzech leków bezpośrednio zmniejsza ryzyko zawału serca poprzez działanie przeciwzakrzepowe?",
  "opcje": [
   "Kwas acetylosalicylowy (ASA)",
   "Amlodypina",
   "Metoprolol",
   "Żaden z wymienionych"
  ],
  "poprawna": "Kwas acetylosalicylowy (ASA)",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "137",
  "scenariusz": "Pacjent (52 lata) z ostrym zespołem wieńcowym otrzymuje dożylnie Eptifibatyd.",
  "pytanie": "Jaką przewagę w warunkach ostrych ma Eptifibatyd w porównaniu do doustnego Klopidogrelu?",
  "opcje": [
   "Obniża poziom glukozy we krwi w trakcie zabiegu",
   "Dodatkowo rozszerza oskrzela u chorych na astmę",
   "Nie wymaga dostępu dożylnego i działa przez 10 dni",
   "Działa natychmiast po podaniu dożylnym i ma krótki, odwracalny czas działania po odstawieniu wlewu"
  ],
  "poprawna": "Działa natychmiast po podaniu dożylnym i ma krótki, odwracalny czas działania po odstawieniu wlewu",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "138",
  "scenariusz": "Pacjent (69 lat) zgłasza się z czarnymi, smolistymi stolcami po 3 miesiącach przyjmowania podwójnej terapii przeciwpłytkowej (ASA + Klopidogrel).",
  "pytanie": "Co oznacza ten objaw w kontekście farmakoterapii?",
  "opcje": [
   "Niedobór potasu wywołany działaniem przeciwpłytkowym",
   "Krwawienie z górnego odcinka przewodu pokarmowego jako powikłanie terapii przeciwpłytkowej",
   "Zatrucie glikozydami nasercowymi",
   "Prawidłowe wydalanie niestrawionego klopidogrelu"
  ],
  "poprawna": "Krwawienie z górnego odcinka przewodu pokarmowego jako powikłanie terapii przeciwpłytkowej",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "139",
  "scenariusz": "Pacjent (65 lat) po zawale serca odczuwa ból głowy po włączeniu Nitrogliceryny oraz zgagę po ASA.",
  "pytanie": "Który z tych leków wywołuje ból głowy w mechanizmie rozszerzenia naczyń oponowych?",
  "opcje": [
   "Metoprolol",
   "Klopidogrel",
   "Nitrogliceryna",
   "Kwas acetylosalicylowy"
  ],
  "poprawna": "Nitrogliceryna",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "140",
  "scenariusz": "Pacjent (58 lat) z zawałem serca z uniesieniem odcinka ST (STEMI) otrzymuje w karetce morfinę (ból), ASA i Klopidogrel (przeciwpłytkowo) oraz nitroglicerynę.",
  "pytanie": "Kiedy podanie nitrogliceryny w zawale jest przeciwwskazane?",
  "opcje": [
   "Przy niskim ciśnieniu tętniczym (hipotonii) oraz podejrzeniu zawału prawej komory",
   "U pacjentów przyjmujących jednocześnie ASA",
   "Przy ciśnieniu tętniczym 150/90 mmHg",
   "U pacjentów z bólem zamostkowym trwającym ponad 20 minut"
  ],
  "poprawna": "Przy niskim ciśnieniu tętniczym (hipotonii) oraz podejrzeniu zawału prawej komory",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "144",
  "scenariusz": "Pacjent (64 lata) z zespołem Sjögrena (ciężka suchość w jamie ustnej) lub z jaskrą z zamkniętym kątem przesączania otrzymuje naturalny alkaloid będący bezpośrednim agonistą receptorów muskarynowych, który wywołuje zwężenie źrenicy i pobudza wydzielanie śliny.",
  "pytanie": "Który to lek?",
  "opcje": [
   "Atropina",
   "Tropikamid",
   "Pilokarpina",
   "Timolol"
  ],
  "poprawna": "Pilokarpina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "146",
  "scenariusz": "Pacjent (39 lat) z ostrą kolką żółciową lub chorobą lokomocyjną otrzymuje antagonistę receptorów muskarynowych o silnym działaniu przeciwskurczowym i ośrodkowym przeciwwymiotnym.",
  "pytanie": "Który lek z listy wykładowej zastosowano?",
  "opcje": [
   "Betanechol",
   "Hioscyna",
   "Pilokarpina",
   "Neostygmina"
  ],
  "poprawna": "Hioscyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "153",
  "scenariusz": "Pacjent (55 lat) przed laty był leczony na nadciśnienie lekiem roślinnym, który blokował magazynowanie noradrenaliny w pęcherzykach presynaptycznych, wywołując ciężką depresję i wrzody żołądka.",
  "pytanie": "Który lek ma taki mechanizm?",
  "opcje": [
   "Pindolol",
   "Guanetydyna",
   "Fentolamina",
   "Rezerpina"
  ],
  "poprawna": "Rezerpina",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "164",
  "scenariusz": "Pacjent (38 lat) ze spastycznością po urazie rdzenia kręgowego przyjmuje doustnie miorelaksant działający ośrodkowo jako agonista receptorów adrenergicznych alfa-2, zmniejszający wzmożone napięcie mięśniowe.",
  "pytanie": "Który lek zastosowano?",
  "opcje": [
   "Rokuronium",
   "Baklofen",
   "Toksyna botulinowa",
   "Tyzanidyna"
  ],
  "poprawna": "Tyzanidyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "165",
  "scenariusz": "Pacjent (47 lat) z bolesnym przykurczem mięśni przykręgosłupowych w przebiegu rwy kulszowej otrzymuje ośrodkowo działający lek zwiotczający o mechanizmie stabilizującym błony komórkowe (blokada kanałów sodowych i wapniowych), wywołujący mniej senności niż klasyczne leki.",
  "pytanie": "Który to lek?",
  "opcje": [
   "Diazepam",
   "Tolperyzon",
   "Baklofen",
   "Suksametonium"
  ],
  "poprawna": "Tolperyzon",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "166",
  "scenariusz": "Pacjentka (41 lat) cierpi na kurcz powiek (blefarospazm) oraz dystonię szyjną. Lekarz wykonuje miejscowe ostrzyknięcie mięśni neurotoksyną bakteryjną blokującą uwalnianie acetylocholiny w płytce nerwowo-mięśniowej.",
  "pytanie": "Który lek podano?",
  "opcje": [
   "Tubokuraryna",
   "Atropina",
   "Toksyna botulinowa",
   "Baklofen"
  ],
  "poprawna": "Toksyna botulinowa",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "173",
  "scenariusz": "Pacjent (45 lat) z guzem mózgu i towarzyszącym obrzękiem mózgu lub z ciężkim podgłośniowym zapaleniem krtani otrzymuje bardzo silny, długo działający glikokortykosteroid pozbawiony niemal zupełnie działania mineralokortykosteroidowego.",
  "pytanie": "Który to lek?",
  "opcje": [
   "Budezonid",
   "Deksametazon",
   "Mesalazyna",
   "Mometazon"
  ],
  "poprawna": "Deksametazon",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "174",
  "scenariusz": "Pacjent (29 lat) z wrzodziejącym zapaleniem jelita grubego (WZJG) o łagodnym i umiarkowanym nasileniu przyjmuje przewlekle lek z grupy aminosalicylanów działający miejscowo przeciwzapalnie w błonie śluzowej jelita.",
  "pytanie": "Który to lek?",
  "opcje": [
   "Mesalazyna",
   "Adalimumab",
   "Metyloprednizolon",
   "Deksametazon"
  ],
  "poprawna": "Mesalazyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "175",
  "scenariusz": "Pacjent (36 lat) z ciężką postacią choroby Leśniowskiego-Crohna nie odpowiada na steroidy. Włączono lek biologiczny – przeciwciało monoklonalne skierowane przeciwko czynnikowi martwicy nowotworów alfa (TNF-alfa).",
  "pytanie": "Który to lek?",
  "opcje": [
   "Mometazon",
   "Mesalazyna",
   "Adalimumab",
   "Metyloprednizolon"
  ],
  "poprawna": "Adalimumab",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "176",
  "scenariusz": "Pacjent (63 lata) z chorobą zwyrodnieniową stawów oraz przebytym wrzodem żołądka wymaga leczenia przeciwzapalnego. Lekarz wybiera wybiórczy inhibitor cyklooksygenazy-2 (COX-2) z grupy koksybów, aby zmniejszyć ryzyko krwawień z przewodu pokarmowego.",
  "pytanie": "Który lek wybrano?",
  "opcje": [
   "Diklofenak",
   "Ibuprofen",
   "Celekoksyb",
   "Ketoprofen"
  ],
  "poprawna": "Celekoksyb",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "177",
  "scenariusz": "Pacjent (49 lat) z ostrym bólem zęba potrzebuje silnego, szybko działającego leku z grupy NLPZ będącego pochodną kwasu propionowego (silniejszego przeciwzapalnie i przeciwbólowo niż paracetamol, ale niosącego ryzyko podrażnienia żołądka).",
  "pytanie": "Który to lek?",
  "opcje": [
   "Paracetamol",
   "Ketoprofen",
   "Tramadol",
   "Pregabalina"
  ],
  "poprawna": "Ketoprofen",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "178",
  "scenariusz": "Pacjent (55 lat) z ostrym zapaleniem kaletki maziowej barku otrzymuje miejscowo i ogólnie nieselektywny NLPZ z grupy pochodnych kwasu octowego o bardzo silnym działaniu przeciwzapalnym.",
  "pytanie": "Który lek z listy wykładowej to opisuje?",
  "opcje": [
   "Diklofenak",
   "Celekoksyb",
   "Paracetamol",
   "Sumatryptan"
  ],
  "poprawna": "Diklofenak",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "179",
  "scenariusz": "Pacjent (42 lata) z ostrym bólem po skręceniu stawu otrzymuje lek z grupy NLPZ działający preferencyjnie na COX-2, ale którego czas stosowania ogranicza się maksymalnie do 15 dni ze względu na ryzyko hepatotoksyczności.",
  "pytanie": "Który to lek?",
  "opcje": [
   "Kwas acetylosalicylowy",
   "Nimesulid",
   "Meloksykam",
   "Ibuprofen"
  ],
  "poprawna": "Nimesulid",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "180",
  "scenariusz": "Pacjent (68 lat) z bólem nowotworowym III szczebla drabiny analgetycznej otrzymuje silnego agonistę receptorów opioidowych mi podawanego doustnie (często w tabletkach o zmodyfikowanym uwalnianiu), o wyższej biodostępności doustnej niż morfina.",
  "pytanie": "Który to lek?",
  "opcje": [
   "Oksykodon",
   "Tramadol",
   "Paracetamol",
   "Nalokson"
  ],
  "poprawna": "Oksykodon",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "181",
  "scenariusz": "Pacjent (71 lat) z ostrym obrzękiem płuc i silnym bólem zamostkowym w przebiegu zawału serca otrzymuje dożylnie klasyczny silny opioid z III szczebla drabiny analgetycznej, który dodatkowo zmniejsza lęk i obciążenie wstępne serca.",
  "pytanie": "Który to lek?",
  "opcje": [
   "Morfina",
   "Nalokson",
   "Fentanyl w plastrze",
   "Tramadol"
  ],
  "poprawna": "Morfina",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "182",
  "scenariusz": "Pacjent (37 lat) po zażyciu nieznanej dawki opioidów zostaje przywieziony przez zespół ratownictwa z sinicą, brakiem reakcji i częstością oddechów 4/min. Po podaniu Naloksonu odzyskuje przytomność.",
  "pytanie": "Dlaczego pacjenta trzeba obserwować przez kilka godzin mimo poprawy?",
  "opcje": [
   "Nalokson hamuje acetylocholinoesterazę na 12 godzin",
   "Nalokson działa krócej niż większość opioidów i po jego wyeliminowaniu depresja oddechowa może powrócić",
   "Nalokson ulega przekształceniu w morfinę w wątrobie",
   "Nalokson wywołuje opóźniony obrzęk płuc"
  ],
  "poprawna": "Nalokson działa krócej niż większość opioidów i po jego wyeliminowaniu depresja oddechowa może powrócić",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "183",
  "scenariusz": "Pacjentka (28 lat) w I trymestrze ciąży ma gorączkę 38,8°C w przebiegu infekcji wirusowej.",
  "pytanie": "Który lek przeciwgorączkowy i przeciwbólowy z listy wykładowej jest lekiem pierwszego wyboru w ciąży?",
  "opcje": [
   "Paracetamol",
   "Diklofenak",
   "Ibuprofen",
   "Metamizol"
  ],
  "poprawna": "Paracetamol",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "184",
  "scenariusz": "Pacjent (31 lat) trafia na SOR po celowym przyjęciu jednorazowo 20 g Paracetamolu.",
  "pytanie": "Który narząd jest najbardziej zagrożony toksycznym uszkodzeniem przez metabolit paracetamolu (NAPQI)?",
  "opcje": [
   "Wątroba (ostra niewydolność wątroby)",
   "Płuca (zwłóknienie pęcherzyków)",
   "Trzustka (ostre zapalenie)",
   "Serce (blok przedsionkowo-komorowy)"
  ],
  "poprawna": "Wątroba (ostra niewydolność wątroby)",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "185",
  "scenariusz": "Pacjent (52 lata) z bólem nowotworowym jest leczony przezskórnym systemem terapeutycznym z Fentanylem.",
  "pytanie": "Jakiego typu ból pojawia się mimo plastra i wymaga podania szybko działającego leku ratunkowego?",
  "opcje": [
   "Ból fantomowy po amputacji",
   "Ból neuropatyczny z odnerwienia",
   "Ból przebijający",
   "Ból migrenowy"
  ],
  "poprawna": "Ból przebijający",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "186",
  "scenariusz": "Pacjentka (40 lat) z ciężkimi, częstymi napadami migreny źle toleruje sumatryptan z powodu choroby wieńcowej.",
  "pytanie": "Dlaczego Sumatryptan jest przeciwwskazany w chorobie niedokrwiennej serca?",
  "opcje": [
   "Blokuje receptory beta-1 w węźle zatokowym",
   "Pobudza receptory 5-HT1B/1D również w naczyniach wieńcowych, mogąc wywołać ich skurcz",
   "Powoduje groźną hiperkaliemię",
   "Wywołuje silne rozszerzenie żył i wstrząs kardiogenny"
  ],
  "poprawna": "Pobudza receptory 5-HT1B/1D również w naczyniach wieńcowych, mogąc wywołać ich skurcz",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "187",
  "scenariusz": "Pacjent (59 lat) cierpi na neuralgię popółpaścową z silnym bólem piekącym i allodynią. Lekarz włącza lek przeciwdrgawkowy wiążący się z podjednostką alfa-2-delta kanałów wapniowych w OUN, hamujący uwalnianie neuroprzekaźników bólowych.",
  "pytanie": "Który to lek?",
  "opcje": [
   "Tramadol",
   "Diklofenak",
   "Metamizol",
   "Pregabalina"
  ],
  "poprawna": "Pregabalina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "188",
  "scenariusz": "Pacjent (46 lat) otrzymuje Metamizol z powodu silnej kolki żółciowej i gorączki opornej na inne leki.",
  "pytanie": "Jakie rzadkie, ale potencjalnie śmiertelne działanie niepożądane ze strony układu krwiotwórczego wiąże się ze stosowaniem metamizolu?",
  "opcje": [
   "Zespół toczniopodobny",
   "Hiperkaliemia",
   "Nadkrwistość prawdziwa",
   "Agranulocytoza (gwałtowny spadek liczby granulocytów)"
  ],
  "poprawna": "Agranulocytoza (gwałtowny spadek liczby granulocytów)",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "189",
  "scenariusz": "Pacjent (51 lat) w trakcie radioterapii i chemioterapii otrzymuje dożylnie Ondansetron przed podaniem cytostatyków.",
  "pytanie": "Jaki jest dokładny mechanizm działania tego leku?",
  "opcje": [
   "Blokada receptorów dopaminowych D2 w prążkowiu",
   "Pobudzenie receptorów opioidowych mi w pniu mózgu",
   "Wybiórcza blokada receptorów serotoninowych 5-HT3 w ośrodku wymiotnym i przewodzie pokarmowym",
   "Blokada receptorów H1 i muskarynowych w błędniku"
  ],
  "poprawna": "Wybiórcza blokada receptorów serotoninowych 5-HT3 w ośrodku wymiotnym i przewodzie pokarmowym",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "190",
  "scenariusz": "Pacjent (44 lata) z umiarkowanym bólem po ekstrakcji zęba otrzymuje Tramadol wraz z Paracetamolem.",
  "pytanie": "Z jakim lekiem przeciwdepresyjnym połączenie Tramadolu grozi rozwojem zespołu serotoninowego?",
  "opcje": [
   "Z inhibitorami wychwytu zwrotnego serotoniny (SSRI/SNRI), ponieważ Tramadol także hamuje wychwyt serotoniny",
   "Z insuliną aspart, ponieważ wywołuje hipoglikemię",
   "Z atorwastatyną, ponieważ blokuje COX-2",
   "Z furosemidem, ponieważ nasila diurezę"
  ],
  "poprawna": "Z inhibitorami wychwytu zwrotnego serotoniny (SSRI/SNRI), ponieważ Tramadol także hamuje wychwyt serotoniny",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "191",
  "scenariusz": "Pacjent (61 lat) z cukrzycą typu 2 przyjmuje Metforminę. Trafia do szpitala z powodu ostrego niedokrwienia kończyny i ciężkiej niewydolności nerek (eGFR 18 ml/min).",
  "pytanie": "Dlaczego należy natychmiast odstawić Metforminę?",
  "opcje": [
   "Ponieważ Metformina blokuje receptory SGLT2 i niszczy nefrony",
   "Z powodu ryzyka zagrażającej życiu kwasicy mleczanowej",
   "Ponieważ Metformina wywołuje ciężką hipoglikemię u chorych z PChN",
   "Ponieważ Metformina powoduje gwałtowny wzrost ciśnienia tętniczego"
  ],
  "poprawna": "Z powodu ryzyka zagrażającej życiu kwasicy mleczanowej",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "192",
  "scenariusz": "Pacjent (56 lat) z cukrzycą typu 2 i otyłością rozpoczyna cotygodniowe podskórne iniekcje selektywnego agonisty receptora GLP-1, który zwiększa zależne od glukozy wydzielanie insuliny, hamuje glukagon i spowalnia opróżnianie żołądka.",
  "pytanie": "Który lek z listy wykładowej to opisuje?",
  "opcje": [
   "Semaglutyd",
   "Empagliflozyna",
   "Glukagon",
   "Metformina"
  ],
  "poprawna": "Semaglutyd",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "193",
  "scenariusz": "Pacjent (59 lat) z cukrzycą typu 2 przyjmuje Empagliflozynę (inhibitor SGLT2). Po miesiącu zgłasza pieczenie przy oddawaniu moczu oraz nawracającą grzybicę narządów płciowych.",
  "pytanie": "Co jest przyczyną tego częstego działania niepożądanego flozyn?",
  "opcje": [
   "Zatrzymanie moczu wywołane blokadą receptorów alfa-1",
   "Silne działanie immunosupresyjne porównywalne ze steroidami",
   "Bezpośrednie uszkodzenie cewki moczowej przez kryształy leku",
   "Glukozuria (wysokie stężenie glukozy w moczu sprzyja rozwojowi drobnoustrojów)"
  ],
  "poprawna": "Glukozuria (wysokie stężenie glukozy w moczu sprzyja rozwojowi drobnoustrojów)",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "194",
  "scenariusz": "Pacjent (38 lat) z cukrzycą typu 1 bezpośrednio przed spożyciem posiłku podaje sobie podskórnie szybkodziałający analog insuliny (początek działania 10–20 min), aby opanować poposiłkowy wzrost glikemii.",
  "pytanie": "Który preparat z listy wykładowej stosuje?",
  "opcje": [
   "Insulina glargine",
   "Semaglutyd",
   "Metformina",
   "Insulina aspart"
  ],
  "poprawna": "Insulina aspart",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "195",
  "scenariusz": "Pacjent (66 lat) z cukrzycą typu 2 wymaga prostego schematu insulinoterapii (2 wstrzyknięcia na dobę przed śniadaniem i kolacją) za pomocą preparatu łączącego w jednej fiolce składową szybko działającą (doposiłkową) i o przedłużonym działaniu (bazową).",
  "pytanie": "Który preparat zastosowano?",
  "opcje": [
   "Tirzepatyd",
   "Insulina ludzka dwufazowa",
   "Glukagon",
   "Insulina glargine"
  ],
  "poprawna": "Insulina ludzka dwufazowa",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "196",
  "scenariusz": "Pacjent (54 lata) leczony Insuliną aspart przyjął dawkę przed kolacją, ale zapomniał zjeść posiłek. Po godzinie jest spocony, drżą mu ręce i ma splątanie (glikemia 42 mg/dl), lecz jest przytomny i może połykać.",
  "pytanie": "Co należy mu podać w pierwszej kolejności?",
  "opcje": [
   "Dodatkową dawkę insuliny glargine",
   "Metforminę doustnie",
   "Szybko wchłanialne węglowodany doustnie (np. glukoza w żelu, słodki sok)",
   "Diazepam dożylnie"
  ],
  "poprawna": "Szybko wchłanialne węglowodany doustnie (np. glukoza w żelu, słodki sok)",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "197",
  "scenariusz": "Pacjentka (48 lat) z cukrzycą typu 2 i BMI 36 kg/m2 otrzymuje lek będący jednocześnie agonistą receptorów GIP i GLP-1 (podwójny inkretynomimetyk).",
  "pytanie": "Który lek z listy wykładowej wykazuje taki mechanizm?",
  "opcje": [
   "Tirzepatyd",
   "Insulina aspart",
   "Empagliflozyna",
   "Semaglutyd"
  ],
  "poprawna": "Tirzepatyd",
  "wyjasnienie": "",
  "typ": "inne"
 },
 {
  "nr": "198",
  "scenariusz": "Pacjent (43 lata) z cukrzycą typu 1 został znaleziony nieprzytomny z powodu hipoglikemii. Zespół ratownictwa nie może szybko założyć wkłucia dożylnego, dlatego podaje domięśniowo hormon stymulujący glikogenolizę w wątrobie.",
  "pytanie": "Który lek podano?",
  "opcje": [
   "Semaglutyd",
   "Glukagon",
   "Metformina",
   "Insulina ludzka dwufazowa"
  ],
  "poprawna": "Glukagon",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "199",
  "scenariusz": "Pacjent (27 lat) z rozpoznaną padaczką (m.in. napady nieświadomości i miokloniczne) oraz ciężkim lękiem napadowym przyjmuje doustnie długo działającą benzodiazepinę o silnym działaniu przeciwdrgawkowym (inną niż diazepam, wymienioną na liście leków OUN).",
  "pytanie": "Który to lek?",
  "opcje": [
   "Pregabalina",
   "Lidokaina",
   "Sumatryptan",
   "Klonazepam"
  ],
  "poprawna": "Klonazepam",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "200",
  "scenariusz": "Pacjent (36 lat) z silnym lękiem przed zabiegiem chirurgicznym lub w ostrym zespole odstawienia alkoholu otrzymuje klasyczną benzodiazepinę nasilającą wiązanie GABA z receptorem GABA-A, co zwiększa napływ jonów chlorkowych i hiperpolaryzację neuronów.",
  "pytanie": "Który lek z listy OUN zastosowano?",
  "opcje": [
   "Baklofen",
   "Diazepam",
   "Nalokson",
   "Atropina"
  ],
  "poprawna": "Diazepam",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "1",
  "scenariusz": "Który lek hamuje konwersję angiotensyny I do II, zmniejsza preload i afterload oraz jest stosowany w niewydolności serca i nadciśnieniu?",
  "pytanie": "",
  "opcje": [
   "Losartan",
   "Enalapryl",
   "Amlodypina",
   "Metoprolol"
  ],
  "poprawna": "Enalapryl",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "2",
  "scenariusz": "Który lek blokuje receptor AT1 dla angiotensyny II i jest stosowany jako alternatywa u pacjentów z kaszlem po ACEI?",
  "pytanie": "",
  "opcje": [
   "Losartan",
   "Enalapryl",
   "Spironolakton",
   "Doksazosyna"
  ],
  "poprawna": "Losartan",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "3",
  "scenariusz": "Który lek hamuje kanały wapniowe typu L w mięśniach gładkich naczyń, powodując ich rozszerzenie i jest stosowany w nadciśnieniu oraz dławicy?",
  "pytanie": "",
  "opcje": [
   "Metoprolol",
   "Amlodypina",
   "Urapidyl",
   "Digoksyna"
  ],
  "poprawna": "Amlodypina",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "4",
  "scenariusz": "Który lek blokuje receptory β1 w sercu, zmniejszając częstość akcji serca i zapotrzebowanie na tlen, stosowany w nadciśnieniu i arytmiach?",
  "pytanie": "",
  "opcje": [
   "Metoprolol",
   "Doksazosyna",
   "Nitrogliceryna",
   "Furosemid"
  ],
  "poprawna": "Metoprolol",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "5",
  "scenariusz": "Który lek blokuje receptory α1, powodując rozszerzenie naczyń i jest stosowany w nadciśnieniu oraz łagodnym rozroście prostaty?",
  "pytanie": "",
  "opcje": [
   "Urapidyl",
   "Doksazosyna",
   "Metylodopa",
   "Amlodypina"
  ],
  "poprawna": "Doksazosyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "6",
  "scenariusz": "Który lek działa poprzez blokadę receptorów α1 oraz modulację ośrodkową i jest stosowany w przełomie nadciśnieniowym (często i.v.)?",
  "pytanie": "",
  "opcje": [
   "Doksazosyna",
   "Metoprolol",
   "Urapidyl",
   "Enalapryl"
  ],
  "poprawna": "Urapidyl",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "8",
  "scenariusz": "Który lek hamuje transporter Na+/Cl- w kanaliku dalszym, zwiększa diurezę i jest stosowany w leczeniu nadciśnienia tętniczego?",
  "pytanie": "",
  "opcje": [
   "Hydrochlorotiazyd",
   "Furosemid",
   "Spironolakton",
   "Klopamid"
  ],
  "poprawna": "Hydrochlorotiazyd",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "11",
  "scenariusz": "Który lek hamuje pompę Na+/K+-ATPazę, zwiększa stężenie Ca2+ w kardiomiocytach i jest stosowany w niewydolności serca oraz migotaniu przedsionków?",
  "pytanie": "",
  "opcje": [
   "Metoprolol",
   "Digoksyna",
   "Amiodaron",
   "Lidokaina"
  ],
  "poprawna": "Digoksyna",
  "wyjasnienie": "",
  "typ": "lek"
 },
 {
  "nr": "12",
  "scenariusz": "Który lek zwiększa dostępność NO, powoduje rozszerzenie naczyń i jest stosowany w przerywaniu bólu dławicowego?",
  "pytanie": "",
  "opcje": [
   "Izosorbid",
   "Doksazosyna",
   "Adenozyna",
   "Nitrogliceryna"
  ],
  "poprawna": "Nitrogliceryna",
  "wyjasnienie": "",
  "typ": "lek"
 }
];
const GINEKOLOGIA = [
 {
  "id": "Część 3-201",
  "nr": 201,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Oś hormonalna regulująca cykl miesiączkowy kobiety to oś:",
  "opcje": [
   "Podwzgórze – przysadka – jajniki",
   "Podwzgórze – tarczyca – nadnercza",
   "Przysadka – trzustka – jajniki",
   "Kora mózgowa – wątroba – macica"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-202",
  "nr": 202,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Hormonem uwalniającym gonadotropiny, wydzielanym pulsacyjnie przez podwzgórze, jest:",
  "opcje": [
   "Prolaktyna",
   "GnRH (gonadoliberyna)",
   "Oksytocyna",
   "Insulina"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-203",
  "nr": 203,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Który hormon przysadki mózgowej odpowiada za dojrzewanie pęcherzyków jajnikowych w fazie folikularnej cyklu?",
  "opcje": [
   "FSH (folitropina)",
   "Wazopresyna",
   "Kalcytonina",
   "Aldosteron"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-204",
  "nr": 204,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Gwałtowny wzrost stężenia którego hormonu (tzw. pik) wywołuje pęknięcie pęcherzyka Graafa i owulację?",
  "opcje": [
   "Progesteronu",
   "LH (lutropiny)",
   "Prolaktyny",
   "TSH"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-205",
  "nr": 205,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "W fazie lutealnej cyklu miesiączkowego dominującym hormonem produkowanym przez ciałko żółte jest:",
  "opcje": [
   "Testosteron",
   "Progesteron",
   "Oksytocyna",
   "Kortyzol"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-206",
  "nr": 206,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Brak miesiączki u dziewczynki, która ukończyła 16. rok życia (przy obecnych cechach dojrzewania) lub 14. rok życia (przy ich braku), określa się jako:",
  "opcje": [
   "Pierwotny brak miesiączki (amenorrhea primaria)",
   "Wtórny brak miesiączki",
   "Oligomenorrhea",
   "Dysmenorrhea"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-207",
  "nr": 207,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Termin „oligomenorrhea” oznacza:",
  "opcje": [
   "Zbyt częste miesiączki (cykle krótsze niż 21 dni)",
   "Rzadkie miesiączkowanie (cykle dłuższe niż 35 dni)",
   "Bolesne miesiączkowanie",
   "Krwawienia międzymiesiączkowe"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-208",
  "nr": 208,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Bolesne miesiączkowanie określane jest w terminologii medycznej jako:",
  "opcje": [
   "Amenorrhea",
   "Dysmenorrhea",
   "Polymenorrhea",
   "Hypomenorrhea"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-209",
  "nr": 209,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Zespół policystycznych jajników (PCOS) rozpoznaje się najczęściej na podstawie kryteriów rotterdamskich, które obejmują (co najmniej 2 z 3):",
  "opcje": [
   "Zaburzenia owulacji, hiperandrogenizm (kliniczny lub biochemiczny) oraz obraz policystycznych jajników w USG",
   "Niedoczynność tarczycy, niskie BMI i brak owłosienia",
   "Wysokie ciśnienie tętnicze, białkomocz i obrzęki",
   "Wyłącznie obecność torbieli krwotocznej w lewym jajniku"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-210",
  "nr": 210,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Nadmierne owłosienie typu męskiego u kobiet (np. na twarzy, klatce piersiowej, linii białej brzucha) nazywa się:",
  "opcje": [
   "Alopecją",
   "Hirsutyzmem",
   "Thelarche",
   "Galaktoreą"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-211",
  "nr": 211,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Mlekotok (wyciek wydzieliny mlecznej z brodawek sutkowych u kobiety niebędącej w ciąży ani w połogu) oraz zaburzenia miesiączkowania są typowymi objawami:",
  "opcje": [
   "Hiperprolaktynemii",
   "Niedoboru witaminy D",
   "Zapalenia przydatków",
   "Mięśniaków podsurowicówkowych"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-212",
  "nr": 212,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Zespół napięcia przedmiesiączkowego (PMS) charakteryzuje się występowaniem objawów psychicznych i somatycznych:",
  "opcje": [
   "W fazie lutealnej cyklu (przed miesiączką) i ich ustępowaniem wraz z początkiem krwawienia",
   "Wyłącznie w trakcie owulacji",
   "Przez cały miesiąc bez związku z fazą cyklu",
   "Wyłącznie po menopauzie"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-213",
  "nr": 213,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Przedwczesna niewydolność jajników (POI) oznacza wygaśnięcie czynności jajników przed ukończeniem:",
  "opcje": [
   "40. roku życia",
   "50. roku życia",
   "55. roku życia",
   "60. roku życia"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-214",
  "nr": 214,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Pierwszym i podstawowym badaniem, które należy wykonać u każdej kobiety w wieku rozrodczym z wtórnym brakiem miesiączki, jest:",
  "opcje": [
   "Rezonans magnetyczny przysadki",
   "Wykluczenie ciąży (test ciążowy / oznaczenie beta-hCG)",
   "Biopsja endometrium",
   "Laparoskopia diagnostyczna"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-215",
  "nr": 215,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "W pierwotnym bolesnym miesiączkowaniu główną rolę patogenetyczną odgrywa:",
  "opcje": [
   "Nadmierna produkcja prostaglandyn w endometrium, powodująca silne skurcze i niedokrwienie mięśnia macicy",
   "Zakażenie wirusem HPV",
   "Obecność dużego guza jajnika",
   "Niedobór wapnia"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-216",
  "nr": 216,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Lekami pierwszego rzutu w leczeniu pierwotnego bolesnego miesiączkowania są:",
  "opcje": [
   "Antybiotyki beta-laktamowe",
   "Niesteroidowe leki przeciwzapalne (NLPZ) hamujące syntezę prostaglandyn oraz ewentualnie antykoncepcja hormonalna",
   "Leki moczopędne",
   "Glikokortykosteroidy wziewne"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-217",
  "nr": 217,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "W zespole policystycznych jajników (PCOS) częstym zaburzeniem metabolicznym współistniejącym z chorobą jest:",
  "opcje": [
   "Insulinooporność i zwiększone ryzyko cukrzycy typu 2",
   "Skrajna niedowaga",
   "Hipoglikemia poposiłkowa z niedoborem insuliny",
   "Niedoczynność przytarczyc"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-218",
  "nr": 218,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Które z poniższych badań hormonalnych w surowicy krwi służy ocenie rezerwy jajnikowej kobiety?",
  "opcje": [
   "Hormon antymüllerowski (AMH)",
   "TSH",
   "Kortyzol",
   "Oksytocyna"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-219",
  "nr": 219,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Prawidłowa objętość utraty krwi podczas jednego krwawienia miesiączkowego wynosi średnio:",
  "opcje": [
   "5–10 ml",
   "30–80 ml",
   "200–300 ml",
   "Powyżej 500 ml"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-220",
  "nr": 220,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "U kobiety w okresie menopauzy z zachowaną macicą, stosującej menopauzalną terapię hormonalną (MHT), należy podawać:",
  "opcje": [
   "Wyłącznie estrogeny (monoterapia)",
   "Estrogeny w połączeniu z progestagenem (w celu ochrony endometrium przed rozrostem i rakiem)",
   "Wyłącznie testosteron",
   "Wyłącznie oksytocynę"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-221",
  "nr": 221,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "W fazie proliferacyjnej (folikularnej) cyklu błona śluzowa macicy (endometrium) ulega pogrubieniu pod wpływem:",
  "opcje": [
   "Estrogenów",
   "Prolaktyny",
   "Adrenaliny",
   "Tyroksyny"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-222",
  "nr": 222,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Czynnościowy podwzgórzowy brak miesiączki może być spowodowany przez:",
  "opcje": [
   "Silny stres, nadmierny wysiłek fizyczny lub gwałtowną utratę masy ciała (np. anoreksję)",
   "Zakażenie grzybicze pochwy",
   "Obecność polipa szyjkowego",
   "Nadżerkę części pochwowej szyjki macicy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-223",
  "nr": 223,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Zespół Turnera (kariotyp 45,X) u dziewcząt charakteryzuje się m.in.:",
  "opcje": [
   "Niskim wzrostem, dysgenezją gonad (pierwotnym brakiem miesiączki) i bezpłodnością",
   "Bardzo wysokim wzrostem i przedwczesnym dojrzewaniem",
   "Obfitymi miesiączkami od 9. roku życia",
   "Wielorództwem"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-224",
  "nr": 224,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "W klasyfikacji przyczyn nieprawidłowych krwawień macicznych PALM-COEIN litera „P” oznacza:",
  "opcje": [
   "Polip (Polyp)",
   "Poronienie",
   "Przepuklinę",
   "Pęknięcie jajowodu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-225",
  "nr": 225,
  "zrodlo": "Część 3",
  "dzial": "Dział I. Fizjologia cyklu miesiączkowego i zaburzenia endokrynologiczne",
  "pytanie": "Hormonem, którego stężenie we krwi jest znacznie podwyższone u kobiet po menopauzie (wskutek braku hamowania zwrotnego przez estrogeny), jest:",
  "opcje": [
   "FSH (oraz LH)",
   "Estradiol",
   "Progesteron",
   "AMH"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-226",
  "nr": 226,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Prawidłowe pH pochwy u kobiety w wieku rozrodczym jest kwaśne (wynosi 3,8–4,5) dzięki obecności fizjologicznej flory bakteryjnej:",
  "opcje": [
   "Pałeczek kwasu mlekowego (Lactobacillus spp.)",
   "Gronkowca złocistego",
   "Pałeczek okrężnicy (E. coli)",
   "Rzęsistka pochwowego"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-227",
  "nr": 227,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Gęste, białe, serowate upławy oraz nasilony świąd i pieczenie sromu i pochwy są najbardziej charakterystyczne dla:",
  "opcje": [
   "Grzybicy (kandydozy) sromu i pochwy",
   "Bakteryjnej waginozy",
   "Rzęsistkowicy",
   "Kiły"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-228",
  "nr": 228,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Jednorodne, szarobiałe upławy o charakterystycznym „rybim” zapachu (nasilającym się po stosunku i podczas miesiączki) oraz pH pochwy >4,5 wskazują na:",
  "opcje": [
   "Kandydozę pochwy",
   "Bakteryjną waginozę (BV)",
   "Opryszczkę narządów płciowych",
   "Zakażenie wirusem HPV"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-229",
  "nr": 229,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Żółtozielone, pieniste upławy o nieprzyjemnym zapachu oraz tzw. „truskawkowa” szyjka macicy są typowe dla zakażenia:",
  "opcje": [
   "Candida albicans",
   "Rzęsistkiem pochwowym (Trichomonas vaginalis)",
   "Wirusem HSV-2",
   "Krętkiem bladym"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-230",
  "nr": 230,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Zapalenie narządów miednicy mniejszej (PID) obejmuje zakażenie górnego odcinka dróg rodnych (endometrium, jajowodów, jajników) i najczęściej wywoływane jest przez:",
  "opcje": [
   "Chlamydia trachomatis oraz Neisseria gonorrhoeae (a także florę mieszaną)",
   "Wirusa grypy",
   "Grzyby z rodzaju Candida",
   "Pałeczki Lactobacillus"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-231",
  "nr": 231,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Do odległych powikłań nieleczonego lub nawracającego zapalenia narządów miednicy mniejszej (PID) należą:",
  "opcje": [
   "Niedrożność jajowodów, niepłodność, ciąża pozamaciczna oraz przewlekły ból w miednicy",
   "Cukrzyca typu 1",
   "Osteoporoza",
   "Mięśniaki macicy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-232",
  "nr": 232,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Mięśniaki macicy (leiomyoma uteri) są:",
  "opcje": [
   "Najczęstszymi łagodnymi nowotworami mięśnia macicy u kobiet w wieku rozrodczym",
   "Złośliwymi nowotworami nabłonkowymi szyjki macicy",
   "Zawsze wskazaniem do natychmiastowej chemioterapii",
   "Chorobą zakaźną przenoszoną drogą płciową"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-233",
  "nr": 233,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Który typ mięśniaków macicy najczęściej powoduje obfite, przedłużające się krwawienia miesiączkowe i niedokrwistość?",
  "opcje": [
   "Mięśniaki podśluzówkowe (wpuklające się do jamy macicy)",
   "Małe mięśniaki podsurowicówkowe",
   "Mięśniaki więzadła szerokiego",
   "Żaden z nich nie powoduje krwawień"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-234",
  "nr": 234,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Endometrioza to przewlekła choroba zapalna zależna od estrogenów, polegająca na:",
  "opcje": [
   "Obecności komórek podobnych do błony śluzowej macicy (endometrium) poza jamą macicy",
   "Bakteryjnym zapaleniu błony śluzowej macicy",
   "Zaniku błony śluzowej pochwy po menopauzie",
   "Wrodzonym braku macicy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-235",
  "nr": 235,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Najczęstszymi objawami endometriozy są:",
  "opcje": [
   "Silne bóle miesiączkowe, przewlekły ból w miednicy mniejszej, ból podczas współżycia (dyspareunia) oraz niepłodność",
   "Wysoka gorączka i ropne upławy",
   "Brak miesiączki i mlekotok",
   "Wyłącznie świąd sromu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-236",
  "nr": 236,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Charakterystyczną zmianą w jajniku w przebiegu endometriozy jest tzw.:",
  "opcje": [
   "Torbiel czekoladowa (endometrialna)",
   "Torbiel skórzasta (potworniak)",
   "Torbiel pęcherzykowa",
   "Ropień jajowodowo-jajnikowy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-237",
  "nr": 237,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Skręt torbieli jajnika (lub przydatków) jest ostrym stanem ginekologicznym objawiającym się:",
  "opcje": [
   "Nagłym, bardzo silnym, jednostronnym bólem podbrzusza, nudnościami, wymiotami i objawami otrzewnowymi – wymaga pilnej operacji",
   "Powolnym, bezbolesnym narastaniem obwodu brzucha przez kilka lat",
   "Wyłącznie świądem pochwy",
   "Ustępuje samoistnie po podaniu witaminy C"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-238",
  "nr": 238,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Zapalenie gruczołu Bartholina (ropień gruczołu przedsionkowego większego) objawia się:",
  "opcje": [
   "Bolesnym, zaczerwienionym, chełboczącym obrzękiem w dolnej części wargi sromowej większej, utrudniającym siedzenie i chodzenie",
   "Bólem w okolicy lędźwiowej",
   "Krwawieniem z brodawki sutkowej",
   "Bezbolesnym owrzodzeniem na języku"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-239",
  "nr": 239,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Głównymi czynnikami ryzyka obniżenia i wypadania narządu rodnego (zaburzeń statyki narządu płciowego) są:",
  "opcje": [
   "Wielorództwo (zwłaszcza porody dużych dzieci, porody zabiegowe), wiek, niedobór estrogenów, otyłość i ciężka praca fizyczna",
   "Antykoncepcja doustna",
   "Zakażenie wirusem HPV",
   "Niskie BMI w młodości"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-240",
  "nr": 240,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Wysiłkowe nietrzymanie moczu (WNM) u kobiet polega na:",
  "opcje": [
   "Mimowolnym wycieku moczu podczas wzrostu ciśnienia śródbrzusznego (kaszel, kichanie, śmiech, podnoszenie ciężarów)",
   "Niemożności oddania moczu mimo przepełnionego pęcherza",
   "Oddawaniu moczu wyłącznie w nocy",
   "Bolesnym parciu na mocz w przebiegu kamicy nerkowej"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-241",
  "nr": 241,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Podstawową metodą zachowawczego leczenia i profilaktyki wysiłkowego nietrzymania moczu oraz łagodnych zaburzeń statyki jest:",
  "opcje": [
   "Fizjoterapia uroginekologiczna i regularne ćwiczenia mięśni dna miednicy (ćwiczenia Kegla) oraz ewentualnie pessaroterapia",
   "Założenie cewnika Foleya na stałe",
   "Ograniczenie picia wody do 300 ml/dobę",
   "Radioterapia miednicy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-242",
  "nr": 242,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Kłykciny kończyste (brodawki płciowe) w okolicy sromu i odbytu są wywoływane najczęściej przez wirusy HPV typu:",
  "opcje": [
   "6 i 11 (typy niskoonkogenne)",
   "16 i 18",
   "31 i 33",
   "45 i 52"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-243",
  "nr": 243,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Które z poniższych stwierdzeń dotyczy adenomiozy?",
  "opcje": [
   "Jest to obecność ognisk endometrium w obrębie błony mięśniowej macicy (myometrium)",
   "Jest to złośliwy nowotwór jajowodu",
   "Jest to zapalenie cewki moczowej",
   "Jest to wrodzona wada przegrody pochwy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-244",
  "nr": 244,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "W przypadku rozpoznania zakażenia przenoszonego drogą płciową (np. rzęsistkowicy, chlamydiozy, rzeżączki) kluczową zasadą terapii jest:",
  "opcje": [
   "Jednoczesne leczenie pacjentki oraz jej partnera seksualnego (wraz z abstynencją seksualną do zakończenia leczenia)",
   "Leczenie wyłącznie kobiety",
   "Stosowanie wyłącznie ziół",
   "Odczekanie 6 miesięcy przed wdrożeniem leczenia"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-245",
  "nr": 245,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Histerektomia to zabieg operacyjny polegający na:",
  "opcje": [
   "Usunięciu macicy",
   "Usunięciu wyłącznie jajowodów",
   "Usunięciu gruczołu piersiowego",
   "Plastyce przedniej ściany pochwy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-246",
  "nr": 246,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "W edukacji pacjentki z nawracającymi infekcjami intymnymi pielęgniarka powinna zalecić:",
  "opcje": [
   "Noszenie przewiewnej bawełnianej bielizny, unikanie irygacji pochwy i agresywnych detergentów, stosowanie płynów o kwaśnym pH",
   "Codzienne irygacje pochwy mydłem antybakteryjnym",
   "Noszenie obcisłej bielizny syntetycznej",
   "Zaprzestanie mycia okolic intymnych podczas miesiączki"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-247",
  "nr": 247,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Cystocele (uchyłek pęcherza moczowego) oznacza obniżenie:",
  "opcje": [
   "Przedniej ściany pochwy wraz z pęcherzem moczowym",
   "Tylnej ściany pochwy wraz z odbytnicą",
   "Wyłącznie szyjki macicy",
   "Jajników"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-248",
  "nr": 248,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Rectocele oznacza obniżenie:",
  "opcje": [
   "Tylnej ściany pochwy wraz z odbytnicą",
   "Przedniej ściany pochwy wraz z pęcherzem",
   "Cewki moczowej",
   "Macicy bez ścian pochwy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-249",
  "nr": 249,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Operacja oszczędzająca macicę, polegająca na wyłuszczeniu samych mięśniaków (ważna u kobiet planujących ciążę), to:",
  "opcje": [
   "Miomektomia",
   "Adneksektomia",
   "Konizacja",
   "Mastektomia"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-250",
  "nr": 250,
  "zrodlo": "Część 3",
  "dzial": "Dział II. Schorzenia ginekologiczne – stany zapalne, mięśniaki, endometrioza, zaburzenia statyki",
  "pytanie": "Złotym standardem w ostatecznym potwierdzeniu rozpoznania endometriozy (szczególnie otrzewnowej) jest:",
  "opcje": [
   "Laparoskopia z oceną histopatologiczną pobranych wycinków (choć coraz częściej rozpoznanie wstępne stawia się na podstawie objawów, USG i MRI)",
   "Badanie ogólne moczu",
   "RTG klatki piersiowej",
   "Cytologia szyjki macicy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-251",
  "nr": 251,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Zgodnie z definicją WHO niepłodność rozpoznaje się jako niemożność zajścia w ciążę mimo regularnego współżycia (3–4 razy w tygodniu) bez stosowania antykoncepcji przez okres:",
  "opcje": [
   "3 miesięcy",
   "12 miesięcy (u kobiet powyżej 35. r.ż. diagnostykę rozpoczyna się już po 6 miesiącach)",
   "36 miesięcy",
   "5 lat"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-252",
  "nr": 252,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Jaki jest przybliżony rozkład przyczyn niepłodności par?",
  "opcje": [
   "Wyłącznie czynnik kobiecy (95%)",
   "Około 35–40% czynnik kobiecy, 35–40% czynnik męski, pozostałe to czynnik mieszany i niepłodność idiopatyczna",
   "Wyłącznie czynnik męski (90%)",
   "Zawsze niepłodność idiopatyczna"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-253",
  "nr": 253,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Podstawowym badaniem diagnostycznym w ocenie czynnika męskiego niepłodności jest:",
  "opcje": [
   "Badanie nasienia (seminogram / spermiogram)",
   "Badanie ogólne moczu",
   "Biopsja prostaty",
   "Kolonoskopia"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-254",
  "nr": 254,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Przed oddaniem nasienia do badania (seminogramu) zalecany czas abstynencji seksualnej wynosi:",
  "opcje": [
   "2–7 dni (optymalnie 3–5 dni)",
   "12 godzin",
   "30 dni",
   "Nie ma żadnych zaleceń"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-255",
  "nr": 255,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Termin „azoospermia” w badaniu nasienia oznacza:",
  "opcje": [
   "Całkowity brak plemników w ejakulacie",
   "Zmniejszoną ruchliwość plemników",
   "Zwiększoną liczbę plemników",
   "Obecność krwi w nasieniu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-256",
  "nr": 256,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Najczęstszą przyczyną niepłodności kobiecej jest:",
  "opcje": [
   "Czynnik jajnikowy (zaburzenia owulacji, m.in. w przebiegu PCOS)",
   "Wrodzony brak pochwy",
   "Rak sromu",
   "Zapalenie gruczołu Bartholina"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-257",
  "nr": 257,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Badanie drożności jajowodów metodą ultrasonograficzną z użyciem kontrastu (pianki lub soli fizjologicznej) to:",
  "opcje": [
   "Sono-HSG (HyCoSy / HyFoSy)",
   "KTG",
   "Kolposkopia",
   "Mammografia"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-258",
  "nr": 258,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Histerosalpingografia (HSG) polega na:",
  "opcje": [
   "Radiologicznej ocenie kształtu jamy macicy i drożności jajowodów po podaniu środka kontrastowego",
   "Badaniu słuchu płodu",
   "Pobraniu wycinka z jajnika",
   "Ocenie gęstości kości"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-259",
  "nr": 259,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Aby potwierdzić wystąpienie owulacji w danym cyklu, wykonuje się oznaczenie stężenia progesteronu w surowicy krwi:",
  "opcje": [
   "Około 7 dni przed spodziewaną miesiączką (w ok. 21. dniu cyklu 28-dniowego)",
   "W 2. dniu miesiączki",
   "W 10. dniu cyklu",
   "Wyłącznie w nocy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-260",
  "nr": 260,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Inseminacja domaciczna (IUI) polega na:",
  "opcje": [
   "Bezpośrednim podaniu odpowiednio przygotowanego (wyselekcjonowanego) nasienia do jamy macicy w okresie owulacji",
   "Zapłodnieniu komórki jajowej w warunkach laboratoryjnych poza ustrojem kobiety",
   "Chirurgicznym udrożnieniu jajowodów",
   "Podaniu hormonów tarczycy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-261",
  "nr": 261,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Zapłodnienie pozaustrojowe (IVF – in vitro fertilization) obejmuje kolejno:",
  "opcje": [
   "Stymulację jajeczkowania → punkcję jajników (pobranie oocytów) → zapłodnienie w laboratorium → hodowlę zarodków → transfer zarodka do jamy macicy",
   "Wyłącznie podanie tabletek z kwasem foliowym",
   "Transfer nasienia do jajowodu bez stymulacji",
   "Histeroskopię i założenie wkładki"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-262",
  "nr": 262,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Zespół hiperstymulacji jajników (OHSS) jest potencjalnie groźnym powikłaniem:",
  "opcje": [
   "Farmakologicznej stymulacji owulacji (np. w procedurze IVF)",
   "Stosowania prezerwatyw",
   "Menopauzy",
   "Karmienia piersią"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-263",
  "nr": 263,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Do objawów ciężkiego zespołu hiperstymulacji jajników (OHSS) należą:",
  "opcje": [
   "Znaczne powiększenie jajników, wodobrzusze, ból brzucha, zagęszczenie krwi (hemokoncentracja), skąpomocz i ryzyko zakrzepicy",
   "Wyłącznie łagodny ból głowy",
   "Wysypka na twarzy",
   "Obniżenie masy ciała o 5 kg w dobę"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-264",
  "nr": 264,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Niepłodność idiopatyczna (niewyjaśnionego pochodzenia) to sytuacja, w której:",
  "opcje": [
   "Podstawowe badania diagnostyczne (owulacja, drożność jajowodów, nasienie) nie wykazują nieprawidłowości, a mimo to para nie zachodzi w ciążę",
   "Stwierdzono obustronną niedrożność jajowodów",
   "Stwierdzono azoospermię u partnera",
   "Kobieta jest po histerektomii"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-265",
  "nr": 265,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Czynnikiem o największym, niemodyfikowalnym wpływie na spadek płodności kobiety (spadek rezerwy i jakości oocytów) jest:",
  "opcje": [
   "Wiek kobiety (zwłaszcza po 35. roku życia)",
   "Grupa krwi",
   "Wzrost",
   "Kolor oczu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-266",
  "nr": 266,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Do modyfikowalnych czynników stylu życia negatywnie wpływających na płodność zarówno kobiet, jak i mężczyzn należą:",
  "opcje": [
   "Palenie tytoniu, otyłość lub skrajna niedowaga, nadużywanie alkoholu i przewlekły stres",
   "Umiarkowana aktywność fizyczna",
   "Suplementacja kwasu foliowego",
   "Dieta bogata w warzywa i kwasy omega-3"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-267",
  "nr": 267,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Różnica między niepłodnością a bezpłodnością polega na tym, że:",
  "opcje": [
   "Niepłodność jest stanem potencjalnie odwracalnym (możliwym do leczenia), natomiast bezpłodność to trwała, nieodwracalna niezdolność do posiadania potomstwa",
   "Są to pojęcia całkowicie tożsame",
   "Bezpłodność dotyczy tylko mężczyzn, a niepłodność tylko kobiet",
   "Niepłodność trwa zawsze krócej niż 1 miesiąc"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-268",
  "nr": 268,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Metoda ICSI (docytoplazmatyczna iniekcja plemnika) stosowana w ramach IVF jest szczególnie wskazana w przypadku:",
  "opcje": [
   "Ciężkiego czynnika męskiego (bardzo słabych parametrów nasienia)",
   "Prawidłowego nasienia i młodego wieku pary",
   "Leczenia zapalenia pochwy",
   "Profilaktyki raka szyjki macicy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-269",
  "nr": 269,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Najczęstszą przyczyną niepłodności pochodzenia jajowodowego (niedrożności jajowodów) są:",
  "opcje": [
   "Przebyte stany zapalne miednicy mniejszej (PID, zwłaszcza chlamydioza), endometrioza oraz zrosty pooperacyjne",
   "Niedobór żelaza",
   "Nadczynność tarczycy",
   "Stosowanie kwasu foliowego"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-270",
  "nr": 270,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "W diagnostyce niepłodności monitoring cyklu (ocena wzrostu pęcherzyka dominującego i grubości endometrium) wykonuje się za pomocą:",
  "opcje": [
   "Seryjnych badań USG przezpochwowych (TV)",
   "RTG miednicy",
   "Tomografii komputerowej głowy",
   "Spirometrii"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-271",
  "nr": 271,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Rolą pielęgniarki w opiece nad parą leczącą się z powodu niepłodności jest m.in.:",
  "opcje": [
   "Edukacja w zakresie przygotowania do badań i podawania leków (np. iniekcji podskórnych gonadotropin) oraz wsparcie emocjonalne",
   "Samodzielne wykonywanie punkcji jajników",
   "Ocenianie i bagatelizowanie przeżyć pacjentów",
   "Zlecanie chemioterapii"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-272",
  "nr": 272,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Niepłodność wtórna oznacza sytuację, w której:",
  "opcje": [
   "Kobieta była już wcześniej w ciąży (niezależnie od jej zakończenia), ale obecnie nie może zajść w kolejną ciążę",
   "Kobieta nigdy wcześniej nie była w ciąży",
   "Niepłodność wynika wyłącznie z wady genetycznej",
   "Para stara się o dziecko krócej niż 2 miesiące"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-273",
  "nr": 273,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Które z poniższych schorzeń u mężczyzn jest częstą, odwracalną przyczyną obniżenia jakości nasienia?",
  "opcje": [
   "Żylaki powrózka nasiennego (varicocele)",
   "Kamica żółciowa",
   "Astma oskrzelowa",
   "Zapalenie spojówek"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-274",
  "nr": 274,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Lekami doustnymi pierwszego rzutu stosowanymi do indukcji owulacji u kobiet z PCOS są:",
  "opcje": [
   "Letrozol (inhibitor aromatazy) lub cytrynian klomifenu",
   "Antybiotyki makrolidowe",
   "Beta-blokery",
   "Statyny"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-275",
  "nr": 275,
  "zrodlo": "Część 3",
  "dzial": "Dział III. Niepłodność – diagnostyka i terapia",
  "pytanie": "Zabezpieczenie płodności (oncofertility – np. zamrożenie oocytów lub nasienia) zaleca się pacjentom w wieku rozrodczym przede wszystkim przed:",
  "opcje": [
   "Rozpoczęciem leczenia onkologicznego (chemioterapii, radioterapii miednicy) mogącego uszkodzić gonady",
   "Wykonaniem cytologii",
   "Szczepieniem przeciw grypie",
   "Zabiegiem usunięcia wyrostka robaczkowego"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-276",
  "nr": 276,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Najczęściej diagnozowanym nowotworem złośliwym u kobiet w Polsce i na świecie jest:",
  "opcje": [
   "Rak szyjki macicy",
   "Rak piersi (gruczołu piersiowego)",
   "Rak jajnika",
   "Rak sromu"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-277",
  "nr": 277,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Do głównych czynników ryzyka zachorowania na raka piersi należą wszystkie poniższe Z WYJĄTKIEM:",
  "opcje": [
   "Mutacji genów BRCA1 i BRCA2 oraz obciążonego wywiadu rodzinnego",
   "Wczesnej pierwszej miesiączki i późnej menopauzy",
   "Długotrwałego karmienia piersią (działa ochronnie!)",
   "Wieku powyżej 50 lat i otyłości po menopauzie"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 3-278",
  "nr": 278,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Program profilaktyki raka piersi w Polsce (bezpłatna mammografia przesiewowa co 2 lata bez skierowania) obejmuje kobiety w wieku:",
  "opcje": [
   "20–35 lat",
   "45–74 lat",
   "30–40 lat",
   "Wyłącznie powyżej 75 lat"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-279",
  "nr": 279,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Objaw „skórki pomarańczowej”, wciągnięcie brodawki sutkowej, asymetria piersi, twardy niebolesny guz lub krwisty wyciek z brodawki są alarmującymi objawami:",
  "opcje": [
   "Raka piersi",
   "Fizjologicznego nawału pokarmu",
   "PMS",
   "Niedoczynności tarczycy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-280",
  "nr": 280,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "W skali BI-RADS (stosowanej w opisie mammografii i USG piersi) kategoria BI-RADS 4 lub 5 oznacza:",
  "opcje": [
   "Zmianę całkowicie prawidłową, niewymagającą kontroli",
   "Zmianę podejrzaną lub wysoce podejrzaną o proces złośliwy – wymagającą weryfikacji histopatologicznej (biopsji)",
   "Badanie niepełne",
   "Zmianę łagodną (np. prostą torbiel)"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-281",
  "nr": 281,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "U pacjentki po mastektomii z usunięciem pachowych węzłów chłonnych (limfadenektomią) po stronie operowanej NIE wolno:",
  "opcje": [
   "Mierzyć ciśnienia tętniczego, pobierać krwi ani wykonywać iniekcji (ryzyko obrzęku limfatycznego)",
   "Wykonywać łagodnych ćwiczeń rehabilitacyjnych",
   "Układać kończyny na klinie (elewacja)",
   "Stosować drenażu limfatycznego"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-282",
  "nr": 282,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Głównym czynnikiem etiologicznym rozwoju raka szyjki macicy jest przewlekłe zakażenie:",
  "opcje": [
   "Onkogennymi typami wirusa brodawczaka ludzkiego (HPV, głównie typ 16 i 18)",
   "Bakterią E. coli",
   "Grzybem Candida albicans",
   "Wirusem grypy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-283",
  "nr": 283,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Profilaktyką pierwotną raka szyjki macicy jest:",
  "opcje": [
   "Szczepienie ochronne przeciwko wirusowi HPV (najlepiej przed inicjacją seksualną)",
   "Badanie cytologiczne",
   "Kolposkopia",
   "Konizacja szyjki macicy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-284",
  "nr": 284,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Profilaktyką wtórną raka szyjki macicy (badaniem przesiewowym) jest:",
  "opcje": [
   "Regularne wykonywanie cytologii (oraz testu HPV HR) w ramach programu profilaktyki dla kobiet w wieku 25–64 lat",
   "Szczepienie przeciwko HPV",
   "Radioterapia",
   "Oznaczenie markera PSA"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-285",
  "nr": 285,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Charakterystycznym, wczesnym objawem klinicznym raka szyjki macicy są:",
  "opcje": [
   "Krwawienia kontaktowe (po stosunku płciowym lub badaniu ginekologicznym) oraz krwiste, cuchnące upławy",
   "Bóle głowy i mroczki przed oczami",
   "Uderzenia gorąca",
   "Świąd dłoni i stóp"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-286",
  "nr": 286,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "W systemie Bethesda (ocena rozmazu cytologicznego) skrót HSIL oznacza:",
  "opcje": [
   "Prawidłowy obraz cytologiczny",
   "Zmianę śródnabłonkową dużego stopnia (wymagającą pilnej kolposkopii i biopsji)",
   "Zakażenie bakteryjne",
   "Zmianę atroficzną"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 3-287",
  "nr": 287,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Najczęstszym nowotworem złośliwym narządu rodnego (w obrębie dróg rodnych) u kobiet w Polsce jest:",
  "opcje": [
   "Rak trzonu macicy (rak endometrium)",
   "Rak pochwy",
   "Rak jajowodu",
   "Rak sromu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-288",
  "nr": 288,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Głównym, najbardziej charakterystycznym objawem alarmowym raka endometrium (trzonu macicy) jest:",
  "opcje": [
   "Każde krwawienie z dróg rodnych po menopauzie (oraz nieprawidłowe krwawienia w okresie okołomenopauzalnym)",
   "Świąd sromu",
   "Guzek w piersi",
   "Mlekotok"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-289",
  "nr": 289,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Do klasycznych czynników ryzyka raka endometrium (typu I – estrogenozależnego) należą:",
  "opcje": [
   "Otyłość, cukrzyca, nadciśnienie tętnicze, hiperestrogenizm, nierództwo i późna menopauza",
   "Niskie BMI i wielorództwo",
   "Zakażenie wirusem HPV",
   "Wczesna menopauza"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-290",
  "nr": 290,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Podstawowym badaniem pozwalającym na ostateczne rozpoznanie (weryfikację histopatologiczną) raka endometrium jest:",
  "opcje": [
   "Biopsja endometrium (np. aspiracyjna typu Pipelle, histeroskopia z biopsją lub wyłyżeczkowanie jamy macicy)",
   "Mammografia",
   "Badanie ogólne moczu",
   "Oznaczenie poziomu prolaktyny"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-291",
  "nr": 291,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Dlaczego rak jajnika jest nazywany „cichym zabójcą” i w większości przypadków (ok. 70%) rozpoznawany jest dopiero w zaawansowanych stadiach (III–IV wg FIGO)?",
  "opcje": [
   "Przebiega długo bezobjawowo lub daje niespecyficzne objawy ze strony przewodu pokarmowego (wzdęcia, uczucie pełności, powiększenie obwodu brzucha) i brak jest skutecznego badania przesiewowego",
   "Ponieważ zawsze daje silne krwawienia już w I stadium",
   "Ponieważ występuje wyłącznie u dzieci",
   "Ponieważ jest widoczny gołym okiem na skórze brzucha"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-292",
  "nr": 292,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Podstawowymi markerami nowotworowymi wykorzystywanymi w diagnostyce i monitorowaniu raka jajnika (np. w algorytmie ROMA) są:",
  "opcje": [
   "CA 125 oraz HE4",
   "PSA i fPSA",
   "TSH i fT4",
   "Troponina i D-dimery"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-293",
  "nr": 293,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Który czynnik wykazuje udowodnione działanie OCHRONNE (zmniejszające ryzyko zachorowania) w przypadku raka jajnika?",
  "opcje": [
   "Wieloletnie stosowanie dwuskładnikowej antykoncepcji hormonalnej, ciąże i karmienie piersią",
   "Mutacja genu BRCA1",
   "Nierództwo",
   "Zespół Lyncha"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-294",
  "nr": 294,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Najczęstszym typem histologicznym raka sromu oraz raka pochwy jest:",
  "opcje": [
   "Rak płaskonabłonkowy",
   "Rak gruczołowy",
   "Mięsak",
   "Czerniak"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-295",
  "nr": 295,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Najczęstszym, przewlekłym objawem poprzedzającym lub towarzyszącym rakowi sromu u starszych kobiet jest:",
  "opcje": [
   "Uporczywy świąd i pieczenie sromu oraz obecność niegojącego się owrzodzenia lub guzka",
   "Wodobrzusze",
   "Obfite miesiączki",
   "Ból w klatce piersiowej"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-296",
  "nr": 296,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Klasyfikacja FIGO służy w onkologii ginekologicznej do:",
  "opcje": [
   "Określania stopnia zaawansowania klinicznego nowotworów narządu rodnego",
   "Oceny stanu noworodka",
   "Oceny dojrzałości szyjki macicy",
   "Oceny ryzyka depresji"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-297",
  "nr": 297,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Najczęstszą łagodną zmianą guzowatą piersi u młodych kobiet (przed 30. rokiem życia), wyczuwalną jako gładki, przesuwalny, niebolesny guzek, jest:",
  "opcje": [
   "Gruczolakowłókniak (fibroadenoma)",
   "Rak zapalny piersi",
   "Mięsak",
   "Ropień gruczołu Bartholina"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-298",
  "nr": 298,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Podstawowym badaniem obrazowym gruczołów piersiowych u kobiet młodych (poniżej 35.–40. roku życia, z przewagą tkanki gruczołowej) jest:",
  "opcje": [
   "USG piersi",
   "RTG klatki piersiowej",
   "Kolposkopia",
   "Scyntygrafia kości"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-299",
  "nr": 299,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Choroba Pageta brodawki sutkowej (postać raka piersi) objawia się charakterystycznie:",
  "opcje": [
   "Niegojącym się, złuszczającym, wypryskopodobnym owrzodzeniem lub zaczerwienieniem samej brodawki i otoczki sutkowej",
   "Krwawieniem z dróg rodnych",
   "Obrzękiem kostek",
   "Powiększeniem tarczycy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 3-300",
  "nr": 300,
  "zrodlo": "Część 3",
  "dzial": "Dział IV. Onkologia ginekologiczna i choroby gruczołu piersiowego",
  "pytanie": "Do kluczowych zadań pielęgniarki w opiece nad pacjentką leczoną onkologicznie z powodu nowotworu narządu rodnego należy:",
  "opcje": [
   "Monitorowanie działań niepożądanych terapii (np. nudności, neutropenii, odczynów popromiennych), skuteczne leczenie bólu, edukacja i wsparcie psychospołeczne",
   "Ograniczenie informacji o chorobie i unikanie rozmów o emocjach",
   "Zakaz kontaktu z rodziną w trakcie chemioterapii",
   "Wstrzymanie leków przeciwbólowych w obawie przed uzależnieniem"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-101",
  "nr": 101,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Prawidłowy czas trwania ciąży u człowieka liczony od pierwszego dnia ostatniej miesiączki wynosi średnio:",
  "opcje": [
   "260 dni (37 tygodni)",
   "280 dni (40 tygodni)",
   "300 dni (43 tygodnie)",
   "240 dni (34 tygodnie)"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-102",
  "nr": 102,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Hormonem produkowanym przez trofoblast, którego wykrycie w moczu lub surowicy krwi stanowi podstawę testów ciążowych, jest:",
  "opcje": [
   "Prolaktyna",
   "Gonadotropina kosmówkowa (beta-hCG)",
   "Oksytocyna",
   "Kortyzol"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-103",
  "nr": 103,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Który z poniższych objawów ciąży należy do objawów pewnych?",
  "opcje": [
   "Nudności i wymioty poranne",
   "Zatrzymanie miesiączki",
   "Uwidocznienie zarodka/płodu i czynności jego serca w badaniu USG",
   "Przebarwienie kresy białej (linea nigra)"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 2-104",
  "nr": 104,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Zasinienie błony śluzowej pochwy i części pochwowej szyjki macicy we wczesnej ciąży to objaw:",
  "opcje": [
   "Hegara",
   "Chadwicka",
   "Piskacka",
   "Goodella"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-105",
  "nr": 105,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Prawidłowo zbudowana pępowina zawiera:",
  "opcje": [
   "Jedną tętnicę i dwie żyły",
   "Dwie tętnice i jedną żyłę otoczone galaretą Whartona",
   "Dwie tętnice i dwie żyły",
   "Jedną tętnicę i jedną żyłę"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-106",
  "nr": 106,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Krew utlenowana płynie od łożyska do płodu przez:",
  "opcje": [
   "Żyłę pępowinową",
   "Tętnice pępowinowe",
   "Żyłę główną górną",
   "Tętnicę płucną"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-107",
  "nr": 107,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Do podstawowych funkcji płynu owodniowego NIE należy:",
  "opcje": [
   "Ochrona płodu przed urazami mechanicznymi",
   "Umożliwienie swobodnych ruchów płodu i prawidłowego rozwoju płuc",
   "Utrzymywanie stałej temperatury otoczenia płodu",
   "Bezpośrednia produkcja erytrocytów płodowych"
  ],
  "poprawna": 3
 },
 {
  "id": "Część 2-108",
  "nr": 108,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "W ciąży fizjologicznej fizjologiczna niedokrwistość ciężarnych wynika przede wszystkim z:",
  "opcje": [
   "Większego wzrostu objętości osocza niż masy erytrocytów (hemodylucja)",
   "Całkowitego zahamowania czynności szpiku kostnego",
   "Przewlekłego krwawienia z przewodu pokarmowego",
   "Hemolizy wewnątrznaczyniowej"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-109",
  "nr": 109,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "W badaniu USG pierwszego trymestru (11–13+6 tydzień ciąży) podstawowym markerem wad genetycznych (m.in. zespołu Downa) jest pomiar:",
  "opcje": [
   "Przezierności karkowej (NT) oraz obecności kości nosowej (NB)",
   "Długości kości ramiennej",
   "Obwodu brzucha matki",
   "Grubości mięśnia macicy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-110",
  "nr": 110,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Test złożony I trymestru (tzw. test PAPP-A) łączy badanie USG z oznaczeniem w surowicy krwi matki:",
  "opcje": [
   "Wolnej podjednostki beta-hCG oraz białka PAPP-A",
   "Estriolu i prolaktyny",
   "Progesteronu i TSH",
   "CA 125 i CEA"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-111",
  "nr": 111,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Które z poniższych badań prenatalnych jest badaniem NIEINWAZYJNYM?",
  "opcje": [
   "Amniopunkcja",
   "Biopsja kosmówki (CVS)",
   "Badanie wolnego płodowego DNA z krwi matki (NIPT / cffDNA)",
   "Kordocenteza"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 2-112",
  "nr": 112,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Amniopunkcja genetyczna polega na pobraniu do badania:",
  "opcje": [
   "Krwi z żyły pępowinowej płodu",
   "Próbki płynu owodniowego przez powłoki brzuszne pod kontrolą USG",
   "Fragmentu kosmków kosmówki",
   "Krwi żylnej matki"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-113",
  "nr": 113,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Kordocenteza to inwazyjne badanie prenatalne polegające na:",
  "opcje": [
   "Nakłuciu naczynia pępowinowego i pobraniu krwi płodu",
   "Pobraniu płynu owodniowego",
   "Pobraniu wycinka ze skóry płodu",
   "Ocenie przepływów w tętnicach macicznych"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-114",
  "nr": 114,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Badanie USG II trymestru (tzw. połówkowe), służące szczegółowej ocenie anatomii płodu, wykonuje się optymalnie w:",
  "opcje": [
   "8–10 tygodniu ciąży",
   "11–14 tygodniu ciąży",
   "18–22 tygodniu ciąży",
   "34–36 tygodniu ciąży"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 2-115",
  "nr": 115,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Pierwsze ruchy płodu pierwiastka odczuwa zazwyczaj około:",
  "opcje": [
   "10. tygodnia ciąży",
   "18.–20. tygodnia ciąży",
   "28. tygodnia ciąży",
   "34. tygodnia ciąży"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-116",
  "nr": 116,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Zalecany prawidłowy przyrost masy ciała w ciąży pojedynczej u kobiety z prawidłowym BMI przed ciążą (18,5–24,9 kg/m²) wynosi około:",
  "opcje": [
   "3–5 kg",
   "11,5–16 kg",
   "22–28 kg",
   "Powyżej 30 kg"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-117",
  "nr": 117,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "W 24. tygodniu ciąży dno macicy znajduje się zazwyczaj na wysokości:",
  "opcje": [
   "Spojenia łonowego",
   "Pępka",
   "Wyrostka mieczykowatego",
   "W połowie drogi między spojeniem łonowym a pępkiem"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-118",
  "nr": 118,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Który z poniższych produktów spożywczych jest przeciwwskazany w diecie kobiety ciężarnej ze względu na ryzyko listeriozy i toksoplazmozy?",
  "opcje": [
   "Pasteryzowane mleko i jogurty",
   "Surowe mięso (tatar, sushi z surowej ryby) oraz sery z mleka niepasteryzowanego",
   "Gotowane warzywa i pieczywo pełnoziarniste",
   "Owoce dokładnie umyte pod bieżącą wodą"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-119",
  "nr": 119,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Skurcze przepowiadające, nieregularne, zazwyczaj bezbolesne, pojawiające się w II połowie ciąży i niepowodujące rozwierania szyjki macicy, to skurcze:",
  "opcje": [
   "Braxtona-Hicksa",
   "Parte",
   "Tężcowe",
   "Połogowe"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-120",
  "nr": 120,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Który hormon odpowiada za utrzymanie rozluźnienia mięśnia macicy i podtrzymanie ciąży w jej początkowym okresie?",
  "opcje": [
   "Oksytocyna",
   "Progesteron",
   "Prostaglandyna F2α",
   "Adrenalina"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-121",
  "nr": 121,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Wskaźnik płynu owodniowego (AFI) w ciąży donoszonej uznaje się za prawidłowy, gdy mieści się w granicach:",
  "opcje": [
   "1–4 cm",
   "5–24 cm (lub 5–20 cm)",
   "30–40 cm",
   "Powyżej 45 cm"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-122",
  "nr": 122,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Liczenie ruchów płodu przez ciężarną metodą Cardiff („Count to ten”) polega na:",
  "opcje": [
   "Zliczaniu 10 ruchów płodu w ciągu dnia (od 9:00 do 21:00) i odnotowaniu godziny 10. ruchu",
   "Liczeniu ruchów wyłącznie w nocy przez 10 minut",
   "Zliczaniu skurczów macicy co 10 godzin",
   "Liczeniu uderzeń serca matki"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-123",
  "nr": 123,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Biopsję kosmówki (CVS) wykonuje się zazwyczaj w:",
  "opcje": [
   "5.–7. tygodniu ciąży",
   "11.–14. tygodniu ciąży",
   "24.–28. tygodniu ciąży",
   "36.–38. tygodniu ciąży"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-124",
  "nr": 124,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "W ciąży bliźniaczej jednokosmówkowej jednoowodniowej płody mają:",
  "opcje": [
   "Dwa osobne łożyska i dwa worki owodniowe",
   "Jedno wspólne łożysko i jeden wspólny worek owodniowy",
   "Jedno łożysko i dwa worki owodniowe",
   "Dwa łożyska i jeden worek owodniowy"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-125",
  "nr": 125,
  "zrodlo": "Część 2",
  "dzial": "Dział I. Ciąża fizjologiczna, łożysko i diagnostyka prenatalna",
  "pytanie": "Które z poniższych szczepień jest szczególnie zalecane kobietom w ciąży (w każdym kolejnym III trymestrze, między 27. a 36. tygodniem) w celu ochrony noworodka?",
  "opcje": [
   "Szczepienie przeciwko krztuścowi (szczepionka Tdap)",
   "Szczepienie przeciwko odrze, śwince i różyczce (MMR)",
   "Szczepienie przeciwko ospie wietrznej",
   "Szczepienie BCG"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-126",
  "nr": 126,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Poród fizjologiczny składa się z:",
  "opcje": [
   "2 okresów",
   "3 okresów",
   "4 okresów",
   "5 okresów"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 2-127",
  "nr": 127,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "I okres porodu (okres rozwierania) trwa od:",
  "opcje": [
   "Wystąpienia regularnej czynności skurczowej macicy do całkowitego rozwarcia szyjki macicy (10 cm)",
   "Całkowitego rozwarcia szyjki macicy do urodzenia dziecka",
   "Urodzenia dziecka do urodzenia łożyska",
   "Odejścia czopa śluzowego do urodzenia łożyska"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-128",
  "nr": 128,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "II okres porodu (okres wydalania) trwa od:",
  "opcje": [
   "Początku skurczów do pęknięcia pęcherza płodowego",
   "Całkowitego rozwarcia szyjki macicy do urodzenia noworodka",
   "Urodzenia noworodka do urodzenia popłodu",
   "Urodzenia popłodu przez kolejne 2 godziny"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-129",
  "nr": 129,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "III okres porodu (okres łożyskowy) obejmuje:",
  "opcje": [
   "Rozwieranie się szyjki macicy",
   "Oddzielenie się i wydalenie łożyska wraz z błonami płodowymi",
   "Zwrot zewnętrzny główki",
   "Pierwsze 6 tygodni po porodzie"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-130",
  "nr": 130,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "IV okres porodu (okres wczesny poporodowy) trwa:",
  "opcje": [
   "15 minut po urodzeniu łożyska",
   "2 godziny po urodzeniu łożyska (czas ścisłej obserwacji położnicy na sali porodowej)",
   "24 godziny po porodzie",
   "6 tygodni po porodzie"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-131",
  "nr": 131,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Najczęstszym i najbardziej fizjologicznym położeniem oraz ułożeniem płodu do porodu jest:",
  "opcje": [
   "Położenie podłużne główkowe, ułożenie przygięciowe (potylicowe przednie)",
   "Położenie poprzeczne",
   "Położenie podłużne miednicowe",
   "Położenie podłużne główkowe, ułożenie twarzyczkowe"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-132",
  "nr": 132,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "W prawidłowym mechanizmie porodu w ułożeniu potylicowym przednim kolejność zwrotów główki płodu to:",
  "opcje": [
   "Przygięcie → zwrot wewnętrzny → odgięcie (wyrzynanie się główki) → zwrot zewnętrzny",
   "Odgięcie → zwrot zewnętrzny → przygięcie → zwrot wewnętrzny",
   "Zwrot zewnętrzny → przygięcie → zwrot wewnętrzny → odgięcie",
   "Główka nie wykonuje żadnych zwrotów w kanale rodnym"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-133",
  "nr": 133,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Punkt prowadzący w fizjologicznym porodzie główkowym przygięciowym stanowi:",
  "opcje": [
   "Ciemiączko przednie (duże)",
   "Ciemiączko tylne (małe)",
   "Nasada nosa",
   "Bródka"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-134",
  "nr": 134,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Prawidłowe, fizjologiczne zabarwienie płynu owodniowego po pęknięciu pęcherza płodowego jest:",
  "opcje": [
   "Ciemnozielone, gęste",
   "Klarowne, wodojasne lub lekko mleczne (z płatkami mazi płodowej)",
   "Krwiste",
   "Brunatne, o nieprzyjemnym zapachu"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-135",
  "nr": 135,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Zielone zabarwienie płynu owodniowego świadczy o:",
  "opcje": [
   "Oddaniu smółki przez płód (możliwy objaw niedotlenienia wewnątrzmacicznego)",
   "Prawidłowym przebiegu ciąży",
   "Przedwczesnym oddzieleniu łożyska",
   "Zakażeniu grzybiczym matki"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-136",
  "nr": 136,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Partogram to dokument medyczny służący do:",
  "opcje": [
   "Graficznego monitorowania postępu porodu (rozwarcia szyjki, zstępowania główki), stanu matki i płodu",
   "Zapisu szczepień noworodka",
   "Planowania diety w ciąży",
   "Oceny wyników cytologii"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-137",
  "nr": 137,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Do objawów oddzielenia się łożyska w III okresie porodu należą objawy:",
  "opcje": [
   "Küstnera, Schrödera, Ahlfelda",
   "Hegara, Chadwicka, Piskacka",
   "Brudzińskiego i Kerniga",
   "Goldflama i Chełmońskiego"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-138",
  "nr": 138,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Po urodzeniu łożyska położna lub lekarz mają bezwzględny obowiązek:",
  "opcje": [
   "Natychmiast je zutylizować bez oglądania",
   "Dokładnie ocenić kompletność łożyska (strony matczynej i płodowej) oraz błon płodowych",
   "Zmierzyć wyłącznie jego temperaturę",
   "Pobrać z niego wymaz w kierunku HPV"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-139",
  "nr": 139,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Pozostawienie resztek łożyska w jamie macicy po porodzie grozi przede wszystkim:",
  "opcje": [
   "Krwotokiem poporodowym oraz zakażeniem (zapaleniem błony śluzowej macicy)",
   "Nadciśnieniem tętniczym",
   "Cukrzycą typu 1",
   "Zatrzymaniem laktacji w pierwszej godzinie"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-140",
  "nr": 140,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Aktywne prowadzenie III okresu porodu w celu profilaktyki krwotoku poporodowego obejmuje m.in.:",
  "opcje": [
   "Podanie leku obkurczającego macicę (najczęściej oksytocyny) po urodzeniu dziecka",
   "Podanie leków tokolitycznych",
   "Gwałtowne pociąganie za pępowinę bez kontroli dna macicy",
   "Wykonanie znieczulenia ogólnego"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-141",
  "nr": 141,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Najczęstszą i najskuteczniejszą farmakologiczną metodą łagodzenia bólu porodowego jest:",
  "opcje": [
   "Paracetamol doustny",
   "Znieczulenie zewnątrzoponowe (ZZO)",
   "Ibuprofen domięśniowy",
   "Antybiotykoterapia dożylna"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-142",
  "nr": 142,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Podczas IV okresu porodu pielęgniarka/położna kontroluje u położnicy przede wszystkim:",
  "opcje": [
   "Obkurczanie się macicy (wysokość i twardość dna), krwawienie z dróg rodnych, stan krocza oraz RR i tętno",
   "Wyłącznie poziom glukozy",
   "Wyłącznie ostrość wzroku",
   "Wyłącznie odruchy ścięgniste"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-143",
  "nr": 143,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Bezpośrednio po urodzeniu łożyska prawidłowo obkurczone dno macicy powinno być twarde i wyczuwalne:",
  "opcje": [
   "Na wysokości wyrostka mieczykowatego",
   "Na wysokości pępka lub 1–2 palce poniżej pępka, w linii pośrodkowej",
   "Całkowicie schowane za spojeniem łonowym",
   "W prawym podżebrzu"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-144",
  "nr": 144,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Odejście gęstego śluzu podbarwionego krwią przed rozpoczęciem regularnych skurczów porodowych to:",
  "opcje": [
   "Odejście czopa śluzowego (jeden ze zwiastunów porodu)",
   "Krwotok z łożyska przodującego",
   "Pęknięcie macicy",
   "Objaw zakażenia GBS"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-145",
  "nr": 145,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Fizjologiczna utrata krwi podczas porodu drogami natury nie powinna przekraczać:",
  "opcje": [
   "50 ml",
   "300–500 ml",
   "1200 ml",
   "2000 ml"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-146",
  "nr": 146,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Amniotomia to zabieg polegający na:",
  "opcje": [
   "Nacięciu krocza",
   "Mechanicznym przebiciu pęcherza płodowego (w celu indukcji lub stymulacji porodu)",
   "Ręcznym wydobyciu łożyska",
   "Założeniu szwu okrężnego na szyjkę macicy"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-147",
  "nr": 147,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Epizjotomia to:",
  "opcje": [
   "Chirurgiczne nacięcie krocza w II okresie porodu (wykonywane wyłącznie ze wskazań medycznych)",
   "Usunięcie mięśniaka macicy",
   "Przecięcie pępowiny",
   "Wyłyżeczkowanie jamy macicy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-148",
  "nr": 148,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "U pierwiastki szyjka macicy w I okresie porodu ulega zmianom w kolejności:",
  "opcje": [
   "Najpierw ulega skróceniu (zgładzeniu), a następnie rozwieraniu",
   "Najpierw rozwiera się do 10 cm, a potem skraca",
   "Szyjka nie ulega skróceniu u pierwiastek",
   "Skraca się dopiero w III okresie porodu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-149",
  "nr": 149,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "Jakie działanie wywiera oksytocyna podawana we wlewie dożylnym w trakcie porodu?",
  "opcje": [
   "Hamuje czynność skurczową macicy",
   "Stymuluje i nasila czynność skurczową mięśnia macicy",
   "Obniża ciśnienie tętnicze matki",
   "Znieczula kanał rodny"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-150",
  "nr": 150,
  "zrodlo": "Część 2",
  "dzial": "Dział II. Poród fizjologiczny – przebieg, mechanizm i prowadzenie",
  "pytanie": "W trakcie porodu w pozycji wertykalnej (np. stojącej, kucznej, na kolanach) główną korzyścią jest:",
  "opcje": [
   "Wykorzystanie siły grawitacji, poszerzenie wymiarów miednicy i lepsze ukrwienie łożyska",
   "Całkowite zniesienie skurczów macicy",
   "Zwiększenie ucisku na żyłę główną dolną",
   "Wydłużenie II okresu porodu o kilka godzin"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-151",
  "nr": 151,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Połóg fizjologiczny trwa:",
  "opcje": [
   "2 tygodnie po porodzie",
   "6 tygodni (42 dni) po porodzie",
   "3 miesiące po porodzie",
   "6 miesięcy po porodzie"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-152",
  "nr": 152,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Proces stopniowego zmniejszania się i powrotu macicy do rozmiarów sprzed ciąży w okresie połogu nazywa się:",
  "opcje": [
   "Ewolucją",
   "Inwolucją macicy",
   "Hipertrofią",
   "Metaplazją"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-153",
  "nr": 153,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Prawidłowa kolejność zmian wyglądu odchodów połogowych (lochia) w połogu fizjologicznym to:",
  "opcje": [
   "Krwiste (lochia rubra) → brunatno-różowe/surowicze (lochia serosa) → białawe/śluzowe (lochia alba)",
   "Białawe → żółte → krwiste",
   "Ropne → krwiste → surowicze",
   "Odchody są krwiste przez pełne 6 tygodni"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-154",
  "nr": 154,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Około 10.–14. doby połogu dno prawidłowo zwijającej się macicy powinno:",
  "opcje": [
   "Nadal znajdować się na wysokości pępka",
   "Schować się za spojeniem łonowym (być niewyczuwalne przez powłoki brzuszne)",
   "Powiększyć się o 2 cm",
   "Znajdować się pod łukiem żebrowym"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-155",
  "nr": 155,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Hormonem odpowiedzialnym za produkcję mleka w gruczołach piersiowych jest:",
  "opcje": [
   "Prolaktyna",
   "Progesteron",
   "Estriol",
   "Kalcytonina"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-156",
  "nr": 156,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Hormonem odpowiedzialnym za odruch wypływu mleka z pęcherzyków mlecznych (oraz obkurczanie macicy podczas karmienia) jest:",
  "opcje": [
   "Oksytocyna",
   "Insulina",
   "Tyroksyna",
   "FSH"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-157",
  "nr": 157,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Fizjologiczny nawał pokarmu pojawia się u położnicy najczęściej w:",
  "opcje": [
   "1. godzinie po porodzie",
   "2.–6. dobie po porodzie",
   "4. tygodniu po porodzie",
   "3. miesiącu po porodzie"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-158",
  "nr": 158,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Prawidłowe postępowanie pielęgniarskie w przypadku fizjologicznego nawału pokarmu polega na:",
  "opcje": [
   "Częstym przystawianiu dziecka do piersi, ewentualnym odciągnięciu niewielkiej ilości pokarmu przed karmieniem (do uczucia ulgi) i chłodnych okładach po karmieniu",
   "Natychmiastowym odstawieniu dziecka od piersi i bandażowaniu piersi",
   "Całkowitym odciąganiu pokarmu laktatorem co godzinę „do ostatniej kropli”",
   "Ograniczeniu picia wody przez matkę do 500 ml/dobę"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-159",
  "nr": 159,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Do objawów zapalenia gruczołu piersiowego (mastitis) w połogu należą:",
  "opcje": [
   "Wysoka gorączka (>38,5°C), dreszcze, objawy grypopodobne, silny ból, zaczerwienienie i wzmożone ucieplenie fragmentu piersi",
   "Wyłącznie brak apetytu bez zmian w piersi",
   "Obniżenie temperatury ciała poniżej 35,5°C",
   "Swędzenie dłoni i stóp"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-160",
  "nr": 160,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Podczas leczenia zapalenia piersi (mastitis) karmienie piersią:",
  "opcje": [
   "Należy bezwzględnie przerwać na stałe",
   "Należy kontynuować (często opróżniać chorą pierś), stosując leki bezpieczne w laktacji (np. ibuprofen, odpowiednie antybiotyki)",
   "Jest zakazane przez 14 dni",
   "Zastępuje się wyłącznie glukozą"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-161",
  "nr": 161,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Najczęstszą przyczyną wczesnego krwotoku poporodowego (w pierwszych 24 godzinach po porodzie) jest:",
  "opcje": [
   "Atonia (brak skurczu) mięśnia macicy",
   "Zapalenie pęcherza moczowego",
   "Niedoczynność tarczycy",
   "Nawał pokarmu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-162",
  "nr": 162,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Reguła „4T” określająca przyczyny krwotoku poporodowego obejmuje:",
  "opcje": [
   "Tone (atonia macicy), Trauma (uraz kanału rodnego), Tissue (resztki łożyska), Thrombin (zaburzenia krzepnięcia)",
   "Temperatura, Tętno, Tlen, Tarczyca",
   "Toksoplazmoza, Tężec, Tyfus, Trąd",
   "Tylko urazy szyjki macicy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-163",
  "nr": 163,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Cuchnące odchody połogowe, gorączka, bolesność macicy przy palpacji oraz jej opóźniona inwolucja (subinwolucja) wskazują najczęściej na:",
  "opcje": [
   "Prawidłowy przebieg połogu",
   "Zapalenie błony śluzowej macicy (endometritis puerperalis)",
   "Baby blues",
   "Fizjologiczny zastój pokarmu"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-164",
  "nr": 164,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Przygnębienie poporodowe (tzw. baby blues) charakteryzuje się:",
  "opcje": [
   "Łagodną płaczliwością, chwiejnością emocjonalną i rozdrażnieniem pojawiającymi się w 3.–5. dobie po porodzie i ustępującymi samoistnie do ok. 2 tygodni",
   "Omamami i urojeniami wymagającymi natychmiastowej hospitalizacji psychiatrycznej",
   "Występowaniem wyłącznie po 6. miesiącu życia dziecka",
   "Koniecznością natychmiastowego podania litu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-165",
  "nr": 165,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Czym różni się depresja poporodowa od „baby blues”?",
  "opcje": [
   "Depresja poporodowa trwa dłużej (ponad 2 tygodnie), ma większe nasilenie, utrudnia codzienne funkcjonowanie i wymaga pomocy specjalisty",
   "Depresja poporodowa trwa maksymalnie 2 dni",
   "Nie ma między nimi żadnej różnicy",
   "Depresja poporodowa występuje wyłącznie u kobiet po 40. roku życia"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-166",
  "nr": 166,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Najcięższym zaburzeniem psychicznym okresu poporodowego, stanowiącym stan nagłego zagrożenia życia matki i dziecka, jest:",
  "opcje": [
   "Baby blues",
   "Psychoza poporodowa",
   "Zmęczenie po porodzie",
   "Bezsenność przejściowa"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-167",
  "nr": 167,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "W pielęgnacji rany krocza po porodzie drogami natury pielęgniarka powinna zalecić położnicy:",
  "opcje": [
   "Częste podmywanie ciepłą wodą (od przodu ku tyłowi), osuszanie jednorazowym ręcznikiem, wietrzenie krocza i częstą zmianę podkładów",
   "Długie gorące kąpiele w wannie z solą",
   "Podmywanie od odbytu w kierunku pochwy",
   "Noszenie obcisłej bielizny z tworzyw sztucznych"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-168",
  "nr": 168,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Dlaczego okres połogu wiąże się ze znacznie podwyższonym ryzykiem żylnej choroby zakrzepowo-zatorowej (ŻChZZ)?",
  "opcje": [
   "Z powodu fizjologicznej nadkrzepliwości krwi w ciąży i połogu, zastoju żylnego oraz urazu naczyń podczas porodu",
   "Z powodu skrajnej małopłytkowości u każdej położnicy",
   "Z powodu karmienia piersią",
   "Z powodu niskiego poziomu fibrynogenu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-169",
  "nr": 169,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Jednostronny obrzęk łydki, ból, zaczerwienienie i wzmożone ucieplenie kończyny dolnej u położnicy sugerują:",
  "opcje": [
   "Fizjologiczne obrzęki połogowe",
   "Zakrzepicę żył głębokich (ZŻG) – stan wymagający pilnej diagnostyki i leczenia",
   "Niedobór witaminy C",
   "Rwę kulszową"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-170",
  "nr": 170,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Pierwsze oddanie moczu przez położnicę po porodzie fizjologicznym powinno nastąpić najpóźniej w ciągu:",
  "opcje": [
   "4–6 godzin po porodzie",
   "24 godzin po porodzie",
   "48 godzin po porodzie",
   "72 godzin po porodzie"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-171",
  "nr": 171,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Dlaczego przepełniony pęcherz moczowy w pierwszych godzinach po porodzie jest niebezpieczny dla położnicy?",
  "opcje": [
   "Utrudnia prawidłowe obkurczanie się macicy i sprzyja krwotokowi poporodowemu",
   "Hamuje wydzielanie prolaktyny",
   "Powoduje przedwczesne zarośnięcie szyjki macicy",
   "Wywołuje cukrzycę"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-172",
  "nr": 172,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Najczęstszą przyczyną bolesnych, poranionych brodawek sutkowych u matki karmiącej w pierwszych dniach połogu jest:",
  "opcje": [
   "Zbyt rzadkie mycie piersi mydłem",
   "Nieprawidłowa technika przystawiania dziecka (zbyt płytkie chwycenie brodawki)",
   "Zbyt duża ilość wypijanych płynów",
   "Zbyt mała ilość białka w diecie matki"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-173",
  "nr": 173,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Kontrolna wizyta ginekologiczna po zakończeniu połogu fizjologicznego powinna odbyć się:",
  "opcje": [
   "Po 6 tygodniach od porodu",
   "Po 6 miesiącach od porodu",
   "Po roku od porodu",
   "Dopiero przed kolejną ciążą"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-174",
  "nr": 174,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Skala EPDS (Edynburska Skala Depresji Poporodowej) służy do:",
  "opcje": [
   "Przesiewowej oceny ryzyka depresji w ciąży i po porodzie",
   "Oceny ilości pokarmu u matki",
   "Oceny stopnia pęknięcia krocza",
   "Oceny ryzyka odleżyn"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-175",
  "nr": 175,
  "zrodlo": "Część 2",
  "dzial": "Dział III. Połóg fizjologiczny i patologie połogu",
  "pytanie": "Bóle skurczowe macicy (tzw. bóle poporodowe) nasilające się podczas karmienia piersią w pierwszych dobach połogu są:",
  "opcje": [
   "Objawem fizjologicznym, związanym z wyrzutem oksytocyny i prawidłowym zwijaniem się macicy",
   "Zawsze objawem pęknięcia macicy",
   "Wskazaniem do przerwania laktacji",
   "Objawem niedrożności jelit"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-176",
  "nr": 176,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Poronieniem określa się utratę ciąży przed ukończeniem:",
  "opcje": [
   "12. tygodnia ciąży",
   "22. tygodnia ciąży",
   "28. tygodnia ciąży",
   "32. tygodnia ciąży"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-177",
  "nr": 177,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Najczęstszą lokalizacją ciąży pozamacicznej (ektopowej) jest:",
  "opcje": [
   "Jajnik",
   "Jajowód (zwłaszcza bańka jajowodu)",
   "Szyjka macicy",
   "Jama brzuszna"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-178",
  "nr": 178,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Nagły, silny ból podbrzusza, krwawienie z dróg rodnych, spadek ciśnienia tętniczego, tachykardia i objawy wstrząsu krwotocznego u kobiety w wieku rozrodczym z dodatnim testem ciążowym wskazują na:",
  "opcje": [
   "Pęknięcie ciąży pozamacicznej (stan bezpośredniego zagrożenia życia)",
   "Fizjologiczne skurcze Braxtona-Hicksa",
   "Zapalenie przydatków",
   "Cukrzycę ciążową"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-179",
  "nr": 179,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Stan przedrzucawkowy (preeklampsja) rozpoznaje się na podstawie wystąpienia po 20. tygodniu ciąży:",
  "opcje": [
   "Nadciśnienia tętniczego (≥140/90 mmHg) wraz z białkomoczem lub cechami uszkodzenia narządowego (np. nerek, wątroby, OUN, małopłytkowość)",
   "Wyłącznie niskiego ciśnienia tętniczego",
   "Wyłącznie świądu skóry bez nadciśnienia",
   "Hiperglikemii na czczo"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-180",
  "nr": 180,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Zespół HELLP jest ciężkim powikłaniem stanu przedrzucawkowego i charakteryzuje się triadą:",
  "opcje": [
   "Hemoliza, podwyższona aktywność enzymów wątrobowych, małopłytkowość",
   "Hipoglikemia, leukocytoza, białkomocz",
   "Hipotonia, bradykardia, gorączka",
   "Nadkrwistość, zakrzepica, żółtaczka"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-181",
  "nr": 181,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Lekiem z wyboru w profilaktyce i leczeniu napadów drgawkowych w rzucawce (eklampsji) jest:",
  "opcje": [
   "Siarczan magnezu (MgSO₄) dożylnie",
   "Oksytocyna",
   "Insulina",
   "Kwas acetylosalicylowy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-182",
  "nr": 182,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Podczas wlewu siarczanu magnezu u ciężarnej z ciężkim stanem przedrzucawkowym pielęgniarka musi ściśle monitorować (w kierunku toksyczności magnezu):",
  "opcje": [
   "Częstość oddechów, odruchy ścięgniste (kolanowy) oraz diurezę godzinową",
   "Wyłącznie temperaturę ciała",
   "Wyłącznie masę ciała",
   "Wyłącznie poziom cholesterolu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-183",
  "nr": 183,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Niebolesne, żywoczerwone krwawienie z dróg rodnych w II połowie ciąży, przy miękkiej, niebolesnej macicy, jest klasycznym objawem:",
  "opcje": [
   "Łożyska przodującego",
   "Przedwczesnego oddzielenia łożyska prawidłowo usadowionego",
   "Pęknięcia macicy",
   "Cholestazy ciążowej"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-184",
  "nr": 184,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Nagły, silny ból brzucha, „deskowato” twarda (wzmożone napięcie) macica oraz krwawienie z dróg rodnych i zaburzenia tętna płodu wskazują na:",
  "opcje": [
   "Łożysko przodujące",
   "Przedwczesne oddzielenie łożyska prawidłowo usadowionego",
   "Odejście czopa śluzowego",
   "Cukrzycę ciążową"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-185",
  "nr": 185,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Przy podejrzeniu łożyska przodującego bezwzględnie PRZECIWWSKAZANE jest:",
  "opcje": [
   "Badanie USG przez powłoki brzuszne",
   "Badanie wewnętrzne (dwuręczne przez pochwę) z powodu ryzyka sprowokowania masywnego krwotoku",
   "Pomiar ciśnienia tętniczego",
   "Założenie wkłucia dożylnego"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 2-186",
  "nr": 186,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Cukrzyca ciążowa (GDM) wiąże się ze zwiększonym ryzykiem wystąpienia u płodu i noworodka:",
  "opcje": [
   "Makrosomii płodu (dużej masy urodzeniowej), hipoglikemii poporodowej i zespołu zaburzeń oddychania",
   "Konfliktu serologicznego",
   "Wrodzonego zakażenia różyczką",
   "Nadczynności tarczycy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-187",
  "nr": 187,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Podstawowym, pierwszym krokiem w leczeniu cukrzycy ciążowej (GDM) jest:",
  "opcje": [
   "Odpowiednia dieta cukrzycowa, umiarkowana aktywność fizyczna i samokontrola glikemii (w razie braku wyrównania – insulinoterapia)",
   "Natychmiastowe przerwanie ciąży",
   "Dieta bogata w cukry proste",
   "Bezwzględne leżenie w łóżku"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-188",
  "nr": 188,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Wewnątrzwątrobowa cholestaza ciężarnych (WChC) w III trymestrze ciąży objawia się najbardziej charakterystycznie:",
  "opcje": [
   "Uporczywym świądem skóry (zwłaszcza dłoni i stóp), nasilającym się w nocy, bez zmian wysypkowych",
   "Silnym bólem głowy i mroczkami przed oczami",
   "Krwawieniem z dróg rodnych",
   "Wysoką gorączką i kaszlem"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-189",
  "nr": 189,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "W przypadku zagrażającego porodu przedwczesnego między 24. a 34. tygodniem ciąży podaje się ciężarnej glikokortykosteroidy (np. betametazon, deksametazon) w celu:",
  "opcje": [
   "Przyspieszenia dojrzewania płuc płodu (produkcji surfaktantu) i zmniejszenia ryzyka RDS",
   "Wywołania skurczów porodowych",
   "Obniżenia masy ciała płodu",
   "Leczenia niedokrwistości matki"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-190",
  "nr": 190,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Leki tokolityczne (np. atozyban, nifedypina) stosowane w zagrażającym porodzie przedwczesnym mają na celu:",
  "opcje": [
   "Krótkotrwałe zahamowanie czynności skurczowej macicy (m.in. na czas podania sterydów i transportu „in utero”)",
   "Przyspieszenie porodu",
   "Leczenie zakażenia dróg moczowych",
   "Znieczulenie do cięcia cesarskiego"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-191",
  "nr": 191,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Konflikt serologiczny w układzie Rh może wystąpić, gdy:",
  "opcje": [
   "Matka ma grupę krwi RhD-ujemną, a płód RhD-dodatnią",
   "Matka ma grupę krwi RhD-dodatnią, a płód RhD-ujemną",
   "Oboje rodzice mają grupę krwi RhD-ujemną",
   "Oboje rodzice mają grupę krwi RhD-dodatnią"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-192",
  "nr": 192,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Po porodzie dziecka RhD-dodatniego przez matkę RhD-ujemną (bez przeciwciał) immunoglobulinę anty-RhD należy podać najpóźniej w ciągu:",
  "opcje": [
   "72 godzin po porodzie",
   "2 tygodni po porodzie",
   "6 tygodni po porodzie",
   "Przed kolejną ciążą"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-193",
  "nr": 193,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Które z poniższych wskazań jest bezwzględnym wskazaniem położniczym do wykonania cięcia cesarskiego?",
  "opcje": [
   "Łożysko przodujące centralnie lub położenie poprzeczne płodu w terminie porodu",
   "Wiek matki powyżej 35 lat przy prawidłowej ciąży",
   "Położenie podłużne główkowe",
   "Prawidłowy zapis KTG"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-194",
  "nr": 194,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Do zabiegowych porodów drogami natury (porodów zabiegowych pochwowych) zalicza się:",
  "opcje": [
   "Poród kleszczowy oraz poród z użyciem próżniociągu położniczego (vacuum)",
   "Cięcie cesarskie",
   "Histeroskopię",
   "Amniopunkcję"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-195",
  "nr": 195,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Warunkiem koniecznym do zastosowania próżniociągu położniczego (vacuum) lub kleszczy w II okresie porodu jest m.in.:",
  "opcje": [
   "Całkowite rozwarcie szyjki macicy, pęknięty pęcherz płodowy i odpowiednio niskie położenie główki w kanale rodnym",
   "Rozwarcie szyjki macicy na 3 cm",
   "Położenie miednicowe płodu",
   "Zachowany pęcherz płodowy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-196",
  "nr": 196,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Dystocja barkowa jest stanem nagłym w II okresie porodu polegającym na:",
  "opcje": [
   "Zaklinowaniu się barku przedniego płodu za spojeniem łonowym matki po urodzeniu główki",
   "Przedwczesnym oddzieleniu łożyska",
   "Wypadnięciu pępowiny w I okresie porodu",
   "Zatrzymaniu łożyska w III okresie porodu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-197",
  "nr": 197,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Podstawowym manewrem pierwszego rzutu w przypadku wystąpienia dystocji barkowej jest:",
  "opcje": [
   "Manewr McRobertsa (maksymalne zgięcie i odwiedzenie ud rodzącej w kierunku brzucha) oraz ucisk nadłonowy",
   "Chwyt Kristellera (silny ucisk na dno macicy)",
   "Podanie oksytocyny w bolusie",
   "Ułożenie rodzącej na brzuchu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-198",
  "nr": 198,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Wypadnięcie pępowiny po pęknięciu pęcherza płodowego jest stanem bezpośredniego zagrożenia życia płodu i wymaga:",
  "opcje": [
   "Natychmiastowego odciążenia pępowiny (uniesienie części przodującej, pozycja kolankowo-łokciowa/Trendelenburga) i pilnego cięcia cesarskiego",
   "Obserwacji przez kolejne 6 godzin",
   "Podania leków przeciwbólowych i odesłania do domu",
   "Próby wepchnięcia pępowiny z powrotem do jamy macicy na siłę"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-199",
  "nr": 199,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "Zakażenie wrodzone z grupy TORCH obejmuje m.in.:",
  "opcje": [
   "Toksoplazmozę, różyczkę, cytomegalię (CMV), wirusa opryszczki (HSV) oraz kiłę",
   "Wyłącznie grypę i przeziębienie",
   "Wyłącznie zakażenia dróg moczowych",
   "Choroby autoimmunologiczne tarczycy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 2-200",
  "nr": 200,
  "zrodlo": "Część 2",
  "dzial": "Dział IV. Wybrane patologie ciąży i poród zabiegowy",
  "pytanie": "W przypadku dodatniego wyniku posiewu GBS u ciężarnej standardem postępowania podczas porodu jest:",
  "opcje": [
   "Śródporodowa dożylna profilaktyka antybiotykowa (najczęściej penicylina lub ampicylina) w celu ochrony noworodka",
   "Bezwzględne wykonanie planowego cięcia cesarskiego",
   "Brak jakiegokolwiek postępowania",
   "Zakaz karmienia piersią po porodzie"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-1",
  "nr": 1,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Głównym celem opieki prekoncepcyjnej jest:",
  "opcje": [
   "Przeprowadzenie inwazyjnej diagnostyki prenatalnej",
   "Identyfikacja i modyfikacja czynników ryzyka przed zajściem w ciążę",
   "Wyłącznie leczenie niepłodności męskiej",
   "Indukcja owulacji u wszystkich kobiet po 25. roku życia"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-2",
  "nr": 2,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Zalecana profilaktyczna dawka kwasu foliowego dla kobiety z grupy niskiego ryzyka wad cewy nerwowej w okresie prekoncepcyjnym wynosi:",
  "opcje": [
   "0,1 mg na dobę",
   "0,4 mg na dobę",
   "2,0 mg na dobę",
   "5,0 mg na dobę"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-3",
  "nr": 3,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Suplementację kwasu foliowego przed planowaną ciążą należy rozpocząć co najmniej:",
  "opcje": [
   "1 tydzień przed poczęciem",
   "4–12 tygodni przed poczęciem",
   "Dopiero po potwierdzeniu ciąży w badaniu USG",
   "W II trymestrze ciąży"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-4",
  "nr": 4,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Pierwsze krwawienie miesiączkowe w życiu kobiety określa się terminem:",
  "opcje": [
   "Thelarche",
   "Pubarche",
   "Menarche",
   "Menopauza"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 1-5",
  "nr": 5,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Pojęcie „menopauza” zgodnie z definicją WHO oznacza:",
  "opcje": [
   "Okres 5 lat poprzedzających ostatnią miesiączkę",
   "Ostatnie krwawienie miesiączkowe, po którym przez 12 miesięcy nie wystąpiło kolejne",
   "Każde zatrzymanie miesiączki na okres powyżej 3 miesięcy",
   "Moment rozpoczęcia hormonalnej terapii zastępczej"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-6",
  "nr": 6,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Do charakterystycznych objawów wypadowych (wazomotorycznych) okresu przekwitania należą:",
  "opcje": [
   "Uderzenia gorąca i nocne poty",
   "Hiperglikemia i wielomocz",
   "Bradykardia i hipotermia",
   "Wzmożone wydzielanie śluzu szyjkowego"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-7",
  "nr": 7,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Wskaźnik Pearla służy do oceny:",
  "opcje": [
   "Dojrzałości szyjki macicy do porodu",
   "Skuteczności metod antykoncepcyjnych",
   "Ryzyka wystąpienia raka piersi",
   "Stopnia nasilenia objawów menopauzy"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-8",
  "nr": 8,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Im niższa jest wartość wskaźnika Pearla dla danej metody antykoncepcyjnej, tym:",
  "opcje": [
   "Metoda jest mniej skuteczna",
   "Metoda jest bardziej skuteczna",
   "Większe jest ryzyko działań niepożądanych",
   "Krótszy jest czas działania preparatu"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-9",
  "nr": 9,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Która z poniższych metod antykoncepcji chroni zarówno przed nieplanowaną ciążą, jak i przed chorobami przenoszonymi drogą płciową (STI)?",
  "opcje": [
   "Dwuskładnikowa tabletka antykoncepcyjna",
   "Wkładka wewnątrzmaciczna miedziana",
   "Prezerwatywa",
   "Implant podskórny"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 1-10",
  "nr": 10,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Główny mechanizm działania dwuskładnikowych tabletek antykoncepcyjnych (DTA) polega na:",
  "opcje": [
   "Hamowaniu owulacji poprzez blokowanie wydzielania gonadotropin (FSH i LH)",
   "Wywoływaniu przewlekłego stanu zapalnego w jajowodach",
   "Mechanicznej blokadzie ujścia zewnętrznego szyjki macicy",
   "Niszczeniu plemników w pochwie"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-11",
  "nr": 11,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Bezwzględnym przeciwwskazaniem do stosowania dwuskładnikowej antykoncepcji hormonalnej jest:",
  "opcje": [
   "Wiek poniżej 25 lat",
   "Przebyta zakrzepica żył głębokich lub zatorowość płucna",
   "Bolesne miesiączkowanie",
   "Trądzik pospolity"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-12",
  "nr": 12,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Która metoda antykoncepcji hormonalnej jest bezpieczna dla kobiet karmiących piersią (od 6. tygodnia po porodzie)?",
  "opcje": [
   "Plastry transdermalne z etynyloestradiolem",
   "Tabletki jednoskładnikowe zawierające wyłącznie progestagen (minipigułka)",
   "Pierścień dopochwowy dwuskładnikowy",
   "Dwuskładnikowa tabletka antykoncepcyjna z wysoką dawką estrogenów"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-13",
  "nr": 13,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "W metodzie objawowo-termicznej naturalnego planowania rodziny ocenia się:",
  "opcje": [
   "Wyłącznie długość ostatnich 6 cykli miesiączkowych",
   "Podstawową temperaturę ciała, cechy śluzu szyjkowego oraz ewentualnie badanie szyjki macicy",
   "Poziom progesteronu w moczu każdego dnia cyklu",
   "Masę ciała i ciśnienie tętnicze"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-14",
  "nr": 14,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Podstawową temperaturę ciała (PTC) w metodach naturalnego planowania rodziny należy mierzyć:",
  "opcje": [
   "Wieczorem, po kąpieli",
   "Rano, po przebudzeniu, przed wstaniem z łóżka, po co najmniej 3 godzinach snu",
   "W południe, po głównym posiłku",
   "Tylko w dniach krwawienia miesiączkowego"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-15",
  "nr": 15,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "W okresie okołoowulacyjnym śluz szyjkowy staje się:",
  "opcje": [
   "Gęsty, mętny, lepki i skąpy",
   "Przezroczysty, rozciągliwy, śliski (przypominający białko jaja kurzego)",
   "Zielonkawy i pienisty",
   "Całkowicie zanika"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-16",
  "nr": 16,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Antykoncepcja awaryjna z octanem uliprystalu może być skutecznie zastosowana maksymalnie do:",
  "opcje": [
   "12 godzin po niezabezpieczonym stosunku",
   "24 godzin po niezabezpieczonym stosunku",
   "72 godzin (3 dni) po niezabezpieczonym stosunku",
   "120 godzin (5 dni) po niezabezpieczonym stosunku"
  ],
  "poprawna": 3
 },
 {
  "id": "Część 1-17",
  "nr": 17,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Metoda niepłodności laktacyjnej (LAM) wymaga spełnienia wszystkich warunków Z WYJĄTKIEM:",
  "opcje": [
   "Brak powrotu miesiączki po porodzie",
   "Wyłączne karmienie piersią na żądanie (w dzień i w nocy)",
   "Wiek dziecka poniżej 6 miesięcy",
   "Dokarmianie dziecka mlekiem modyfikowanym w nocy"
  ],
  "poprawna": 3
 },
 {
  "id": "Część 1-18",
  "nr": 18,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "W okresie pomenopauzalnym w profilaktyce osteoporozy kluczowe znaczenie mają:",
  "opcje": [
   "Suplementacja wapnia i witaminy D oraz regularna aktywność fizyczna",
   "Ograniczenie ruchu i dieta ubogobiałkowa",
   "Przewlekła antybiotykoterapia",
   "Unikanie ekspozycji na światło słoneczne"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-19",
  "nr": 19,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Prawidłowy cykl miesiączkowy u dorosłej kobiety trwa zazwyczaj:",
  "opcje": [
   "14–18 dni",
   "21–35 dni (średnio 28 dni)",
   "40–45 dni",
   "Powyżej 50 dni"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-20",
  "nr": 20,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Pierwszym zewnętrznym objawem pokwitania u dziewcząt (pojawiającym się zwykle jako pierwszy) jest:",
  "opcje": [
   "Menarche",
   "Thelarche (powiększenie gruczołów piersiowych)",
   "Skok wzrostowy po 16. roku życia",
   "Zmiana barwy głosu"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-21",
  "nr": 21,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "W ramach opieki prekoncepcyjnej u kobiety planującej ciążę należy sprawdzić odporność i ewentualnie uzupełnić szczepienia przeciwko:",
  "opcje": [
   "Różyczce, ospie wietrznej i WZW typu B",
   "Wyłącznie tężcowi",
   "Szczepienia są całkowicie zakazane przed ciążą",
   "Tylko gruźlicy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-22",
  "nr": 22,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Po szczepieniu żywą szczepionką (np. przeciw różyczce – MMR) w okresie prekoncepcyjnym zaleca się odłożenie poczęcia o co najmniej:",
  "opcje": [
   "24 godziny",
   "1 miesiąc (4 tygodnie)",
   "2 lata",
   "Nie ma żadnych zaleceń czasowych"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-23",
  "nr": 23,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "U kobiet z cukrzycą przedciążową kluczowym elementem opieki prekoncepcyjnej jest:",
  "opcje": [
   "Odstawienie insuliny na rzecz diety",
   "Uzyskanie wyrównania metabolicznego (prawidłowy poziom HbA1c) przed poczęciem",
   "Zwiększenie masy ciała o 10 kg",
   "Ograniczenie pomiarów glikemii"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-24",
  "nr": 24,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Zespół moczowo-płciowy menopauzy (GSM) wynika przede wszystkim z:",
  "opcje": [
   "Nadmiaru progesteronu",
   "Niedoboru estrogenów prowadzącego do atrofii nabłonka pochwy i dróg moczowych",
   "Zakażenia wirusem HPV",
   "Nadczynności tarczycy"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-25",
  "nr": 25,
  "zrodlo": "Część 1",
  "dzial": "Dział I. Opieka nad kobietą w różnych okresach życia, opieka prekoncepcyjna i metody regulacji urodzeń",
  "pytanie": "Do działań pielęgniarki w edukacji nastolatek w okresie dojrzewania należy:",
  "opcje": [
   "Kształtowanie nawyków higienicznych, edukacja o cyklu miesiączkowym i profilaktyce STI",
   "Zlecanie rutynowej mammografii w wieku 15 lat",
   "Zakazywanie aktywności fizycznej podczas miesiączki",
   "Wykonywanie kolposkopii u każdej dziewczynki po menarche"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-26",
  "nr": 26,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Trójstopniowy system opieki perinatalnej w Polsce ma na celu:",
  "opcje": [
   "Ograniczenie dostępu do lekarzy specjalistów",
   "Zapewnienie opieki ciężarnej i noworodkowi w ośrodku o stopniu referencyjności odpowiednim do ryzyka",
   "Kierowanie wszystkich porodów fizjologicznych wyłącznie do klinik uniwersyteckich",
   "Wyeliminowanie porodów drogami natury"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-27",
  "nr": 27,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Ośrodki III stopnia referencyjności w opiece perinatalnej są przeznaczone przede wszystkim dla:",
  "opcje": [
   "Wyłącznie ciąż fizjologicznych",
   "Najcięższych patologii ciąży oraz porodów przedwczesnych poniżej 32. tygodnia ciąży",
   "Pacjentek zgłaszających się wyłącznie na cytologię",
   "Wyłącznie porodów w domu"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-28",
  "nr": 28,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Zgodnie ze Standardem Organizacyjnym Opieki Okołoporodowej (SOOO), opiekę nad kobietą w ciąży fizjologicznej może sprawować:",
  "opcje": [
   "Wyłącznie lekarz ginekolog-położnik",
   "Lekarz położnik lub położna",
   "Wyłącznie lekarz rodzinny",
   "Ratownik medyczny"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-29",
  "nr": 29,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Standard Organizacyjny Opieki Okołoporodowej w Polsce jest dokumentem rangi:",
  "opcje": [
   "Nieobowiązującej broszury informacyjnej",
   "Rozporządzenia Ministra Zdrowia (aktu prawnego powszechnie obowiązującego)",
   "Wewnętrznego regulaminu pojedynczego szpitala",
   "Zaleceń towarzystw zagranicznych bez mocy prawnej w Polsce"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-30",
  "nr": 30,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Który z poniższych elementów wchodzi w skład planu opieki przedporodowej i planu porodu według SOOO?",
  "opcje": [
   "Preferencje rodzącej dotyczące m.in. łagodzenia bólu, pozycji porodowych i obecności osoby bliskiej",
   "Zgoda na rutynowe nacięcie krocza u każdej rodzącej",
   "Zrzeczenie się prawa do informacji o stanie zdrowia",
   "Obowiązek zakupu własnych leków do porodu"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-31",
  "nr": 31,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Zgodnie ze Standardem Organizacyjnym Opieki Okołoporodowej, ocenę ryzyka i nasilenia objawów depresji u kobiety należy przeprowadzić:",
  "opcje": [
   "Tylko raz – po ukończeniu przez dziecko 1. roku życia",
   "Trzykrotnie: w 11–14 tyg. ciąży, w 33–37 tyg. ciąży oraz w okresie połogu (podczas wizyty patronażowej)",
   "Wyłącznie u kobiet z historią chorób psychicznych",
   "Tylko na wyraźne żądanie rodziny"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-32",
  "nr": 32,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Edukację przedporodową prowadzoną przez położną POZ (w ramach NFZ) kobieta w ciąży może rozpocząć od:",
  "opcje": [
   "8. tygodnia ciąży",
   "21. tygodnia ciąży",
   "36. tygodnia ciąży",
   "Dopiero po porodzie"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-33",
  "nr": 33,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Zgodnie z SOOO, nieprzerwany kontakt noworodka z matką „skóra do skóry” bezpośrednio po porodzie fizjologicznym powinien trwać co najmniej:",
  "opcje": [
   "10 minut",
   "30 minut",
   "2 godziny",
   "6 godzin"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 1-34",
  "nr": 34,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Zgodnie z SOOO, badanie w kierunku nosicielstwa paciorkowców grupy B (GBS – posiew z pochwy i odbytu) wykonuje się u ciężarnej między:",
  "opcje": [
   "11. a 14. tygodniem ciąży",
   "24. a 26. tygodniem ciąży",
   "35. a 37. tygodniem ciąży",
   "40. a 41. tygodniem ciąży"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 1-35",
  "nr": 35,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Doustny test obciążenia glukozą (75 g OGTT) u ciężarnej bez czynników ryzyka wykonuje się zgodnie z SOOO między:",
  "opcje": [
   "6. a 10. tygodniem ciąży",
   "15. a 20. tygodniem ciąży",
   "24. a 26. tygodniem ciąży",
   "38. a 39. tygodniem ciąży"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 1-36",
  "nr": 36,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Pierwsza wizyta patronażowa położnej POZ w domu położnicy i noworodka powinna odbyć się:",
  "opcje": [
   "Nie później niż w ciągu 48 godzin od otrzymania zgłoszenia o urodzeniu dziecka (po wypisie ze szpitala)",
   "Po ukończeniu przez dziecko 2 tygodni",
   "Po zakończeniu połogu (w 6. tygodniu)",
   "Wyłącznie w przypadku ciąży mnogiej"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-37",
  "nr": 37,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Minimalna liczba wizyt patronażowych położnej POZ w okresie połogu zgodnie z SOOO wynosi:",
  "opcje": [
   "1 wizyta",
   "2 wizyty",
   "4 wizyty",
   "10 wizyt"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 1-38",
  "nr": 38,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Zgodnie z SOOO, podczas porodu fizjologicznego rutynowe wykonywanie lewatywy i golenia owłosienia łonowego jest:",
  "opcje": [
   "Obowiązkowe u każdej rodzącej",
   "Niezalecane (nie wykonuje się ich rutynowo)",
   "Wymagane wyłącznie u pierwiastek",
   "Zależne wyłącznie od decyzji salowej"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-39",
  "nr": 39,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Do niefarmakologicznych metod łagodzenia bólu porodowego wymienionych w SOOO należą:",
  "opcje": [
   "Imersja wodna, masaż, techniki oddechowe, TENS, pozycje wertykalne",
   "Znieczulenie zewnątrzoponowe i podtlenek azotu",
   "Podanie dożylnych opioidów",
   "Znieczulenie ogólne dotchawicze"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-40",
  "nr": 40,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Na każdej wizycie w ciąży fizjologicznej (zgodnie z SOOO) należy obowiązkowo wykonać:",
  "opcje": [
   "Badanie grupy krwi",
   "Pomiar ciśnienia tętniczego krwi oraz pomiar masy ciała",
   "Badanie w kierunku HIV",
   "Amniopunkcję"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-41",
  "nr": 41,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Które z poniższych badań laboratoryjnych wykonuje się u ciężarnej do 10. tygodnia ciąży zgodnie z SOOO?",
  "opcje": [
   "Grupa krwi i Rh, przeciwciała odpornościowe, morfologia, badanie ogólne moczu, glukoza na czczo, TSH, VDRL, HIV, HCV, toksoplazmoza, różyczka",
   "Wyłącznie morfologia krwi",
   "Wyłącznie posiew GBS",
   "Wyłącznie test PAPP-A"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-42",
  "nr": 42,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "W ramach SOOO u ciężarnej z grupą krwi RhD-ujemną (przy braku przeciwciał anty-D) podanie immunoglobuliny anty-RhD w profilaktyce śródciążowej odbywa się między:",
  "opcje": [
   "11. a 14. tygodniem ciąży",
   "28. a 30. tygodniem ciąży",
   "38. a 40. tygodniem ciąży",
   "Nie podaje się jej w ciąży, tylko po porodzie"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-43",
  "nr": 43,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Zgodnie z SOOO, w sytuacji szczególnej (np. poronienie, urodzenie martwego dziecka) personel medyczny ma obowiązek:",
  "opcje": [
   "Umieścić pacjentkę na sali z matkami karmiącymi, aby ją pocieszyć",
   "Zapewnić poszanowanie godności, w miarę możliwości oddzielną salę, wsparcie psychologiczne i czas na pożegnanie",
   "Ograniczyć kontakt z osobą bliską",
   "Natychmiast wypisać pacjentkę do domu w ciągu 2 godzin"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-44",
  "nr": 44,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "W Polsce prawo do bezpłatnej opieki zdrowotnej w okresie ciąży, porodu i połogu (do 42. dnia po porodzie) przysługuje:",
  "opcje": [
   "Wyłącznie kobietom pracującym na umowę o pracę",
   "Każdej kobiecie posiadającej obywatelstwo polskie i zamieszkałej na terytorium RP, niezależnie od ubezpieczenia",
   "Tylko kobietom poniżej 30. roku życia",
   "Wyłącznie pacjentkom posiadającym dodatkowe ubezpieczenie prywatne"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-45",
  "nr": 45,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Do korzystania z poradni ginekologiczno-położniczej w ramach NFZ skierowanie od lekarza POZ jest:",
  "opcje": [
   "Zawsze wymagane",
   "Niewymagane",
   "Wymagane tylko dla kobiet w ciąży",
   "Wymagane po 50. roku życia"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-46",
  "nr": 46,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "W II okresie porodu fizjologicznego, zgodnie z SOOO, rodząca ma prawo do:",
  "opcje": [
   "Wyłącznie pozycji leżącej na plecach",
   "Swobodnego wyboru pozycji porodowej, w tym pozycji wertykalnych",
   "Rutynowego ucisku na dno macicy (chwyt Kristellera)",
   "Zakazu przyjmowania płynów"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-47",
  "nr": 47,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Zgodnie z SOOO, pępowinę u donoszonego noworodka w stanie dobrym należy zacisnąć:",
  "opcje": [
   "Natychmiast w pierwszej sekundzie po urodzeniu",
   "Po ustaniu tętnienia pępowiny (nie wcześniej niż po 1 minucie)",
   "Dopiero po upływie 2 godzin",
   "Przed urodzeniem barków"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-48",
  "nr": 48,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Zgodnie z SOOO, w okresie ciąży fizjologicznej zaleca się wykonanie co najmniej ilu badań USG (przesiewowych)?",
  "opcje": [
   "1 badania",
   "3 badań (w 11–14, 18–22 oraz 28–32 tygodniu ciąży)",
   "6 badań",
   "USG wykonuje się tylko w ciąży powikłanej"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-49",
  "nr": 49,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Zgodnie z SOOO, jeśli ciąża fizjologiczna trwa nadal po ukończeniu 40. tygodnia, ciężarna powinna zgłosić się na badanie KTG i ocenę stanu płodu:",
  "opcje": [
   "W dniu wyznaczonego terminu porodu (40. tydzień), a kolejna ocena po 7 dniach (lub częściej wg wskazań)",
   "Dopiero po ukończeniu 43. tygodnia ciąży",
   "Nie musi zgłaszać się na żadne badania",
   "Powinna natychmiast mieć wykonane cięcie cesarskie w 40+0 tyg."
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-50",
  "nr": 50,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Który z poniższych objawów jest przeciwwskazaniem do prowadzenia ciąży wyłącznie przez położną i wymaga skierowania do lekarza położnika?",
  "opcje": [
   "Ciśnienie tętnicze 110/70 mmHg",
   "Pojawienie się nadciśnienia tętniczego (≥140/90 mmHg) lub krwawienia z dróg rodnych",
   "Prawidłowy przyrost masy ciała",
   "Odczuwanie ruchów płodu w 20. tygodniu ciąży"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-51",
  "nr": 51,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Zgodnie z SOOO, ważenie i mierzenie noworodka po porodzie fizjologicznym (w stanie dobrym) powinno odbyć się:",
  "opcje": [
   "Natychmiast po odpępnieniu, przed kontaktem z matką",
   "Po zakończeniu pierwszego nieprzerwanego kontaktu „skóra do skóry” i pierwszego karmienia",
   "Dopiero w 3. dobie życia",
   "Wyłącznie u noworodków płci męskiej"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-52",
  "nr": 52,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Podczas wizyty patronażowej w domu położnej POZ ocenia się m.in.:",
  "opcje": [
   "Stan ogólny matki, inwolucję macicy, odchody połogowe, gojenie krocza/rany, laktację oraz stan noworodka",
   "Wyłącznie stan noworodka",
   "Wyłącznie warunki finansowe rodziny",
   "Wyłącznie poziom hemoglobiny ojca dziecka"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-53",
  "nr": 53,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Które badanie stomatologiczne jest zalecane w SOOO u kobiety w ciąży?",
  "opcje": [
   "Konsultacja stomatologiczna w I trymestrze ciąży (do 10. tyg.)",
   "Leczenie stomatologiczne jest zakazane przez całą ciążę",
   "Wyłącznie usunięcie zębów mądrości w III trymestrze",
   "Konsultacja wyłącznie po porodzie"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-54",
  "nr": 54,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "W Polsce funkcjonuje system „rooming-in” w oddziałach położniczych, który oznacza:",
  "opcje": [
   "Izolację noworodka na oddziale noworodkowym przez całą dobę",
   "Wspólne przebywanie matki i zdrowego noworodka w jednej sali przez całą dobę",
   "Zakaz odwiedzin ojca dziecka",
   "Karmienie noworodka wyłącznie co 4 godziny według zegarka"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-55",
  "nr": 55,
  "zrodlo": "Część 1",
  "dzial": "Dział II. Organizacja opieki położniczo-ginekologicznej w Polsce i Standard Organizacyjny Opieki Okołoporodowej",
  "pytanie": "Zgodnie z SOOO, badanie w kierunku HIV, HCV oraz kiły (VDRL) u kobiety w ciąży:",
  "opcje": [
   "Wykonuje się wyłącznie raz w I trymestrze",
   "Wykonuje się w I trymestrze, a HIV i VDRL powtarza się w III trymestrze (33–37 tydzień)",
   "Wykonuje się wyłącznie na oddziale porodowym",
   "Jest nieobowiązkowe i nierefundowane"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-56",
  "nr": 56,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Reguła Naegelego służy do obliczania:",
  "opcje": [
   "Szacowanej masy płodu",
   "Przewidywanego terminu porodu na podstawie daty pierwszego dnia ostatniej miesiączki",
   "Prawidłowego przyrostu masy ciała ciężarnej",
   "Objętości płynu owodniowego"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-57",
  "nr": 57,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Zgodnie z regułą Naegelego (przy cyklach 28-dniowych), przewidywany termin porodu oblicza się ze wzoru:",
  "opcje": [
   "Data OM + 7 dni − 3 miesiące + 1 rok",
   "Data OM − 7 dni + 3 miesiące + 1 rok",
   "Data OM + 14 dni − 2 miesiące + 1 rok",
   "Data OM + 280 miesięcy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-58",
  "nr": 58,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Chwyty Leopolda są metodą badania zewnętrznego ciężarnej, która pozwala ocenić:",
  "opcje": [
   "Rozwarcie szyjki macicy",
   "Wysokość dna macicy, położenie, ustawienie i ułożenie płodu oraz część przodującą",
   "Stężenie hemoglobiny u płodu",
   "Czynność skurczową serca matki"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-59",
  "nr": 59,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Prawidłowa podstawowa czynność serca płodu (FHR) w zapisie kardiotokograficznym (KTG) wynosi:",
  "opcje": [
   "60–100 uderzeń/min",
   "110–160 uderzeń/min",
   "170–200 uderzeń/min",
   "80–110 uderzeń/min"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-60",
  "nr": 60,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Podczas wykonywania badania KTG w III trymestrze ciąży pacjentkę należy ułożyć:",
  "opcje": [
   "Płasko na plecach",
   "Na lewym boku lub w pozycji półsiedzącej (aby uniknąć zespołu żyły głównej dolnej)",
   "Na brzuchu",
   "W pozycji Trendelenburga"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-61",
  "nr": 61,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Przygotowując pacjentkę do badania ginekologicznego (we wziernikach i dwuręcznego), pielęgniarka powinna przede wszystkim poprosić ją o:",
  "opcje": [
   "Wypicie 1,5 litra wody przed badaniem",
   "Opróżnienie pęcherza moczowego bezpośrednio przed badaniem",
   "Wykonanie irygacji pochwy",
   "Pozostanie na czczo przez 12 godzin"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-62",
  "nr": 62,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "W przeciwieństwie do badania ginekologicznego, do badania USG narządu rodnego przez powłoki brzuszne (TA) pacjentka powinna mieć:",
  "opcje": [
   "Całkowicie pusty pęcherz moczowy",
   "Wypełniony pęcherz moczowy (stanowiący tzw. okno akustyczne)",
   "Założony cewnik Foleya",
   "Podany środek kontrastowy dożylnie"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-63",
  "nr": 63,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Pobranie rozmazu cytologicznego z szyjki macicy najlepiej zaplanować:",
  "opcje": [
   "W pierwszym dniu krwawienia miesiączkowego",
   "Co najmniej 4 dni po zakończeniu miesiączki i nie później niż 4 dni przed kolejną (po 24–48 h abstynencji seksualnej)",
   "Bezpośrednio po zastosowaniu globulek dopochwowych",
   "Wyłącznie w trakcie owulacji"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-64",
  "nr": 64,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Kolposkopia to badanie diagnostyczne polegające na:",
  "opcje": [
   "Oglądaniu powierzchni szyjki macicy, pochwy i sromu w powiększeniu optycznym (z użyciem prób barwnych)",
   "Wziernikowaniu jamy macicy",
   "Wziernikowaniu jamy brzusznej",
   "Badaniu radiologicznym drożności jajowodów"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-65",
  "nr": 65,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Histeroskopia polega na:",
  "opcje": [
   "Oglądaniu wnętrza jamy macicy za pomocą endoskopu wprowadzonego przez pochwę i kanał szyjki",
   "Nakłuciu zatoki Douglasa",
   "Pobraniu wycinka z gruczołu piersiowego",
   "Badaniu ultrasonograficznym tarczycy"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-66",
  "nr": 66,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "W okresie pooperacyjnym po zabiegach ginekologicznych (np. histerektomii) najważniejszym elementem profilaktyki choroby zakrzepowo-zatorowej jest:",
  "opcje": [
   "Bezwzględne leżenie w łóżku przez 7 dni",
   "Wczesne uruchamianie pacjentki, ćwiczenia kończyn dolnych, pończochy uciskowe i profilaktyka farmakologiczna (HDCz)",
   "Ograniczenie podaży płynów",
   "Układanie nóg poniżej poziomu serca"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-67",
  "nr": 67,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "W pierwszych godzinach po zabiegu ginekologicznym w znieczuleniu ogólnym pielęgniarka monitoruje przede wszystkim:",
  "opcje": [
   "Parametry życiowe (RR, tętno, saturacja, oddech), stan świadomości, ból, opatrunek, dreny, krwawienie z dróg rodnych oraz diurezę",
   "Wyłącznie temperaturę ciała raz na dobę",
   "Wyłącznie masę ciała pacjentki",
   "Wyłącznie liczbę odwiedzających"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-68",
  "nr": 68,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Po znieczuleniu podpajęczynówkowym (np. do cięcia cesarskiego) pionizacja pacjentki odbywa się zazwyczaj:",
  "opcje": [
   "Natychmiast po wyjeździe z sali operacyjnej",
   "Po upływie ok. 6–12 godzin, po całkowitym ustąpieniu blokady ruchowej i czuciowej, pod nadzorem personelu",
   "Dopiero w 4. dobie po operacji",
   "Bez oceny ciśnienia tętniczego"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-69",
  "nr": 69,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Zespół żyły głównej dolnej u kobiety w zaawansowanej ciąży objawia się nagłym spadkiem ciśnienia tętniczego, zawrotami głowy i zblednięciem w pozycji:",
  "opcje": [
   "Stojącej",
   "Leżącej na wznak (na plecach)",
   "Leżącej na lewym boku",
   "Siedzącej"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-70",
  "nr": 70,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "W skali Bishopa ocenia się:",
  "opcje": [
   "Stan noworodka po urodzeniu",
   "Dojrzałość szyjki macicy do porodu (rozwarcie, skrócenie, konsystencję, stosunek do osi pochwy, wysokość części przodującej)",
   "Stopień nasilenia krwawienia pooperacyjnego",
   "Ryzyko zakrzepicy żył głębokich"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-71",
  "nr": 71,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Test paskowy lub badanie z użyciem wziernika w kierunku obecności płynu owodniowego (np. test z białkiem PAMG-1 lub IGFBP-1) służy do potwierdzenia:",
  "opcje": [
   "Cukrzycy ciążowej",
   "Przedwczesnego pęknięcia błon płodowych (PROM / pPROM)",
   "Zakażenia dróg moczowych",
   "Stanu przedrzucawkowego"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-72",
  "nr": 72,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Podczas planowania opieki pielęgniarskiej nad pacjentką z założonym cewnikiem Foleya po operacji ginekologicznej należy pamiętać o:",
  "opcje": [
   "Utrzymywaniu worka na mocz powyżej poziomu pęcherza",
   "Utrzymywaniu układu zamkniętego, worka poniżej poziomu pęcherza oraz codziennej higienie okolicy ujścia cewki",
   "Codziennym profilaktycznym płukaniu pęcherza antybiotykiem",
   "Odłączaniu worka podczas chodzenia"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-73",
  "nr": 73,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Który z poniższych parametrów NIE jest oceniany podczas obserwacji rany po cięciu cesarskim?",
  "opcje": [
   "Zaczerwienienie i obrzęk brzegów rany",
   "Obecność wycieku surowiczego, krwistego lub ropnego",
   "Nadmierne ucieplenie i bolesność",
   "Poziom kwasu moczowego we krwi"
  ],
  "poprawna": 3
 },
 {
  "id": "Część 1-74",
  "nr": 74,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "Samobadanie piersi (SBP) kobieta w wieku rozrodczym powinna wykonywać regularnie:",
  "opcje": [
   "Raz w roku",
   "Raz w miesiącu, najlepiej 2–3 dni po zakończeniu miesiączki (między 6. a 9. dniem cyklu)",
   "Bezpośrednio przed miesiączką",
   "Tylko po 50. roku życia"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-75",
  "nr": 75,
  "zrodlo": "Część 1",
  "dzial": "Dział III. Diagnostyka w położnictwie i ginekologii oraz planowanie opieki pielęgniarskiej",
  "pytanie": "W procesie pielęgnowania pacjentki ginekologicznej pierwszym etapem jest:",
  "opcje": [
   "Ewaluacja wyników",
   "Rozpoznawanie (gromadzenie danych o pacjentce i stawianie diagnozy pielęgniarskiej)",
   "Realizacja zleceń lekarskich",
   "Wypisanie pacjentki ze szpitala"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-76",
  "nr": 76,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Skala Apgar służy do oceny stanu noworodka po urodzeniu i obejmuje 5 parametrów:",
  "opcje": [
   "Czynność serca, oddychanie, napięcie mięśniowe, reakcja na bodźce, zabarwienie skóry",
   "Masa ciała, długość, obwód głowy, temperatura, ciśnienie tętnicze",
   "Glikemia, bilirubina, morfologia, saturacja, diureza",
   "Odruch Moro, odruch ssania, odruch chwytny, płacz, sen"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-77",
  "nr": 77,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Wynik w skali Apgar wynoszący 8–10 punktów oznacza:",
  "opcje": [
   "Stan ciężki (zamartwica ciężka)",
   "Stan średni",
   "Stan dobry noworodka",
   "Konieczność natychmiastowej intubacji"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 1-78",
  "nr": 78,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Zabieg Credégo wykonywany u noworodka po urodzeniu ma na celu:",
  "opcje": [
   "Profilaktykę choroby krwotocznej noworodków",
   "Profilaktykę rzeżączkowego zapalenia spojówek",
   "Ocenę drożności przełyku",
   "Zabezpieczenie kikuta pępowiny"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-79",
  "nr": 79,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "W profilaktyce choroby krwotocznej noworodków (VKDB) podaje się domięśniowo po urodzeniu:",
  "opcje": [
   "Witaminę C",
   "Witaminę K (1 mg i.m. u donoszonego noworodka)",
   "Witaminę D3",
   "Żelazo"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-80",
  "nr": 80,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Jakie szczepienia ochronne wykonuje się u zdrowego, donoszonego noworodka w pierwszej dobie życia (w szpitalu) zgodnie z polskim PSO?",
  "opcje": [
   "Przeciw gruźlicy (BCG) oraz wirusowemu zapaleniu wątroby typu B (WZW B)",
   "Przeciw odrze, śwince i różyczce (MMR)",
   "Przeciw błonicy, tężcowi i krztuścowi (DTP)",
   "Przeciw rotawirusom"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-81",
  "nr": 81,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Krew na badania przesiewowe w kierunku wrodzonych chorób metabolicznych (bibuła przesiewowa z pięty noworodka) pobiera się optymalnie:",
  "opcje": [
   "W 1. godzinie życia",
   "Między 48. a 72. godziną życia (w 3. dobie życia)",
   "W 4. tygodniu życia",
   "Wyłącznie u wcześniaków"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-82",
  "nr": 82,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Przesiewowe badanie słuchu u noworodka w oddziale noworodkowym wykonuje się metodą:",
  "opcje": [
   "Audiometrii tonalnej",
   "Otoemisji akustycznej (OAE)",
   "Badania stroikiem",
   "Tomografii komputerowej"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-83",
  "nr": 83,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Przesiewowe badanie pulsoksymetryczne (pomiar saturacji na prawej ręce i na stopie) u noworodka służy do wczesnego wykrywania:",
  "opcje": [
   "Dysplazji stawów biodrowych",
   "Krytycznych wrodzonych wad serca",
   "Fenyloketonurii",
   "Hipoglikemii"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-84",
  "nr": 84,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Za noworodka urodzonego przedwcześnie (wcześniaka) uznaje się dziecko urodzone:",
  "opcje": [
   "Przed ukończeniem 37. tygodnia ciąży (poniżej 37+0 tyg.)",
   "Przed ukończeniem 39. tygodnia ciąży",
   "Z masą ciała poniżej 3000 g",
   "Przez cięcie cesarskie"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-85",
  "nr": 85,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Prawidłowy, fizjologiczny spadek masy ciała u donoszonego noworodka w pierwszych dobach życia nie powinien przekraczać:",
  "opcje": [
   "2% masy urodzeniowej",
   "10% masy urodzeniowej",
   "20% masy urodzeniowej",
   "25% masy urodzeniowej"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-86",
  "nr": 86,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Fizjologiczna żółtaczka noworodków pojawia się najczęściej:",
  "opcje": [
   "W pierwszych 12 godzinach życia",
   "W 2.–3. dobie życia i ustępuje zazwyczaj do 10.–14. doby",
   "Dopiero po 1. miesiącu życia",
   "Zawsze wymaga transfuzji wymiennej"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-87",
  "nr": 87,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Podczas fototerapii stosowanej w leczeniu hiperbilirubinemii u noworodka pielęgniarka musi bezwzględnie pamiętać o:",
  "opcje": [
   "Założeniu osłonek chroniących oczy dziecka oraz ochronie gonad, monitorowaniu temperatury i nawodnienia",
   "Natłuszczaniu skóry oliwką przed naświetlaniem",
   "Ubraniu dziecka w gruby pajacyk",
   "Wstrzymaniu karmienia piersią na czas fototerapii"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-88",
  "nr": 88,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Prawidłowa pielęgnacja kikuta pępowinowego u zdrowego noworodka w warunkach domowych polega na:",
  "opcje": [
   "Tzw. suchej pielęgnacji (utrzymywanie w czystości i suchości, dostęp powietrza, wywijanie pieluszki)",
   "Codziennym smarowaniu fioletem gencjanowym",
   "Szczelnym zaklejaniu plastrem opatrunkowym",
   "Przemywaniu 70% spirytusem 5 razy dziennie"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-89",
  "nr": 89,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Pierwszy stolec noworodka, o ciemnozielonym, niemal czarnym zabarwieniu i lepkiej konsystencji, to:",
  "opcje": [
   "Stolec przejściowy",
   "Smółka (powinna zostać oddana w ciągu 24–48 godzin po urodzeniu)",
   "Stolec głodowy",
   "Biegunka infekcyjna"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-90",
  "nr": 90,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Prawidłowa częstość oddechów u spokojnego, donoszonego noworodka wynosi:",
  "opcje": [
   "12–16/min",
   "30–60/min",
   "70–90/min",
   "100–120/min"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-91",
  "nr": 91,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Prawidłowa częstość akcji serca u donoszonego noworodka w spoczynku wynosi około:",
  "opcje": [
   "60–80/min",
   "80–100/min",
   "120–160/min",
   "180–210/min"
  ],
  "poprawna": 2
 },
 {
  "id": "Część 1-92",
  "nr": 92,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Kangurowanie (opieka metodą kangura) u wcześniaków polega na:",
  "opcje": [
   "Bezpośrednim kontakcie „skóra do skóry” dziecka z klatką piersiową matki lub ojca",
   "Utrzymywaniu dziecka wyłącznie w zamkniętym inkubatorze bez dotykania",
   "Podawaniu mieszanek mlecznych przez sondę",
   "Kąpieli w wodzie o temperaturze 40°C"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-93",
  "nr": 93,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Do głównych problemów pielęgnacyjnych u wcześniaka wynikających z niedojrzałości organizmu NIE należy:",
  "opcje": [
   "Zaburzenie termoregulacji (skłonność do wychłodzenia)",
   "Zespół zaburzeń oddychania (niedobór surfaktantu)",
   "Zwiększone ryzyko zakażeń i hipoglikemii",
   "Przedwczesne ząbkowanie w 1. dobie życia"
  ],
  "poprawna": 3
 },
 {
  "id": "Część 1-94",
  "nr": 94,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "W profilaktyce zespołu nagłej śmierci niemowląt (SIDS) zaleca się układanie zdrowego noworodka do snu w pozycji:",
  "opcje": [
   "Na brzuchu na miękkim materacu",
   "Na plecach, na twardym materacu, bez poduszek i luźnych kocyków",
   "Na boku z wałkiem pod plecami",
   "W pozycji półsiedzącej w foteliku samochodowym"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-95",
  "nr": 95,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Pierwsze mleko matki, gęste, żółtawe, bogate w przeciwciała (zwłaszcza wydzielniczą IgA) i białko, to:",
  "opcje": [
   "Mleko dojrzałe",
   "Siara (colostrum)",
   "Mleko przejściowe",
   "Mleko II fazy"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-96",
  "nr": 96,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Do fizjologicznych stanów przejściowych u noworodka zalicza się:",
  "opcje": [
   "Odczyn ciążowy (np. obrzęk gruczołów piersiowych), rumień toksyczny noworodków, fizjologiczny spadek masy ciała",
   "Sinicę centralną i drgawki",
   "Żółtaczkę pojawiającą się w 6. godzinie życia",
   "Bezmocz trwający powyżej 48 godzin"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-97",
  "nr": 97,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Odruch Moro u noworodka to:",
  "opcje": [
   "Odruch szukania piersi po dotknięciu policzka",
   "Odruch obejmowania w odpowiedzi na nagły bodziec (np. zmianę pozycji, hałas)",
   "Odruch zaciskania dłoni na palcu badającego",
   "Odruch kroczenia"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-98",
  "nr": 98,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Aby zmniejszyć stres środowiskowy u wcześniaka leczonego w inkubatorze (tzw. opieka rozwojowa), pielęgniarka powinna:",
  "opcje": [
   "Ograniczać hałas i silne światło, stosować gniazdka (pozycjonowanie) oraz grupować zabiegi pielęgnacyjne",
   "Zapewnić stałe, jasne oświetlenie przez 24 godziny na dobę",
   "Wykonywać zabiegi co 15 minut, aby stymulować układ nerwowy",
   "Układać dziecko na płasko bez podparcia kończyn"
  ],
  "poprawna": 0
 },
 {
  "id": "Część 1-99",
  "nr": 99,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Prawidłowa temperatura ciała donoszonego noworodka mieści się w zakresie:",
  "opcje": [
   "35,0–35,8°C",
   "36,5–37,5°C",
   "37,8–38,5°C",
   "38,5–39,0°C"
  ],
  "poprawna": 1
 },
 {
  "id": "Część 1-100",
  "nr": 100,
  "zrodlo": "Część 1",
  "dzial": "Dział IV. Podstawy opieki pielęgniarskiej nad noworodkiem i wcześniakiem",
  "pytanie": "Wskaźnikiem skutecznego karmienia piersią u noworodka w 1. tygodniu życia (od 4.–5. doby) jest m.in.:",
  "opcje": [
   "Moczenie co najmniej 6 pieluszek na dobę, oddawanie 3–4 żółtych stolców na dobę i słyszalne połykanie podczas karmienia",
   "Oddawanie moczu raz na dobę",
   "Stały spadek masy ciała do końca 3. tygodnia życia",
   "Karmienie wyłącznie 3 razy na dobę"
  ],
  "poprawna": 0
 },
 {
  "id": "Test-1",
  "nr": 1,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Który z poniższych hormonów jest odpowiedzialny za podtrzymanie ciąży we wczesnym stadium?",
  "opcje": [
   "Progesteron",
   "Estrogen",
   "Oksytocyna",
   "Prolaktyna"
  ],
  "poprawna": 0
 },
 {
  "id": "Test-2",
  "nr": 2,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Która z poniższych metod diagnostycznych jest podstawową w pierwszym trymestrze ciąży?",
  "opcje": [
   "Test PAPP-A",
   "Kordocenteza",
   "Biopsja kosmówki",
   "Amniopunkcja"
  ],
  "poprawna": 0
 },
 {
  "id": "Test-3",
  "nr": 3,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Wskaż najczęstszą przyczynę niepłodności kobiecej:",
  "opcje": [
   "Czynnik jajowodowy",
   "Czynnik jajnikowy",
   "Czynnik maciczny",
   "Endometrioza"
  ],
  "poprawna": 1
 },
 {
  "id": "Test-4",
  "nr": 4,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Który z wymienionych czynników NIE jest czynnikiem ryzyka raka endometrium?",
  "opcje": [
   "Otyłość",
   "Hiperestrogenizm",
   "Niskie BMI",
   "Niepłodność"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-5",
  "nr": 5,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "W którym tygodniu ciąży najczęściej wykonuje się USG w pierwszym trymestrze?",
  "opcje": [
   "6–8 tydzień",
   "11–14 tydzień",
   "18–22 tydzień",
   "28–32 tydzień"
  ],
  "poprawna": 1
 },
 {
  "id": "Test-7",
  "nr": 7,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Co jest podstawowym markerem raka jajnika?",
  "opcje": [
   "PSA",
   "CEA",
   "CA 125",
   "AFP"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-8",
  "nr": 8,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Który typ wirusa HPV najczęściej odpowiada za rozwój raka szyjki macicy?",
  "opcje": [
   "6 i 11",
   "16 i 18",
   "22 i 33",
   "1 i 4"
  ],
  "poprawna": 1
 },
 {
  "id": "Test-9",
  "nr": 9,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Do najczęstszych objawów raka sromu należą:",
  "opcje": [
   "Krwawienia związane z zaburzeniami owulacji",
   "Świąd i pieczenie",
   "Wzmożone wydzielanie śluzu szyjkowego",
   "Wodobrzusze"
  ],
  "poprawna": 1
 },
 {
  "id": "Test-10",
  "nr": 10,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Która metoda antykoncepcji jest najskuteczniejsza przy prawidłowym stosowaniu?",
  "opcje": [
   "Natychmiastowa irygacja pochwy po stosunku",
   "Prezerwatywa",
   "Wkładka domaciczna z lewonorgestrelem",
   "Metoda kalendarzykowa"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-11",
  "nr": 11,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Które z badań nieinwazyjnych jest refundowane w programie badań prenatalnych?",
  "opcje": [
   "Biopsja trofoblastu",
   "Kordocenteza",
   "USG płodu",
   "Amniopunkcja"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-12",
  "nr": 12,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Łożysko pełni wiele ważnych funkcji, do których zalicza się:",
  "opcje": [
   "Wymianę gazową między matką i płodem",
   "Dostarczanie substancji budulcowych niezbędnych do prawidłowego rozwoju płodu",
   "Usuwanie produktów przemiany materii płodu",
   "Wszystkie odpowiedzi prawidłowe"
  ],
  "poprawna": 3
 },
 {
  "id": "Test-13",
  "nr": 13,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Skala BIRADS stosowana jest do oceny:",
  "opcje": [
   "Raka jajnika",
   "Raka szyjki macicy",
   "Zmian w gruczole piersiowym",
   "Mięśniaków macicy"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-14",
  "nr": 14,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Która z poniższych metod wykrywania raka szyjki macicy jest stosowana jako badanie przesiewowe?",
  "opcje": [
   "Biopsja endometrium",
   "Kolposkopia",
   "Cytologia",
   "MRI miednicy"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-15",
  "nr": 15,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Wskazaniem do wykonania cięcia cesarskiego nie jest:",
  "opcje": [
   "Wcześniejsze cięcie cesarskie",
   "Położenie miednicowe",
   "Wiek matki powyżej 35 lat",
   "Zespół HELLP"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-16",
  "nr": 16,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Jakie działanie ma oksytocyna?",
  "opcje": [
   "Hamuje czynność skurczową macicy",
   "Indukuje owulację",
   "Stymuluje skurcze macicy",
   "Hamuje owulację"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-17",
  "nr": 17,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Jaka metoda leczenia jest standardem w przypadku przedwczesnego pęknięcia błon płodowych przed 34 tygodniem ciąży?",
  "opcje": [
   "Indukcja porodu",
   "Hospitalizacja i antybiotykoterapia",
   "Podanie oksytocyny",
   "Planowe cięcie cesarskie"
  ],
  "poprawna": 1
 },
 {
  "id": "Test-18",
  "nr": 18,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Które zdanie dotyczące konfliktu serologicznego jest fałszywe?",
  "opcje": [
   "Może wystąpić, gdy matka jest Rh(-) minus, a dziecko Rh(+) plus",
   "Immunoglobulinę anty-Rh(D) podaje się po porodzie",
   "Przecieki płodowo-matczyne mogą wystąpić tylko podczas porodu",
   "Można mu zapobiegać poprzez immunoprofilaktykę"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-19",
  "nr": 19,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Które z badań jest złotym standardem w programie profilaktyki raka piersi?",
  "opcje": [
   "USG piersi po 45 roku życia",
   "MRI klatki piersiowej",
   "Mammografia",
   "RTG klatki piersiowej"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-20",
  "nr": 20,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Który hormon osiąga szczyt stężenia tuż przed owulacją, indukując pęknięcie pęcherzyka?",
  "opcje": [
   "Progesteron",
   "Estradiol",
   "LH",
   "FSH"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-21",
  "nr": 21,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "W przypadku stwierdzenia mięśniaków macicy pacjentka może zgłaszać:",
  "opcje": [
   "Nadciśnienie tętnicze i wodobrzusze",
   "Bolesne, przedłużające się miesiączki",
   "Rak jajnika u matki pacjentki",
   "Torbiele jajnikowe wcześniej leczone operacyjnie"
  ],
  "poprawna": 1
 },
 {
  "id": "Test-22",
  "nr": 22,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Najczęstszą lokalizacją raka endometrium jest:",
  "opcje": [
   "Srom",
   "Macica",
   "Jajowód",
   "Jajnik"
  ],
  "poprawna": 1
 },
 {
  "id": "Test-25",
  "nr": 25,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Który nowotwór jest najczęściej diagnozowany u kobiet na świecie?",
  "opcje": [
   "Rak szyjki macicy",
   "Rak piersi",
   "Rak jajnika",
   "Rak endometrium"
  ],
  "poprawna": 1
 },
 {
  "id": "Test-26",
  "nr": 26,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "W której fazie cyklu miesiączkowego następuje pęknięcie pęcherzyka Graafa?",
  "opcje": [
   "Folikularnej",
   "Owulacyjnej",
   "Lutealnej",
   "Menstruacyjnej"
  ],
  "poprawna": 1
 },
 {
  "id": "Test-27",
  "nr": 27,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "W III okresie porodu:",
  "opcje": [
   "Główka płodu przechodzi przez kanał rodny",
   "Rozwiera się i skraca szyjka macicy",
   "Oddziela się i rodzi łożysko",
   "Główka płodu wstawia się w kanał rodny"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-28",
  "nr": 28,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Jakie postępowanie stosuje się u kobiet w okresie pomenopauzalnym?",
  "opcje": [
   "Suplementacja wapnia i witaminy D",
   "Ograniczenie aktywności fizycznej",
   "Leczenie antybiotykami",
   "Histerektomia"
  ],
  "poprawna": 0
 },
 {
  "id": "Test-29",
  "nr": 29,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Nowotwory pochwy – wskaż prawdziwe stwierdzenie:",
  "opcje": [
   "Występują bardzo często – ok 80% wszystkich nowotworów",
   "Wynikają z zaburzeń owulacji",
   "Histologicznie rak płaskonabłonkowy występuje najczęściej",
   "Występują głównie u młodych dziewcząt"
  ],
  "poprawna": 2
 },
 {
  "id": "Test-30",
  "nr": 30,
  "zrodlo": "Test",
  "dzial": "",
  "pytanie": "Który nowotwór pochwy występuje najczęściej?",
  "opcje": [
   "Rak gruczołowy",
   "Rak płaskonabłonkowy",
   "Czerniak",
   "Mięsak"
  ],
  "poprawna": 1
 }
];
