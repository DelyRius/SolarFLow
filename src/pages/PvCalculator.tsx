import { AlertCircle, Battery, Cable, Compass, Cpu, Euro, FileText, Globe, Leaf, Printer, Ruler, Sun, ThermometerSnowflake, Zap, TrendingUp, MapPin } from 'lucide-react';
import React, { useEffect, useMemo, useState, useRef } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import { PvMatematika, PvProracunIzlaz, PvProracunUlaz } from '../lib/pvCalculations';
import { usePvStore } from '../store/pvStore';

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { ProjectsManager } from '../components/SavedProjectsDialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { HepObrasciPrint } from '../components/HepObrasciPrint';
import { ProjectReportPrint } from '../components/ProjectReportPrint';
import { toast } from 'sonner';

import { flushSync } from 'react-dom';

import { ChevronLeft } from 'lucide-react';

export default function PvCalculator({ initialData, onBack }: { initialData?: any, onBack?: () => void }) {
    const { paneli, inverteri, baterije, lokacije, loadKatalog } = usePvStore();

    useEffect(() => { loadKatalog(); }, [loadKatalog]);

    // Kad se komponenta mounta, ako imamo initialData - odma ga učitamo
    useEffect(() => {
        if (initialData) {
            handleLoadProject(initialData);
        }
    }, [initialData]);

    // Active Tab State
    const [activeTab, setActiveTab] = useState<string>("1_kupac");

    // Korisnički Unos / Lokacija
    const [tipSustava, setTipSustava] = useState("mrezni");
    const [potrosnja, setPotrosnja] = useState(0);
    const [cijenaStruje, setCijenaStruje] = useState(0.15);
    const [lokacijaIndex, setLokacijaIndex] = useState("0");
    const [customInsolacija, setCustomInsolacija] = useState(1350);
    const [acMainsMreza, setAcMainsMreza] = useState("3f");
    
    // Oprema
    const [panelManufacturer, setPanelManufacturer] = useState('Trina Solar');
    const [panelId, setPanelId] = useState('');
    const [brojPanela, setBrojPanela] = useState(0);
    const [inverterManufacturer, setInverterManufacturer] = useState('Huawei');
    const [inverterId, setInverterId] = useState('');
    const [baterijaManufacturer, setBaterijaManufacturer] = useState('Huawei');
    const [baterijaId, setBaterijaId] = useState('none');
    
    // Inženjerski Unos
    const [nacinMontaze, setNacinMontaze] = useState("roof_parallel");
    const [jeViseStresni, setJeViseStresni] = useState(false);
    const [brojPanela2, setBrojPanela2] = useState(0);
    const [nagib2, setNagib2] = useState(30);
    const [azimut2, setAzimut2] = useState("0");
    const [nagib, setNagib] = useState(30);
    const [azimut, setAzimut] = useState("180");
    const [duljinaKabela, setDuljinaKabela] = useState(25);
    const [presjekKabela, setPresjekKabela] = useState("4");
    
    // Podaci Kupca
    const [kupacIme, setKupacIme] = useState("");
    const [kupacAdresa, setKupacAdresa] = useState(""); // Ulica i k.br (kupac)
    const [kupacMjesto, setKupacMjesto] = useState("");
    const [kupacPostanskiBroj, setKupacPostanskiBroj] = useState("");
    const [kupacTelefon, setKupacTelefon] = useState("");
    const [kupacEmail, setKupacEmail] = useState("");
    const [kupacOib, setKupacOib] = useState("");
    const [lokacijaObjekta, setLokacijaObjekta] = useState(""); // Ulica i k.br (objekt)
    const [lokacijaMjesto, setLokacijaMjesto] = useState("");
    const [lokacijaPostanskiBroj, setLokacijaPostanskiBroj] = useState("");
    const [kcbr, setKcbr] = useState("");
    const [katastarskaOpcina, setKatastarskaOpcina] = useState("");
    const [sifraOmm, setSifraOmm] = useState("");
    const [nazivOmm, setNazivOmm] = useState("");
    const [snagaPrikljucka, setSnagaPrikljucka] = useState("");
    
    // Custom Cijene
    const [overridablePaneliCijena, setOverridablePaneliCijena] = useState<number | null>(null);
    const [overridableInverterCijena, setOverridableInverterCijena] = useState<number | null>(null);
    const [overridableBaterijaCijena, setOverridableBaterijaCijena] = useState<number | null>(null);
    const [cijenaNosacaKp, setCijenaNosacaKp] = useState(100);
    const [cijenaRadovaKp, setCijenaRadovaKp] = useState(150);
    const [rabatPostotak, setRabatPostotak] = useState(0);

    const [printMode, setPrintMode] = useState<"ponuda" | "ees" | "provjera" | "izvjestaj">("ponuda");

    const [loadedProjectId, setLoadedProjectId] = useState<string | null>(null);
    const [loadedProjectName, setLoadedProjectName] = useState<string>("");

    useEffect(() => {
        const afterPrint = () => {
            setPrintMode("ponuda");
        };
        window.addEventListener('afterprint', afterPrint);
        return () => window.removeEventListener('afterprint', afterPrint);
    }, []);

    // Dinamičke liste temeljene na odabiru proizvođača
    const paneliProizvodjaca = useMemo(() => paneli.filter(p => p.proizvodjac === panelManufacturer), [paneli, panelManufacturer]);
    const inverteriProizvodjaca = useMemo(() => inverteri.filter(i => i.proizvodjac === inverterManufacturer), [inverteri, inverterManufacturer]);
    const baterijeProizvodjaca = useMemo(() => baterije.filter(b => b.proizvodjac === baterijaManufacturer), [baterije, baterijaManufacturer]);

    // Automatsko selektiranje prvog itema kada se promijeni proizvođač i ako trenutni nije validan
    useEffect(() => {
        if (paneliProizvodjaca.length > 0 && !paneliProizvodjaca.find(p => p.id === panelId)) {
            setPanelId(paneliProizvodjaca[0].id);
        }
    }, [paneliProizvodjaca, panelId]);
    
    useEffect(() => {
        if (inverteriProizvodjaca.length > 0 && !inverteriProizvodjaca.find(i => i.id === inverterId)) {
            setInverterId(inverteriProizvodjaca[0].id);
        }
    }, [inverteriProizvodjaca, inverterId]);

    useEffect(() => {
        if (tipSustava === "mrezni") {
            setBaterijaId("none");
        } else if (baterijeProizvodjaca.length > 0 && baterijaId === "none") {
            setBaterijaId(baterijeProizvodjaca[0].id);
        }
    }, [baterijeProizvodjaca, tipSustava]);

    const odabraniPanel = paneli.find(p => p.id === panelId) || null;
    const odabraniInverter = inverteri.find(i => i.id === inverterId) || null;
    const odabranaBaterija = baterijaId !== 'none' ? baterije.find(b => b.id === baterijaId) : null;
    const odabranaLokacija = lokacije[Number(lokacijaIndex)];
    const insolacija = odabranaLokacija?.naziv.includes("Custom") ? customInsolacija : odabranaLokacija?.godisnja_insolacija_kwh_m2 || 1350;

    const nacinMontazeLabels: Record<string, string> = {
        'roof_parallel': 'Paralelno s krovom (Kosi)',
        'roof_integrated': 'Integrirano u krov',
        'flat_roof': 'Konstrukcija na ravnom krovu',
        'ground': 'Slobodno stojeće (Zemlja)'
    };

    const tipSustavaLabels: Record<string, string> = {
        'mrezni': 'Mrežni PV Sustav (Grid-connected)',
        'mrezni_hibridni': 'Mrežni PV Sustav s Baterijom (Hibrid)',
        'off_grid': 'Otočni PV Sustav (Off-Grid)'
    };

    const acMrezaLabels: Record<string, string> = {
        '1f': '230V (1-fazni)',
        '3f': '400V (3-fazni)'
    };

    const azimutiOpcije = [
        { v: "0", l: "0° (S)" }, { v: "15", l: "15° (SSI)" }, { v: "30", l: "30° (SSI)" },
        { v: "45", l: "45° (SI)" }, { v: "60", l: "60° (ISI)" }, { v: "75", l: "75° (ISI)" },
        { v: "90", l: "90° (I)" }, { v: "105", l: "105° (IJI)" }, { v: "120", l: "120° (IJI)" },
        { v: "135", l: "135° (JI)" }, { v: "150", l: "150° (JJI)" }, { v: "165", l: "165° (JJI)" },
        { v: "180", l: "180° (J)" }, { v: "195", l: "195° (JJZ)" }, { v: "210", l: "210° (JJZ)" },
        { v: "225", l: "225° (JZ)" }, { v: "240", l: "240° (ZJZ)" }, { v: "255", l: "255° (ZJZ)" },
        { v: "270", l: "270° (Z)" }, { v: "285", l: "285° (ZSZ)" }, { v: "300", l: "300° (ZSZ)" },
        { v: "315", l: "315° (SZ)" }, { v: "330", l: "330° (SSZ)" }, { v: "345", l: "345° (SSZ)" }
    ];

    useEffect(() => {
        setOverridablePaneliCijena(null);
    }, [panelId]);
    useEffect(() => {
        setOverridableInverterCijena(null);
    }, [inverterId]);
    useEffect(() => {
        setOverridableBaterijaCijena(null);
    }, [baterijaId]);

    // Proračun troška
    const izracunTroskovnika = useMemo(() => {
        if (!odabraniPanel || !odabraniInverter) return null;
        
        const totalPanels = jeViseStresni ? (brojPanela || 0) + (brojPanela2 || 0) : (brojPanela || 0);
        
        const paneliJed = overridablePaneliCijena !== null ? overridablePaneliCijena : odabraniPanel.cijena_komad;
        const inverterJed = overridableInverterCijena !== null ? overridableInverterCijena : odabraniInverter.cijena_komad;
        const baterijaJed = odabranaBaterija ? (overridableBaterijaCijena !== null ? overridableBaterijaCijena : odabranaBaterija.cijena_komad) : 0;
        
        const paneliTrosak = totalPanels * paneliJed;
        const inverterTrosak = inverterJed;
        const baterijaTrosak = baterijaJed;
        
        const kWp = (totalPanels * odabraniPanel.snaga_w) / 1000.0;
        const nosaciTrosak = kWp * (cijenaNosacaKp || 0);
        const rukeTrosak = kWp * (cijenaRadovaKp || 0);

        const subtotal = paneliTrosak + inverterTrosak + baterijaTrosak + nosaciTrosak + rukeTrosak;
        const iznosRabata = subtotal * ((rabatPostotak || 0) / 100);
        const ukupno = subtotal - iznosRabata;

        return { 
            paneliJed, inverterJed, baterijaJed,
            paneliTrosak, inverterTrosak, baterijaTrosak, nosaciTrosak, rukeTrosak, 
            subtotal, iznosRabata, ukupno 
        };
    }, [brojPanela, brojPanela2, jeViseStresni, odabraniPanel, odabraniInverter, odabranaBaterija, overridablePaneliCijena, overridableInverterCijena, overridableBaterijaCijena, cijenaNosacaKp, cijenaRadovaKp, rabatPostotak]);

    const rezultati: PvProracunIzlaz | null = useMemo(() => {
        if (!odabraniPanel || !odabraniInverter || !izracunTroskovnika) return null;
        try {
            const ulaz: PvProracunUlaz = {
                brojPanela: brojPanela || 0,
                snagaPanelaW: odabraniPanel.snaga_w,
                godisnjaPotrosnjaKwh: potrosnja || 0,
                cijenaStrujeKwh: cijenaStruje || 0,
                kapacitetBaterijeKwh: odabranaBaterija ? odabranaBaterija.kapacitet_kwh : null,
                
                vocPanelaVolt: odabraniPanel.voc,
                iscPanelaAmper: odabraniPanel.isc,
                tempKoefVocPostotakCelzijus: odabraniPanel.temp_koef_voc,
                maxDcUlazInverteraVolt: odabraniInverter.max_dc_napon_v,
                inverterNazivnaSnagaKw: odabraniInverter.nazivna_snaga_kw,
                inverterBrojFaza: odabraniInverter.broj_faza,
                inverterBrojMppt: odabraniInverter.broj_mppt,
                ukupniKapitalniTrosakEur: izracunTroskovnika.ukupno,
                
                lokalnaInsolacijaKwhM2: insolacija,
                nagibKrovaStupnjevi: nagib || 0,
                azimutStupnjevi: Number(azimut) || 0,
                
                jeViseStresni: jeViseStresni,
                brojPanela2: brojPanela2,
                nagibKrovaStupnjevi2: jeViseStresni ? (nagib2 || 0) : 0,
                azimutStupnjevi2: jeViseStresni ? (Number(azimut2) || 0) : 0,
                
                duljinaDcKabelaMetar: duljinaKabela || 0,
                presjekDcKabelaMm2: Number(presjekKabela)
            };
            return PvMatematika.izracunaj(ulaz);
        } catch (e) {
            console.error("Neuspješan izračun:", e);
            return null;
        }
    }, [brojPanela, brojPanela2, jeViseStresni, nagib2, azimut2, odabraniPanel, potrosnja, cijenaStruje, odabranaBaterija, odabraniInverter, nagib, azimut, duljinaKabela, presjekKabela, insolacija, izracunTroskovnika]);

    const roi = (rezultati && izracunTroskovnika && rezultati.godisnjaUstedaEur > 0) ? (izracunTroskovnika.ukupno / rezultati.godisnjaUstedaEur) : 0;
    const chartData = [{ name: "Bilanca (kWh)", Potrošnja: potrosnja || 0, Proizvodnja: rezultati?.godisnjaProizvodnjakWh || 0 }];
    const asimetrijaFazaUpozorenje = odabraniInverter && odabraniInverter.broj_faza === 1 && (odabraniInverter.nazivna_snaga_kw > 3.68);
    const overloadUpozorenje = rezultati && odabraniInverter && (rezultati.instaliranaSnagaDckWp > odabraniInverter.nazivna_snaga_kw * 1.25);
    const padNaponaUpozorenje = rezultati && (rezultati.ocekivaniStrujniPadNaponaPostotak > 1.5);
    
    // Mjesečni nazivi
    const mjeseci = ['Sij', 'Velj', 'Ožu', 'Tra', 'Svi', 'Lip', 'Srp', 'Kol', 'Ruj', 'Lis', 'Stu', 'Pro'];
    const mjesecniPodaci = rezultati?.mjesecnaProizvodnjaKwh?.map((kwh, i) => ({
        mjesec: mjeseci[i],
        Proizvodnja: Math.round(kwh)
    })) || [];

    const handleLoadProject = (row: any) => {
        if (!row) return;
        const data = row.project_data || row; // fallback if it's just data
        
        if (row.id) setLoadedProjectId(row.id);
        if (row.name) setLoadedProjectName(row.name);

        if (data.tipSustava !== undefined) setTipSustava(data.tipSustava);
        if (data.potrosnja !== undefined) setPotrosnja(data.potrosnja);
        if (data.cijenaStruje !== undefined) setCijenaStruje(data.cijenaStruje);
        if (data.lokacijaIndex !== undefined) setLokacijaIndex(data.lokacijaIndex);
        if (data.customInsolacija !== undefined) setCustomInsolacija(data.customInsolacija);
        if (data.acMainsMreza !== undefined) setAcMainsMreza(data.acMainsMreza);
        if (data.panelManufacturer !== undefined) setPanelManufacturer(data.panelManufacturer);
        if (data.panelId !== undefined) setPanelId(data.panelId);
        if (data.brojPanela !== undefined) setBrojPanela(data.brojPanela);
        if (data.inverterManufacturer !== undefined) setInverterManufacturer(data.inverterManufacturer);
        if (data.inverterId !== undefined) setInverterId(data.inverterId);
        if (data.baterijaManufacturer !== undefined) setBaterijaManufacturer(data.baterijaManufacturer);
        if (data.baterijaId !== undefined) setBaterijaId(data.baterijaId);
        if (data.nacinMontaze !== undefined) setNacinMontaze(data.nacinMontaze);
        if (data.jeViseStresni !== undefined) setJeViseStresni(data.jeViseStresni);
        if (data.brojPanela2 !== undefined) setBrojPanela2(data.brojPanela2);
        if (data.nagib2 !== undefined) setNagib2(data.nagib2);
        if (data.azimut2 !== undefined) setAzimut2(data.azimut2);
        if (data.nagib !== undefined) setNagib(data.nagib);
        if (data.azimut !== undefined) setAzimut(data.azimut);
        if (data.duljinaKabela !== undefined) setDuljinaKabela(data.duljinaKabela);
        if (data.presjekKabela !== undefined) setPresjekKabela(data.presjekKabela);
        if (data.kupacIme !== undefined) setKupacIme(data.kupacIme);
        if (data.kupacAdresa !== undefined) setKupacAdresa(data.kupacAdresa);
        if (data.kupacMjesto !== undefined) setKupacMjesto(data.kupacMjesto);
        if (data.kupacPostanskiBroj !== undefined) setKupacPostanskiBroj(data.kupacPostanskiBroj);
        if (data.kupacTelefon !== undefined) setKupacTelefon(data.kupacTelefon);
        if (data.kupacEmail !== undefined) setKupacEmail(data.kupacEmail);
        if (data.kupacOib !== undefined) setKupacOib(data.kupacOib);
        if (data.lokacijaObjekta !== undefined) setLokacijaObjekta(data.lokacijaObjekta);
        if (data.lokacijaMjesto !== undefined) setLokacijaMjesto(data.lokacijaMjesto);
        if (data.lokacijaPostanskiBroj !== undefined) setLokacijaPostanskiBroj(data.lokacijaPostanskiBroj);
        if (data.kcbr !== undefined) setKcbr(data.kcbr);
        if (data.katastarskaOpcina !== undefined) setKatastarskaOpcina(data.katastarskaOpcina);
        if (data.sifraOmm !== undefined) setSifraOmm(data.sifraOmm);
        if (data.nazivOmm !== undefined) setNazivOmm(data.nazivOmm);
        if (data.snagaPrikljucka !== undefined) setSnagaPrikljucka(data.snagaPrikljucka);
        if (data.overridablePaneliCijena !== undefined) setOverridablePaneliCijena(data.overridablePaneliCijena);
        if (data.overridableInverterCijena !== undefined) setOverridableInverterCijena(data.overridableInverterCijena);
        if (data.overridableBaterijaCijena !== undefined) setOverridableBaterijaCijena(data.overridableBaterijaCijena);
        if (data.cijenaNosacaKp !== undefined) setCijenaNosacaKp(data.cijenaNosacaKp);
        if (data.cijenaRadovaKp !== undefined) setCijenaRadovaKp(data.cijenaRadovaKp);
        if (data.rabatPostotak !== undefined) setRabatPostotak(data.rabatPostotak);

        setActiveTab("1_kupac");
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const currentProjectData = {
        tipSustava, potrosnja, cijenaStruje, lokacijaIndex, customInsolacija, acMainsMreza,
        panelManufacturer, panelId, brojPanela, inverterManufacturer, inverterId,
        baterijaManufacturer, baterijaId, nacinMontaze, jeViseStresni, brojPanela2, nagib2, azimut2,
        nagib, azimut, duljinaKabela, presjekKabela, kupacIme, kupacAdresa, kupacMjesto, kupacPostanskiBroj, 
        kupacTelefon, kupacEmail, kupacOib,
        lokacijaObjekta, lokacijaMjesto, lokacijaPostanskiBroj, kcbr, katastarskaOpcina, sifraOmm, nazivOmm, snagaPrikljucka, overridablePaneliCijena, overridableInverterCijena,
        overridableBaterijaCijena, cijenaNosacaKp, cijenaRadovaKp, rabatPostotak
    };

    const ispisPrint = () => {
        window.print();
    };

    useEffect(() => {
        const handleBeforePrint = () => {};
        const handleAfterPrint = () => {
            setPrintMode(null);
        };
        window.addEventListener('afterprint', handleAfterPrint);
        return () => window.removeEventListener('afterprint', handleAfterPrint);
    }, []);

    const doPrint = async (mode: "ponuda" | "ees" | "provjera" | "izvjestaj") => {
        flushSync(() => {
            if (mode === 'ees' || mode === 'provjera') {
                setActiveTab("4_hep");
            } else if (mode === 'ponuda') {
                setActiveTab("3_rezultati");
            }
            setPrintMode(mode);
        });
        
        setTimeout(() => {
            window.print();
        }, 300);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6 pb-12 print:max-w-none print:m-0 print:p-0">
            <div className={`flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-4 print:hidden`}>
                <div className="flex items-center gap-4 w-full sm:w-auto">
                    {onBack && (
                        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors shrink-0" title="Povratak na Dashboard">
                            <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
                        </button>
                    )}
                    <div className="min-w-0">
                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 truncate">
                            {loadedProjectId ? loadedProjectName || "Uređivanje projekta" : "SolarFlow"}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1 truncate">Stručni inženjerski i komercijalni izračun</p>
                    </div>
                </div>
                <div className="flex gap-2 w-full sm:w-auto justify-end sm:justify-start">
                    <ProjectsManager 
                        currentData={currentProjectData} 
                        onLoadProject={handleLoadProject} 
                        loadedProjectId={loadedProjectId}
                        loadedProjectName={loadedProjectName}
                    />
                    <DropdownMenu>
                        <DropdownMenuTrigger className="group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 size-10 border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 border-slate-300 text-slate-500 hover:text-indigo-600 hover:bg-slate-100" title="Ispis dokumenata">
                                <Printer className="w-5 h-5 !size-5" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuItem className="font-medium text-indigo-700 cursor-pointer" onClick={() => doPrint("izvjestaj")}>
                                <FileText className="w-4 h-4 mr-2" /> PDF Izvještaj
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer" onClick={() => doPrint("ponuda")}>
                                <Euro className="w-4 h-4 mr-2 text-slate-500" /> Ponuda
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer" onClick={() => doPrint("ees")}>
                                <Zap className="w-4 h-4 mr-2 text-slate-500" /> EES Obrazac
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer" onClick={() => doPrint("provjera")}>
                                <Ruler className="w-4 h-4 mr-2 text-slate-500" /> Provjera M.P.
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            {/* Izvjestaj - prikaz samo za print mode "izvjestaj" */}
            {(printMode === 'izvjestaj') && (
                <div id={undefined} className={"hidden print:block"}>
                    <ProjectReportPrint data={currentProjectData} rezultati={rezultati} izracunTroskovnika={izracunTroskovnika} odabraniPanel={odabraniPanel} odabraniInverter={odabraniInverter} />
                </div>
            )}
            
            <div className={`print:block relative ${printMode === 'izvjestaj' ? 'print:hidden' : ''}`}>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    {/* STICKY SUMMARY (vidljivo samo ako ima rezultata) */}
                    {rezultati && izracunTroskovnika && (
                        <div className={`sticky top-4 z-40 mb-8 transition-all duration-300 print:hidden`}>
                            <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-2xl flex flex-col xl:flex-row xl:items-center justify-between p-2 max-w-6xl mx-auto gap-3 overflow-hidden">
                                <TabsList className="flex items-center justify-start h-auto p-1.5 bg-slate-100/50 rounded-xl overflow-x-auto hide-scroll w-full xl:w-auto flex-nowrap shrink-0">
                                    <TabsTrigger value="1_kupac" className="rounded-lg py-2.5 px-4 sm:px-6 min-h-[44px] text-sm font-medium transition-all text-slate-600 data-[state=active]:bg-white data-[state=active]:text-indigo-700 data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-slate-200/50 whitespace-nowrap shrink-0">1. Kupac</TabsTrigger>
                                    <TabsTrigger value="2_tehnika" className="rounded-lg py-2.5 px-4 sm:px-6 min-h-[44px] text-sm font-medium transition-all text-slate-600 data-[state=active]:bg-white data-[state=active]:text-indigo-700 data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-slate-200/50 whitespace-nowrap shrink-0">2. Inženjering</TabsTrigger>
                                    <TabsTrigger value="3_rezultati" className="rounded-lg py-2.5 px-4 sm:px-6 min-h-[44px] text-sm font-medium transition-all text-slate-600 data-[state=active]:bg-white data-[state=active]:text-indigo-700 data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-slate-200/50 whitespace-nowrap shrink-0">3. Ponuda & ROI</TabsTrigger>
                                    <TabsTrigger value="4_hep" className="rounded-lg py-2.5 px-4 sm:px-6 min-h-[44px] text-sm font-medium transition-all text-slate-600 data-[state=active]:bg-white data-[state=active]:text-indigo-700 data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-slate-200/50 whitespace-nowrap shrink-0">4. HEP Obrasci</TabsTrigger>
                                </TabsList>
                                
                                <div className="flex items-center justify-start xl:justify-end gap-2 sm:gap-4 px-1 sm:px-3 w-full overflow-x-auto pb-1 xl:pb-0 hide-scroll">
                                    <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 shrink-0">
                                        <div className="hidden sm:flex shrink-0 w-8 h-8 rounded-lg bg-amber-100 text-amber-600 items-center justify-center">
                                            <Sun className="w-4 h-4" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Snaga PV</span>
                                            <span className="text-sm font-bold text-slate-800 tracking-tight">{rezultati.instaliranaSnagaDckWp.toFixed(2)} <span className="text-xs font-normal text-slate-500">kWp</span></span>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 shrink-0">
                                        <div className="hidden sm:flex shrink-0 w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 items-center justify-center">
                                            <Euro className="w-4 h-4" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Investicija</span>
                                            <span className="text-sm font-bold text-slate-800 tracking-tight">{(izracunTroskovnika?.ukupno || 0).toLocaleString('de-DE', {minimumFractionDigits:0, maximumFractionDigits:0})} <span className="text-xs font-normal text-slate-500">€</span></span>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-2.5 bg-indigo-50 border border-indigo-100/80 rounded-xl px-3 py-2 shrink-0 shadow-sm">
                                        <div className="hidden sm:flex shrink-0 w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 items-center justify-center">
                                            <TrendingUp className="w-4 h-4" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500/80">Povrat</span>
                                            <span className="text-sm font-bold text-indigo-700 tracking-tight">{roi > 0 ? roi.toFixed(1) : '-'} <span className="text-xs font-normal text-indigo-500">god</span></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    
                    {/* INITIAL LOAD TABS LIST */}
                    {!(rezultati && izracunTroskovnika) && (
                        <div className={`mb-8 transition-all duration-300 print:hidden`}>
                            <TabsList className="flex items-center justify-start h-auto p-1.5 bg-slate-100/60 rounded-xl sm:rounded-2xl border border-slate-200/50 w-full overflow-x-auto hide-scroll flex-nowrap">
                                <TabsTrigger value="1_kupac" className="rounded-lg py-2.5 px-6 min-h-[44px] text-sm font-medium transition-all text-slate-600 data-[state=active]:bg-white data-[state=active]:text-indigo-700 data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-slate-200/50 whitespace-nowrap shrink-0">1. Kupac & Objekt</TabsTrigger>
                                <TabsTrigger value="2_tehnika" className="rounded-lg py-2.5 px-6 min-h-[44px] text-sm font-medium transition-all text-slate-600 data-[state=active]:bg-white data-[state=active]:text-indigo-700 data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-slate-200/50 whitespace-nowrap shrink-0">2. Inženjering</TabsTrigger>
                                <TabsTrigger value="3_rezultati" className="rounded-lg py-2.5 px-6 min-h-[44px] text-sm font-medium transition-all text-slate-600 data-[state=active]:bg-white data-[state=active]:text-indigo-700 data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-slate-200/50 whitespace-nowrap shrink-0">3. ROI & Ponuda</TabsTrigger>
                                <TabsTrigger value="4_hep" className="rounded-lg py-2.5 px-6 min-h-[44px] text-sm font-medium transition-all text-slate-600 data-[state=active]:bg-white data-[state=active]:text-indigo-700 data-[state=active]:shadow-sm data-[state=active]:ring-1 data-[state=active]:ring-slate-200/50 whitespace-nowrap shrink-0">4. HEP Obrasci</TabsTrigger>
                            </TabsList>
                        </div>
                    )}

                    <div className="w-full space-y-6">
                        
                        {/* TAB 2 : TEHNIKA (Original form is here, we will just rename it) */}
                        <TabsContent value="2_tehnika" className="space-y-6 mt-0">
                            {/* TIP SUSTAVA I LOKACIJA */}
                            <Card className="shadow-xs border-slate-200">
                                <CardHeader className="pb-3 border-b border-slate-100 bg-slate-50/50">
                                    <CardTitle className="text-sm flex items-center gap-2"><Globe className="w-4 h-4 text-blue-500"/> Projektiranje i Lokacija</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 pt-4 text-sm">
                                    <div className="space-y-1.5">
                                        <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Tip Sustava</Label>
                                        <Select value={tipSustava} onValueChange={setTipSustava}>
                                            <SelectTrigger><SelectValue>{tipSustavaLabels[tipSustava] || "Odaberite"}</SelectValue></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="mrezni">Mrežni PV Sustav (Grid-connected)</SelectItem>
                                                <SelectItem value="mrezni_hibridni">Mrežni PV Sustav s Baterijom (Hybrid)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Lokacija Instalacije</Label>
                                        <Select value={lokacijaIndex} onValueChange={setLokacijaIndex}>
                                            <SelectTrigger><SelectValue>{lokacije[Number(lokacijaIndex)]?.naziv ? `${lokacije[Number(lokacijaIndex)].naziv} (${lokacije[Number(lokacijaIndex)].godisnja_insolacija_kwh_m2} kWh/m²)` : "Odaberite"}</SelectValue></SelectTrigger>
                                            <SelectContent>
                                                {lokacije.map((l, idx) => (
                                                    <SelectItem key={idx} value={String(idx)}>{l.naziv} ({l.godisnja_insolacija_kwh_m2} kWh/m²)</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Godišnja (kWh)</Label>
                                            <Input type="number" value={potrosnja} onChange={(e) => setPotrosnja(Number(e.target.value))} />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">AC Mreža</Label>
                                            <Select value={acMainsMreza} onValueChange={setAcMainsMreza}>
                                                <SelectTrigger><SelectValue>{acMrezaLabels[acMainsMreza] || "Odaberite"}</SelectValue></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="1f">230V (1-fazni)</SelectItem>
                                                    <SelectItem value="3f">400V (3-fazni)</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* FOTONAPONSKI MODULI */}
                            <Card className="shadow-xs border-slate-200">
                                <CardHeader className="pb-3 border-b border-slate-100 bg-slate-50/50">
                                    <CardTitle className="text-sm flex items-center gap-2"><Sun className="w-4 h-4 text-amber-500"/> Fotonaponski Moduli (PV)</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 pt-4 text-sm">
                                    <div className="space-y-4">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Proizvođač</Label>
                                            <Select value={panelManufacturer} onValueChange={setPanelManufacturer}>
                                                <SelectTrigger><SelectValue>{panelManufacturer}</SelectValue></SelectTrigger>
                                                <SelectContent>
                                                    {Array.from(new Set(paneli.map(p => p.proizvodjac))).map(m => (
                                                        <SelectItem key={m} value={m}>{m}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Model</Label>
                                            <Select value={panelId} onValueChange={setPanelId}>
                                                <SelectTrigger><SelectValue>{odabraniPanel ? `${odabraniPanel.snaga_w}W ${odabraniPanel.proizvodjac} ${odabraniPanel.model}` : "Odaberite"}</SelectValue></SelectTrigger>
                                                <SelectContent>
                                                    {paneliProizvodjaca.map(p => <SelectItem key={p.id} value={p.id}>{p.snaga_w}W {p.proizvodjac} {p.model}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Način Montaže</Label>
                                        <Select value={nacinMontaze} onValueChange={setNacinMontaze}>
                                            <SelectTrigger><SelectValue>{nacinMontazeLabels[nacinMontaze] || "Odaberite"}</SelectValue></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="roof_parallel">Paralelno s krovom (Kosi)</SelectItem>
                                                <SelectItem value="roof_integrated">Integrirano u krov</SelectItem>
                                                <SelectItem value="flat_roof">Konstrukcija na ravnom krovu</SelectItem>
                                                <SelectItem value="ground">Slobodno stojeće (Zemlja)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-1.5 col-span-full mb-2">
                                        <div className="flex items-center space-x-2 bg-slate-50 p-3 rounded-md border border-slate-100">
                                            <Switch id="viseStresni" checked={jeViseStresni} onCheckedChange={setJeViseStresni} />
                                            <Label htmlFor="viseStresni" className="text-sm font-medium leading-none cursor-pointer">
                                                Imam dvostrešni krov (želim koristiti dvije odvojene plohe za panele)
                                            </Label>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-2">
                                        <div className="col-span-full text-xs font-semibold text-slate-400 bg-slate-50 py-1 px-2 rounded">PLOHA 1 (Glavna)</div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Količina</Label>
                                            <Input type="number" value={brojPanela} onChange={(e) => setBrojPanela(Number(e.target.value))} />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Nagib (°)</Label>
                                            <Input type="number" value={nagib} onChange={(e) => setNagib(Number(e.target.value))} />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Azimut</Label>
                                            <Select value={azimut} onValueChange={setAzimut}>
                                                <SelectTrigger><SelectValue>{azimutiOpcije.find(a => a.v === azimut)?.l || "Odaberite"}</SelectValue></SelectTrigger>
                                                <SelectContent>
                                                    {azimutiOpcije.map(opT => (
                                                        <SelectItem key={opT.v} value={opT.v}>{opT.l}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    {jeViseStresni && (
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                                            <div className="col-span-full text-xs font-semibold text-slate-400 bg-slate-50 py-1 px-2 rounded">PLOHA 2 (Dodatna)</div>
                                            <div className="space-y-1.5">
                                                <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Količina</Label>
                                                <Input type="number" value={brojPanela2} onChange={(e) => setBrojPanela2(Number(e.target.value))} />
                                            </div>
                                            <div className="space-y-1.5">
                                                <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Nagib (°)</Label>
                                                <Input type="number" value={nagib2} onChange={(e) => setNagib2(Number(e.target.value))} />
                                            </div>
                                            <div className="space-y-1.5">
                                                <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Azimut</Label>
                                                <Select value={azimut2} onValueChange={setAzimut2}>
                                                    <SelectTrigger><SelectValue>{azimutiOpcije.find(a => a.v === azimut2)?.l || "Odaberite"}</SelectValue></SelectTrigger>
                                                    <SelectContent>
                                                        {azimutiOpcije.map(opT => (
                                                            <SelectItem key={opT.v} value={opT.v}>{opT.l}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>

                            {/* INVERTERI */}
                            <Card className="shadow-xs border-slate-200">
                                <CardHeader className="pb-3 border-b border-slate-100 bg-slate-50/50">
                                    <CardTitle className="text-sm flex items-center gap-2"><Zap className="w-4 h-4 text-emerald-500"/> Izmjenjivači (Inverteri)</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 pt-4 text-sm">
                                    <div className="space-y-1.5">
                                        <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Proizvođač</Label>
                                        <Select value={inverterManufacturer} onValueChange={setInverterManufacturer}>
                                            <SelectTrigger><SelectValue>{inverterManufacturer}</SelectValue></SelectTrigger>
                                            <SelectContent>
                                                {Array.from(new Set(inverteri.map(i => i.proizvodjac))).map(m => (
                                                    <SelectItem key={m} value={m}>{m}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Model Invertera</Label>
                                        <Select value={inverterId} onValueChange={setInverterId}>
                                            <SelectTrigger><SelectValue>{odabraniInverter ? `${odabraniInverter.nazivna_snaga_kw}kW (${odabraniInverter.broj_faza}F)${odabraniInverter.je_hibridni ? ' (Hibrid)' : ''}` : "Odaberite"}</SelectValue></SelectTrigger>
                                            <SelectContent>
                                                {inverteriProizvodjaca.map(i => <SelectItem key={i.id} value={i.id}>{i.nazivna_snaga_kw}kW ({i.broj_faza}F){i.je_hibridni ? ' (Hibrid)' : ''}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Baterije (Conditional) */}
                            {tipSustava === "mrezni_hibridni" && (
                            <Card className="shadow-xs border-slate-200 bg-purple-50/20">
                                <CardHeader className="pb-3 border-b border-purple-100 bg-purple-50/50">
                                    <CardTitle className="text-sm flex items-center gap-2"><Battery className="w-4 h-4 text-purple-600"/> Baterijski Sustav (BESS)</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 pt-4 text-sm">
                                    <div className="space-y-4">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Proizvođač</Label>
                                            <Select value={baterijaManufacturer} onValueChange={setBaterijaManufacturer}>
                                                <SelectTrigger><SelectValue>{baterijaManufacturer}</SelectValue></SelectTrigger>
                                                <SelectContent>
                                                    {Array.from(new Set(baterije.map(b => b.proizvodjac))).map(m => (
                                                        <SelectItem key={m} value={m}>{m}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Model / Kapacitet</Label>
                                            <Select value={baterijaId} onValueChange={setBaterijaId}>
                                                <SelectTrigger><SelectValue>{baterijaId === 'none' ? 'Bez baterije' : (odabranaBaterija ? odabranaBaterija.model : 'Odaberite')}</SelectValue></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="none">Bez baterije</SelectItem>
                                                    {baterijeProizvodjaca.map(b => <SelectItem key={b.id} value={b.id}>{b.model}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            )}

                            {/* DC KABLIRANJE */}
                            <Card className="shadow-xs border-slate-200">
                                <CardHeader className="pb-3 border-b border-slate-100 bg-slate-50/50">
                                    <CardTitle className="text-sm flex items-center gap-2"><Cable className="w-4 h-4 text-slate-500"/> DC Kabliranje</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 pt-4 text-sm">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Duljina trase (m)</Label>
                                            <Input type="number" value={duljinaKabela} onChange={(e) => setDuljinaKabela(Number(e.target.value))} />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Presjek</Label>
                                            <Select value={presjekKabela} onValueChange={setPresjekKabela}>
                                                <SelectTrigger><SelectValue>{presjekKabela ? `${presjekKabela} mm² Cu` : "Odaberite"}</SelectValue></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="4">4 mm² Cu</SelectItem>
                                                    <SelectItem value="6">6 mm² Cu</SelectItem>
                                                    <SelectItem value="10">10 mm² Cu</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {rezultati && (
                                <div className={`${printMode === 'ponuda' ? '' : 'print:hidden'} space-y-6 pt-4 border-t border-slate-200 mt-6`}>
                                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Rezultati dimenzioniranja i inženjeringa</h3>
                                    
                                    {/* UPOZORENJA */}
                                    <div className="space-y-3">
                                        {asimetrijaFazaUpozorenje && (
                                            <Alert variant="destructive" className="bg-red-50 text-red-900 border-red-200">
                                                <AlertCircle className="h-4 w-4 text-red-600" />
                                                <AlertTitle>Normativno Odbijanje (HRN HD)</AlertTitle>
                                                <AlertDescription>Asimetrija jednofaznog invertera prelazi dozvoljenih 3.68 kW. HEP-ODS će odbiti EES.</AlertDescription>
                                            </Alert>
                                        )}
                                        {padNaponaUpozorenje && (
                                            <Alert className="bg-amber-50 text-amber-900 border-amber-200">
                                                <AlertCircle className="h-4 w-4 text-amber-600" />
                                                <AlertTitle>Pad napona preko norme (&gt; 1.5%)</AlertTitle>
                                                <AlertDescription>Na odabranoj duljini trase i sa zadanim presjekom očekujemo prevelike gubitke u kablovima. Podebljajte bakar.</AlertDescription>
                                            </Alert>
                                        )}
                                        {overloadUpozorenje && (
                                            <Alert className="bg-amber-50 text-amber-900 border-amber-200">
                                                <AlertCircle className="h-4 w-4 text-amber-600" />
                                                <AlertTitle>Inverter DC Overload</AlertTitle>
                                                <AlertDescription>Instalirana DC snaga ({rezultati.instaliranaSnagaDckWp.toFixed(1)} kW) nadmašuje inverter ({odabraniInverter?.nazivna_snaga_kw} kW) za iznad 125%.</AlertDescription>
                                            </Alert>
                                        )}
                                    </div>

                                    {/* BENTO STATISTIKE */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                        <Card className="shadow-xs hover:shadow-sm transition-shadow">
                                            <CardContent className="p-5 flex flex-col gap-1">
                                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Maks. DC Snaga</span>
                                                <div className="text-2xl font-bold font-mono text-slate-900 flex items-baseline gap-1">
                                                    {rezultati.instaliranaSnagaDckWp.toFixed(2)} <span className="text-sm font-sans text-slate-500 font-normal">kWp</span>
                                                </div>
                                            </CardContent>
                                        </Card>
                                        <Card className="shadow-xs hover:shadow-sm transition-shadow">
                                            <CardContent className="p-5 flex flex-col gap-1">
                                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Orijentiranost</span>
                                                <div className="text-2xl font-bold font-mono text-slate-900 flex items-baseline gap-1">
                                                    {(rezultati.korekcijskiFaktorOrijentacije * 100).toFixed(1)} <span className="text-sm font-sans text-slate-500 font-normal">%</span>
                                                </div>
                                            </CardContent>
                                        </Card>
                                        <Card className="shadow-xs hover:shadow-sm transition-shadow">
                                            <CardContent className="p-5 flex flex-col gap-1">
                                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Godišnji Prinos</span>
                                                <div className="text-2xl font-bold font-mono text-blue-700 flex items-baseline gap-1">
                                                    {Math.round(rezultati.godisnjaProizvodnjakWh).toLocaleString('de-DE')} <span className="text-sm font-sans text-blue-700/70 font-normal">kWh</span>
                                                </div>
                                            </CardContent>
                                        </Card>
                                        <Card className="shadow-xs hover:shadow-sm transition-shadow">
                                            <CardContent className="p-5 flex flex-col gap-1">
                                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Financije</span>
                                                <div className="text-2xl font-bold font-mono text-emerald-700 flex items-baseline gap-1">
                                                    + {Math.round(rezultati.godisnjaUstedaEur).toLocaleString('de-DE')} <span className="text-sm font-sans text-emerald-700/70 font-normal">€</span>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>

                                    {/* KONFIGURACIJA IZMJENJIVAČA I FIZIKA */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Card className="shadow-xs border-slate-200">
                                            <CardHeader className="pb-2 border-b border-slate-100 bg-slate-50/50">
                                                <CardTitle className="text-sm flex items-center gap-2"><Cpu className="w-4 h-4 text-slate-500" /> Konfiguracija izmjenjivača (Provjera)</CardTitle>
                                            </CardHeader>
                                            <CardContent className="space-y-5 pt-4">
                                                {/* Odnos snage */}
                                                <div className="space-y-1.5">
                                                    <div className="flex justify-between items-center text-xs">
                                                        <span className="font-medium text-slate-600">Max DC Snaga (Dimenzioniranje)</span>
                                                        <span className="font-mono text-slate-900">{((rezultati.instaliranaSnagaDckWp / (odabraniInverter?.nazivna_snaga_kw || 1)) * 100).toFixed(1)} %</span>
                                                    </div>
                                                    <div className="h-2 rounded-full overflow-hidden bg-slate-100 flex">
                                                        <div 
                                                            className={`h-full transition-all ${((rezultati.instaliranaSnagaDckWp / (odabraniInverter?.nazivna_snaga_kw || 1)) * 100) > 130 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                                                            style={{ width: `${Math.min(((rezultati.instaliranaSnagaDckWp / (odabraniInverter?.nazivna_snaga_kw || 1)) * 100) / 1.5, 100)}%` }} 
                                                        />
                                                    </div>
                                                    <div className="text-[10px] text-slate-400">PV polje: {rezultati.instaliranaSnagaDckWp.toFixed(2)} kWp | Inverter: {odabraniInverter?.nazivna_snaga_kw} kW</div>
                                                </div>
                                                
                                                {/* Napon MPPT */}
                                                <div className="space-y-1.5">
                                                    <div className="flex justify-between items-center text-xs">
                                                        <span className="font-medium text-slate-600">Maksimalni DC Napon (najgori string @ -10°C)</span>
                                                        <span className="font-mono text-slate-900">{rezultati.ekstremniVocNaponStringaMinus10Volt.toFixed(0)} V</span>
                                                    </div>
                                                    <div className="h-2 rounded-full overflow-hidden bg-slate-100 flex relative">
                                                        <div 
                                                            className={`h-full transition-all ${(rezultati.ekstremniVocNaponStringaMinus10Volt / (odabraniInverter?.max_dc_napon_v || 1000)) > 1 ? 'bg-red-500' : 'bg-emerald-500'}`} 
                                                            style={{ width: `${Math.min((rezultati.ekstremniVocNaponStringaMinus10Volt / (odabraniInverter?.max_dc_napon_v || 1000)) * 100, 100)}%` }} 
                                                        />
                                                    </div>
                                                    <div className="text-[10px] text-slate-400 flex flex-col pt-1">
                                                        <div className="flex justify-between">
                                                            <span>Odabrano {rezultati.predlozeniBrojStringova} string(a)</span>
                                                            <span>Max ulaz invertera: {odabraniInverter?.max_dc_napon_v} V</span>
                                                        </div>
                                                        <span className="mt-0.5">Konfiguracija: {rezultati.panelaPoStringuMinMax[0]} do {rezultati.panelaPoStringuMinMax[1]} panela po stringu.</span>
                                                    </div>
                                                </div>

                                                {/* Struja kratkog spoja Isc */}
                                                <div className="space-y-1.5">
                                                    <div className="flex justify-between items-center text-xs">
                                                        <span className="font-medium text-slate-600">Struja kratkog spoja Isc</span>
                                                        <span className="font-mono text-slate-900">{odabraniPanel?.isc.toFixed(2)} A</span>
                                                    </div>
                                                    <div className="h-2 rounded-full overflow-hidden bg-slate-100 flex">
                                                        <div 
                                                            className={`h-full transition-all ${((odabraniPanel?.isc || 0) > 15) ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                                                            style={{ width: `${Math.min(((odabraniPanel?.isc || 0) / 20) * 100, 100)}%` }} 
                                                        />
                                                    </div>
                                                    <div className="text-[10px] text-slate-400">Paziti na MPPT Isc ograničenja kod većih invertera.</div>
                                                </div>
                                            </CardContent>
                                        </Card>

                                        <Card className="shadow-xs border-slate-200 flex flex-col">
                                            <CardHeader className="pb-2">
                                                <CardTitle className="text-sm">Godišnja Energetska Bilanca</CardTitle>
                                            </CardHeader>
                                            <CardContent className="flex-1 flex flex-col">
                                                <div className="h-[140px] w-full mt-2">
                                                    <ResponsiveContainer width="100%" height="100%">
                                                        <BarChart data={chartData} margin={{ top: 0, right: 30, left: -20, bottom: 0 }} layout="vertical">
                                                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                                                            <XAxis type="number" hide />
                                                            <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 12, fill: '#64748B'}} axisLine={false} tickLine={false} />
                                                            <Tooltip cursor={{fill: '#F8FAFC'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                                                            <Bar dataKey="Potrošnja" fill="#94A3B8" radius={[0, 4, 4, 0]} maxBarSize={25} />
                                                            <Bar dataKey="Proizvodnja" fill="#3B82F6" radius={[0, 4, 4, 0]} maxBarSize={25} />
                                                        </BarChart>
                                                    </ResponsiveContainer>
                                                </div>
                                                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
                                                    <div className="text-xs text-slate-500">Isc Panela: <span className="font-mono text-slate-900">{odabraniPanel?.isc.toFixed(2)} A</span></div>
                                                    <div className="text-xs text-slate-500">
                                                        DC Kabel: <span className="font-mono font-bold" style={{color: padNaponaUpozorenje ? 'red' : '#059669'}}>ΔU = {rezultati.ocekivaniStrujniPadNaponaPostotak.toFixed(2)}%</span>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                    
                                    {/* MJESEČNA DISTRIBUCIJA & AC PRORAČUN */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Card className="shadow-xs border-slate-200">
                                            <CardHeader className="pb-2">
                                                <CardTitle className="text-sm">Mjesečni Profil Insolacije (HR Regija)</CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="h-[180px] w-full mt-2">
                                                    <ResponsiveContainer width="100%" height="100%">
                                                        <BarChart data={mjesecniPodaci} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                                            <XAxis dataKey="mjesec" tick={{fontSize: 10, fill: '#64748B'}} axisLine={false} tickLine={false} />
                                                            <YAxis tick={{fontSize: 10, fill: '#64748B'}} axisLine={false} tickLine={false} width={40} />
                                                            <Tooltip cursor={{fill: '#F8FAFC'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                                                            <Bar dataKey="Proizvodnja" fill="#3B82F6" radius={[4, 4, 0, 0]} maxBarSize={30} />
                                                        </BarChart>
                                                    </ResponsiveContainer>
                                                </div>
                                            </CardContent>
                                        </Card>
                                        
                                        <Card className="shadow-xs border-slate-200">
                                            <CardHeader className="pb-2">
                                                <CardTitle className="text-sm flex items-center gap-2"><Zap className="w-4 h-4 text-emerald-500" /> AC Kabliranje i Zaštita</CardTitle>
                                            </CardHeader>
                                            <CardContent className="space-y-4 pt-2">
                                                <div>
                                                    <p className="text-xs text-slate-500 leading-relaxed mb-4">
                                                        Temeljem izračuna nazivne izmjenične struje invertera sukladno HRN HD 60364-4-43 propisuje se minimalni automatski prekidač.
                                                    </p>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                                        <div className="text-slate-500 text-xs uppercase tracking-wider font-semibold mb-1">Maks. AC Struja ($I_b$)</div>
                                                        <div className="font-mono text-xl text-slate-900">{rezultati.acStrujaAmper.toFixed(2)} A</div>
                                                        <div className="text-xs text-slate-500 mt-1">{odabraniInverter?.broj_faza}-fazni inverter</div>
                                                    </div>
                                                    <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                                                        <div className="text-blue-700 text-xs uppercase tracking-wider font-semibold mb-1">Zaštita ($I_n$)</div>
                                                        <div className="font-mono text-xl text-blue-900 font-bold">{rezultati.acOsiguracTip}</div>
                                                        <div className="text-xs text-blue-700/70 mt-1">Karakteristika B/C</div>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                    
                                    {/* Baterije (Conditional) Crtanje */}
                                    {tipSustava === "mrezni_hibridni" && odabranaBaterija && (
                                        <Card className="shadow-xs border-purple-200 mt-4">
                                            <CardHeader className="pb-2 bg-purple-50/50">
                                                <CardTitle className="text-sm flex items-center gap-2"><Battery className="w-4 h-4 text-purple-600" /> Baterijski Sustav (BESS) - Dimenzioniranje</CardTitle>
                                            </CardHeader>
                                            <CardContent className="pt-4 space-y-4">
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                                        <div className="text-slate-500 text-xs uppercase tracking-wider font-semibold mb-1">Dnevna Potrošnja</div>
                                                        <div className="font-mono text-xl text-slate-900">{((potrosnja || 0) / 365).toFixed(1)} kWh</div>
                                                    </div>
                                                    <div className="bg-purple-50 p-3 rounded-lg border border-purple-100">
                                                        <div className="text-purple-700 text-xs uppercase tracking-wider font-semibold mb-1">Kapacitet Baterije</div>
                                                        <div className="font-mono text-xl text-purple-900 font-bold">{odabranaBaterija.kapacitet_kwh.toFixed(1)} kWh</div>
                                                    </div>
                                                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                                        <div className="text-slate-500 text-xs uppercase tracking-wider font-semibold mb-1">Stupanj Autonomije</div>
                                                        <div className="font-mono text-xl text-slate-900">{(odabranaBaterija.kapacitet_kwh / ((potrosnja || 1) / 365) * 100).toFixed(0)} %</div>
                                                    </div>
                                                </div>
                                                <div className="text-xs text-slate-500">
                                                    Baterija osigurava pohrvlastite proizvodnje umjesto predaje viškova u mrežu. Očekivano vrijeme rada kućanstva samo iz baterije pri prosječnom opterećenju: <b className="text-slate-800">{Math.max(0.1, (odabranaBaterija.kapacitet_kwh / ((potrosnja || 1) / 365) * 24)).toFixed(1)} sati</b>.
                                                </div>
                                            </CardContent>
                                        </Card>
                                    )}
                                </div>
                            )}
                        </TabsContent>

                        {/* TAB 1 : PREDMET I KUPAC */}
                        <TabsContent value="1_kupac" className="space-y-6 mt-0">
                            {/* PODACI O KUPCU I OBJEKTU */}
                            <Card className="shadow-xs border-slate-200">
                                <CardHeader className="pb-3 border-b border-slate-100 bg-slate-50/50">
                                    <CardTitle className="text-sm flex items-center gap-2"><FileText className="w-4 h-4 text-slate-500"/> Podaci o Investitoru</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 pt-4 text-sm">
                                    <div className="space-y-1.5">
                                        <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Ime i Prezime / Naziv tvrtke</Label>
                                        <Input value={kupacIme} onChange={(e) => setKupacIme(e.target.value)} placeholder="Ivan Horvat" />
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">OIB</Label>
                                            <Input value={kupacOib} onChange={(e) => setKupacOib(e.target.value)} placeholder="12345678901" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Ulica i kućni broj</Label>
                                            <Input value={kupacAdresa} onChange={(e) => setKupacAdresa(e.target.value)} placeholder="Ilica 1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Mjesto (Kupac)</Label>
                                            <Input value={kupacMjesto} onChange={(e) => setKupacMjesto(e.target.value)} placeholder="Zagreb" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Poštanski broj (Kupac)</Label>
                                            <Input value={kupacPostanskiBroj} onChange={(e) => setKupacPostanskiBroj(e.target.value)} placeholder="10000" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Telefon / Mobitel</Label>
                                            <Input value={kupacTelefon} onChange={(e) => setKupacTelefon(e.target.value)} placeholder="091 234 5678" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">E-mail</Label>
                                            <Input type="email" value={kupacEmail} onChange={(e) => setKupacEmail(e.target.value)} placeholder="ivan@email.com" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="shadow-xs border-slate-200">
                                <CardHeader className="pb-3 border-b border-slate-100 bg-slate-50/50">
                                    <CardTitle className="text-sm flex items-center gap-2"><MapPin className="w-4 h-4 text-emerald-500"/> Podaci za HEP (Mjerno mjesto)</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 pt-4 text-sm">
                                    <div className="grid grid-cols-1 gap-4">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Ulica i kućni broj OMM</Label>
                                            <Input value={lokacijaObjekta} onChange={(e) => setLokacijaObjekta(e.target.value)} placeholder="Ilica 1 (ili druga adresa)" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Mjesto OMM</Label>
                                            <Input value={lokacijaMjesto} onChange={(e) => setLokacijaMjesto(e.target.value)} placeholder="Zagreb" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Poštanski broj OMM</Label>
                                            <Input value={lokacijaPostanskiBroj} onChange={(e) => setLokacijaPostanskiBroj(e.target.value)} placeholder="10000" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Katastarska čestica</Label>
                                            <Input value={kcbr} onChange={(e) => setKcbr(e.target.value)} placeholder="npr. 1234/1" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Katastarska općina (k.o.)</Label>
                                            <Input value={katastarskaOpcina} onChange={(e) => setKatastarskaOpcina(e.target.value)} placeholder="npr. Zagreb" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Šifra OMM</Label>
                                            <Input value={sifraOmm} onChange={(e) => setSifraOmm(e.target.value)} placeholder="npr. 1012345678" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Naziv OMM</Label>
                                            <Input value={nazivOmm} onChange={(e) => setNazivOmm(e.target.value)} placeholder="npr. Stan 1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Priključna snaga preuzimanja (kW)</Label>
                                            <Input type="number" value={snagaPrikljucka} onChange={(e) => setSnagaPrikljucka(e.target.value)} placeholder="npr. 7.36" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                        </TabsContent>

                        {/* TAB 3 : PONUDA I REZULTATI */}
                        <TabsContent value="3_rezultati" className="space-y-6 mt-0">
                            <div id={undefined} className={"space-y-6 mt-0"}>
                            {/* CIJENE KOMPONENTI */}
                            <Card className="shadow-xs border-slate-200">
                                <CardHeader className="pb-3 border-b border-slate-100 bg-slate-50/50">
                                    <CardTitle className="text-sm flex items-center gap-2"><Euro className="w-4 h-4 text-emerald-500"/> Modifikacija Cijena</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 pt-4 text-sm">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Panel (EUR/kom)</Label>
                                            <Input type="number" value={overridablePaneliCijena !== null ? overridablePaneliCijena : (odabraniPanel?.cijena_komad || 0)} onChange={(e) => setOverridablePaneliCijena(Number(e.target.value))} />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Inverter (EUR)</Label>
                                            <Input type="number" value={overridableInverterCijena !== null ? overridableInverterCijena : (odabraniInverter?.cijena_komad || 0)} onChange={(e) => setOverridableInverterCijena(Number(e.target.value))} />
                                        </div>
                                    </div>
                                    {odabranaBaterija && (
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Baterija (EUR)</Label>
                                            <Input type="number" value={overridableBaterijaCijena !== null ? overridableBaterijaCijena : odabranaBaterija.cijena_komad} onChange={(e) => setOverridableBaterijaCijena(Number(e.target.value))} />
                                        </div>
                                    )}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Nosači (EUR/kWp)</Label>
                                            <Input type="number" value={cijenaNosacaKp} onChange={(e) => setCijenaNosacaKp(Number(e.target.value))} />
                                        </div>
                                        <div className="space-y-1.5">
                                            <Label className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Radovi (EUR/kWp)</Label>
                                            <Input type="number" value={cijenaRadovaKp} onChange={(e) => setCijenaRadovaKp(Number(e.target.value))} />
                                        </div>
                                    </div>
                                    <div className="pt-2 border-t border-slate-100 space-y-1.5">
                                        <Label className="text-xs text-blue-600 uppercase tracking-wider font-semibold">Komercijalni Popust (Rabat %)</Label>
                                        <Input type="number" max="100" min="0" value={rabatPostotak} onChange={(e) => setRabatPostotak(Number(e.target.value))} />
                                    </div>
                                </CardContent>
                            </Card>

                            <div className={`${printMode === 'ponuda' ? '' : 'print:hidden'} space-y-6`}>
                                {/* STATISTIK I REZULTATI */}
                                {!rezultati ? (
                                    <Card className="border-dashed"><CardContent className="p-10 text-center text-slate-400">Izračun u tijeku...</CardContent></Card>
                                ) : (
                        <>
                            {/* PRINT ONLY HEADER */}
                            <div className="hidden print:block mb-8 space-y-4">
                                <h1 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-2">Investicijska Studija i Ponuda za EES</h1>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
                                    <div>
                                        <h3 className="font-semibold text-slate-500 uppercase tracking-wider text-xs mb-2">Informacije o Investitoru</h3>
                                        <p className="font-medium">{kupacIme || "Nije uneseno"}</p>
                                        <p>{kupacAdresa}</p>
                                        <p>OIB: {kupacOib}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-500 uppercase tracking-wider text-xs mb-2">Detalji o Lokaciji</h3>
                                        <p>K.Č.BR: {kcbr}</p>
                                        <p>Snaga priključka: {snagaPrikljucka ? `${snagaPrikljucka} kW` : ''}</p>
                                        <p>Mjesto: {odabranaLokacija?.naziv}</p>
                                    </div>
                                </div>
                            </div>
                            
                            {/* TROŠKOVNIK I ROI */}
                            <div className="mt-4 border-t border-slate-200 pt-6">
                                <h3 className="text-lg font-semibold text-slate-900 mb-4">Integrirani Troškovnik</h3>
                                {izracunTroskovnika && rezultati && (
                                    <div className="flex flex-col gap-6">
                                        <div className="w-full">
                                            <Card className="shadow-xs border-slate-200">
                                                <Table>
                                                    <TableHeader className="bg-slate-50">
                                                        <TableRow>
                                                            <TableHead className="w-1/2">Stavka</TableHead>
                                                            <TableHead className="text-right whitespace-nowrap w-[60px] sm:w-[80px]">Kol.</TableHead>
                                                            <TableHead className="text-right whitespace-nowrap w-[100px] sm:w-[120px]">Jed. cijena</TableHead>
                                                            <TableCell className="text-right text-slate-900 font-bold whitespace-nowrap w-[100px] sm:w-[120px]">Ukupno</TableCell>
                                                        </TableRow>
                                                    </TableHeader>
                                                    <TableBody className="text-sm">
                                                        <TableRow>
                                                            <TableCell className="whitespace-normal sm:w-1/2">
                                                                <div className="font-medium text-slate-900">Solarni Paneli {odabraniPanel?.proizvodjac} {odabraniPanel?.model} ({odabraniPanel?.snaga_w}W)</div>
                                                                <div className="text-xs text-slate-500 mt-1 leading-relaxed">Fotonaponski moduli isporučeni na lokaciju, s pripadajućim konektorima (MC4 ili ekvivalentni).</div>
                                                            </TableCell>
                                                            <TableCell className="text-right align-top pt-4 whitespace-nowrap">{brojPanela}</TableCell>
                                                            <TableCell className="text-right align-top pt-4 whitespace-nowrap">{izracunTroskovnika.paneliJed.toFixed(2)} €</TableCell>
                                                            <TableCell className="text-right font-medium align-top pt-4 whitespace-nowrap">{izracunTroskovnika.paneliTrosak.toFixed(2)} €</TableCell>
                                                        </TableRow>
                                                        <TableRow>
                                                            <TableCell className="whitespace-normal sm:w-1/2">
                                                                <div className="font-medium text-slate-900">Mrežni Inverter {odabraniInverter?.proizvodjac} {odabraniInverter?.model} ({odabraniInverter?.nazivna_snaga_kw}kW)</div>
                                                                <div className="text-xs text-slate-500 mt-1 leading-relaxed">DC/AC pretvarač ({odabraniInverter?.broj_faza}-fazni), s integriranim komunikacijskim modulom (WiFi/LAN) i osnovnom zaštitom.</div>
                                                            </TableCell>
                                                            <TableCell className="text-right align-top pt-4 whitespace-nowrap">1</TableCell>
                                                            <TableCell className="text-right align-top pt-4 whitespace-nowrap">{izracunTroskovnika.inverterJed.toFixed(2)} €</TableCell>
                                                            <TableCell className="text-right font-medium align-top pt-4 whitespace-nowrap">{izracunTroskovnika.inverterTrosak.toFixed(2)} €</TableCell>
                                                        </TableRow>
                                                        { odabranaBaterija && (
                                                            <TableRow>
                                                                <TableCell className="whitespace-normal sm:w-1/2">
                                                                    <div className="font-medium text-slate-900">Baterijski Sustav (BESS) {odabranaBaterija.proizvodjac} {odabranaBaterija.model}</div>
                                                                    <div className="text-xs text-slate-500 mt-1 leading-relaxed">Litij-ionski (LiFePO4) modul na kapacitetu {odabranaBaterija.kapacitet_kwh}kWh, s upravljačkim BMS (Battery Management System).</div>
                                                                </TableCell>
                                                                <TableCell className="text-right align-top pt-4 whitespace-nowrap">1</TableCell>
                                                                <TableCell className="text-right align-top pt-4 whitespace-nowrap">{izracunTroskovnika.baterijaJed.toFixed(2)} €</TableCell>
                                                                <TableCell className="text-right font-medium align-top pt-4 whitespace-nowrap">{izracunTroskovnika.baterijaTrosak.toFixed(2)} €</TableCell>
                                                            </TableRow>
                                                        )}
                                                        <TableRow>
                                                            <TableCell className="whitespace-normal sm:w-1/2">
                                                                <div className="font-medium text-slate-900">Nosači, Montažna Struktura i Spojni Materijali</div>
                                                                <div className="text-xs text-slate-500 mt-1 leading-relaxed">Aluminijska potkonstrukcija za {nacinMontazeLabels[nacinMontaze].toLowerCase()} (šine, krovne kuke inox, vijci, obujmice) i materijal za izjednačenje potencijala. Izraženo po instaliranom kWp snage.</div>
                                                            </TableCell>
                                                            <TableCell className="text-right align-top pt-4 whitespace-nowrap">{kWpText(rezultati.instaliranaSnagaDckWp)}</TableCell>
                                                            <TableCell className="text-right align-top pt-4 whitespace-nowrap">{cijenaNosacaKp.toFixed(2)} €</TableCell>
                                                            <TableCell className="text-right font-medium align-top pt-4 whitespace-nowrap">{izracunTroskovnika.nosaciTrosak.toFixed(2)} €</TableCell>
                                                        </TableRow>
                                                        <TableRow>
                                                            <TableCell className="whitespace-normal sm:w-1/2">
                                                                <div className="font-medium text-slate-900">Elektromontažni Radovi, Kabliranje (DC/AC), Ormari i Puštanje u Pogon</div>
                                                                <div className="text-xs text-slate-500 mt-1 leading-relaxed">Usluga dizanja komponenti na krov, provođenje i testiranje solarnog kabela, postavljanje i spojni AC/DC razdjelnici i osigurači, puštanje u pogon te tehnička izrada i priprema mjerno-ispitnog protokola za mrežnog operatera.</div>
                                                            </TableCell>
                                                            <TableCell className="text-right align-top pt-4 whitespace-nowrap">{kWpText(rezultati.instaliranaSnagaDckWp)}</TableCell>
                                                            <TableCell className="text-right align-top pt-4 whitespace-nowrap">{cijenaRadovaKp.toFixed(2)} €</TableCell>
                                                            <TableCell className="text-right font-medium align-top pt-4 whitespace-nowrap">{izracunTroskovnika.rukeTrosak.toFixed(2)} €</TableCell>
                                                        </TableRow>
                                                        {rabatPostotak > 0 && (
                                                            <>
                                                                <TableRow className="bg-slate-50 border-t border-slate-200">
                                                                    <TableCell colSpan={3} className="text-right font-sans text-xs font-bold text-slate-500 uppercase tracking-wider">Međuzbroj</TableCell>
                                                                    <TableCell className="text-right text-base text-slate-700 font-bold whitespace-nowrap">{izracunTroskovnika.subtotal.toLocaleString('de-DE', {minimumFractionDigits: 2})} €</TableCell>
                                                                </TableRow>
                                                                <TableRow className="bg-blue-50/50">
                                                                    <TableCell colSpan={3} className="text-right font-sans text-xs font-bold text-blue-600 uppercase tracking-wider">Komercijalni Popust ({rabatPostotak}%)</TableCell>
                                                                    <TableCell className="text-right text-base text-blue-600 font-bold whitespace-nowrap">- {izracunTroskovnika.iznosRabata.toLocaleString('de-DE', {minimumFractionDigits: 2})} €</TableCell>
                                                                </TableRow>
                                                            </>
                                                        )}
                                                        <TableRow className="bg-slate-50 border-t-2 border-slate-200">
                                                            <TableCell colSpan={3} className="text-right font-sans transform text-xs font-bold tracking-wider uppercase">UKUPNI TROŠAK</TableCell>
                                                            <TableCell className="text-right text-lg text-emerald-700 font-bold whitespace-nowrap">{izracunTroskovnika.ukupno.toLocaleString('de-DE', {minimumFractionDigits: 2})} €</TableCell>
                                                        </TableRow>
                                                    </TableBody>
                                                </Table>
                                            </Card>
                                        </div>
                                        <div className="w-full">
                                            <Card className="bg-blue-50 border border-blue-200">
                                                <CardContent className="flex flex-col md:flex-row gap-4 justify-between p-3 sm:p-4 items-center">
                                                    <div className="text-center md:text-left flex-1 w-full">
                                                        <div className="text-xs font-medium text-blue-800/70">Povrat Investicije (ROI)</div>
                                                        <div className="text-2xl sm:text-3xl font-bold text-blue-900 font-mono mt-1">
                                                            {roi.toFixed(1)} <span className="text-sm sm:text-base font-medium">godine</span>
                                                        </div>
                                                        <p className="text-[10px] text-blue-800/60 leading-snug mt-1.5 max-w-sm">
                                                            Brzi ROI izračun pretpostavlja 100% iskoristivost generirane energije.
                                                        </p>
                                                    </div>
                                                    <div className="md:border-l border-t md:border-t-0 border-blue-200/60 md:pl-6 pt-3 md:pt-0 flex gap-4 w-full md:w-auto justify-between md:justify-center shrink-0">
                                                        <div className="text-left">
                                                            <div className="text-xs font-medium text-blue-800/70">LCOE (Cijena energije)</div>
                                                            <div className="mt-0.5 font-bold text-base sm:text-lg text-blue-900 font-mono" title="Izračunska cijena proizvodnje kilovatsata kroz 25 godina">
                                                                {rezultati.lcoeEurPoKwh.toFixed(3)} <span className="text-xs font-normal">€/kWh</span>
                                                            </div>
                                                        </div>
                                                        <div className="text-right md:text-left">
                                                            <div className="text-xs font-medium text-blue-800/70">Projekcija (25g)</div>
                                                            <div className="mt-0.5 font-bold text-base sm:text-lg text-blue-900 font-mono" title="Ukupna energija preračunana kroz pad snage panela">
                                                                {rezultati.dvadesetGodinaProizvodnjaKwh.toLocaleString(undefined, {maximumFractionDigits: 0})} <span className="text-xs font-normal">kWh</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                    </div>
                </div>
            </TabsContent>

            <TabsContent value="4_hep" className="space-y-4 mt-0">
                <div className="flex items-start sm:items-center gap-3 bg-slate-50 border border-slate-200 p-4 rounded-xl text-slate-700 text-sm print:hidden shadow-sm">
                    <FileText className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5 sm:mt-0" />
                    <div>
                        <strong className="text-slate-900">Pregled obrazaca za HEP</strong> 
                        <span className="block sm:inline sm:ml-2">Obrasci su optimizirani za A4 ispis. Koristite gumb za ispis (Gore desno)</span>
                    </div>
                </div>
                
                <div className={"print:block print:p-0 print:bg-transparent bg-[#e5e7eb] py-8 sm:py-12 px-2 sm:px-8 rounded-xl border border-slate-300 shadow-inner overflow-x-auto max-h-[75vh] overflow-y-auto w-full"}>
                     <div id={undefined} className={"print:shadow-none print:m-0 mx-auto bg-white shadow-xl border border-slate-300 max-w-[800px]"}>
                         <HepObrasciPrint data={currentProjectData} mode={printMode !== 'ponuda' && printMode ? printMode : 'ees'} results={rezultati} odabraniPanel={odabraniPanel} odabraniInverter={odabraniInverter} />
                     </div>
                </div>
            </TabsContent>

        </div>
    </Tabs>
</div>
        </div>
    );
}

function kWpText(kwp: number) {
    return kwp.toFixed(1);
}
