const formaNabave = document.getElementById("forma-nabave");
const poljeNabave = document.getElementById("nabavljeni-dio");
const poljaNovogDijela = document.getElementById("polja-novog-dijela");
const porukaNabave = document.getElementById("poruka-nabave");
const tablicaZalihe = document.querySelector("#tablica-zaliha tbody");
const pretragaZalihe = document.getElementById("pretraga-zalihe");
const filtarZalihe = document.getElementById("filtar-zalihe");
const brojDijelova = document.getElementById("broj-dijelova");
const gumbNovogDijela = document.getElementById("gumb-novog-dijela");
const klizacPraga = document.getElementById("prag-niske-zalihe");
const vrijednostPraga = document.getElementById("vrijednost-praga");

function tekstZaPretragu(tekst) {
    // „Zuta” i „žuta” daju isti rezultat.
    return tekst.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replaceAll("đ", "d");
}

function otvoriNabavu(odabraniDio) {
    poljeNabave.value = odabraniDio;
    porukaNabave.textContent = "";
    prikaziPoljaNabave();

    if (odabraniDio === "novi-dio") {
        formaNabave.elements.naziv.focus();
    } else {
        formaNabave.elements.kolicina.focus();
    }
}

function prikaziPopisDijelova() {
    tablicaZalihe.replaceChildren();
    const upit = tekstZaPretragu(pretragaZalihe.value.trim());
    const dostupnost = filtarZalihe.value;

    for (const dio of evidencija.dijelovi) {
        const nazivIVrsta = tekstZaPretragu(dio.naziv + " " + dio.vrsta);
        if (!nazivIVrsta.includes(upit)) {
            continue;
        }
        const jeDostupan = dio.zaliha > 0;
        if ((dostupnost === "dostupni" && !jeDostupan) ||
            (dostupnost === "nedostaju" && jeDostupan)) {
            continue;
        }

        const redak = prikaziRedak(tablicaZalihe, dio.naziv, [dio.zaliha]);
        redak.id = dio.id;
        const vrsta = document.createElement("small");
        vrsta.textContent = dio.vrsta;
        redak.cells[0].append(vrsta);
        redak.cells[1].className = "broj stanje-zalihe";
        redak.cells[1].classList.toggle("nema-zalihe", !jeDostupan);

        const gumb = document.createElement("button");
        gumb.type = "button";
        gumb.className = "gumb-ocisti gumb-retka";
        gumb.textContent = "+ Dodaj";
        gumb.setAttribute("aria-label", "Dodaj komade · " + dio.naziv);
        gumb.addEventListener("click", function () {
            otvoriNabavu(dio.id);
        });
        const celijaRadnje = redak.insertCell();
        celijaRadnje.className = "radnja-retka";
        celijaRadnje.append(gumb);
    }

    const brojRezultata = tablicaZalihe.rows.length;
    brojDijelova.textContent = "Prikazano " + brojRezultata + " od " + evidencija.dijelovi.length;
    document.getElementById("prazna-zaliha").hidden = brojRezultata > 0;
    document.getElementById("omotac-zalihe").hidden = brojRezultata === 0;
}

function prikaziZalihu(odabraniDio = "") {
    prikaziPopisDijelova();
    ponudiDijelove(poljeNabave);
    poljeNabave.add(new Option("Dio koji nije na popisu…", "novi-dio"), 1);
    poljeNabave.value = odabraniDio;
    prikaziPoljaNabave();
}

function prikaziPoljaNabave() {
    const jeNoviDio = poljeNabave.value === "novi-dio";
    poljaNovogDijela.hidden = !jeNoviDio;
    poljaNovogDijela.disabled = !jeNoviDio;
    const dio = evidencija.dijelovi.find(dio => dio.id === poljeNabave.value);
    const naslov = document.getElementById("naslov-nabave");
    const uputa = document.getElementById("uputa-nabave");
    const potvrda = document.getElementById("potvrda-nabave");

    naslov.textContent = "Upiši nabavu";
    uputa.textContent = "Odaberi dio ili ga pronađi na popisu i klikni Dodaj.";
    potvrda.value = "Dodaj komade";
    if (jeNoviDio) {
        naslov.textContent = "Novi dio";
        uputa.textContent = "Upiši naziv, vrstu i količinu koju si nabavio.";
        potvrda.value = "Dodaj dio";
    } else if (dio) {
        uputa.textContent = dio.naziv + " · Na zalihi: " + dio.zaliha + " kom.";
    }
}

function dodajNabavu(dogadaj) {
    dogadaj.preventDefault();
    evidencija = ucitajEvidenciju() || evidencija;
    const polja = new FormData(formaNabave);
    let dio = evidencija.dijelovi.find(dio => dio.id === polja.get("dio"));

    if (polja.get("dio") === "novi-dio") {
        const naziv = polja.get("naziv").trim();
        if (!naziv) {
            porukaNabave.textContent = "Upiši naziv dijela.";
            return;
        }

        dio = evidencija.dijelovi.find(dio => dio.naziv.toLowerCase() === naziv.toLowerCase());
        if (!dio) {
            dio = { id: "dio-" + (evidencija.dijelovi.length + 1), naziv, vrsta: polja.get("vrsta"), zaliha: 0 };
            evidencija.dijelovi.push(dio);
        }
    }

    dio.zaliha += Number(polja.get("kolicina"));
    const spremljeno = spremiEvidenciju();
    formaNabave.reset();
    prikaziZalihu(dio.id);
    porukaNabave.textContent = dio.naziv + " · Na zalihi: " + dio.zaliha + " kom.";
    if (!spremljeno) {
        porukaNabave.textContent += " Promjena vrijedi do osvježavanja.";
    }
}

poljeNabave.addEventListener("change", function () {
    porukaNabave.textContent = "";
    prikaziPoljaNabave();
});
pretragaZalihe.addEventListener("input", prikaziPopisDijelova);
filtarZalihe.addEventListener("change", prikaziPopisDijelova);
gumbNovogDijela.addEventListener("click", function () {
    otvoriNabavu("novi-dio");
});
klizacPraga.addEventListener("input", function () {
    vrijednostPraga.value = klizacPraga.value;
});
formaNabave.addEventListener("submit", dodajNabavu);
window.addEventListener("pageshow", function (dogadaj) {
    if (dogadaj.persisted) {
        evidencija = ucitajEvidenciju() || evidencija;
        prikaziZalihu(poljeNabave.value);
    }
});

prikaziZalihu();
document.getElementById("pregled-zalihe").hidden = false;
gumbNovogDijela.hidden = false;
if (location.hash) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
