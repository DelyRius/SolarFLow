import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Sun, Box, Battery, Euro, CheckCircle2, TrendingDown } from "lucide-react";

export function ProjectReportPrint({ data, rezultati, izracunTroskovnika, odabraniPanel, odabraniInverter }: any) {
    if (!data || !rezultati) return <div id="pdf-report-container" className="w-[210mm] bg-[#ffffff] text-[#000000] p-10 min-h-[297mm]"></div>;

    const today = new Date().toLocaleDateString('hr-HR');

    return (
        <div id="pdf-report-container" className="w-[210mm] bg-[#ffffff] text-[#000000] p-10 min-h-[297mm] font-sans mx-auto">
            {/* Header */}
            <div className="flex justify-between items-start border-b-2 border-[#0f172a] pb-6 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-[#0f172a]">Izvještaj Fotonaponske Elektrane</h1>
                    <p className="text-[#64748b] mt-1">Inženjerski i financijski elaborat za odobrenje projekta</p>
                </div>
                <div className="text-right">
                    <p className="text-lg font-semibold text-[#0f172a]">{data.lokacijaObjekta || "Objekt"}, {data.lokacijaMjesto || "Mjesto"}</p>
                    <p className="text-sm text-[#475569]">Investitor: {data.kupacIme || "Nepoznat"}</p>
                    <p className="text-sm text-[#64748b]">Datum izrade: {today}</p>
                </div>
            </div>

            {/* Main Stats Row */}
            <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="bg-[#f8fafc] p-4 border border-[#e2e8f0] rounded text-center">
                    <div className="text-[#64748b] text-[10px] uppercase tracking-wider font-semibold mb-1">Snaga Elektrane</div>
                    <div className="text-2xl font-bold text-[#0f172a]">{rezultati?.instaliranaSnagaDckWp?.toFixed(2) || "-"} kWp</div>
                </div>
                <div className="bg-[#f8fafc] p-4 border border-[#e2e8f0] rounded text-center">
                    <div className="text-[#64748b] text-[10px] uppercase tracking-wider font-semibold mb-1">Godišnja Proizvodnja</div>
                    <div className="text-2xl font-bold text-[#0f172a]">{rezultati?.godisnjaProizvodnjakWh ? Math.round(rezultati.godisnjaProizvodnjakWh) : "-"} kWh</div>
                </div>
                <div className="bg-[#f8fafc] p-4 border border-[#e2e8f0] rounded text-center">
                    <div className="text-[#64748b] text-[10px] uppercase tracking-wider font-semibold mb-1">Trenutna Potrošnja</div>
                    <div className="text-2xl font-bold text-[#0f172a]">{data.potrosnja || "-"} kWh</div>
                </div>
                <div className="bg-[#ecfdf5] p-4 border border-[#a7f3d0] rounded text-center">
                    <div className="text-[#047857] text-[10px] uppercase tracking-wider font-semibold mb-1">Povrat Investicije</div>
                    <div className="text-2xl font-bold text-[#064e3b]">
                        {izracunTroskovnika ? (izracunTroskovnika.ukupno / Math.max(1, (rezultati?.godisnjaUstedaEur || 1))).toFixed(1) : "-"} god.
                    </div>
                </div>
            </div>

            {/* Inženjerski podaci */}
            <div className="mb-8">
                <h3 className="text-lg font-bold text-[#0f172a] border-b border-[#e2e8f0] pb-2 mb-4">1. Tehnička Specifikacija</h3>
                <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-sm">
                    <div className="flex justify-between border-b border-[#f1f5f9] pb-1">
                        <span className="text-[#64748b]">Fotonaponski moduli</span>
                        <span className="font-semibold text-[#0f172a]">{odabraniPanel?.proizvodjac || "-"} {odabraniPanel?.model || "-"}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#f1f5f9] pb-1">
                        <span className="text-[#64748b]">Broj modula</span>
                        <span className="font-semibold text-[#0f172a]">{(data.brojPanela || 0) + (data.brojPanela2 || 0)} kom</span>
                    </div>
                    <div className="flex justify-between border-b border-[#f1f5f9] pb-1">
                        <span className="text-[#64748b]">Inverter</span>
                        <span className="font-semibold text-[#0f172a]">{odabraniInverter?.proizvodjac || "-"} {odabraniInverter?.model || "-"}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#f1f5f9] pb-1">
                        <span className="text-[#64748b]">Nazivna izlazna snaga AC</span>
                        <span className="font-semibold text-[#0f172a]">{odabraniInverter?.nazivna_snaga_kw?.toFixed(2) || "-"} kW</span>
                    </div>
                    <div className="flex justify-between border-b border-[#f1f5f9] pb-1">
                        <span className="text-[#64748b]">Očekivani Voc stringa na -10°C</span>
                        <span className="font-semibold text-[#0f172a]">{rezultati?.ekstremniVocNaponStringaMinus10Volt?.toFixed(1) || "-"} V</span>
                    </div>
                    <div className="flex justify-between border-b border-[#f1f5f9] pb-1">
                        <span className="text-[#64748b]">Isc (Struja kratkog spoja panela)</span>
                        <span className="font-semibold text-[#0f172a]">{odabraniPanel?.isc?.toFixed(2) || "-"} A</span>
                    </div>
                    <div className="flex justify-between border-b border-[#f1f5f9] pb-1">
                        <span className="text-[#64748b]">AC Struja / Osigurač</span>
                        <span className="font-semibold text-[#0f172a]">{rezultati?.acStrujaAmper?.toFixed(1) || "-"} A / {rezultati?.acOsiguracAmper || "-"}A</span>
                    </div>
                    <div className="flex justify-between border-b border-[#f1f5f9] pb-1">
                        <span className="text-[#64748b]">Pad napona DC dionice</span>
                        <span className="font-semibold text-[#0f172a]">{rezultati?.ocekivaniStrujniPadNaponaPostotak?.toFixed(2) || "-"} %</span>
                    </div>
                </div>
            </div>

            {/* Financijski Proračun */}
            <div className="mb-8">
                <h3 className="text-lg font-bold text-[#0f172a] border-b border-[#e2e8f0] pb-2 mb-4">2. Ekonomska Analiza</h3>
                <div className="grid grid-cols-2 gap-8 text-sm">
                    {izracunTroskovnika && (
                        <div className="bg-[#f8fafc] p-4 border border-[#e2e8f0] rounded">
                            <h4 className="font-semibold text-[#1e293b] mb-3 uppercase tracking-wider text-[10px]">Ukupna Investicija</h4>
                            <div className="flex justify-between mb-1"><span className="text-[#64748b]">Oprema i materijal</span><span>{izracunTroskovnika.materijal?.toFixed(2) || "-"} €</span></div>
                            <div className="flex justify-between mb-1"><span className="text-[#64748b]">Radovi nošenja i montiranja</span><span>{izracunTroskovnika.radovi?.toFixed(2) || "-"} €</span></div>
                            <div className="flex justify-between border-t border-[#cbd5e1] mt-2 pt-2 font-bold"><span className="text-[#0f172a]">Ukupno bez PDV</span><span className="text-[#0f172a]">{izracunTroskovnika.ukupnoBezPdv?.toFixed(2) || "-"} €</span></div>
                            <div className="flex justify-between mt-1"><span className="text-[#64748b]">PDV ({izracunTroskovnika.pdvIznos > 0 ? "25%" : "0%"})</span><span>{izracunTroskovnika.pdvIznos?.toFixed(2) || "-"} €</span></div>
                            <div className="flex justify-between border-t border-[#cbd5e1] mt-2 pt-2 font-bold text-lg"><span className="text-[#0f172a]">Ukupno za plaćanje</span><span className="text-[#4f46e5]">{izracunTroskovnika.ukupno?.toFixed(2) || "-"} €</span></div>
                        </div>
                    )}
                    
                    <div className="bg-[#ffffff] border border-[#e2e8f0] p-4 rounded bg-[#ecfdf5]">
                        <h4 className="font-semibold text-[#1e293b] mb-3 uppercase tracking-wider text-[10px]">Godišnja Ušteda</h4>
                        <div className="flex justify-between mb-1"><span className="text-[#64748b]">Procijenjena proizvodnja</span><span>{rezultati?.godisnjaProizvodnjakWh ? Math.round(rezultati.godisnjaProizvodnjakWh) : "-"} kWh</span></div>
                        <div className="flex justify-between mb-1"><span className="text-[#64748b]">Cijena El. Energije</span><span>{data.cijenaStruje || "-"} €/kWh</span></div>
                        <div className="flex justify-between border-t border-[#a7f3d0] mt-2 pt-2 font-bold text-lg"><span className="text-[#064e3b]">Godišnji Prinos</span><span className="text-[#047857]">~ {rezultati?.godisnjaUstedaEur ? Math.round(rezultati.godisnjaUstedaEur) : "-"} €</span></div>
                        <div className="flex items-center gap-2 mt-4 text-xs text-[#065f46] bg-[#d1fae5] p-2 rounded">
                            <TrendingDown className="w-4 h-4"/> 
                            <p>Tijekom životnog vijeka (25 god) štedite preko <b>{rezultati?.godisnjaUstedaEur ? Math.round(rezultati.godisnjaUstedaEur * 25) : "-"} €</b></p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Legal / Potpis */}
            <div className="mt-24 border-t border-[#cbd5e1] pt-8 grid grid-cols-2 gap-8 text-sm text-[#64748b]">
                <div>
                    <h5 className="font-semibold text-[#0f172a] mb-2">Napomena</h5>
                    <p>Ovaj izvještaj sadrži procjene. Stvarna proizvodnja energije i uštede mogu varirati ovisno o vremenskim uvjetima i specifičnim uvjetima instalacije.</p>
                </div>
                <div className="text-center pt-8">
                    <div className="border-b border-[#94a3b8] w-48 mx-auto mb-2"></div>
                    <p>Potpis projektanta / izvođača</p>
                </div>
            </div>

            {/* Page Break if needed */}
            <div className="break-after-page"></div>
        </div>
    );
}
