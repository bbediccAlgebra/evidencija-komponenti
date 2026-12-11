# Evidento · 11. tjedan

Borna Bedić · 2OP1 · AI alati u razvoju softvera

U radionici je šest vrsta dijelova. Tri primjera projekta dijele istu zalihu. Svaki projekt ima svoj plan i svoju potrošnju.

## Pokretanje

U VS Codeu otvori mapu Evidento. Desnom tipkom klikni na `index.html` i odaberi **Open with Live Server**. Za vježbu s početnim količinama otvori tu adresu u novom privatnom prozoru.

## Kako rade polja

U `evidencija.js` polje `nazivi` sadrži nazive dijelova, a polje `kolicine` broj komada. Indeksi počinju od nule. Zato je crvena LED dioda, druga na popisu, na indeksu `1`.

| Indeks i | nazivi[i] | kolicine[i] | semafor[i] |
| ---: | --- | ---: | ---: |
| 0 | Otpornik 220 Ω | 12 | 3 |
| 1 | Crvena LED dioda | 4 | 1 |
| 2 | Kondenzator 100 µF | 7 | 0 |
| 3 | Plava LED dioda | 222 | 0 |
| 4 | Žuta LED dioda | 0 | 1 |
| 5 | Zelena LED dioda | 0 | 1 |

U `pregled.js` petlja prolazi kroz sve količine. Kreni od `ukupno = 0` i praznog polja `zaNabavu`.

```js
for (let i = 0; i < kolicine.length; i++) {
    ukupno = ukupno + kolicine[i];

    if (kolicine[i] <= prag) {
        zaNabavu.push(i);
    }
}
```

Nakon prvog prolaza zbroj je 12. Nakon drugog je 16, a `push(1)` dodaje indeks crvene diode na popis jer imamo samo četiri komada. Na kraju je zbroj **245**, a popis za nabavu sadrži indekse **[1, 4, 5]**. Iz svakog indeksa možemo pročitati i naziv i količinu.

## Primjer za obranu

Otvori **Semafor** i odaberi **Crvenu LED diodu**. Nakon svake radnje provjeri isti redak u tablici.

| Radnja | Plan | Utrošeno | Zaliha | Nedostaje |
| --- | ---: | ---: | ---: | ---: |
| Upiši 6 i klikni Postavi plan | 6 | 0 | 4 | 2 |
| Upiši 3 i klikni Zabilježi potrošnju | 6 | 3 | 1 | 2 |
| Pokušaj potrošiti još 2 | 6 | 3 | 1 | 2 |
| U Zalihama dodaj 2 crvene diode i ponovno otvori Semafor | 6 | 3 | 3 | 0 |

**Zašto nakon ugradnje i dalje nedostaju dvije diode?** U `projekti.js` funkcija `zabiljeziPotrosnju` mijenja dva broja.

```js
kolicine[i] = kolicine[i] - broj;
potroseno[i] = potroseno[i] + broj;
```

Ostaje jedan komad, a tri su već ugrađena. Funkcija `prikaziPlan` računa **6 − 3 − 1 = 2**. Ako bi rezultat bio negativan, prikazuje nulu. Kad pokušaš potrošiti dva, a imaš jedan, `return` prekida funkciju prije promjene količina.

**Zašto je crvena dioda nakon nabave i dalje na popisu za nabavu?** Za Semafor sada ima dovoljno dijelova te boje. Popis za nabavu obuhvaća sve dijelove kojih u radionici ima pet ili manje, a crvenih je ostalo tri.

## Što radi preglednik

- U `zalihe.js` odabir dijela daje njegov indeks. `Number` pretvara uneseni tekst u broj kako bi se 4 i 2 zbrojili u 6. `preventDefault()` sprječava ponovno učitavanje stranice pri slanju obrasca.
- `insertRow()` dodaje redak u tablicu, `insertCell()` stvara ćeliju, a `textContent` upisuje tekst u nju.
- `localStorage` pamti brojeve na istoj adresi u istom pregledniku. Ova verzija ima svoje ključeve koji počinju s `evidento11-`. Stariji zapisi ostaju odvojeni.
- U `otpornici.js` isti indeks povezuje prve tri boje odabranog otpornika. Za 220 Ω prve dvije znamenke daju 22, a treći prsten određuje množenje s 10.

## Prijedlog za sljedećih pet tjedana

Redoslijed se može prilagoditi predavanjima. Ovo je radna verzija za vježbu s poljima.

| Tjedan | Što dodati |
| --- | --- |
| 12. | Vježbati dodavanje, brisanje i pretraživanje na popisu za nabavu uz `push`, `splice` i petlju. |
| 13. | Povezati naziv i količinu u objekt, dodati metodu za provjeru zalihe i omogućiti unos novih dijelova. |
| 14. | Omogućiti izradu vlastitog projekta, proširiti provjeru unosa i dodati kratku vježbu s mjeračem vremena. |
| 15. | Primijeniti jQuery na tri mjesta, primjerice za pretragu, otvaranje pomoći i prikaz poruka. |
| 16. | Učitati podatke iz JSON datoteke, obraditi pogreške i provjeriti sve stavke projektnog zadatka prije obrane. |
