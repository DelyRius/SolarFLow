/**
 * PV & BESS Kalkulator - Napredni Inženjerski proračuni
 * Temeljeno na HRN HD 60364 i inženjerskoj dobroj praksi.
 */

export interface PvProracunUlaz {
    // Komercijalno / Opće
    brojPanela: number;
    snagaPanelaW: number;
    godisnjaPotrosnjaKwh: number;
    cijenaStrujeKwh: number;
    kapacitetBaterijeKwh?: number | null;

    // Elektrotehnička domena Panela i Invertera
    vocPanelaVolt: number;
    iscPanelaAmper: number;
    tempKoefVocPostotakCelzijus: number;
    maxDcUlazInverteraVolt: number;
    
    // Orijentacija krova i Lokacija (Fizika Insolacije)
    lokalnaInsolacijaKwhM2: number; // Umjesto fiksnih 1350
    nagibKrovaStupnjevi: number; // 0 (Ravno) do 90 (Fasada)
    azimutStupnjevi: number; // -180 (Sjever) do 180. 0 = Jug
    
    // Druga ploha (višestrešni krov) - Opcijalno
    jeViseStresni?: boolean;
    brojPanela2?: number;
    nagibKrovaStupnjevi2?: number;
    azimutStupnjevi2?: number;

    // DC Trasa (HRN HD 60364)
    duljinaDcKabelaMetar: number;
    presjekDcKabelaMm2: number;
    
    // Inverter parametri za AC proračun
    inverterNazivnaSnagaKw: number;
    inverterBrojFaza: number;
    inverterBrojMppt: number;
    
    // CAPEX za LCOE
    ukupniKapitalniTrosakEur: number;
}

export interface PvProracunIzlaz {
    instaliranaSnagaDckWp: number;
    godisnjaProizvodnjakWh: number;
    godisnjaUstedaEur: number;
    smanjenjeCo2Tone: number;
    kapacitetAutonomijeDani: number | null;
    
    // Napredni Engineering Outputi
    korekcijskiFaktorOrijentacije: number;
    maxBrojPanelaUSeriji: number;
    predlozeniBrojStringova: number;
    panelaPoStringuMinMax: [number, number];
    ekstremniVocNaponStringaMinus10Volt: number;
    ocekivaniStrujniPadNaponaPostotak: number;
    ekstremniVocNaponMinus10Volt: number;
    
    // AC Strana (HRN HD 60364-4-43)
    acStrujaAmper: number;
    acOsiguracAmper: number;
    acOsiguracTip: string;
    
    // Profil insolacije po mjesecima
    mjesecnaProizvodnjaKwh: number[];
    
    // Ekonomska i tehnološka procjena pogona
    lcoeEurPoKwh: number;
    dvadesetGodinaProizvodnjaKwh: number;
}

export class PvMatematika {
    private static readonly PERFORMANCE_RATIO: number = 0.81; // Lagano povećan PR (tipični su = 0.8 do 0.84 za moderne sustave)
    private static readonly CO2_FAKTOR_KG_KWH: number = 0.234;
    
    // Faktor Cu vodljivosti zadan normom na radnoj temperaturi PVC/XLPE
    private static readonly VODLJIVOST_BAKRA_GAMA: number = 56; 
    
    // Standardne temperature
    private static readonly STC_TEMPERATURA_C: number = 25;
    private static readonly MIN_DIZAJN_TEMPERATURA_C: number = -10;
    
    // Aproksimativna mjesečna distribucija proizvodnje za HR regiju (zbroj = 1.0)
    private static readonly MJESECNA_DISTRIBUCIJA_HR: number[] = [
        0.035, 0.045, 0.080, 0.105, 0.125, 0.135,
        0.145, 0.125, 0.095, 0.060, 0.030, 0.020
    ];
    
    // Standardni presjeci i zaštitni uređaji - MCB (A)
    private static readonly MCB_NAZIVNE_STRUJE: number[] = [10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125];

