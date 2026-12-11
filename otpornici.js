// Svaki primjer ima dvije znamenke i množitelj.
let prva = [2, 3, 1, 4, 1];
let druga = [2, 3, 0, 7, 0];
let treca = [1, 1, 2, 2, 3];
let mnozitelji = [1, 10, 100, 1000];

let boje = ["crna", "smeđa", "crvena", "narančasta", "žuta",
            "zelena", "plava", "ljubičasta", "siva", "bijela"];
let nijanse = ["black", "saddlebrown", "red", "orange", "yellow",
               "green", "blue", "purple", "gray", "white"];

let primjer = document.getElementById("primjer");
let prsteni = document.getElementsByClassName("prsten");

function prikaziOtpornik() {
    let i = Number(primjer.value);
    let desetice = prva[i];
    let jedinice = druga[i];
    let trecaBoja = treca[i];
    let mnozitelj = mnozitelji[trecaBoja];
    let broj = desetice * 10 + jedinice;
    let otpor = broj * mnozitelj;
    let odstupanje = otpor * 5 / 100;

    prsteni[0].style.backgroundColor = nijanse[desetice];
    prsteni[1].style.backgroundColor = nijanse[jedinice];
    prsteni[2].style.backgroundColor = nijanse[trecaBoja];

    document.getElementById("opis-boja").textContent =
        boje[desetice] + ", " + boje[jedinice] + ", " + boje[trecaBoja] + ", zlatna";

    document.getElementById("vrijednost").textContent = otpor + " Ω ±5 %";
    document.getElementById("racun").textContent = broj + " × " + mnozitelj + " = " + otpor + " Ω";
    document.getElementById("raspon").textContent =
        "Raspon od " + (otpor - odstupanje) + " do " + (otpor + odstupanje) + " Ω";
}

function promijeniPogled() {
    let model = document.getElementById("model");
    if (document.getElementById("koso").checked) {
        model.className = "model koso";
    } else if (document.getElementById("odozgo").checked) {
        model.className = "model odozgo";
    } else {
        model.className = "model";
    }
}

document.getElementById("ravno").onchange = promijeniPogled;
document.getElementById("koso").onchange = promijeniPogled;
document.getElementById("odozgo").onchange = promijeniPogled;
primjer.onchange = prikaziOtpornik;
prikaziOtpornik();
