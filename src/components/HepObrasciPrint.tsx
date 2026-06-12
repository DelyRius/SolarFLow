import React from 'react';

export function HepObrasciPrint({ data, mode, results, odabraniPanel, odabraniInverter }: any) {
    if (!data || !results) return null;

    const totalKw = results.instaliranaSnagaDckWp || 0;
    
    // Helper to render lines with values
    const FormField = ({ label, value, widthClass = "flex-1" }: any) => (
        <div className={`flex items-end ${widthClass}`}>
            <span className="shrink-0 mr-2">{label}</span>
            <span className="flex-1 border-b border-black text-center font-bold leading-tight pb-0.5">{value || "\u00A0"}</span>
        </div>
    );

    // Zahtjev za provjeru mogućnosti priključenja
    if (mode === "provjera") {
        return (
            <div className="font-sans text-[13px] leading-relaxed max-w-[800px] mx-auto text-black bg-white px-2 py-4" style={{pageBreakAfter: 'always'}}>
                
                <div className="flex justify-between items-start mb-6 text-[11px]">
                    <div className="font-bold text-red-600 text-3xl tracking-tighter flex items-center">
                        <span className="font-black">И</span>HEP <span className="text-[9px] font-normal text-blue-900 ml-2 leading-none">OPERATOR<br/>DISTRIBUCIJSKOG<br/>SUSTAVA d.o.o.</span>
                    </div>
                    <div className="text-right">
                        Obrazac PM-1.6.1. - Zahtjev za provjeru mogućnosti priključenja proizvodnog<br/>postrojenja na instalaciju postojećeg krajnjeg kupca
                    </div>
                </div>

                <div className="mb-4">
                    <i>Na temelju Pravila o priključenju na distribucijsku mrežu</i>
                </div>

                <div className="space-y-2 mb-6">
                    <div className="font-bold uppercase">Vlasnik građevine</div>
                    <div className="flex gap-4">
                        <FormField label="Ime i prezime / naziv tvrtke:" value={data.kupacIme} />
                        <FormField label="OIB:" value={data.kupacOib} widthClass="w-[200px]" />
                    </div>
                    <div className="flex gap-4">
                        <FormField label="Adresa: Mjesto:" value={data.kupacMjesto} />
                        <FormField label="Poštanski broj:" value={data.kupacPostanskiBroj} widthClass="w-[200px]" />
                    </div>
                    <div className="flex gap-4">
                        <FormField label="Ulica:" value={data.kupacAdresa} />
                        <div className="flex items-end w-[200px]">
                            <span className="shrink-0 mr-2">Broj:</span>
                            <span className="flex-1 border-b border-black"></span>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <FormField label="Osoba za kontakt:" value={data.kupacIme} />
                        <FormField label="e-adresa:" value={data.kupacEmail} />
                        <FormField label="Telefon:" value={data.kupacTelefon} widthClass="w-[200px]" />
                    </div>
                </div>

                <div className="space-y-2 mb-8">
                    <div className="font-bold mb-1">zastupan po OPUNOMOĆENIKU</div>
                    <div className="flex gap-4">
                        <FormField label="Ime i prezime / naziv tvrtke:" value="" />
                        <FormField label="OIB:" value="" widthClass="w-[200px]" />
                    </div>
                    <div className="flex gap-4">
                        <FormField label="Adresa: Mjesto:" value="" />
                        <FormField label="Poštanski broj:" value="" widthClass="w-[200px]" />
                    </div>
                    <div className="flex gap-4">
                        <FormField label="Ulica:" value="" />
                        <div className="flex items-end w-[200px]">
                            <span className="shrink-0 mr-2">Broj:</span>
                            <span className="flex-1 border-b border-black"></span>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <FormField label="Osoba za kontakt:" value="" />
                        <FormField label="e-adresa:" value="" />
                        <FormField label="Telefon:" value="" widthClass="w-[200px]" />
                    </div>
                </div>

                <div className="text-center font-bold text-lg mb-8 uppercase leading-snug">
                    <div className="text-sm pb-2 lowercase font-normal border-b border-black w-16 mx-auto mb-2">podnosi</div>
                    ZAHTJEV ZA PROVJERU MOGUĆNOSTI PRIKLJUČENJA PROIZVODNOG<br/>
                    POSTROJENJA NA INSTALACIJU POSTOJEĆEG KRAJNJEG KUPCA
                </div>

                <div className="space-y-4">
                    <div className="font-bold">I. PODACI O GRAĐEVINI</div>
                    
                    <div className="pl-6 space-y-4">
                        <div>
                            <div className="font-bold mb-2">1. Lokacija građevine:</div>
                            <div className="space-y-2 pl-4">
                                <div className="flex gap-4">
                                    <FormField label="Adresa: Mjesto:" value={data.lokacijaMjesto} />
                                    <FormField label="Poštanski broj:" value={data.lokacijaPostanskiBroj} widthClass="w-[250px]" />
                                </div>
                                <div className="flex gap-4">
                                    <FormField label="Ulica:" value={data.lokacijaObjekta} />
                                    <div className="flex items-end w-[250px]">
                                        <span className="shrink-0 mr-2">Broj:</span>
                                        <span className="flex-1 border-b border-black"></span>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <FormField label="k.č. br.:" value={data.kcbr} />
                                    <FormField label="k.o.:" value={data.katastarskaOpcina} widthClass="w-[250px]" />
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="font-bold mb-2">2. Ukupna tražena priključna snaga:</div>
                            <div className="pl-4">
                                <span className="mr-2">u smjeru predaje u mrežu:</span>
                                <span className="inline-block w-24 border-b border-black text-center font-bold">{(odabraniInverter?.nazivna_snaga_kw || 0).toFixed(2)}</span>
                                <span className="ml-1 font-bold">kW</span>
                            </div>
                        </div>

                        <div>
                            <div className="font-bold mb-2">3. Planirano godišnje preuzimanje/ predaja električne energije:</div>
                            <div className="space-y-2 pl-4">
                                <div>
                                    <span className="mr-2">planirano godišnje preuzimanje energije iz mreže:</span>
                                    <span className="inline-block w-32 border-b border-black text-center font-bold">{data.potrosnja}</span>
                                    <span className="ml-1">kWh</span>
                                </div>
                                <div>
                                    <span className="mr-2">planirana godišnja predaja energije u mrežu:</span>
                                    <span className="inline-block w-32 border-b border-black text-center font-bold">{Math.round(results.godisnjaProizvodnjakWh || 0)}</span>
                                    <span className="ml-1">kWh</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="font-bold mb-2">4. Naziv i vrsta proizvodnog postrojenja:</div>
                            <div className="space-y-2 pl-4">
                                <FormField label="Naziv:" value={`Fotonaponska elektrana ${data.kupacIme || ""}`} />
                                <FormField label="Vrsta:" value="Fotonaponska elektrana integrirana u građevinu" />
                                <div className="flex items-start mt-2">
                                    <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5">X</div>
                                    <div>Izgradnja proizvodnog postrojenja se svrstava u jednostavne građevine odnosno radove u skladu s propisima iz područja gradnje</div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="font-bold mb-2">5. Podaci o proizvodnoj jedinici (vrsta, nazivna snaga, faznost, broj):</div>
                            <div className="pl-4 border-b border-black pb-1 min-h-[24px]">
                                Fotonaponski moduli, {totalKw.toFixed(2)} kWp, {data.acMainsMreza === "1f" ? "1-fazni" : "3-fazni"}, {data.jeViseStresni ? (data.brojPanela || 0) + (data.brojPanela2 || 0) : data.brojPanela} kom
                            </div>
                        </div>

                        <div>
                            <div className="font-bold mb-2">6. Način pogona proizvodnog postrojenja:</div>
                            <div className="space-y-2 pl-4">
                                <div className="flex items-center">
                                    <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2">X</div>
                                    <div>paralelno s distribucijskom mrežom</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 mb-16">
                    <div className="font-bold mb-4">II. PODACI O POSTOJEĆEM OBRAČUNSKOM MJERNOM MJESTU</div>
                    <div className="pl-6 flex gap-4">
                        <FormField label="Šifra OMM" value={data.sifraOmm} widthClass="w-[200px]" />
                        <FormField label="Naziv:" value={data.nazivOmm || `Obračunsko mjerno mjesto ${data.kupacIme}`} />
                        <div className="flex items-end w-[180px]">
                            <span className="shrink-0 mr-2">Priključna snaga:</span>
                            <span className="flex-1 border-b border-black text-center font-bold">{data.snagaPrikljucka}</span>
                            <span className="ml-1">kW</span>
                        </div>
                    </div>
                </div>

                <div className="page-break" style={{ pageBreakBefore: 'always' }}></div>

                {/* Stranica 2 za provjeru priključenja */}
                <div className="flex justify-between items-start mb-6 text-[11px]">
                    <div className="font-bold text-red-600 text-3xl tracking-tighter flex items-center">
                        <span className="font-black">И</span>HEP <span className="text-[9px] font-normal text-blue-900 ml-2 leading-none">OPERATOR<br/>DISTRIBUCIJSKOG<br/>SUSTAVA d.o.o.</span>
                    </div>
                    <div className="text-right">
                        Obrazac PM-1.6.1. - Zahtjev za provjeru mogućnosti priključenja proizvodnog<br/>postrojenja na instalaciju postojećeg krajnjeg kupca
                    </div>
                </div>

                <div className="space-y-4 mb-16 mt-8">
                    <div className="font-bold">III. OSTALI PODACI</div>
                    <div className="pl-6">
                        <div className="font-bold mb-2">1. Napomena (u slučaju potrebe navesti ostale značajne podatke ili posebnosti):</div>
                        <div className="border-b border-black h-[28px]"></div>
                        <div className="border-b border-black h-[28px]"></div>
                        <div className="border-b border-black h-[28px]"></div>
                    </div>
                </div>

                <div className="flex justify-between mb-16 items-end">
                    <div className="w-[300px] space-y-4">
                        <FormField label="Mjesto:" value={data.kupacMjesto} />
                        <FormField label="Datum:" value={new Date().toLocaleDateString('hr-HR')} />
                    </div>
                    <div className="w-[300px] text-center">
                        <div>Podnositelj zahtjeva</div>
                        <div className="border-b border-black h-[30px] mb-1"></div>
                        <div className="text-xs">/potpis*/</div>
                    </div>
                </div>

                <div className="space-y-4 mb-12">
                    <div className="font-bold">OBVEZNI PRILOZI</div>
                    <div className="space-y-3">
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5"></div>
                            <div>Punomoć za zastupanje <i>(kada zahtjev podnosi opunomoćenik)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5">X</div>
                            <div>Glavni projekt proizvodnog postrojenja ili Idejno rješenje s tehničkim opisom i osnovnim podacima o građevini</div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5">X</div>
                            <div>Izjava projektanta da gradnja spada u kategoriju jednostavnih građevina odnosno radova, uz navođenje vrste građevine odnosno radova, u skladu s propisima iz područja gradnje <i>(kada se priključuje jednostavna građevina, odnosno kod jednostavnih radova na postojećoj građevini)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5">X</div>
                            <div>Dokaz o vlasništvu građevine ili drugog stvarnog prava na građevini ili dijelu građevine</div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5"></div>
                            <div>Pisana suglasnost suvlasnika <i>(ako građevina ima više suvlasnika)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5"></div>
                            <div>Izjava o vlasništvu, suvlasništvu ili drugom stvarnom pravu <i>(u slučaju opravdane nemogućnosti dostave pisane suglasnosti suvlasnika)</i></div>
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="font-bold">OSTALI PRILOZI</div>
                    <div className="border-b border-black h-[24px]"></div>
                    <div className="border-b border-black h-[24px]"></div>
                    <div className="border-b border-black h-[24px]"></div>
                </div>
            </div>
        );
    }

    // Zahtjev za izdavanje elektroenergetske suglasnosti (PM-1.2.1.)
    if (mode === "ees") {
        return (
            <div className="font-sans text-[13px] leading-relaxed max-w-[800px] mx-auto text-black bg-white px-2 py-4" style={{pageBreakAfter: 'always'}}>
                
                <div className="flex justify-between items-start mb-6 text-[11px]">
                    <div className="font-bold text-red-600 text-3xl tracking-tighter flex items-center">
                        <span className="font-black">И</span>HEP <span className="text-[9px] font-normal text-blue-900 ml-2 leading-none">OPERATOR<br/>DISTRIBUCIJSKOG<br/>SUSTAVA d.o.o.</span>
                    </div>
                    <div className="text-right">
                        Obrazac PM-1.2.1. - Zahtjev za izdavanje EES
                    </div>
                </div>

                <div className="mb-4">
                    <i>Na temelju Pravila o priključenju na distribucijsku mrežu</i>
                </div>

                <div className="space-y-2 mb-6">
                    <div className="font-bold uppercase">Investitor ili Vlasnik građevine</div>
                    <div className="flex gap-4">
                        <FormField label="Ime i prezime / naziv tvrtke:" value={data.kupacIme} />
                        <FormField label="OIB:" value={data.kupacOib} widthClass="w-[200px]" />
                    </div>
                    <div className="flex gap-4">
                        <FormField label="Adresa: Mjesto:" value={data.kupacMjesto} />
                        <FormField label="Poštanski broj:" value={data.kupacPostanskiBroj} widthClass="w-[200px]" />
                    </div>
                    <div className="flex gap-4">
                        <FormField label="Ulica:" value={data.kupacAdresa} />
                        <div className="flex items-end w-[200px]">
                            <span className="shrink-0 mr-2">Broj:</span>
                            <span className="flex-1 border-b border-black"></span>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <FormField label="Osoba za kontakt:" value={data.kupacIme} />
                        <FormField label="e-adresa:" value={data.kupacEmail} />
                        <FormField label="Telefon:" value={data.kupacTelefon} widthClass="w-[200px]" />
                    </div>
                </div>

                <div className="space-y-2 mb-8">
                    <div className="font-bold mb-1">zastupan po OPUNOMOĆENIKU ili PROJEKTANTU</div>
                    <div className="flex gap-4">
                        <FormField label="Ime i prezime / naziv tvrtke:" value="" />
                        <FormField label="OIB:" value="" widthClass="w-[200px]" />
                    </div>
                    <div className="flex gap-4">
                        <FormField label="Adresa: Mjesto:" value="" />
                        <FormField label="Poštanski broj:" value="" widthClass="w-[200px]" />
                    </div>
                    <div className="flex gap-4">
                        <FormField label="Ulica:" value="" />
                        <div className="flex items-end w-[200px]">
                            <span className="shrink-0 mr-2">Broj:</span>
                            <span className="flex-1 border-b border-black"></span>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <FormField label="Osoba za kontakt:" value="" />
                        <FormField label="e-adresa:" value="" />
                        <FormField label="Telefon:" value="" widthClass="w-[200px]" />
                    </div>
                </div>

                <div className="text-center font-bold text-lg mb-8 uppercase leading-snug">
                    <div className="text-sm pb-2 lowercase font-normal border-b border-black w-24 mx-auto mb-2">podnosi</div>
                    ZAHTJEV ZA IZDAVANJE ELEKTROENERGETSKE SUGLASNOSTI
                </div>

                <div className="space-y-4">
                    <div className="font-bold">I. SVRHA PODNOŠENJA ZAHTJEVA</div>
                    
                    <div className="pl-6 space-y-2">
                        <div className="flex items-center"><div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0"></div><div>priključenje novog kupca</div></div>
                        <div className="flex items-center"><div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0"></div><div>povećanje priključne snage postojećeg kupca</div></div>
                        <div className="flex items-center"><div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0"></div><div>promjena na priključku postojećeg kupca</div></div>
                        <div className="pl-6 space-y-2 py-1">
                            <div className="flex items-center"><div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0"></div><div>spajanje više obračunskih mjernih mjesta</div></div>
                            <div className="flex items-center"><div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0"></div><div>razdvajanje jednog ili više obračunskih mjernih mjesta</div></div>
                            <div className="flex items-center"><div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0"></div><div>promjenu faznosti (1f ili 3f)</div></div>
                            <div className="flex items-center"><div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0">X</div><div>priključenje proizvodnog postrojenja na instalaciju postojećeg kupca (kupac s vlastitom proizvodnjom)</div></div>
                        </div>
                        <div className="flex items-center"><div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0"></div><div>priključenje novog proizvođača</div></div>
                        <div className="flex items-center"><div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0"></div><div>priključenje novog kupca s vlastitom proizvodnjom</div></div>
                        <div className="flex items-center"><div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0"></div><div>priključenje novog operatora skladišta energije</div></div>
                        <div className="flex items-center"><div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0"></div><div>povećanje priključne snage postojećeg proizvođača/ kupca s vlastitom proizvodnjom/ operatora skladišta energije</div></div>
                        <div className="flex items-end">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mb-1"></div>
                            <FormField label="ostalo (opisati):" value="" />
                        </div>
                        <div className="border-b border-black h-[24px]"></div>
                    </div>
                </div>

                <div className="page-break" style={{ pageBreakBefore: 'always' }}></div>
                {/* PM-1.2.1 Stranica 2 */}
                
                <div className="flex justify-between items-start mb-6 text-[11px] mt-4">
                    <div className="font-bold text-red-600 text-3xl tracking-tighter flex items-center">
                        <span className="font-black">И</span>HEP <span className="text-[9px] font-normal text-blue-900 ml-2 leading-none">OPERATOR<br/>DISTRIBUCIJSKOG<br/>SUSTAVA d.o.o.</span>
                    </div>
                    <div className="text-right">
                        Obrazac PM-1.2.1. - Zahtjev za izdavanje EES
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="font-bold mb-4">II. PODACI O GRAĐEVINI</div>
                    
                    <div className="pl-6 space-y-4">
                        <div>
                            <div className="font-bold mb-2">a) Lokacija građevine:</div>
                            <div className="space-y-2 pl-4">
                                <div className="flex gap-4">
                                    <FormField label="Adresa: Mjesto:" value={data.lokacijaMjesto} />
                                    <FormField label="Poštanski broj:" value={data.lokacijaPostanskiBroj} widthClass="w-[250px]" />
                                </div>
                                <div className="flex gap-4">
                                    <FormField label="Ulica:" value={data.lokacijaObjekta} />
                                    <div className="flex items-end w-[250px]">
                                        <span className="shrink-0 mr-2">Broj:</span>
                                        <span className="flex-1 border-b border-black"></span>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <FormField label="k.č. br.:" value={data.kcbr} />
                                    <FormField label="k.o.:" value={data.katastarskaOpcina} widthClass="w-[250px]" />
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="font-bold mb-2">b) Vrsta/namjena građevine:</div>
                            <div className="pl-4 flex gap-4 items-center flex-wrap">
                                <span className="flex items-center gap-1"><div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs">X</div> stambena</span>
                                <span className="flex items-center gap-1"><div className="w-4 h-4 border border-black flex items-center justify-center text-xs"></div> poslovna</span>
                                <span className="flex items-center gap-1"><div className="w-4 h-4 border border-black flex items-center justify-center text-xs"></div> stambeno-poslovna</span>
                                <span className="flex items-center gap-1"><div className="w-4 h-4 border border-black flex items-center justify-center text-xs"></div> elektrana</span>
                                <span className="flex items-center gap-1"><div className="w-4 h-4 border border-black flex items-center justify-center text-xs"></div> postrojenje za skladištenje energije</span>
                            </div>
                            <div className="pl-4 mt-2 flex items-end">
                                <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mb-1"></div>
                                <FormField label="ostalo:" value="" />
                            </div>
                        </div>

                        <div>
                            <div className="font-bold mb-2">c) Ukupna tražena priključna snaga:</div>
                            <div className="space-y-2 pl-4">
                                <div>
                                    <span className="mr-2">u smjeru preuzimanja iz mreže:</span>
                                    <span className="inline-block w-32 border-b border-black text-center font-bold">{data.snagaPrikljucka}</span>
                                    <span className="ml-1 font-bold">kW<sup>1</sup></span>
                                </div>
                                <div>
                                    <span className="mr-2">u smjeru predaje u mrežu:</span>
                                    <span className="inline-block w-32 border-b border-black text-center font-bold">{(odabraniInverter?.nazivna_snaga_kw || 0).toFixed(2)}</span>
                                    <span className="ml-1 font-bold">kW<sup>2</sup></span>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="font-bold">d) Preferirana naponska razina priključka<sup>3</sup>:</div>
                            <div className="flex-1 border-b border-black font-bold leading-tight pb-0.5">{data.acMainsMreza === "1f" ? "0,23 kV (1-fazno)" : "0,4 kV (3-fazno)"}</div>
                        </div>

                        <div className="flex gap-4">
                            <div className="font-bold">e) Kategorija potrošnje<sup>3</sup>:</div>
                            <div className="flex-1 border-b border-black font-bold leading-tight pb-0.5">Kućanstvo</div>
                        </div>

                        <div>
                            <div className="font-bold mb-2">f) Planirano godišnje preuzimanje/ predaja električne energije<sup>3</sup>:</div>
                            <div className="space-y-2 pl-4">
                                <div>
                                    <span className="mr-2">planirano godišnje preuzimanje energije iz mreže:</span>
                                    <span className="inline-block w-32 border-b border-black text-center font-bold">{data.potrosnja}</span>
                                    <span className="ml-1">kWh</span>
                                </div>
                                <div>
                                    <span className="mr-2">planirana godišnja predaja energije u mrežu:</span>
                                    <span className="inline-block w-32 border-b border-black text-center font-bold">{Math.round(results.godisnjaProizvodnjakWh || 0)}</span>
                                    <span className="ml-1">kWh<sup>2</sup></span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="font-bold mb-2">g) Naziv i vrsta proizvodnog postrojenja odnosno postrojenja za skladištenje energije<sup>2</sup>:</div>
                            <div className="space-y-2 pl-4">
                                <FormField label="Naziv:" value={`Fotonaponska elektrana ${data.kupacIme || ""}`} />
                                <FormField label="Vrsta:" value="Fotonaponska elektrana na krovu" />
                                <div className="flex items-start mt-2">
                                    <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5">X</div>
                                    <div>Izgradnja proizvodnog postrojenja se svrstava u jednostavne građevine odnosno radove u skladu s propisima iz područja gradnje</div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="font-bold mb-2">h) Podaci o proizvodnoj jedinici (vrsta, nazivna snaga, faznost, broj)<sup>2</sup>:</div>
                            <div className="pl-4 border-b border-black pb-1 min-h-[24px]">
                                Fotonaponski moduli, {totalKw.toFixed(2)} kWp, {data.acMainsMreza === "1f" ? "1-fazni" : "3-fazni"}, {data.jeViseStresni ? (data.brojPanela || 0) + (data.brojPanela2 || 0) : data.brojPanela} kom
                            </div>
                        </div>

                        <div>
                            <div className="font-bold mb-2">i) Način pogona proizvodnog postrojenja<sup>3</sup>:</div>
                            <div className="space-y-2 pl-4">
                                <div className="flex items-center">
                                    <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2">X</div>
                                    <div>paralelno s distribucijskom mrežom</div>
                                </div>
                                <div className="flex items-center">
                                    <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2"></div>
                                    <div>paralelno s distribucijskom mrežom i s mogućnošću izoliranog pogona</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 mb-16 space-y-4">
                    <div className="font-bold">III. PODACI O POSTOJEĆEM OBRAČUNSKOM MJERNOM MJESTU</div>
                    <div className="pl-6 flex gap-4">
                        <FormField label="Šifra OMM" value={data.sifraOmm} widthClass="w-[200px]" />
                        <FormField label="Naziv:" value={data.nazivOmm || `Obračunsko mjerno mjesto ${data.kupacIme}`} />
                        <div className="flex items-end w-[180px]">
                            <span className="shrink-0 mr-2">Priključna snaga:</span>
                            <span className="flex-1 border-b border-black text-center font-bold">{data.snagaPrikljucka}</span>
                            <span className="ml-1">kW</span>
                        </div>
                    </div>
                    <div className="pl-6 border-b border-black h-[24px]"></div>
                    <div className="pl-6 border-b border-black h-[24px]"></div>
                    <div className="pl-6 text-xs italic mt-1">(ako ima više postojećih OMM, upisati sve šifre OMM koje su relevantne za ovaj zahtjev)</div>
                </div>


                <div className="page-break" style={{ pageBreakBefore: 'always' }}></div>

                {/* Stranica 3 (EES) */}
                <div className="flex justify-between items-start mb-6 text-[11px] mt-4">
                    <div className="font-bold text-red-600 text-3xl tracking-tighter flex items-center">
                        <span className="font-black">И</span>HEP <span className="text-[9px] font-normal text-blue-900 ml-2 leading-none">OPERATOR<br/>DISTRIBUCIJSKOG<br/>SUSTAVA d.o.o.</span>
                    </div>
                    <div className="text-right">
                        Obrazac PM-1.2.1. - Zahtjev za izdavanje EES
                    </div>
                </div>

                <div className="space-y-4 mb-8">
                    <div className="font-bold">IV. OSTALI PODACI</div>
                    <div className="pl-6 space-y-4">
                        <div className="font-bold">a) Podaci o prethodno izrađenom EOTRP-u ili izdanoj EES (ako postoje):</div>
                        <div className="pl-4 flex gap-8">
                            <FormField label="Broj EOTRP-a:" value="" />
                            <FormField label="Datum:" value="" widthClass="w-[200px]" />
                        </div>
                        <div className="pl-4 flex gap-8">
                            <FormField label="Broj EES:" value="" />
                            <FormField label="Datum:" value="" widthClass="w-[200px]" />
                        </div>

                        <div className="flex gap-4">
                            <div className="font-bold">b) Građevina će biti spremna za priključenje na distribucijsku mrežu do:</div>
                            <div className="flex-1 border-b border-black h-5"></div>
                        </div>

                        <div>
                            <div className="font-bold mb-2">c) Napomena (u slučaju potrebe navesti ostale značajne podatke ili posebnosti):</div>
                            <div className="border-b border-black h-[28px]"></div>
                            <div className="border-b border-black h-[28px]"></div>
                            <div className="border-b border-black h-[28px]"></div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-between mb-12 items-end">
                    <div className="w-[300px] space-y-4">
                        <FormField label="Mjesto:" value={data.kupacMjesto} />
                        <FormField label="Datum:" value={new Date().toLocaleDateString('hr-HR')} />
                    </div>
                    <div className="w-[300px] text-center">
                        <div>Podnositelj zahtjeva</div>
                        <div className="border-b border-black h-[30px] mb-1"></div>
                        <div className="text-xs">/potpis*/</div>
                    </div>
                </div>

                <div className="space-y-4 mb-8">
                    <div className="font-bold">OBVEZNI PRILOZI</div>
                    <div className="space-y-3">
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5"></div>
                            <div>Popis stambenih i/ili poslovnih jedinica u stambenoj i stambeno/poslovnoj zgradi s pripadajućim priključnim snagama uključujući i zajedničku potrošnju<sup>3</sup> <i>(kada se priključuje više obračunskih mjernih mjesta)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5"></div>
                            <div>Punomoć za zastupanje <i>(kada zahtjev podnosi opunomoćenik)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5">X</div>
                            <div>Idejno rješenje s tehničkim opisom, situacijskim prikazom i osnovnim podacima o građevini <i>(kada se traži izdavanje posebnih uvjeta i uvjeta priključenja)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5"></div>
                            <div>Izvadak iz katastarskog plana, odnosno odgovarajuća podloga s ucrtanom građevinom <i>(u slučaju povećanja priključne snage ili promjene na priključku)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5"></div>
                            <div>Dokaz o vlasništvu građevine ili drugog stvarnog prava na građevini ili dijelu građevine <i>(u slučaju povećanja priključne snage ili promjene na priključku)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5"></div>
                            <div>Pisana suglasnost suvlasnika odnosno suinvestitora <i>(u slučaju povećanja priključne snage ili promjene na priključku, ako građevina ima više suvlasnika odnosno suinvestitora)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5"></div>
                            <div>Potvrda o uporabljivosti elektroenergetskog postrojenja i instalacije građevine <i>(u slučaju povećanja priključne snage, kada se zbog povećanja priključne snage izvode zahvati na postojećoj instalaciji)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5">X</div>
                            <div>Glavni projekt <i>(u slučaju priključenja jednostavne građevine, odnosno kod jednostavnih radova na postojećoj građevini, kada je potrebno izraditi glavni projekt, a nije potrebno ishoditi potvrdu glavnog projekta, u skladu s propisima iz područja gradnje)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5">X</div>
                            <div>Izjava projektanta da gradnja spada u kategoriju jednostavnih građevina odnosno radova, uz navođenje vrste građevine odnosno radova, u skladu s propisima iz područja gradnje <i>(kada se priključuje jednostavna građevina, odnosno kod jednostavnih radova na postojećoj građevini)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5"></div>
                            <div>Dokaz o vlasništvu i legalnosti postojeće građevine <i>(ako građevina nije priključena na mrežu)</i></div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-4 h-4 border border-black flex items-center justify-center font-bold text-xs mr-2 shrink-0 mt-0.5"></div>
                            <div>Potpisan Ugovor o priključenju <i>(kod složenog postupka priključenja, ako nije ranije dostavljen)</i></div>
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="font-bold">OSTALI PRILOZI</div>
                    <div className="border-b border-black h-[24px]"></div>
                    <div className="border-b border-black h-[24px]"></div>
                    <div className="border-b border-black h-[24px]"></div>
                </div>

                <div className="page-break" style={{ pageBreakBefore: 'always' }}></div>

                {/* Stranica 4 (EES) - Prilog 1 (Tablica OMM) */}
                <div className="flex justify-between items-start mb-6 text-[11px] mt-4">
                    <div className="font-bold text-red-600 text-3xl tracking-tighter flex items-center">
                        <span className="font-black">И</span>HEP <span className="text-[9px] font-normal text-blue-900 ml-2 leading-none">OPERATOR<br/>DISTRIBUCIJSKOG<br/>SUSTAVA d.o.o.</span>
                    </div>
                    <div className="text-right">
                        Obrazac PM-1.2.1. - Zahtjev za izdavanje EES
                    </div>
                </div>

                <div className="font-bold mb-4 mt-8">Prilog 1. Popis stambenih i/ili poslovnih jedinica u stambenoj i stambeno/poslovnoj zgradi</div>

                <table className="w-full border-collapse border border-black text-xs text-center mt-4">
                    <thead>
                        <tr>
                            <th className="border border-black p-2 font-bold bg-white w-10">Redni<br/>broj</th>
                            <th className="border border-black p-2 font-bold bg-white w-24">Šifra OMM (1*)</th>
                            <th className="border border-black p-2 font-bold bg-white w-24">Naziv OMM</th>
                            <th className="border border-black p-2 font-bold bg-white w-24">Priključna snaga u<br/>smjeru preuzimanja<br/>[kW] (2*)</th>
                            <th className="border border-black p-2 font-bold bg-white w-24">Priključna snaga<br/>u smjeru predaje<br/>[kW] (3*)</th>
                            <th className="border border-black p-2 font-bold bg-white w-24">Planirano godišnje<br/>preuzimanje<br/>energije [kWh]</th>
                            <th className="border border-black p-2 font-bold bg-white w-24">Planirana godišnja<br/>predaja energije<br/>[kWh] (3*)</th>
                            <th className="border border-black p-2 font-bold bg-white w-20">Naponska razina<br/>[kV] (4*)</th>
                            <th className="border border-black p-2 font-bold bg-white w-24">Kategorija<br/>potrošnje (5*)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="border border-black p-2 h-8">1</td>
                            <td className="border border-black p-2">{data.sifraOmm}</td>
                            <td className="border border-black p-2">{data.nazivOmm || `OMM ${data.kupacIme}`}</td>
                            <td className="border border-black p-2">{data.snagaPrikljucka}</td>
                            <td className="border border-black p-2 font-bold">{(odabraniInverter?.nazivna_snaga_kw || 0).toFixed(2)}</td>
                            <td className="border border-black p-2">{data.potrosnja}</td>
                            <td className="border border-black p-2">{Math.round(results.godisnjaProizvodnjakWh || 0)}</td>
                            <td className="border border-black p-2">{data.acMainsMreza === "1f" ? "0,23" : "0,4"}</td>
                            <td className="border border-black p-2">Kućanstvo</td>
                        </tr>
                        {Array.from({ length: 11 }).map((_, i) => (
                            <tr key={i}>
                                <td className="border border-black p-2 h-8"></td>
                                <td className="border border-black p-2"></td>
                                <td className="border border-black p-2"></td>
                                <td className="border border-black p-2"></td>
                                <td className="border border-black p-2"></td>
                                <td className="border border-black p-2"></td>
                                <td className="border border-black p-2"></td>
                                <td className="border border-black p-2"></td>
                                <td className="border border-black p-2"></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="text-[10px] mt-4 space-y-0.5 text-black">
                    <div>(1*) popunjava se samo za postojeća OMM</div>
                    <div>(2*) za priključne snage do uključivo 22 kW, snaga se odabire uz primjenu standardnog niza nazivnih struja ograničavala strujnog opterećenja</div>
                    <div>(3*) ako se izgrađuje proizvodno postrojenje odnosno postrojenje za skladištenje energije</div>
                    <div>(4*) niski napon (NN) ili srednji napon (SN)</div>
                    <div>(5*) kućanstvo ili poduzetništvo</div>
                </div>

            </div>
        );
    }

    return null;
}