    public static izracunaj(ulaz: PvProracunUlaz): PvProracunIzlaz {
        this.validirajUlaz(ulaz);

        // 1. Orijentacija i insolacija (Uproštena inženjerska procjena korekcije)
        let ukupnaGodisnjaProizvodnjakWh = 0;
        let ukupnaInstaliranaSnagaDckWp = 0;
        
        // Ploha 1
        const korekcija1 = this.izracunajFaktorFizikeOrijentacije(ulaz.azimutStupnjevi, ulaz.nagibKrovaStupnjevi);
        const instaliranaSnagaDckWp1 = (ulaz.brojPanela * ulaz.snagaPanelaW) / 1000.0;
        const korigiranaInsolacija1 = ulaz.lokalnaInsolacijaKwhM2 * korekcija1;
        ukupnaInstaliranaSnagaDckWp += instaliranaSnagaDckWp1;
        ukupnaGodisnjaProizvodnjakWh += instaliranaSnagaDckWp1 * korigiranaInsolacija1 * this.PERFORMANCE_RATIO;
        
        // Ploha 2
        if (ulaz.jeViseStresni && ulaz.brojPanela2) {
            const korekcija2 = this.izracunajFaktorFizikeOrijentacije(ulaz.azimutStupnjevi2 || 0, ulaz.nagibKrovaStupnjevi2 || 0);
            const instaliranaSnagaDckWp2 = (ulaz.brojPanela2 * ulaz.snagaPanelaW) / 1000.0;
            const korigiranaInsolacija2 = ulaz.lokalnaInsolacijaKwhM2 * korekcija2;
            ukupnaInstaliranaSnagaDckWp += instaliranaSnagaDckWp2;
            ukupnaGodisnjaProizvodnjakWh += instaliranaSnagaDckWp2 * korigiranaInsolacija2 * this.PERFORMANCE_RATIO;
        }

        const godisnjaProizvodnjakWh = ukupnaGodisnjaProizvodnjakWh;
        const instaliranaSnagaDckWp = ukupnaInstaliranaSnagaDckWp;
        const effectiveKorekcija = instaliranaSnagaDckWp > 0 ? (godisnjaProizvodnjakWh / (instaliranaSnagaDckWp * ulaz.lokalnaInsolacijaKwhM2 * this.PERFORMANCE_RATIO)) : 0;
        
        const mjesecnaProizvodnjaKwh = this.MJESECNA_DISTRIBUCIJA_HR.map(faktor => godisnjaProizvodnjakWh * faktor);

        const godisnjaUstedaEur = godisnjaProizvodnjakWh * ulaz.cijenaStrujeKwh;
        const smanjenjeCo2Tone = (godisnjaProizvodnjakWh * this.CO2_FAKTOR_KG_KWH) / 1000.0;
        
        // Obračun LCOE i Životnog Ciklusa (Životni vijek: 25 godina, Stopa pada produkcije: 0.5% godišnje)
        let dvadesetGodinaProizvodnjaKwh = 0;
        let proizvodnjaU1Godini = godisnjaProizvodnjakWh;
        for(let god = 1; god <= 25; god++) {
            dvadesetGodinaProizvodnjaKwh += proizvodnjaU1Godini;
            proizvodnjaU1Godini *= 0.995; // 0.5% degradacija panela
        }
        
        // LCOE uključuje CAPEX i 20% troška obnavljanja (inverter poslije 15god, održavanje) ukupan OPEX za 25 g.
        const lifetimeTroskovi = ulaz.ukupniKapitalniTrosakEur * 1.20; 
        const lcoeEurPoKwh = dvadesetGodinaProizvodnjaKwh > 0 ? (lifetimeTroskovi / dvadesetGodinaProizvodnjaKwh) : 0;

        // 2. Baterijski kapacitet
        let kapacitetAutonomijeDani: number | null = null;
        if (ulaz.kapacitetBaterijeKwh != null && ulaz.kapacitetBaterijeKwh > 0) {
            const prosjecnaDnevnaPotrosnjakWh = ulaz.godisnjaPotrosnjaKwh / 365.0;
            kapacitetAutonomijeDani = prosjecnaDnevnaPotrosnjakWh > 0 ? (ulaz.kapacitetBaterijeKwh / prosjecnaDnevnaPotrosnjakWh) : 0;
        }

        // 3. Ekstremni DC Naponi na -10C (Prevencija destrukcije invertera)
        const dT = this.MIN_DIZAJN_TEMPERATURA_C - this.STC_TEMPERATURA_C; // -35
        // tempKoefVocPostotakCelzijus je najčešće negativan npr. -0.28
        const pojacanjeNaponaFaktor = 1 + (dT * (ulaz.tempKoefVocPostotakCelzijus / 100.0));
        const ekstremniVocNaponMinus10Volt = ulaz.vocPanelaVolt * pojacanjeNaponaFaktor;
        
        const maxBrojPanelaUSeriji = Math.floor(ulaz.maxDcUlazInverteraVolt / ekstremniVocNaponMinus10Volt);

        // Preporuka raspodjele u stringove koristeći MPPT ulaze
        let predlozeniBrojStringova = 1;
        let najveciString = ulaz.brojPanela;
        let najmanjiString = ulaz.brojPanela;

        if (ulaz.brojPanela > maxBrojPanelaUSeriji) {
            // Trebamo više stringova!
            predlozeniBrojStringova = Math.ceil(ulaz.brojPanela / maxBrojPanelaUSeriji);
            // Koristi raspoložive MPPT-ove, ako imamo manje stringova od MPPT-a to je okej, 
            // ako imamo više stringova moramo u paralelu po MPPTu (iako to ovdje samo aproksimiramo).
            if (ulaz.inverterBrojMppt > 1 && predlozeniBrojStringova < ulaz.inverterBrojMppt && ulaz.brojPanela > ulaz.inverterBrojMppt) {
                // Ako možemo popuniti sve MPPT-ove, zašto ne? Bolje za senčenje.
                predlozeniBrojStringova = ulaz.inverterBrojMppt; 
            }
        } else if (ulaz.inverterBrojMppt > 1 && ulaz.brojPanela >= ulaz.inverterBrojMppt * 2) {
            // Iako stanemo u seriju, inverter ima >1 MPPT, bolje je razdijeliti (npr. radi sjene/balansa).
            predlozeniBrojStringova = ulaz.inverterBrojMppt;
        }

        if (predlozeniBrojStringova > 1) {
            najveciString = Math.ceil(ulaz.brojPanela / predlozeniBrojStringova);
            najmanjiString = Math.floor(ulaz.brojPanela / predlozeniBrojStringova);
        }

        const ekstremniVocNaponStringaMinus10Volt = ekstremniVocNaponMinus10Volt * najveciString;

        // 4. DC Pad napona (HRN HD 60364)
        // Radni napon stringa baziramo na najvećem stringu no računamo Isc/Impp ovisno koliko ih ide paralerno? Nećemo komplicirati,
        // aproksimacija: pad napona je najgori kod stringa, ili je ukupna struja?
        const vMppOkvirno = ulaz.vocPanelaVolt * 0.85; 
        const radniNaponStringa = vMppOkvirno * najveciString;
        let padNaponaDcPostotak = 0;
        
        if (ulaz.duljinaDcKabelaMetar > 0 && ulaz.presjekDcKabelaMm2 > 0 && radniNaponStringa > 0) {
            // ΔU = (2 * L * I) / (γ * S)
            const deltaUVolts = (2.0 * ulaz.duljinaDcKabelaMetar * ulaz.iscPanelaAmper) / (this.VODLJIVOST_BAKRA_GAMA * ulaz.presjekDcKabelaMm2);
            padNaponaDcPostotak = (deltaUVolts / radniNaponStringa) * 100.0;
        }

        // 5. AC Proračun (HRN HD 60364-4-43)
        // I = P / (U * cos(phi)), pretpostavljamo cos(phi) = 1.0 (čisti radni napon za sizing)
        const acNapon = ulaz.inverterBrojFaza === 3 ? 400.0 : 230.0;
        const nazivnaSnagaW = ulaz.inverterNazivnaSnagaKw * 1000.0;
        let acStrujaAmper = 0;
        
        if (ulaz.inverterBrojFaza === 3) {
            acStrujaAmper = nazivnaSnagaW / (Math.sqrt(3) * acNapon);
        } else {
            acStrujaAmper = nazivnaSnagaW / acNapon;
        }
        
        // Zahtjev norme za zaštitu kabela i uređaja: In >= Ib (gdje je Ib dizajnirana struja, dodajemo 10% marginu)
        const minimalniIn = acStrujaAmper * 1.1;
        let acOsiguracAmper = 125; // Default najveći ako premaši
        for (const mcb of this.MCB_NAZIVNE_STRUJE) {
            if (mcb >= minimalniIn) {
                acOsiguracAmper = mcb;
                break;
            }
        }
        
        const brojPolova = ulaz.inverterBrojFaza === 3 ? "3-polni" : "1-polni";
        const acOsiguracTip = `C${acOsiguracAmper} (${brojPolova})`;

        return {
            instaliranaSnagaDckWp,
            godisnjaProizvodnjakWh,
            godisnjaUstedaEur,
            smanjenjeCo2Tone,
            kapacitetAutonomijeDani,
            korekcijskiFaktorOrijentacije: effectiveKorekcija,
            maxBrojPanelaUSeriji,
            predlozeniBrojStringova,
            panelaPoStringuMinMax: [najmanjiString, najveciString],
            ekstremniVocNaponStringaMinus10Volt,
            ekstremniVocNaponMinus10Volt,
            ocekivaniStrujniPadNaponaPostotak: padNaponaDcPostotak,
            acStrujaAmper,
            acOsiguracAmper,
            acOsiguracTip,
            mjesecnaProizvodnjaKwh,
            lcoeEurPoKwh,
            dvadesetGodinaProizvodnjaKwh
        };
    }

