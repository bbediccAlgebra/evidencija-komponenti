// Redoslijed dijelova isti je kao u polju nazivi u evidencija.js.
// Za semafor trebamo tri otpornika te crvenu, žutu i zelenu LED diodu.
let led = [1, 1, 0, 0, 0, 0];
let semafor = [3, 1, 0, 0, 1, 1];
let plocica = [0, 0, 1, 0, 0, 0];
let plan;
let kljucProjekta;
let potroseno = [];

let odabirProjekta = document.getElementById("projekt");
let odabirDijela = document.getElementById("dio");
let unos = document.getElementById("kolicina");
let poruka = document.getElementById("poruka");

function otvoriProjekt() {
    if (odabirProjekta.value === "semafor") {
        plan = semafor;
    } else if (odabirProjekta.value === "plocica") {
        plan = plocica;
    } else {
        plan = led;
    }

    // Primjer ključa za crvenu LED diodu je "evidento11-semafor-1-plan".
    kljucProjekta = "evidento11-" + odabirProjekta.value + "-";
    for (let i = 0; i < plan.length; i++) {
        plan[i] = ucitajBroj(kljucProjekta + i + "-plan", plan[i]);
        potroseno[i] = ucitajBroj(kljucProjekta + i + "-potroseno", 0);
    }

    odabirDijela.value = "";
    prikaziOdabir();
    prikaziPlan();
}

function prikaziPlan() {
    let tablica = document.getElementById("plan");
    tablica.textContent = "";

    for (let i = 0; i < plan.length; i++) {
        if (plan[i] > 0 || potroseno[i] > 0) {
            // Ugrađene dijelove već smo skinuli sa zalihe.
            let nedostaje = plan[i] - potroseno[i] - kolicine[i];
            if (nedostaje < 0) {
                nedostaje = 0;
            }

            let redak = tablica.insertRow();
            redak.insertCell().textContent = nazivi[i];
            redak.insertCell().textContent = plan[i];
            redak.insertCell().textContent = potroseno[i];
            redak.insertCell().textContent = kolicine[i];
            redak.insertCell().textContent = nedostaje;
        }
    }

    document.getElementById("prazno").hidden = tablica.rows.length > 0;
}

function prikaziOdabir() {
    unos.value = "";
    if (odabirDijela.value === "") {
        unos.disabled = true;
    } else {
        unos.disabled = false;
    }
    poruka.textContent = "";
}

function postaviPlan(dogadaj) {
    dogadaj.preventDefault();

    let i = Number(odabirDijela.value);
    plan[i] = Number(unos.value);
    localStorage.setItem(kljucProjekta + i + "-plan", plan[i]);

    prikaziPlan();
    unos.value = "";
    poruka.textContent = "Plan je ažuriran. Zaliha ostaje ista.";
}

function zabiljeziPotrosnju() {
    let i = Number(odabirDijela.value);
    let broj = Number(unos.value);

    if (odabirDijela.value === "" || broj < 1 || broj > 1000 || !Number.isInteger(broj)) {
        poruka.textContent = "Odaberi dio i upiši cijeli broj od 1 do 1000.";
        return;
    }
    if (broj > kolicine[i]) {
        poruka.textContent = "Nema dovoljno komada na zalihi.";
        return;
    }

    // Oduzimamo sa zajedničke zalihe i pribrajamo potrošnji ovog projekta.
    kolicine[i] = kolicine[i] - broj;
    potroseno[i] = potroseno[i] + broj;

    localStorage.setItem(kljucProjekta + i + "-potroseno", potroseno[i]);
    spremiKolicinu(i);
    prikaziPlan();
    prikaziOdabir();
    poruka.textContent = nazivi[i] + " · Utrošeno " + broj + " kom.";
}

for (let i = 0; i < nazivi.length; i++) {
    odabirDijela.add(new Option(nazivi[i], i));
}

odabirProjekta.onchange = otvoriProjekt;
odabirDijela.onchange = prikaziOdabir;
document.getElementById("obrazac-plana").onsubmit = postaviPlan;
document.getElementById("potrosnja").onclick = zabiljeziPotrosnju;

if (location.hash === "#semafor") {
    odabirProjekta.value = "semafor";
}
if (location.hash === "#plocica") {
    odabirProjekta.value = "plocica";
}

otvoriProjekt();
