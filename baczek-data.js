// ====== BAZA SCENARIUSZY: BĄCZEK ======
// "poprawna" może być literą ("A"–"D"), numerem (0–3) albo nazwą leku.
// "pytanie" i "wyjasnienie" są opcjonalne.
const BACZEK = [
  {
    scenariusz: "24-letni mężczyzna kilka minut po użądleniu przez osę. Duszność, świszczący oddech, uogólniona pokrzywka, obrzęk warg. RR 80/50 mmHg, HR 130/min, SpO2 89%.",
    pytanie: "Który lek podasz w pierwszej kolejności?",
    opcje: ["Klemastyna", "Adrenalina", "Hydrokortyzon", "Salbutamol"],
    poprawna: "B",
    wyjasnienie: "Anafilaksja ze wstrząsem: adrenalina i.m. jest lekiem pierwszego rzutu."
  },
  {
    scenariusz: "58-letnia kobieta z cukrzycą typu 1, znaleziona przez męża nieprzytomna, spocona. Glikemia 32 mg/dl. Masz założony dostęp dożylny.",
    opcje: ["Glukagon", "Insulina", "Glukoza 20%", "Nalokson"],
    poprawna: "Glukoza 20%",
    wyjasnienie: "Przy dostępie i.v. podajesz glukozę. Glukagon, gdy dostępu nie ma."
  },
  {
    scenariusz: "Około 30-letni mężczyzna znaleziony w toalecie dworca. Nieprzytomny, oddech 4/min, źrenice szpilkowate, obok leży strzykawka.",
    opcje: ["Flumazenil", "Atropina", "Midazolam", "Nalokson"],
    poprawna: 3
  }
];