    /**
     * Gruba inženjerska aproksimacija pada insolacije obzirom na otklon od optimalnog juga (0°) 
     * i optimalnog nagiba (~35° u HR).
     */
    private static izracunajFaktorFizikeOrijentacije(azimut: number, nagib: number): number {
        // Pretvaramo sve na meteorološki azimut domene [0, 360), gdje je 180° = Jug
        const azimutNorm = ((azimut % 360) + 360) % 360; 
        
        // Otklon od optimalnog juga (180°), u intervalu [0, 180]
        const absOtklonOdJuga = Math.abs(azimutNorm - 180);
        
        // Kontinuirana kvadratna funkcija za azimut
        // 0 otklon = Jug (1.0), 90 otklon = Istok/Zapad (~0.875), 180 otklon = Sjever (0.50)
        let fAzimut = 1.0 - 0.5 * Math.pow(absOtklonOdJuga / 180, 2);
        
        // Kontinuirana kvadratna funkcija za nagib krova oko optimalnih 35°
        // 35° = 1.0, 0° (ravni) = ~0.88, 90° (fasada) = 0.70
        const otklonNagiba = Math.abs(nagib - 35);
        let fNagib = 1.0 - 0.3 * Math.pow(otklonNagiba / 55, 2);
        
        // Osiguravanje da su faktori u ispravnim granicama
        fAzimut = Math.max(0.5, Math.min(1.0, fAzimut));
        fNagib = Math.max(0.7, Math.min(1.0, fNagib));
        
        return Math.max(0.2, Math.min(1.0, fAzimut * fNagib));
    }

    private static validirajUlaz(ulaz: PvProracunUlaz): void {
        if (ulaz.brojPanela < 0) throw new Error("Fizikalna greška: Broj panela negativan.");
        if (ulaz.snagaPanelaW < 0) throw new Error("Fizikalna greška: Snaga panela negativna.");
        if (ulaz.godisnjaPotrosnjaKwh < 0) throw new Error("Fizikalna greška: Potrošnja negativna.");
        if (ulaz.cijenaStrujeKwh < 0) throw new Error("Fizikalna greška: Cijena negativna.");
        if (ulaz.nagibKrovaStupnjevi < 0 || ulaz.nagibKrovaStupnjevi > 90) throw new Error("Arhitektonska greška: Nagib izvan [0, 90]°.");
        if (ulaz.azimutStupnjevi < -360 || ulaz.azimutStupnjevi > 360) throw new Error("Fizikalna greška: Azimut izvan domene Orijentacije.");
        if (ulaz.presjekDcKabelaMm2 < 0) throw new Error("Fizikalna greška: Presjek kabela ne može biti negativan.");
    }
}
