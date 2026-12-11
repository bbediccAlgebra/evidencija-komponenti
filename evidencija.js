const kljucEvidencije = "evidento-radionica";
const pocetniPodaci = {
    dijelovi: [
        { id: "komponenta-otpornik", naziv: "Otpornik 220 Ω", vrsta: "Otpornik", zaliha: 12 },
        { id: "komponenta-led", naziv: "Crvena LED dioda", vrsta: "LED dioda", zaliha: 4 },
        { id: "komponenta-kondenzator", naziv: "Kondenzator 100 µF", vrsta: "Kondenzator", zaliha: 7 },
        { id: "komponenta-plava-led", naziv: "Plava LED dioda", vrsta: "LED dioda", zaliha: 222 },
        { id: "komponenta-zuta-led", naziv: "Žuta LED dioda", vrsta: "LED dioda", zaliha: 0 },
        { id: "komponenta-zelena-led", naziv: "Zelena LED dioda", vrsta: "LED dioda", zaliha: 0 }
    ],
    projekti: [
        {
            id: "projekt-led-signalizacija",
            naziv: "LED signalizacija",
            opis: "Signalna lampica i nekoliko probnih spojeva.",
            status: "U izradi",
            boja: "#5ee0b5",
            datum: "2026-11-09",
            dijelovi: [
                { id: "komponenta-otpornik", plan: 3, potroseno: 3 },
                { id: "komponenta-led", plan: 1, potroseno: 1 }
            ],
            povijest: [
                { datum: "9. 11. 2026.", opis: "Potrošeno 1 kom. · Crvena LED dioda" },
                { datum: "9. 11. 2026.", opis: "Potrošeno 3 kom. · Otpornik 220 Ω" }
            ]
        },
        {
            id: "projekt-semafor",
            naziv: "Semafor",
            opis: "Svjetlosni prikaz s crvenom, žutom i zelenom LED diodom.",
            status: "Planirano",
            boja: "#e5ba76",
            datum: "",
            dijelovi: [
                { id: "komponenta-otpornik", plan: 3, potroseno: 0 },
                { id: "komponenta-led", plan: 1, potroseno: 0 },
                { id: "komponenta-zuta-led", plan: 1, potroseno: 0 },
                { id: "komponenta-zelena-led", plan: 1, potroseno: 0 }
            ],
            povijest: []
        },
        {
            id: "projekt-testna-plocica",
            naziv: "Testna pločica",
            opis: "Vježba prepoznavanja i postavljanja komponente na probnu pločicu.",
            status: "Završeno",
            boja: "#a9b8ee",
            datum: "",
            dijelovi: [{ id: "komponenta-kondenzator", plan: 1, potroseno: 1 }],
            povijest: [{ datum: "9. 11. 2026.", opis: "Potrošeno 1 kom. · Kondenzator 100 µF" }]
        }
    ]
};

function ucitajEvidenciju() {
    try {
        const zapis = localStorage.getItem(kljucEvidencije);
        if (zapis) {
            const podaci = JSON.parse(zapis);
            if (Array.isArray(podaci?.dijelovi) && Array.isArray(podaci?.projekti)) {
                return podaci;
            }
        }
    } catch {
        // Početni primjeri dostupni su i kad preglednik blokira pohranu.
    }
}

let evidencija = ucitajEvidenciju() || structuredClone(pocetniPodaci);

function spremiEvidenciju() {
    try {
        localStorage.setItem(kljucEvidencije, JSON.stringify(evidencija));
        return true;
    } catch {
        return false;
    }
}

function prikaziRedak(tablica, naziv, vrijednosti) {
    const redak = tablica.insertRow();
    const zaglavlje = document.createElement("th");
    zaglavlje.scope = "row";
    zaglavlje.textContent = naziv;
    redak.append(zaglavlje);

    for (const vrijednost of vrijednosti) {
        redak.insertCell().textContent = vrijednost;
    }
    return redak;
}

function ponudiDijelove(polje) {
    polje.replaceChildren(new Option("Odaberi dio", ""));
    for (const dio of evidencija.dijelovi) {
        polje.add(new Option(dio.naziv, dio.id));
    }
}
