import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, FolderOpen, Sun, Zap, LayoutDashboard, Loader2, LogOut, ArrowRight, Activity, EuroIcon } from 'lucide-react';
import { toast } from 'sonner';

import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';

export default function Dashboard({ onNewProject, onOpenProject }: { onNewProject: () => void, onOpenProject: (data: any) => void }) {
  const [session, setSession] = useState<any>(null);
  const [loadingDb, setLoadingDb] = useState(true);
  const [projects, setProjects] = useState<any[]>([]);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setLoadingDb(false);
      return;
    }
    
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchProjects();
      else setLoadingDb(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchProjects();
      else setProjects([]);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProjects = async () => {
    if (!supabase) return;
    setLoadingDb(true);
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) {
      toast.error('Greska pri dohvacanju projekata');
    } else {
      setProjects(data || []);
    }
    setLoadingDb(false);
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthLoading(true);
    
    const { error } = authMode === 'login' 
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });
      
    if (error) {
      toast.error(error.message);
    } else {
      toast.success(authMode === 'login' ? 'Prijava uspjesna' : 'Registracija uspjesna!');
    }
    setAuthLoading(false);
  };

  const calculateStats = () => {
    let totalKwp = 0;
    let maxKwp = 0;
    
    projects.forEach(p => {
      // pokusaj izvuci snagu panela i broj, ili ako postoji podatak
      const paneliCount = p.project_data?.brojPanela || 0;
      const paneli2Count = p.project_data?.brojPanela2 || 0;
      // Ako ne mozemo tocno izvuci snagu panela iz podataka (jer trebaju katalog ids), 
      // mozemo okvirno aproksimirati ili uzeti 0.
      totalKwp += (paneliCount + paneli2Count) * 0.42; // Cca 420W prosjek
      if ((paneliCount + paneli2Count) * 0.42 > maxKwp) maxKwp = (paneliCount + paneli2Count) * 0.42;
    });

    return { totalKwp, maxKwp };
  };

  const stats = calculateStats();

  if (!supabase) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] max-w-xl mx-auto text-center space-y-6">
        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-2">
          <Zap className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">SolarFlow</h1>
        <p className="text-lg text-slate-600">Sveobuhvatno rješenje za dizajn i proračun FN elektrana.</p>
        
        <Card className="w-full shadow-md border-amber-200 bg-amber-50 mt-8 text-left">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-amber-900 mb-2">Baza nije spojena</h3>
            <p className="text-amber-800 text-sm mb-4">Za korištenje pohrane u oblaku, potrebno je konfigurirati Supabase. Trenutno možete koristiti aplikaciju samo lokalno.</p>
            <Button onClick={onNewProject} className="w-full bg-amber-600 hover:bg-amber-700 text-white">
              Nastavi bez prijave <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (loadingDb && !session) {
    return <div className="flex justify-center items-center h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-slate-400" /></div>;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pt-8 pb-16">
      
      {/* HEADER TIER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0 text-white shadow-sm">
              <Sun className="w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">SolarFlow</h1>
          </div>
          <p className="text-slate-500 text-lg">Platforma za projektiranje i upravljanje fotonaponskim elektranama.</p>
        </div>
        
        {session && (
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="text-sm font-medium text-slate-600 bg-white border border-slate-200 px-4 py-2 rounded-full shadow-sm truncate max-w-[200px] sm:max-w-xs">
              {session.user.email}
            </div>
            <Button variant="outline" size="icon" onClick={() => supabase.auth.signOut()} title="Odjava" className="border-slate-300 shrink-0 text-slate-600 hover:bg-slate-100 rounded-full w-10 h-10">
              <LogOut className="w-4 h-4" />
            </Button>
            <Button onClick={onNewProject} className="bg-indigo-600 shrink-0 hover:bg-indigo-700 text-white shadow-md rounded-full px-4 sm:px-6 w-full sm:w-auto flex-1 sm:flex-none">
              <Plus className="w-4 h-4 mr-2" /> Novi Projekt
            </Button>
          </div>
        )}
      </div>

      {!session ? (
        <div className="grid md:grid-cols-2 gap-12 mt-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Inženjering <span className="text-indigo-600">i kalkulacije</span><br/> na jednom mjestu.
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Izradite kompletne tehničke proračune (HRN HD 60364), generirajte troškovnike i pripremite obrasce za priključenje, sve unutar moderne SaaS platforme.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 bg-white px-4 py-2 rounded-lg border shadow-sm"><Zap className="w-5 h-5 text-amber-500"/> Precizna DC dimenzioniranja</div>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 bg-white px-4 py-2 rounded-lg border shadow-sm"><EuroIcon className="w-5 h-5 text-emerald-500"/> Automatski ROI</div>
            </div>
          </div>

          <Card className="shadow-xl border-slate-200">
            <CardHeader className="bg-slate-50/50 border-b pb-6">
              <CardTitle className="text-xl text-slate-800">Prijava na platformu</CardTitle>
              <CardDescription>Pristupite bazama projekata i arhivama.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleAuth} className="space-y-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="vas@email.com" className="bg-white" />
                </div>
                <div className="space-y-2">
                  <Label>Lozinka</Label>
                  <Input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" className="bg-white" />
                </div>
                <div className="pt-2">
                  <Button type="submit" className="w-full bg-slate-900 text-white" disabled={authLoading}>
                    {authLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    {authMode === 'login' ? 'Prijavi se' : 'Registriraj se'}
                  </Button>
                </div>
                <div className="text-center pt-2">
                  <Button type="button" variant="link" onClick={() => setAuthMode(m => m === 'login' ? 'register' : 'login')} className="text-sm text-slate-500">
                    {authMode === 'login' ? 'Nemate račun? Registrirajte se' : 'Već imate račun? Prijavite se'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="space-y-8 mt-4">
          
          {/* STATS BENTO */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="shadow-sm border-slate-200 bg-gradient-to-br from-white to-slate-50 overflow-hidden relative">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-100 rounded-full opacity-50 pointer-events-none blur-2xl"></div>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 text-slate-500 mb-4">
                   <FolderOpen className="w-5 h-5 text-indigo-500" />
                   <span className="font-semibold text-sm tracking-wider uppercase">Projekti u bazi</span>
                </div>
                <div className="text-4xl font-bold text-slate-900">{projects.length}</div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 bg-gradient-to-br from-white to-slate-50 overflow-hidden relative">
               <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-100 rounded-full opacity-50 pointer-events-none blur-2xl"></div>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 text-slate-500 mb-4">
                   <Activity className="w-5 h-5 text-emerald-500" />
                   <span className="font-semibold text-sm tracking-wider uppercase">Ukupno Projektirano</span>
                </div>
                <div className="text-4xl font-bold text-slate-900">{stats.totalKwp.toFixed(1)} <span className="text-lg text-slate-500 font-normal">kWp</span></div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200 bg-gradient-to-br from-white to-slate-50 overflow-hidden relative">
               <div className="absolute -right-4 -top-4 w-24 h-24 bg-amber-100 rounded-full opacity-50 pointer-events-none blur-2xl"></div>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 text-slate-500 mb-4">
                   <Sun className="w-5 h-5 text-amber-500" />
                   <span className="font-semibold text-sm tracking-wider uppercase">Najveći Projekt</span>
                </div>
                <div className="text-4xl font-bold text-slate-900">{stats.maxKwp.toFixed(1)} <span className="text-lg text-slate-500 font-normal">kWp</span></div>
              </CardContent>
            </Card>
          </div>

          {/* CHARTS & LIST ROW */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* PROJECT LIST */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2"><LayoutDashboard className="w-5 h-5"/> Nedavni Projekti</h3>
              </div>
              
              <Card className="shadow-sm border-slate-200">
                {loadingDb ? (
                  <div className="flex justify-center p-12 text-slate-500"><Loader2 className="w-6 h-6 animate-spin" /></div>
                ) : projects.length === 0 ? (
                  <div className="text-center p-12">
                     <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 text-slate-400 mb-4">
                       <FolderOpen className="w-8 h-8" />
                     </div>
                     <h3 className="text-lg font-medium text-slate-900 mb-1">Nema projekata</h3>
                     <p className="text-slate-500 mb-6">Započnite novi projekt i napravite važne inženjerske izračune.</p>
                     <Button onClick={onNewProject} className="bg-indigo-600 hover:bg-indigo-700">
                       <Plus className="w-4 h-4 mr-2" /> Napravi Projekt
                     </Button>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {projects.slice(0, 5).map(p => {
                      const pd = p.project_data || {};
                      const approxKwp = ((pd.brojPanela || 0) + (pd.brojPanela2 || 0)) * 0.42;
                      return (
                        <div key={p.id} onClick={() => onOpenProject(p)} className="p-4 hover:bg-slate-50 transition-colors cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center shrink-0">
                              <Zap className="w-6 h-6" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors text-lg">{p.name || 'Neimenovani projekt'}</h4>
                              <p className="text-sm text-slate-500">Kreirano: {new Date(p.created_at).toLocaleDateString('hr-HR')} u {new Date(p.created_at).toLocaleTimeString('hr-HR', {hour: '2-digit', minute:'2-digit'})}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-6 text-sm text-slate-600 pl-16 md:pl-0">
                            <div className="hidden sm:block">
                              <span className="text-slate-400 uppercase text-[10px] tracking-wider block mb-0.5">Veličina polja</span>
                              <span className="font-medium">~ {approxKwp.toFixed(1)} kWp</span>
                            </div>
                            <div className="hidden sm:block">
                              <span className="text-slate-400 uppercase text-[10px] tracking-wider block mb-0.5">Paneli</span>
                              <span className="font-medium">{(pd.brojPanela || 0) + (pd.brojPanela2 || 0)} kom</span>
                            </div>
                            <div>
                              <span className="text-slate-400 uppercase text-[10px] tracking-wider block mb-0.5">Status</span>
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800">
                                Arhivirano
                              </span>
                            </div>
                            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-400 transition-colors ml-4 hidden md:block" />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </Card>
            </div>

            {/* CHART OVERVIEW */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2"><Activity className="w-5 h-5"/> Kapaciteti (kWp)</h3>
              </div>
              <Card className="shadow-sm border-slate-200">
                <CardContent className="p-6">
                  {projects.length > 0 ? (
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={projects.slice(0, 7).map(p => ({
                            name: (p.name || 'Neimenovani').substring(0, 10),
                            kwp: Number((((p.project_data?.brojPanela || 0) + (p.project_data?.brojPanela2 || 0)) * 0.42).toFixed(1))
                          })).reverse()}
                          margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                        >
                          <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis fontSize={12} tickLine={false} axisLine={false} />
                          <RechartsTooltip 
                            cursor={{ fill: '#f8fafc' }}
                            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                          />
                          <Bar dataKey="kwp" fill="#4f46e5" radius={[4, 4, 0, 0]}>
                            {projects.slice(0, 7).map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={index === 6 ? '#4f46e5' : '#818cf8'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="h-[300px] flex items-center justify-center text-slate-400 text-sm">
                      Nema dovoljno podataka za grafikon
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
