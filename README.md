# Evidento

Evidento je studentski projekt za planiranje elektroničkih projekata i evidenciju njihovih dijelova.

**Autor:** Borna Bedić, grupa 2OP1

**Kolegij:** AI alati u razvoju softvera

## Kako se koristi

1. U **Projektima** otvori postojeći projekt ili stvori svoj.
2. U projektu odaberi dio i broj komada. **Postavi plan** zapisuje koliko trebaš. **Zabilježi potrošnju** oduzima iskorištene komade sa zajedničke zalihe i povećava potrošnju tog projekta.
3. Ispod dijelova nalazi se **Povijest ovog projekta**. Na stranici **Zalihe** možeš pretražiti dijelove, filtrirati ih po dostupnosti i upisati nabavu iz retka.

Potrošnja ne može biti veća od dostupne količine. Evidento ima tri ogledna projekta. LED signalizacija ima i radni list sa skicom spoja.

**Alati** sadrže čitač oznaka otpornika. **Vodič** objašnjava osnovne elektroničke komponente.

## Pokretanje

U Visual Studio Codeu otvori `index.html` s opcijom **Open with Live Server**. Projekti, povijest i zalihe spremaju se u `localStorage` za tu adresu i preglednik.

- `evidencija.js` učitava i sprema zajedničke podatke.
- `projekti.js` prikazuje projekte i upravlja planom, potrošnjom i povijesti pojedinog projekta.
- `zalihe.js` prikazuje zalihu i evidentira nabavu.
- `style.css` sadrži zajedničke stilove. Dodatne CSS datoteke uređuju istraživač otpornika i radni list.

Fotografija dijela i prag niske zalihe trenutačno su probna polja. Ostale nadogradnje uključuju učitavanje vanjskih JSON podataka i jQuery.
