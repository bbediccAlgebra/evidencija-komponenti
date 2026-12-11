let ukupno = 0;
let zaNabavu = [];

for (let i = 0; i < kolicine.length; i++) {
    ukupno = ukupno + kolicine[i];

    if (kolicine[i] <= prag) {
        zaNabavu.push(i);
    }
}

document.getElementById("broj-komada").textContent = ukupno;
document.getElementById("broj-vrsta").textContent = nazivi.length;
document.getElementById("broj-nabave").textContent = zaNabavu.length;

// U polju zaNabavu čuvamo indekse dijelova kojih imamo pet ili manje.
let popis = document.getElementById("za-nabavu");

if (zaNabavu.length === 0) {
    document.getElementById("dovoljno").hidden = false;
}

for (let i = 0; i < zaNabavu.length; i++) {
    let indeks = zaNabavu[i];
    let redak = popis.insertRow();

    redak.insertCell().textContent = nazivi[indeks];
    redak.insertCell().textContent = kolicine[indeks] + " kom.";
}
