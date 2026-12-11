# Evidento

Evidento je web aplikacija za praćenje zaliha elektroničkih komponenti i njihove potrošnje po projektima. Prije sastavljanja sklopa možeš provjeriti koje dijelove već imaš u radionici i što još treba nabaviti.

![Radionica u Evidentu s tri projekta i popisom komponenti za nabavu](media/radionica.png)

## Projekti i zalihe

**LED signalizacija**, **Semafor** i **Testna pločica** imaju zasebne planove, ali dijele istu zalihu. Planiranje ne rezervira komponente. Tek kad zabilježiš ugradnju otpornika u Semafor, na zalihi ostaje jedan otpornik manje.

U **Projektima** vidiš koliko je komada već ugrađeno i koliko ih još nedostaje za dovršetak sklopa. U **Zalihama** upisuješ nabavljene količine. Na popisu **Za nabavu** prikazuju se sve komponente kojih je ostalo pet ili manje, čak i kad ih ima dovoljno za odabrani projekt.

## Alati za radionicu

Čitač otpornika prikazuje kako se iz boja prstenova određuju otpor i dopušteno odstupanje. Vodič opisuje osnovne komponente, a radni list za LED signalizaciju sadrži skicu spoja i popis dijelova za ispis.

## Lokalno pokretanje

Evidento koristi HTML, CSS i JavaScript. Za lokalno pokretanje dovoljni su Git i Python 3.

```sh
git clone https://github.com/bbediccAlgebra/evidencija-komponenti.git
cd evidencija-komponenti
python -m http.server 8000 --bind 127.0.0.1
```

U pregledniku otvori [http://127.0.0.1:8000](http://127.0.0.1:8000). Ako koristiš Visual Studio Code s dodatkom **Live Server**, možeš izravno pokrenuti `index.html` opcijom **Open with Live Server**.

Zalihe, planovi i potrošnja spremaju se u `localStorage`. Za nastavak rada koristi isti preglednik, profil, adresu i port.

---

**Borna Bedić** · Algebra Bernays · AI alati u razvoju softvera
