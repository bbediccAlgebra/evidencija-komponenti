const pregledProjekata = document.getElementById("pregled-projekata");
const radniProstor = document.getElementById("radni-prostor-projekta");
const noviProjekt = document.getElementById("novi-projekt");
const popisProjekata = document.getElementById("popis-projekata");
const predlozakProjekta = document.getElementById("predlozak-projekta");
const formaProjekta = document.getElementById("forma-projekta");
const formaDijela = document.getElementById("forma-dijela-projekta");
const poljeDijela = document.getElementById("dio-projekta");
const stanjeDijela = document.getElementById("stanje-odabranog-dijela");
const porukaDijela = document.getElementById("poruka-dijela");
const tablicaPlana = document.querySelector("#tablica-dijelova-projekta tbody");
const popisPovijesti = document.getElementById("popis-povijesti-projekta");
const naslovProjekta = document.getElementById("prikaz-naziva-projekta");
let otvoreniProjekt;

function prikaziKarticeProjekata() {
    popisProjekata.replaceChildren();
    for (const projekt of evidencija.projekti) {
        const kartica = predlozakProjekta.content.cloneNode(true);
        kartica.querySelector("article").style.setProperty("--boja-projekta", projekt.boja);
        kartica.querySelector(".status").textContent = projekt.status;
        kartica.querySelector("h2").textContent = projekt.naziv;
        kartica.querySelector("p").textContent = projekt.opis;
        kartica.querySelector(".podaci-kartice").textContent = "Vrsta dijelova: " + projekt.dijelovi.length;

        const poveznica = kartica.querySelector("a");
        poveznica.href = "#" + projekt.id;
        poveznica.setAttribute("aria-label", "Otvori projekt " + projekt.naziv);
        popisProjekata.append(kartica);
    }
}

function prikaziDijeloveIPovijest() {
    tablicaPlana.replaceChildren();
    document.getElementById("prazan-plan").hidden = otvoreniProjekt.dijelovi.length > 0;
    document.getElementById("omotac-dijelova-projekta").hidden = otvoreniProjekt.dijelovi.length === 0;

    for (const stavka of otvoreniProjekt.dijelovi) {
        const dio = evidencija.dijelovi.find(dio => dio.id === stavka.id);
        const redak = prikaziRedak(tablicaPlana, dio.naziv, [stavka.plan || "—", stavka.potroseno, dio.zaliha]);
        const gumb = document.createElement("button");
        gumb.type = "button";
        gumb.className = "odaberi-dio";
        gumb.textContent = dio.naziv;
        gumb.setAttribute("aria-label", "Odaberi dio · " + dio.naziv);
        gumb.addEventListener("click", function () {
            poljeDijela.value = dio.id;
            formaDijela.elements.kolicina.value = "";
            porukaDijela.textContent = "";
            prikaziStanjeDijela();
            formaDijela.elements.kolicina.focus();
        });
        redak.cells[0].replaceChildren(gumb);
    }

    popisPovijesti.replaceChildren();
    document.getElementById("prazna-povijest").hidden = otvoreniProjekt.povijest.length > 0;
    for (const zapis of otvoreniProjekt.povijest) {
        const stavka = document.createElement("li");
        const datum = document.createElement("span");
        datum.textContent = zapis.datum;
        const opis = document.createElement("strong");
        opis.textContent = zapis.opis;
        stavka.append(opis, datum);
        popisPovijesti.append(stavka);
    }
}

function prikaziStanjeDijela() {
    const dio = evidencija.dijelovi.find(dio => dio.id === poljeDijela.value);
    stanjeDijela.textContent = dio ? "Na zalihi: " + dio.zaliha + " kom." : "";
}

