import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export function ProjectsManager({ currentData, onLoadProject, loadedProjectId, loadedProjectName }: { currentData: any, onLoadProject: (data: any) => void, loadedProjectId?: string | null, loadedProjectName?: string }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [imePrezime, setImePrezime] = useState('');
  const [napomena, setNapomena] = useState('');

  // Sinkroniziraj podatke kad se dialog otvori ako ažuriramo postojeći projekt
  useEffect(() => {
    if (open) {
      if (loadedProjectName) {
        setImePrezime(loadedProjectName);
      }
      if (currentData?.napomena) {
        setNapomena(currentData.napomena);
      }
    }
  }, [open, loadedProjectName, currentData]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!imePrezime.trim()) {
      toast.error('Unesite Ime i prezime');
      return;
    }
    
    setLoading(true);
    
    const dataToSave = {
      ...currentData,
      napomena: napomena
    };

    let error = null;
    let newId = loadedProjectId;
    let newName = imePrezime;

    // Ako koristimo Supabase i korisnik je prijavljen
    if (supabase) {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session) {
        if (loadedProjectId) {
          const res = await supabase.from('projects').update({
            name: imePrezime,
            project_data: dataToSave,
            updated_at: new Date().toISOString()
          }).eq('id', loadedProjectId);
          error = res.error;
        } else {
          const res = await supabase.from('projects').insert([
            { 
              user_id: session.user.id, 
              name: imePrezime,
              project_data: dataToSave
            }
          ]).select('id, name').single();
          error = res.error;
          if (res.data) {
            newId = res.data.id;
            newName = res.data.name;
          }
        }
      } else {
        // Fallback for no session - using local storage for this demo
         try {
            const localProjects = JSON.parse(localStorage.getItem('local_projects') || '[]');
            if (loadedProjectId) {
                const idx = localProjects.findIndex((p: any) => p.id === loadedProjectId);
                if (idx > -1) {
                    localProjects[idx] = { id: loadedProjectId, name: imePrezime, data: dataToSave, updated_at: new Date().toISOString() };
                }
            } else {
                newId = 'local_' + Date.now();
                localProjects.push({ id: newId, name: imePrezime, data: dataToSave, created_at: new Date().toISOString() });
            }
            localStorage.setItem('local_projects', JSON.stringify(localProjects));
         } catch (e: any) {
             error = e;
         }
      }
    } else {
        // Fallback no supabase
         try {
            const localProjects = JSON.parse(localStorage.getItem('local_projects') || '[]');
            if (loadedProjectId) {
                const idx = localProjects.findIndex((p: any) => p.id === loadedProjectId);
                if (idx > -1) {
                    localProjects[idx] = { id: loadedProjectId, name: imePrezime, data: dataToSave, updated_at: new Date().toISOString() };
                }
            } else {
                newId = 'local_' + Date.now();
                localProjects.push({ id: newId, name: imePrezime, data: dataToSave, created_at: new Date().toISOString() });
            }
            localStorage.setItem('local_projects', JSON.stringify(localProjects));
         } catch (e: any) {
             error = e;
         }
    }

    if (error) {
      toast.error('Greška pri spremanju projekta');
      console.error(error);
    } else {
      toast.success(loadedProjectId ? 'Projekt ažuriran' : 'Projekt uspješno spremljen');
      onLoadProject({ ...dataToSave, id: newId, name: newName });
      setOpen(false);
    }
    setLoading(false);
  };

  return (
    <>
      <Button variant="outline" size="icon" className="size-10 border-slate-300 text-slate-500 hover:text-indigo-600 hover:bg-slate-100" title="Spremi projekt" onClick={() => setOpen(true)}>
        <Save className="w-5 h-5 !size-5" />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Spremi projekt</DialogTitle>
          </DialogHeader>

        <form onSubmit={handleSave} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label>Ime i prezime</Label>
            <Input 
              placeholder="Unesite ime komitenta..." 
              value={imePrezime} 
              onChange={e => setImePrezime(e.target.value)} 
              required 
            />
          </div>
          <div className="space-y-2">
            <Label>Napomena</Label>
            <Textarea 
              placeholder="Unesite napomenu..." 
              value={napomena} 
              onChange={e => setNapomena(e.target.value)} 
              rows={4}
            />
          </div>
          
          <div className="pt-4 flex justify-end">
            <Button type="submit" disabled={loading} className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700">
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />} 
              Spremi
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
    </>
  );
}
