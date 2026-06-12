import { create } from 'zustand';

export interface KatalogPanel {
    id: string;
    proizvodjac: string;
    model: string;
    snaga_w: number;
    efikasnost_postotak: number;
    voc: number;
    isc: number;
    temp_koef_voc: number;
    cijena_komad: number;
}

export interface KatalogInverter {
    id: string;
    proizvodjac: string;
    model: string;
    nazivna_snaga_kw: number;
    max_dc_ulaz_kw: number;
    max_dc_napon_v: number;
    broj_mppt: number;
    max_struja_ks_a: number;
    broj_faza: number;
    cijena_komad: number;
    je_hibridni: boolean;
}

export interface KatalogBaterija {
    id: string;
    proizvodjac: string;
    model: string;
    kapacitet_kwh: number;
    max_snaga_praznjenja_kw: number;
    cijena_komad: number;
}

export interface LokacijaPodaci {
    naziv: string;
    godisnja_insolacija_kwh_m2: number;
}

interface PvStoreState {
    paneli: KatalogPanel[];
    inverteri: KatalogInverter[];
    baterije: KatalogBaterija[];
    lokacije: LokacijaPodaci[];
    loadKatalog: () => void;
}

const mockId = (n: string) => `mock-uuid-${n}`;

export const usePvStore = create<PvStoreState>((set) => ({
    paneli: [],
    inverteri: [],
    baterije: [],
    lokacije: [],
    
    loadKatalog: () => set({
        paneli: [
            // Trina Solar - Extended DB
            { id: mockId('p1'),  proizvodjac: 'Trina Solar',    model: 'Vertex S TSM-390DE09.05',       snaga_w: 390, efikasnost_postotak: 20.3, voc: 40.8,  isc: 12.14, temp_koef_voc: -0.25, cijena_komad: 95.00 },
            { id: mockId('p2'),  proizvodjac: 'Trina Solar',    model: 'Vertex S TSM-400DE09.08',       snaga_w: 400, efikasnost_postotak: 20.8, voc: 41.2,  isc: 12.28, temp_koef_voc: -0.25, cijena_komad: 98.00 },
            { id: mockId('p3'),  proizvodjac: 'Trina Solar',    model: 'Vertex S TSM-410DE09.08',       snaga_w: 410, efikasnost_postotak: 21.3, voc: 41.6,  isc: 12.40, temp_koef_voc: -0.25, cijena_komad: 100.00 },
            { id: mockId('p4'),  proizvodjac: 'Trina Solar',    model: 'Vertex S TSM-420DE09R.08',      snaga_w: 420, efikasnost_postotak: 21.0, voc: 49.7,  isc: 10.74, temp_koef_voc: -0.25, cijena_komad: 105.00 },
            { id: mockId('p5'),  proizvodjac: 'Trina Solar',    model: 'Vertex S TSM-425DE09R.08',      snaga_w: 425, efikasnost_postotak: 21.3, voc: 49.9,  isc: 10.77, temp_koef_voc: -0.25, cijena_komad: 108.00 },
            { id: mockId('p6'),  proizvodjac: 'Trina Solar',    model: 'Vertex S TSM-430DE09R.08',      snaga_w: 430, efikasnost_postotak: 21.5, voc: 50.1,  isc: 10.81, temp_koef_voc: -0.25, cijena_komad: 110.00 },
            { id: mockId('p7'),  proizvodjac: 'Trina Solar',    model: 'Vertex S TSM-435DE09R.08',      snaga_w: 435, efikasnost_postotak: 21.8, voc: 50.3,  isc: 10.84, temp_koef_voc: -0.25, cijena_komad: 115.00 },
            { id: mockId('p8'),  proizvodjac: 'Trina Solar',    model: 'Vertex S+ TSM-435NEG9R.28',     snaga_w: 435, efikasnost_postotak: 21.8, voc: 51.8,  isc: 10.64, temp_koef_voc: -0.24, cijena_komad: 120.00 },
            { id: mockId('p9'),  proizvodjac: 'Trina Solar',    model: 'Vertex S+ TSM-440NEG9R.28',     snaga_w: 440, efikasnost_postotak: 22.0, voc: 52.2,  isc: 10.67, temp_koef_voc: -0.24, cijena_komad: 125.00 },
            { id: mockId('p10'), proizvodjac: 'Trina Solar',    model: 'Vertex S+ TSM-445NEG9R.28',     snaga_w: 445, efikasnost_postotak: 22.3, voc: 52.4,  isc: 10.71, temp_koef_voc: -0.24, cijena_komad: 130.00 },
            { id: mockId('p11'), proizvodjac: 'Trina Solar',    model: 'Vertex S+ TSM-450NEG9R.28',     snaga_w: 450, efikasnost_postotak: 22.5, voc: 52.6,  isc: 10.82, temp_koef_voc: -0.24, cijena_komad: 135.00 },
            { id: mockId('p12'), proizvodjac: 'Trina Solar',    model: 'Vertex TSM-485DE18M(II)',       snaga_w: 485, efikasnost_postotak: 20.3, voc: 51.1,  isc: 12.07, temp_koef_voc: -0.25, cijena_komad: 135.00 },
            { id: mockId('p13'), proizvodjac: 'Trina Solar',    model: 'Vertex TSM-500DE18M(II)',       snaga_w: 500, efikasnost_postotak: 21.0, voc: 51.5,  isc: 12.27, temp_koef_voc: -0.25, cijena_komad: 140.00 },
            { id: mockId('p14'), proizvodjac: 'Trina Solar',    model: 'Vertex TSM-540DE19',            snaga_w: 540, efikasnost_postotak: 20.7, voc: 37.5,  isc: 18.30, temp_koef_voc: -0.25, cijena_komad: 145.00 },
            { id: mockId('p15'), proizvodjac: 'Trina Solar',    model: 'Vertex TSM-550DE19',            snaga_w: 550, efikasnost_postotak: 21.0, voc: 37.9,  isc: 18.52, temp_koef_voc: -0.25, cijena_komad: 150.00 },
            { id: mockId('p16'), proizvodjac: 'Trina Solar',    model: 'Vertex TSM-590DE20',            snaga_w: 590, efikasnost_postotak: 20.8, voc: 40.8,  isc: 18.35, temp_koef_voc: -0.25, cijena_komad: 160.00 },
            { id: mockId('p17'), proizvodjac: 'Trina Solar',    model: 'Vertex TSM-600DE20',            snaga_w: 600, efikasnost_postotak: 21.2, voc: 41.3,  isc: 18.58, temp_koef_voc: -0.25, cijena_komad: 165.00 },
            { id: mockId('p18'), proizvodjac: 'Trina Solar',    model: 'Vertex TSM-650DE21',            snaga_w: 650, efikasnost_postotak: 20.9, voc: 45.4,  isc: 18.28, temp_koef_voc: -0.25, cijena_komad: 175.00 },
            { id: mockId('p19'), proizvodjac: 'Trina Solar',    model: 'Vertex TSM-670DE21',            snaga_w: 670, efikasnost_postotak: 21.6, voc: 46.1,  isc: 18.62, temp_koef_voc: -0.25, cijena_komad: 185.00 },
            { id: mockId('p20'), proizvodjac: 'Trina Solar',    model: 'Vertex TSM-720DEG21C.20',       snaga_w: 720, efikasnost_postotak: 23.2, voc: 47.9,  isc: 19.34, temp_koef_voc: -0.24, cijena_komad: 210.00 },
            { id: mockId('p21'),  proizvodjac: 'Trina Solar',   model: 'Honey M TSM-330DE06M.08(II)',   snaga_w: 330, efikasnost_postotak: 19.4, voc: 40.6,  isc: 10.30, temp_koef_voc: -0.26, cijena_komad: 85.00 },
            { id: mockId('p22'),  proizvodjac: 'Trina Solar',   model: 'Honey M TSM-345DE06M.08(II)',   snaga_w: 345, efikasnost_postotak: 20.3, voc: 41.3,  isc: 10.53, temp_koef_voc: -0.26, cijena_komad: 88.00 },
            
            // Longi
            { id: mockId('p6'),  proizvodjac: 'Longi',          model: 'Hi-MO 4 370W',        snaga_w: 370, efikasnost_postotak: 20.3, voc: 40.9,  isc: 11.52, temp_koef_voc: -0.27, cijena_komad: 90.00 },
            { id: mockId('p7'),  proizvodjac: 'Longi',          model: 'Hi-MO 5 410W',        snaga_w: 410, efikasnost_postotak: 21.0, voc: 37.3,  isc: 13.88, temp_koef_voc: -0.27, cijena_komad: 100.00 },
            { id: mockId('p8'),  proizvodjac: 'Longi',          model: 'Hi-MO 6 430W',        snaga_w: 430, efikasnost_postotak: 21.5, voc: 38.3,  isc: 11.45, temp_koef_voc: -0.26, cijena_komad: 115.00 },
            { id: mockId('p9'),  proizvodjac: 'Longi',          model: 'Hi-MO 6 440W',        snaga_w: 440, efikasnost_postotak: 22.0, voc: 38.5,  isc: 11.53, temp_koef_voc: -0.26, cijena_komad: 122.00 },
            { id: mockId('p10'), proizvodjac: 'Longi',          model: 'Hi-MO 5 540W',        snaga_w: 540, efikasnost_postotak: 21.1, voc: 49.5,  isc: 13.85, temp_koef_voc: -0.27, cijena_komad: 140.00 },
            // Jinko Solar
            { id: mockId('p11'), proizvodjac: 'Jinko Solar',    model: 'Tiger Neo 430W',      snaga_w: 430, efikasnost_postotak: 21.5, voc: 34.0,  isc: 13.00, temp_koef_voc: -0.25, cijena_komad: 110.00 },
            { id: mockId('p12'), proizvodjac: 'Jinko Solar',    model: 'Tiger Neo 470W',      snaga_w: 470, efikasnost_postotak: 22.3, voc: 35.0,  isc: 13.55, temp_koef_voc: -0.25, cijena_komad: 135.00 },
            { id: mockId('p13'), proizvodjac: 'Jinko Solar',    model: 'Tiger Neo 480W',      snaga_w: 480, efikasnost_postotak: 22.8, voc: 35.2,  isc: 13.61, temp_koef_voc: -0.25, cijena_komad: 142.00 },
            { id: mockId('p14'), proizvodjac: 'Jinko Solar',    model: 'Tiger Pro 550W',      snaga_w: 550, efikasnost_postotak: 21.3, voc: 49.6,  isc: 14.03, temp_koef_voc: -0.25, cijena_komad: 150.00 },
            // Canadian Solar
            { id: mockId('p15'), proizvodjac: 'Canadian Solar', model: 'HiKu6 450W',          snaga_w: 450, efikasnost_postotak: 20.6, voc: 41.0,  isc: 13.90, temp_koef_voc: -0.26, cijena_komad: 110.00 },
            { id: mockId('p16'), proizvodjac: 'Canadian Solar', model: 'HiKu7 600W',          snaga_w: 600, efikasnost_postotak: 21.2, voc: 41.5,  isc: 18.52, temp_koef_voc: -0.26, cijena_komad: 165.00 },
            { id: mockId('p17'), proizvodjac: 'Canadian Solar', model: 'HiKu7 650W',          snaga_w: 650, efikasnost_postotak: 21.2, voc: 41.7,  isc: 18.66, temp_koef_voc: -0.26, cijena_komad: 185.00 },
            // SunPower (Maxeon)
            { id: mockId('p18'), proizvodjac: 'SunPower',       model: 'Maxeon 3 400W',       snaga_w: 400, efikasnost_postotak: 22.6, voc: 75.6,  isc: 6.58,  temp_koef_voc: -0.23, cijena_komad: 210.00 },
            { id: mockId('p19'), proizvodjac: 'SunPower',       model: 'Maxeon 6 440W',       snaga_w: 440, efikasnost_postotak: 22.8, voc: 53.6,  isc: 10.51, temp_koef_voc: -0.23, cijena_komad: 230.00 },
            { id: mockId('p20'), proizvodjac: 'SunPower',       model: 'Performance 6 415W',  snaga_w: 415, efikasnost_postotak: 21.1, voc: 36.1,  isc: 14.80, temp_koef_voc: -0.26, cijena_komad: 135.00 },
            // REC Solar
            { id: mockId('p21'), proizvodjac: 'REC Solar',      model: 'Alpha Pure 410W',     snaga_w: 410, efikasnost_postotak: 22.0, voc: 48.9,  isc: 10.60, temp_koef_voc: -0.24, cijena_komad: 180.00 },
            { id: mockId('p22'), proizvodjac: 'REC Solar',      model: 'Alpha Pure-R 430W',   snaga_w: 430, efikasnost_postotak: 22.3, voc: 50.5,  isc: 10.74, temp_koef_voc: -0.24, cijena_komad: 195.00 },
            // Meyer Burger
            { id: mockId('p23'), proizvodjac: 'Meyer Burger',   model: 'Black 390W',          snaga_w: 390, efikasnost_postotak: 21.2, voc: 44.5,  isc: 10.90, temp_koef_voc: -0.23, cijena_komad: 195.00 },
            { id: mockId('p24'), proizvodjac: 'Meyer Burger',   model: 'Glass 390W',          snaga_w: 390, efikasnost_postotak: 21.2, voc: 44.5,  isc: 10.90, temp_koef_voc: -0.23, cijena_komad: 215.00 },
        ],
        inverteri: [
            // Huawei (Residential & Commercial) - Extended
            { id: mockId('i1'),  proizvodjac: 'Huawei',   model: 'SUN2000-2KTL-L1',       nazivna_snaga_kw: 2.0,  max_dc_ulaz_kw: 3.0,  max_dc_napon_v: 600,  broj_mppt: 2, max_struja_ks_a: 18.0, broj_faza: 1, cijena_komad: 550.00, je_hibridni: true },
            { id: mockId('i2'),  proizvodjac: 'Huawei',   model: 'SUN2000-3KTL-L1',       nazivna_snaga_kw: 3.0,  max_dc_ulaz_kw: 4.5,  max_dc_napon_v: 600,  broj_mppt: 2, max_struja_ks_a: 18.0, broj_faza: 1, cijena_komad: 650.00, je_hibridni: true },
            { id: mockId('i3'),  proizvodjac: 'Huawei',   model: 'SUN2000-3.68KTL-L1',    nazivna_snaga_kw: 3.68, max_dc_ulaz_kw: 5.5,  max_dc_napon_v: 600,  broj_mppt: 2, max_struja_ks_a: 18.0, broj_faza: 1, cijena_komad: 700.00, je_hibridni: true },
            { id: mockId('i4'),  proizvodjac: 'Huawei',   model: 'SUN2000-4KTL-L1',       nazivna_snaga_kw: 4.0,  max_dc_ulaz_kw: 6.0,  max_dc_napon_v: 600,  broj_mppt: 2, max_struja_ks_a: 18.0, broj_faza: 1, cijena_komad: 750.00, je_hibridni: true },
            { id: mockId('i5'),  proizvodjac: 'Huawei',   model: 'SUN2000-4.6KTL-L1',     nazivna_snaga_kw: 4.6,  max_dc_ulaz_kw: 6.9,  max_dc_napon_v: 600,  broj_mppt: 2, max_struja_ks_a: 18.0, broj_faza: 1, cijena_komad: 800.00, je_hibridni: true },
            { id: mockId('i6'),  proizvodjac: 'Huawei',   model: 'SUN2000-5KTL-L1',       nazivna_snaga_kw: 5.0,  max_dc_ulaz_kw: 7.5,  max_dc_napon_v: 600,  broj_mppt: 2, max_struja_ks_a: 18.0, broj_faza: 1, cijena_komad: 850.00, je_hibridni: true },
            { id: mockId('i7'),  proizvodjac: 'Huawei',   model: 'SUN2000-6KTL-L1',       nazivna_snaga_kw: 6.0,  max_dc_ulaz_kw: 9.0,  max_dc_napon_v: 600,  broj_mppt: 2, max_struja_ks_a: 18.0, broj_faza: 1, cijena_komad: 900.00, je_hibridni: true },
            { id: mockId('i8'),  proizvodjac: 'Huawei',   model: 'SUN2000-3KTL-M1',       nazivna_snaga_kw: 3.0,  max_dc_ulaz_kw: 4.5,  max_dc_napon_v: 1100, broj_mppt: 2, max_struja_ks_a: 22.0, broj_faza: 3, cijena_komad: 950.00, je_hibridni: true },
            { id: mockId('i9'),  proizvodjac: 'Huawei',   model: 'SUN2000-4KTL-M1',       nazivna_snaga_kw: 4.0,  max_dc_ulaz_kw: 6.0,  max_dc_napon_v: 1100, broj_mppt: 2, max_struja_ks_a: 22.0, broj_faza: 3, cijena_komad: 1000.00, je_hibridni: true },
            { id: mockId('i10'), proizvodjac: 'Huawei',   model: 'SUN2000-5KTL-M1',       nazivna_snaga_kw: 5.0,  max_dc_ulaz_kw: 7.5,  max_dc_napon_v: 1100, broj_mppt: 2, max_struja_ks_a: 22.0, broj_faza: 3, cijena_komad: 1050.00, je_hibridni: true },
            { id: mockId('i11'), proizvodjac: 'Huawei',   model: 'SUN2000-6KTL-M1',       nazivna_snaga_kw: 6.0,  max_dc_ulaz_kw: 9.0,  max_dc_napon_v: 1100, broj_mppt: 2, max_struja_ks_a: 22.0, broj_faza: 3, cijena_komad: 1100.00, je_hibridni: true },
            { id: mockId('i12'), proizvodjac: 'Huawei',   model: 'SUN2000-8KTL-M1',       nazivna_snaga_kw: 8.0,  max_dc_ulaz_kw: 12.0, max_dc_napon_v: 1100, broj_mppt: 2, max_struja_ks_a: 22.0, broj_faza: 3, cijena_komad: 1250.00, je_hibridni: true },
            { id: mockId('i13'), proizvodjac: 'Huawei',   model: 'SUN2000-10KTL-M1',      nazivna_snaga_kw: 10.0, max_dc_ulaz_kw: 15.0, max_dc_napon_v: 1100, broj_mppt: 2, max_struja_ks_a: 22.0, broj_faza: 3, cijena_komad: 1450.00, je_hibridni: true },
            { id: mockId('i14'), proizvodjac: 'Huawei',   model: 'SUN2000-12KTL-M2',      nazivna_snaga_kw: 12.0, max_dc_ulaz_kw: 18.0, max_dc_napon_v: 1080, broj_mppt: 2, max_struja_ks_a: 30.0, broj_faza: 3, cijena_komad: 1650.00, je_hibridni: false },
            { id: mockId('i15'), proizvodjac: 'Huawei',   model: 'SUN2000-15KTL-M2',      nazivna_snaga_kw: 15.0, max_dc_ulaz_kw: 22.5, max_dc_napon_v: 1080, broj_mppt: 2, max_struja_ks_a: 30.0, broj_faza: 3, cijena_komad: 1800.00, je_hibridni: false },
            { id: mockId('i16'), proizvodjac: 'Huawei',   model: 'SUN2000-17KTL-M2',      nazivna_snaga_kw: 17.0, max_dc_ulaz_kw: 25.5, max_dc_napon_v: 1080, broj_mppt: 2, max_struja_ks_a: 30.0, broj_faza: 3, cijena_komad: 1950.00, je_hibridni: false },
            { id: mockId('i17'), proizvodjac: 'Huawei',   model: 'SUN2000-20KTL-M2',      nazivna_snaga_kw: 20.0, max_dc_ulaz_kw: 30.0, max_dc_napon_v: 1080, broj_mppt: 2, max_struja_ks_a: 30.0, broj_faza: 3, cijena_komad: 2100.00, je_hibridni: false },
            { id: mockId('i18'), proizvodjac: 'Huawei',   model: 'SUN2000-29.9KTL-M3',    nazivna_snaga_kw: 29.9, max_dc_ulaz_kw: 44.8, max_dc_napon_v: 1100, broj_mppt: 4, max_struja_ks_a: 40.0, broj_faza: 3, cijena_komad: 2750.00, je_hibridni: false },
            { id: mockId('i19'), proizvodjac: 'Huawei',   model: 'SUN2000-30KTL-M3',      nazivna_snaga_kw: 30.0, max_dc_ulaz_kw: 45.0, max_dc_napon_v: 1100, broj_mppt: 4, max_struja_ks_a: 40.0, broj_faza: 3, cijena_komad: 2800.00, je_hibridni: false },
            { id: mockId('i20'), proizvodjac: 'Huawei',   model: 'SUN2000-36KTL-M3',      nazivna_snaga_kw: 36.0, max_dc_ulaz_kw: 54.0, max_dc_napon_v: 1100, broj_mppt: 4, max_struja_ks_a: 40.0, broj_faza: 3, cijena_komad: 2950.00, je_hibridni: false },
            { id: mockId('i21'), proizvodjac: 'Huawei',   model: 'SUN2000-40KTL-M3',      nazivna_snaga_kw: 40.0, max_dc_ulaz_kw: 60.0, max_dc_napon_v: 1100, broj_mppt: 4, max_struja_ks_a: 40.0, broj_faza: 3, cijena_komad: 3100.00, je_hibridni: false },
            { id: mockId('i22'), proizvodjac: 'Huawei',   model: 'SUN2000-50KTL-M3',      nazivna_snaga_kw: 50.0, max_dc_ulaz_kw: 75.0, max_dc_napon_v: 1100, broj_mppt: 4, max_struja_ks_a: 40.0, broj_faza: 3, cijena_komad: 3400.00, je_hibridni: false },
            { id: mockId('i23'), proizvodjac: 'Huawei',   model: 'SUN2000-100KTL-M2',     nazivna_snaga_kw: 100.0,max_dc_ulaz_kw: 150.0,max_dc_napon_v: 1100, broj_mppt: 10,max_struja_ks_a: 40.0, broj_faza: 3, cijena_komad: 5800.00, je_hibridni: false },
            { id: mockId('i24'), proizvodjac: 'Huawei',   model: 'SUN2000-115KTL-M2',     nazivna_snaga_kw: 115.0,max_dc_ulaz_kw: 172.5,max_dc_napon_v: 1100, broj_mppt: 10,max_struja_ks_a: 40.0, broj_faza: 3, cijena_komad: 6200.00, je_hibridni: false },
            // Fronius
            { id: mockId('i7'),  proizvodjac: 'Fronius',  model: 'Primo 3.6-1',       nazivna_snaga_kw: 3.6,  max_dc_ulaz_kw: 5.5,  max_dc_napon_v: 1000, broj_mppt: 2, max_struja_ks_a: 24.0, broj_faza: 1, cijena_komad: 950.00, je_hibridni: false },
            { id: mockId('i8'),  proizvodjac: 'Fronius',  model: 'Primo 5.0-1',       nazivna_snaga_kw: 5.0,  max_dc_ulaz_kw: 7.5,  max_dc_napon_v: 1000, broj_mppt: 2, max_struja_ks_a: 24.0, broj_faza: 1, cijena_komad: 1150.00, je_hibridni: false },
            { id: mockId('i9'),  proizvodjac: 'Fronius',  model: 'Symo Gen24 6.0 Plus',nazivna_snaga_kw: 6.0,  max_dc_ulaz_kw: 9.0,  max_dc_napon_v: 1000, broj_mppt: 2, max_struja_ks_a: 32.0, broj_faza: 3, cijena_komad: 1850.00, je_hibridni: true },
            { id: mockId('i10'), proizvodjac: 'Fronius',  model: 'Symo Gen24 10.0 Plus',nazivna_snaga_kw: 10.0, max_dc_ulaz_kw: 15.0, max_dc_napon_v: 1000, broj_mppt: 2, max_struja_ks_a: 32.0, broj_faza: 3, cijena_komad: 2200.00, je_hibridni: true },
            { id: mockId('i11'), proizvodjac: 'Fronius',  model: 'Tauro 50-3-D',      nazivna_snaga_kw: 50.0, max_dc_ulaz_kw: 75.0, max_dc_napon_v: 1000, broj_mppt: 3, max_struja_ks_a: 60.0, broj_faza: 3, cijena_komad: 4800.00, je_hibridni: false },
            // SMA
            { id: mockId('i12'), proizvodjac: 'SMA',      model: 'Sunny Boy 3.6',     nazivna_snaga_kw: 3.6,  max_dc_ulaz_kw: 5.5,  max_dc_napon_v: 600,  broj_mppt: 2, max_struja_ks_a: 18.0, broj_faza: 1, cijena_komad: 950.00, je_hibridni: false },
            { id: mockId('i13'), proizvodjac: 'SMA',      model: 'Sunny Boy 5.0',     nazivna_snaga_kw: 5.0,  max_dc_ulaz_kw: 7.5,  max_dc_napon_v: 600,  broj_mppt: 2, max_struja_ks_a: 18.0, broj_faza: 1, cijena_komad: 1100.00, je_hibridni: false },
            { id: mockId('i14'), proizvodjac: 'SMA',      model: 'Sunny Tripower 8.0',nazivna_snaga_kw: 8.0,  max_dc_ulaz_kw: 12.0, max_dc_napon_v: 1000, broj_mppt: 2, max_struja_ks_a: 20.0, broj_faza: 3, cijena_komad: 1650.00, je_hibridni: false },
            { id: mockId('i15'), proizvodjac: 'SMA',      model: 'Sunny Tripower 10.0',nazivna_snaga_kw: 10.0, max_dc_ulaz_kw: 15.0, max_dc_napon_v: 1000, broj_mppt: 2, max_struja_ks_a: 20.0, broj_faza: 3, cijena_komad: 1850.00, je_hibridni: false },
            { id: mockId('i16'), proizvodjac: 'SMA',      model: 'Sunny Tripower X 20',nazivna_snaga_kw: 20.0, max_dc_ulaz_kw: 30.0, max_dc_napon_v: 1000, broj_mppt: 3, max_struja_ks_a: 35.0, broj_faza: 3, cijena_komad: 2600.00, je_hibridni: false },
            // SolarEdge - Extended
            { id: mockId('i30'), proizvodjac: 'SolarEdge',model: 'SE2200H',           nazivna_snaga_kw: 2.2,  max_dc_ulaz_kw: 3.4,  max_dc_napon_v: 480,  broj_mppt: 1, max_struja_ks_a: 14.5, broj_faza: 1, cijena_komad: 850.00, je_hibridni: false },
            { id: mockId('i31'), proizvodjac: 'SolarEdge',model: 'SE3000H',           nazivna_snaga_kw: 3.0,  max_dc_ulaz_kw: 4.65, max_dc_napon_v: 480,  broj_mppt: 1, max_struja_ks_a: 14.5, broj_faza: 1, cijena_komad: 950.00, je_hibridni: false },
            { id: mockId('i32'), proizvodjac: 'SolarEdge',model: 'SE3680H',           nazivna_snaga_kw: 3.68, max_dc_ulaz_kw: 5.7,  max_dc_napon_v: 480,  broj_mppt: 1, max_struja_ks_a: 14.5, broj_faza: 1, cijena_komad: 1000.00, je_hibridni: false },
            { id: mockId('i33'), proizvodjac: 'SolarEdge',model: 'SE4000H',           nazivna_snaga_kw: 4.0,  max_dc_ulaz_kw: 6.2,  max_dc_napon_v: 480,  broj_mppt: 1, max_struja_ks_a: 14.5, broj_faza: 1, cijena_komad: 1050.00, je_hibridni: false },
            { id: mockId('i34'), proizvodjac: 'SolarEdge',model: 'SE5000H',           nazivna_snaga_kw: 5.0,  max_dc_ulaz_kw: 7.75, max_dc_napon_v: 480,  broj_mppt: 1, max_struja_ks_a: 14.5, broj_faza: 1, cijena_komad: 1100.00, je_hibridni: false },
            { id: mockId('i35'), proizvodjac: 'SolarEdge',model: 'SE6000H',           nazivna_snaga_kw: 6.0,  max_dc_ulaz_kw: 9.3,  max_dc_napon_v: 480,  broj_mppt: 1, max_struja_ks_a: 16.5, broj_faza: 1, cijena_komad: 1200.00, je_hibridni: false },
            { id: mockId('i36'), proizvodjac: 'SolarEdge',model: 'SE5K',              nazivna_snaga_kw: 5.0,  max_dc_ulaz_kw: 6.75, max_dc_napon_v: 900,  broj_mppt: 1, max_struja_ks_a: 16.5, broj_faza: 3, cijena_komad: 1250.00, je_hibridni: false },
            { id: mockId('i37'), proizvodjac: 'SolarEdge',model: 'SE7K',              nazivna_snaga_kw: 7.0,  max_dc_ulaz_kw: 9.45, max_dc_napon_v: 900,  broj_mppt: 1, max_struja_ks_a: 16.5, broj_faza: 3, cijena_komad: 1300.00, je_hibridni: false },
            { id: mockId('i38'), proizvodjac: 'SolarEdge',model: 'SE8K',              nazivna_snaga_kw: 8.0,  max_dc_ulaz_kw: 10.8, max_dc_napon_v: 900,  broj_mppt: 1, max_struja_ks_a: 16.5, broj_faza: 3, cijena_komad: 1350.00, je_hibridni: false },
            { id: mockId('i39'), proizvodjac: 'SolarEdge',model: 'SE10K',             nazivna_snaga_kw: 10.0, max_dc_ulaz_kw: 13.5, max_dc_napon_v: 900,  broj_mppt: 1, max_struja_ks_a: 16.5, broj_faza: 3, cijena_komad: 1400.00, je_hibridni: false },
            { id: mockId('i40'), proizvodjac: 'SolarEdge',model: 'SE15K',             nazivna_snaga_kw: 15.0, max_dc_ulaz_kw: 20.25,max_dc_napon_v: 900,  broj_mppt: 1, max_struja_ks_a: 22.0, broj_faza: 3, cijena_komad: 1750.00, je_hibridni: false },
            { id: mockId('i41'), proizvodjac: 'SolarEdge',model: 'SE17K',             nazivna_snaga_kw: 17.0, max_dc_ulaz_kw: 23.0, max_dc_napon_v: 900,  broj_mppt: 1, max_struja_ks_a: 26.0, broj_faza: 3, cijena_komad: 1950.00, je_hibridni: false },
            { id: mockId('i42'), proizvodjac: 'SolarEdge',model: 'SE25K',             nazivna_snaga_kw: 25.0, max_dc_ulaz_kw: 33.75,max_dc_napon_v: 1000, broj_mppt: 1, max_struja_ks_a: 38.0, broj_faza: 3, cijena_komad: 2200.00, je_hibridni: false },
            // Sungrow - Extended
            { id: mockId('i43'), proizvodjac: 'Sungrow',  model: 'SG2.0RS',           nazivna_snaga_kw: 2.0,  max_dc_ulaz_kw: 3.0,  max_dc_napon_v: 600,  broj_mppt: 1, max_struja_ks_a: 20.0, broj_faza: 1, cijena_komad: 500.00, je_hibridni: false },
            { id: mockId('i44'), proizvodjac: 'Sungrow',  model: 'SG3.0RS',           nazivna_snaga_kw: 3.0,  max_dc_ulaz_kw: 4.5,  max_dc_napon_v: 600,  broj_mppt: 1, max_struja_ks_a: 20.0, broj_faza: 1, cijena_komad: 580.00, je_hibridni: false },
            { id: mockId('i45'), proizvodjac: 'Sungrow',  model: 'SG4.0RS',           nazivna_snaga_kw: 4.0,  max_dc_ulaz_kw: 6.0,  max_dc_napon_v: 600,  broj_mppt: 2, max_struja_ks_a: 20.0, broj_faza: 1, cijena_komad: 650.00, je_hibridni: false },
            { id: mockId('i46'), proizvodjac: 'Sungrow',  model: 'SG5.0RS',           nazivna_snaga_kw: 5.0,  max_dc_ulaz_kw: 7.5,  max_dc_napon_v: 600,  broj_mppt: 2, max_struja_ks_a: 20.0, broj_faza: 1, cijena_komad: 850.00, je_hibridni: false },
            { id: mockId('i47'), proizvodjac: 'Sungrow',  model: 'SG6.0RS',           nazivna_snaga_kw: 6.0,  max_dc_ulaz_kw: 9.0,  max_dc_napon_v: 600,  broj_mppt: 2, max_struja_ks_a: 20.0, broj_faza: 1, cijena_komad: 950.00, je_hibridni: false },
            { id: mockId('i48'), proizvodjac: 'Sungrow',  model: 'SG5.0RT',           nazivna_snaga_kw: 5.0,  max_dc_ulaz_kw: 7.5,  max_dc_napon_v: 1100, broj_mppt: 2, max_struja_ks_a: 25.0, broj_faza: 3, cijena_komad: 1000.00, je_hibridni: false },
            { id: mockId('i49'), proizvodjac: 'Sungrow',  model: 'SG7.0RT',           nazivna_snaga_kw: 7.0,  max_dc_ulaz_kw: 10.5, max_dc_napon_v: 1100, broj_mppt: 2, max_struja_ks_a: 25.0, broj_faza: 3, cijena_komad: 1150.00, je_hibridni: false },
            { id: mockId('i50'), proizvodjac: 'Sungrow',  model: 'SG10RT',            nazivna_snaga_kw: 10.0, max_dc_ulaz_kw: 15.0, max_dc_napon_v: 1100, broj_mppt: 2, max_struja_ks_a: 25.0, broj_faza: 3, cijena_komad: 1300.00, je_hibridni: false },
            { id: mockId('i51'), proizvodjac: 'Sungrow',  model: 'SG15RT',            nazivna_snaga_kw: 15.0, max_dc_ulaz_kw: 22.5, max_dc_napon_v: 1100, broj_mppt: 2, max_struja_ks_a: 30.0, broj_faza: 3, cijena_komad: 1550.00, je_hibridni: false },
            { id: mockId('i52'), proizvodjac: 'Sungrow',  model: 'SG20RT',            nazivna_snaga_kw: 20.0, max_dc_ulaz_kw: 30.0, max_dc_napon_v: 1100, broj_mppt: 2, max_struja_ks_a: 30.0, broj_faza: 3, cijena_komad: 1850.00, je_hibridni: false },
        ],
        baterije: [
            // Huawei
            { id: mockId('b1'), proizvodjac: 'Huawei', model: 'LUNA2000-5-E0 (5kWh)', kapacitet_kwh: 5.0, max_snaga_praznjenja_kw: 2.5, cijena_komad: 2500.00 },
            { id: mockId('b2'), proizvodjac: 'Huawei', model: 'LUNA2000-10-E0 (10kWh)', kapacitet_kwh: 10.0, max_snaga_praznjenja_kw: 5.0, cijena_komad: 4600.00 },
            { id: mockId('b3'), proizvodjac: 'Huawei', model: 'LUNA2000-15-E0 (15kWh)', kapacitet_kwh: 15.0, max_snaga_praznjenja_kw: 5.0, cijena_komad: 6500.00 },
            // BYD
            { id: mockId('b4'), proizvodjac: 'BYD', model: 'Battery-Box Premium HVS 5.1', kapacitet_kwh: 5.12, max_snaga_praznjenja_kw: 5.12, cijena_komad: 2800.00 },
            { id: mockId('b5'), proizvodjac: 'BYD', model: 'Battery-Box Premium HVS 7.7', kapacitet_kwh: 7.68, max_snaga_praznjenja_kw: 7.68, cijena_komad: 3800.00 },
            { id: mockId('b6'), proizvodjac: 'BYD', model: 'Battery-Box Premium HVS 10.2', kapacitet_kwh: 10.24, max_snaga_praznjenja_kw: 10.24, cijena_komad: 4900.00 },
            { id: mockId('b9'), proizvodjac: 'BYD', model: 'Battery-Box Premium HVM 11.0', kapacitet_kwh: 11.04, max_snaga_praznjenja_kw: 9.0, cijena_komad: 5300.00 },
            { id: mockId('b10'), proizvodjac: 'BYD', model: 'Battery-Box Premium HVM 22.1', kapacitet_kwh: 22.08, max_snaga_praznjenja_kw: 15.0, cijena_komad: 9800.00 },
            // LG Chem
            { id: mockId('b7'), proizvodjac: 'LG Chem', model: 'RESU10H Prime (9.6kWh)', kapacitet_kwh: 9.6, max_snaga_praznjenja_kw: 5.0, cijena_komad: 4500.00 },
            { id: mockId('b8'), proizvodjac: 'LG Chem', model: 'RESU16H Prime (16kWh)', kapacitet_kwh: 16.0, max_snaga_praznjenja_kw: 7.0, cijena_komad: 6800.00 },
            // Pylontech
            { id: mockId('b11'), proizvodjac: 'Pylontech', model: 'US2000C (2.4kWh)', kapacitet_kwh: 2.4, max_snaga_praznjenja_kw: 1.2, cijena_komad: 1100.00 },
            { id: mockId('b12'), proizvodjac: 'Pylontech', model: 'US3000C (3.5kWh)', kapacitet_kwh: 3.55, max_snaga_praznjenja_kw: 1.77, cijena_komad: 1500.00 },
            { id: mockId('b13'), proizvodjac: 'Pylontech', model: 'Force H2 (7.1kWh)', kapacitet_kwh: 7.1, max_snaga_praznjenja_kw: 3.5, cijena_komad: 3600.00 },
            // Sungrow
            { id: mockId('b14'), proizvodjac: 'Sungrow', model: 'SBR096 (9.6kWh)', kapacitet_kwh: 9.6, max_snaga_praznjenja_kw: 5.76, cijena_komad: 5100.00 },
            { id: mockId('b15'), proizvodjac: 'Sungrow', model: 'SBR128 (12.8kWh)', kapacitet_kwh: 12.8, max_snaga_praznjenja_kw: 7.68, cijena_komad: 6500.00 },
        ],
        lokacije: [
            { naziv: 'Parg / Gorski kotar (1991-2010)', godisnja_insolacija_kwh_m2: 1200 },
            { naziv: 'Zagreb / Maksimir (1991-2010)', godisnja_insolacija_kwh_m2: 1250 },
            { naziv: 'Osijek / Čepin (1991-2010)', godisnja_insolacija_kwh_m2: 1280 },
            { naziv: 'Slavonski Brod (1991-2010)', godisnja_insolacija_kwh_m2: 1290 },
            { naziv: 'Sisak (1991-2010)', godisnja_insolacija_kwh_m2: 1270 },
            { naziv: 'Karlovac (1991-2010)', godisnja_insolacija_kwh_m2: 1240 },
            { naziv: 'Gospić (1991-2010)', godisnja_insolacija_kwh_m2: 1380 },
            { naziv: 'Pazin (1991-2010)', godisnja_insolacija_kwh_m2: 1350 },
            { naziv: 'Rijeka / Omišalj (1991-2010)', godisnja_insolacija_kwh_m2: 1450 },
            { naziv: 'Pula (1991-2010)', godisnja_insolacija_kwh_m2: 1500 },
            { naziv: 'Zadar (1991-2010)', godisnja_insolacija_kwh_m2: 1550 },
            { naziv: 'Šibenik (1991-2010)', godisnja_insolacija_kwh_m2: 1680 },
            { naziv: 'Split / Marjan (1991-2010)', godisnja_insolacija_kwh_m2: 1720 },
            { naziv: 'Hvar (1991-2010)', godisnja_insolacija_kwh_m2: 1850 },
            { naziv: 'Komiža (1991-2010)', godisnja_insolacija_kwh_m2: 1780 },
            { naziv: 'Dubrovnik / Gorica (1991-2010)', godisnja_insolacija_kwh_m2: 1800 },
            { naziv: 'Custom (Ručni unos)', godisnja_insolacija_kwh_m2: 1350 },
        ]
    })
}));
