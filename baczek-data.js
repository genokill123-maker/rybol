// ====== BAZA SCENARIUSZY: BĄCZEK ======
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