function otvoriPrikaz() {
    const odrediste = location.hash.slice(1);
    otvoreniProjekt = evidencija.projekti.find(projekt => projekt.id === odrediste);
    pregledProjekata.hidden = Boolean(otvoreniProjekt);
    radniProstor.hidden = !otvoreniProjekt;

    if (!otvoreniProjekt) {
        prikaziKarticeProjekata();
        noviProjekt.hidden = odrediste !== "novi-projekt";
        if (!noviProjekt.hidden) {
            formaProjekta.elements.naziv.focus();
        }
        return;
    }

    naslovProjekta.textContent = otvoreniProjekt.naziv;
    document.getElementById("prikaz-statusa").textContent = otvoreniProjekt.status;
    document.getElementById("prikaz-opisa-projekta").textContent = otvoreniProjekt.opis;
    document.getElementById("poveznica-radnog-lista").hidden = otvoreniProjekt.id !== "projekt-led-signalizacija";
    const datum = document.getElementById("prikaz-datuma-projekta");
    datum.hidden = !otvoreniProjekt.datum;
    if (otvoreniProjekt.datum) {
        datum.textContent = "Početak: " + new Date(otvoreniProjekt.datum + "T00:00:00").toLocaleDateString("hr-HR");
    }
    formaDijela.reset();
    porukaDijela.textContent = "";
    ponudiDijelove(poljeDijela);
    prikaziStanjeDijela();
    prikaziDijeloveIPovijest();
    naslovProjekta.focus();
}

function stvoriProjekt(dogadaj) {
    dogadaj.preventDefault();
    const polja = new FormData(formaProjekta);
    const naziv = polja.get("naziv").trim();
    if (!naziv) {
        document.getElementById("poruka-novog-projekta").textContent = "Upiši naziv projekta.";
        return;
    }

    evidencija = ucitajEvidenciju() || evidencija;
    const projekt = {
        id: "projekt-" + (evidencija.projekti.length + 1),
        naziv,
        opis: polja.get("opis").trim(),
        status: polja.get("status"),
        datum: polja.get("datum"),
        boja: polja.get("boja"),
        dijelovi: [],
        povijest: []
    };
    evidencija.projekti.push(projekt);
    const spremljeno = spremiEvidenciju();
    formaProjekta.reset();
    history.pushState(null, "", "#" + projekt.id);
    otvoriPrikaz();
    if (!spremljeno) {
        porukaDijela.textContent = "Projekt je dostupan dok je stranica otvorena.";
    }
}

function evidentirajDio(dogadaj) {
    dogadaj.preventDefault();
    const projektId = otvoreniProjekt.id;
    evidencija = ucitajEvidenciju() || evidencija;
    otvoreniProjekt = evidencija.projekti.find(projekt => projekt.id === projektId);
    const dio = evidencija.dijelovi.find(dio => dio.id === poljeDijela.value);
    const kolicina = Number(formaDijela.elements.kolicina.value);
    const jePotrosnja = dogadaj.submitter?.value === "potrosnja";

    if (jePotrosnja && kolicina > dio.zaliha) {
        porukaDijela.textContent = "Na zalihi je samo " + dio.zaliha + " kom.";
        formaDijela.elements.kolicina.focus();
        return;
    }

    let stavka = otvoreniProjekt.dijelovi.find(stavka => stavka.id === dio.id);
    if (!stavka) {
        stavka = { id: dio.id, plan: 0, potroseno: 0 };
        otvoreniProjekt.dijelovi.push(stavka);
    }

    let opis;
    if (jePotrosnja) {
        dio.zaliha -= kolicina;
        stavka.potroseno += kolicina;
        opis = "Potrošeno " + kolicina + " kom. · " + dio.naziv;
    } else {
        stavka.plan = kolicina;
        opis = "Plan postavljen na " + kolicina + " kom. · " + dio.naziv;
    }

    otvoreniProjekt.povijest.unshift({ datum: new Date().toLocaleDateString("hr-HR"), opis });
    const spremljeno = spremiEvidenciju();
    formaDijela.elements.kolicina.value = "";
    prikaziStanjeDijela();
    prikaziDijeloveIPovijest();
    porukaDijela.textContent = spremljeno ? opis : opis + " (promjena vrijedi do osvježavanja)";
}

formaProjekta.addEventListener("submit", stvoriProjekt);
formaDijela.addEventListener("submit", evidentirajDio);
poljeDijela.addEventListener("change", prikaziStanjeDijela);
window.addEventListener("hashchange", otvoriPrikaz);
window.addEventListener("pageshow", function (dogadaj) {
    if (dogadaj.persisted) {
        evidencija = ucitajEvidenciju() || evidencija;
        otvoriPrikaz();
    }
});
otvoriPrikaz();
