// Isti indeks u oba polja predstavlja isti dio.
// Na primjer, nazivi[1] je crvena LED dioda, a kolicine[1] je 4.
let nazivi = [
    "Otpornik 220 Ω",
    "Crvena LED dioda",
    "Kondenzator 100 µF",
    "Plava LED dioda",
    "Žuta LED dioda",
    "Zelena LED dioda"
];

let kolicine = [12, 4, 7, 222, 0, 0];
let prag = 5;

// Ako je ovo prvi posjet, uzimamo početnu vrijednost iz polja.
function ucitajBroj(kljuc, pocetniBroj) {
    let spremljeno = localStorage.getItem(kljuc);

    if (spremljeno === null) {
        return pocetniBroj;
    }

    // Preglednik čuva tekst pa ga pretvaramo u broj.
    return Number(spremljeno);
}

for (let i = 0; i < nazivi.length; i++) {
    kolicine[i] = ucitajBroj("evidento11-dio-" + i, kolicine[i]);
}

function spremiKolicinu(i) {
    localStorage.setItem("evidento11-dio-" + i, kolicine[i]);
}
