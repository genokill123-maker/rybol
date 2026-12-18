// Pola: nazwa, grupa, mechanizm (tekst), dawkowanie (tekst),
// wskazania (lista), przeciwwskazania (lista)
const DRUGS = [
  {
    nazwa: "Budezonid",
    grupa: "Glikokortykosteroid wziewny",
    mechanizm: "Wiąże się z receptorem glukokortykoidowym, hamuje syntezę cytokin i mediatorów zapalnych, zmniejsza obrzęk błony śluzowej i nadreaktywność oskrzeli",
    dawkowanie: "Nebulizacja: 2 mg jednorazowo (lub 2 × 1 mg co 30 min) w krupie; dorośli 1–2 mg, dzieci 0,5–1 mg",
    wskazania: ["Podgłośniowe zapalenie krtani (krup)", "Zaostrzenie astmy oskrzelowej", "Zaostrzenie POChP"],
    przeciwwskazania: ["Nadwrażliwość na budezonid", "Nieleczone zakażenia grzybicze dróg oddechowych", "Czynna gruźlica płuc"]
  },
  {
    nazwa: "Salbutamol",
    grupa: "Krótko działający β2-mimetyk",
    mechanizm: "Pobudza receptory β2-adrenergiczne mięśniówki oskrzeli, co powoduje ich rozkurcz; przesuwa potas do komórek",
    dawkowanie: "Nebulizacja: dorośli 5 mg, dzieci 2,5 mg; można powtarzać",
    wskazania: ["Napad astmy oskrzelowej", "Zaostrzenie POChP", "Skurcz oskrzeli w anafilaksji", "Hiperkaliemia"],
    przeciwwskazania: ["Nadwrażliwość na salbutamol", "Tachyarytmie", "Kardiomiopatia przerostowa z zawężeniem drogi odpływu"]
  },
  {
    nazwa: "Adrenalina",
    grupa: "Katecholamina, agonista receptorów α i β",
    mechanizm: "Pobudza receptory α1 (skurcz naczyń), β1 (wzrost kurczliwości i częstości serca) i β2 (rozkurcz oskrzeli), stabilizuje błony komórek tucznych",
    dawkowanie: "NZK: 1 mg i.v./i.o. co 3–5 min; anafilaksja: 0,5 mg i.m. u dorosłych, dzieci 0,01 mg/kg i.m.",
    wskazania: ["Nagłe zatrzymanie krążenia", "Wstrząs anafilaktyczny", "Ciężki krup (nebulizacja)", "Bradykardia oporna na atropinę"],
    przeciwwskazania: ["W stanach bezpośredniego zagrożenia życia brak bezwzględnych przeciwwskazań"]
  }
];