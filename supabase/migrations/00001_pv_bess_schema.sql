-- Kreiranje ekstenzije za generiranje UUID-a
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tablica 1: Katalog PV Panela
CREATE TABLE public.katalog_pv_paneli (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    proizvodjac TEXT NOT NULL,
    model TEXT NOT NULL,
    snaga_w NUMERIC NOT NULL,
    efikasnost_postotak NUMERIC NOT NULL,
    voc NUMERIC NOT NULL,
    isc NUMERIC NOT NULL,
    cijena_komad NUMERIC NOT NULL
);

-- Tablica 2: Katalog Invertera
CREATE TABLE public.katalog_inverteri (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    proizvodjac TEXT NOT NULL,
    model TEXT NOT NULL,
    nazivna_snaga_kw NUMERIC NOT NULL,
    max_dc_ulaz_kw NUMERIC NOT NULL,
    broj_mppt INTEGER NOT NULL,
    max_struja_ks_a NUMERIC NOT NULL,
    broj_faza INTEGER NOT NULL DEFAULT 3, -- Nužno za provjeru asimetrije faza (HRN HD 60364)
    cijena_komad NUMERIC NOT NULL
);

-- Tablica 3: Katalog Baterija
CREATE TABLE public.katalog_baterije (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    proizvodjac TEXT NOT NULL,
    model TEXT NOT NULL,
    kapacitet_kwh NUMERIC NOT NULL,
    max_snaga_praznjenja_kw NUMERIC NOT NULL,
    cijena_komad NUMERIC NOT NULL
);

-- Tablica 4: PV Projekti (vezano uz auth.uid)
CREATE TABLE public.pv_projekti (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    naziv_projekta TEXT NOT NULL,
    lokacija TEXT NOT NULL,
    godisnja_potrosnja_kwh NUMERIC NOT NULL,
    cijena_struje_kwh NUMERIC NOT NULL,
    odabrani_panel_id UUID NOT NULL REFERENCES public.katalog_pv_paneli(id),
    broj_panela INTEGER NOT NULL,
    odabrani_inverter_id UUID NOT NULL REFERENCES public.katalog_inverteri(id),
    odabrana_baterija_id UUID REFERENCES public.katalog_baterije(id),
    nagib_krova NUMERIC NOT NULL,
    orijentacija TEXT NOT NULL,
    azimut NUMERIC NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- ==============================================
-- ROW LEVEL SECURITY (RLS) KONFIGURACIJA
-- ==============================================

ALTER TABLE public.katalog_pv_paneli ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.katalog_inverteri ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.katalog_baterije ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pv_projekti ENABLE ROW LEVEL SECURITY;

-- Kataloška oprema je vidljiva svim autentificiranim korisnicima
CREATE POLICY "Katalog panela čitanje" ON public.katalog_pv_paneli FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Katalog invertera čitanje" ON public.katalog_inverteri FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Katalog baterija čitanje" ON public.katalog_baterije FOR SELECT USING (auth.role() = 'authenticated');

-- PV Projekti su strogo izolirani po korisničkom ID-u (tenant izolacija)
CREATE POLICY "Projekti_Select" ON public.pv_projekti FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Projekti_Insert" ON public.pv_projekti FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Projekti_Update" ON public.pv_projekti FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Projekti_Delete" ON public.pv_projekti FOR DELETE USING (auth.uid() = user_id);

-- ==============================================
-- SEED PODACI (Za početno UI testiranje)
-- ==============================================

INSERT INTO public.katalog_pv_paneli (proizvodjac, model, snaga_w, efikasnost_postotak, voc, isc, cijena_komad) VALUES
('Trina Solar', 'Vertex S+ 440W', 440, 22.0, 52.2, 10.67, 120.00),
('Jinko Solar', 'Tiger Neo 470W', 470, 22.3, 35.0, 13.55, 140.00),
('Longi', 'Hi-MO 6 430W', 430, 21.5, 38.3, 11.45, 115.00);

INSERT INTO public.katalog_inverteri (proizvodjac, model, nazivna_snaga_kw, max_dc_ulaz_kw, broj_mppt, max_struja_ks_a, broj_faza, cijena_komad) VALUES
('Huawei', 'SUN2000-5KTL-M1', 5.0, 7.5, 2, 15.0, 3, 1100.00),
('Huawei', 'SUN2000-10KTL-M1', 10.0, 15.0, 2, 15.0, 3, 1500.00),
('Fronius', 'Primo 3.6-1', 3.6, 5.5, 2, 18.0, 1, 950.00);

INSERT INTO public.katalog_baterije (proizvodjac, model, kapacitet_kwh, max_snaga_praznjenja_kw, cijena_komad) VALUES
('Huawei', 'LUNA2000-5-E0', 5.0, 2.5, 2500.00),
('BYD', 'Battery-Box Premium HVS 7.7', 7.68, 7.68, 3800.00);
