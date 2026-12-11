let tablica = document.getElementById("redovi");
let odabir = document.getElementById("dio");
let unos = document.getElementById("kolicina");
let poruka = document.getElementById("poruka");
let samoNabava = document.getElementById("samo-nabava");

// Broj opcije je indeks dijela u polju.
for (let i = 0; i < nazivi.length; i++) {
    odabir.add(new Option(nazivi[i], i));
}

function prikaziZalihe() {
    tablica.textContent = "";

    for (let i = 0; i < nazivi.length; i++) {
        // Kad je filter uključen, preskačemo dijelove kojih ima dovoljno.
        if (samoNabava.checked && kolicine[i] > prag) {
            continue;
        }

        let redak = tablica.insertRow();
        redak.insertCell().textContent = nazivi[i];
        redak.insertCell().textContent = kolicine[i];

        let stanje = redak.insertCell();
        if (kolicine[i] === 0) {
            stanje.textContent = "Nema zalihe";
            stanje.className = "greska";
        } else if (kolicine[i] <= prag) {
            stanje.textContent = "Pri kraju";
            stanje.className = "oprez";
        } else {
            stanje.textContent = "Dostupno";
        }
    }

    document.getElementById("prazno").hidden = tablica.rows.length > 0;
}

function upisiNabavu(dogadaj) {
    dogadaj.preventDefault();

    let i = Number(odabir.value);
    let nabavljeno = Number(unos.value);

    kolicine[i] = kolicine[i] + nabavljeno;
    spremiKolicinu(i);
    prikaziZalihe();

    poruka.textContent = nazivi[i] + " · Novo stanje: " + kolicine[i] + " kom.";
    unos.value = "";
}

function otvoriNabavu() {
    samoNabava.checked = true;
    prikaziZalihe();
}

document.getElementById("nabava").onsubmit = upisiNabavu;
samoNabava.onchange = prikaziZalihe;
document.getElementById("obavijesti").onclick = otvoriNabavu;

if (location.hash === "#nabava") {
    otvoriNabavu();
} else {
    prikaziZalihe();
}
