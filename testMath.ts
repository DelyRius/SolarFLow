import { PvMatematika } from './src/lib/pvCalculations';

console.log("=== PV & BESS Kalkulator: Integracijski Test Napredne Matematike ===\n");

const testUlaz = {
    brojPanela: 16, 
    snagaPanelaW: 430,
    godisnjaPotrosnjaKwh: 6000, 
    cijenaStrujeKwh: 0.15,
    kapacitetBaterijeKwh: 5.0,
    vocPanelaVolt: 38.3,
    iscPanelaAmper: 11.45,
    tempKoefVocPostotakCelzijus: -0.26,
    maxDcUlazInverteraVolt: 1000,
    inverterNazivnaSnagaKw: 10.0,
    inverterBrojFaza: 3,
    inverterBrojMppt: 2,
    ukupniKapitalniTrosakEur: 5000,
    lokalnaInsolacijaKwhM2: 1350,
    nagibKrovaStupnjevi: 35,
    azimutStupnjevi: 45, // Jugoistok/Zapad
    duljinaDcKabelaMetar: 35, // dugačka trasa
    presjekDcKabelaMm2: 4.0 // 4 kvadrata bakar
};

try {
    const rez = PvMatematika.izracunaj(testUlaz);
    console.table({
        "Instalirana snaga (kWp)": rez.instaliranaSnagaDckWp.toFixed(2),
        "Faktor Orijentacije (%)": (rez.korekcijskiFaktorOrijentacije * 100).toFixed(1),
        "Očekivana proizvodnja (kWh)": rez.godisnjaProizvodnjakWh.toFixed(2),
        "Max Voc napon @ -10C": rez.ekstremniVocNaponMinus10Volt.toFixed(2),
        "Maks. broj serije na inverter": rez.maxBrojPanelaUSeriji,
        "Pad napona DC trase (%)": rez.ocekivaniStrujniPadNaponaPostotak.toFixed(2)
    });
} catch(e) { console.error("Greška:", e); }
