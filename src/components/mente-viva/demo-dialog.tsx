import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';

export function DemoDialog({ open, onOpenChange, plan }: { open: boolean; onOpenChange: (open: boolean) => void; plan?: string | undefined }) {
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get('website')) return;
    setStatus('loading');
    const { error } = await supabase.from('demo_requests').insert({ name: String(form.get('name')).trim(), email: String(form.get('email')).trim().toLowerCase(), residence: String(form.get('residence')).trim(), residents: Number(form.get('residents')), plan: plan ?? null });
    setStatus(error ? 'error' : 'success');
  }
  return <Dialog open={open} onOpenChange={value => { onOpenChange(value); if (!value) setStatus('idle'); }}><DialogContent className="demo-dialog">
    <span className="eyebrow">CONOZCÁMONOS</span><DialogTitle className="demo-title">Un primer paso para<br/>cuidar mejor.</DialogTitle>
    <DialogDescription>Descubre MENTE VIVA para tu residencia o asociación{plan ? ` · Plan ${plan}` : ''}.</DialogDescription>
    {status === 'success' ? <div className="submission-success" role="status"><CheckCircle2 size={42}/><h3>Gracias por dar el primer paso.</h3><p>Tu solicitud ha quedado registrada. Nos pondremos en contacto contigo en el correo que has indicado.</p><Button variant="hero" onClick={() => onOpenChange(false)}>Volver a MENTE VIVA</Button></div> : <form onSubmit={submit} className="demo-form">
      <label>Nombre<input name="name" placeholder="Tu nombre" required minLength={2} maxLength={120} autoComplete="name"/></label>
      <label>Correo electrónico profesional<input name="email" type="email" placeholder="nombre@residencia.com" required maxLength={254} autoComplete="email"/></label>
      <label>Nombre de la residencia o asociación<input name="residence" placeholder="Nombre de tu centro" required minLength={2} maxLength={180} autoComplete="organization"/></label>
      <label>Número aproximado de residentes<input name="residents" type="number" placeholder="40" min={1} max={100000} required/></label>
      <div className="honeypot" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off"/></div>
      <label className="consent"><input type="checkbox" required/>Acepto que MENTE VIVA utilice estos datos para atender mi solicitud de demostración.</label>
      {status === 'error' && <p className="form-error" role="alert">No hemos podido registrar tu solicitud. Si ya la enviaste, espera cinco minutos antes de volver a intentarlo.</p>}
      <Button variant="hero" size="premium" type="submit" disabled={status === 'loading'}>{status === 'loading' ? <Loader2 className="animate-spin"/> : <ArrowUpRight/>}{status === 'loading' ? 'Enviando…' : 'Solicitar una demostración'}</Button>
    </form>}
  </DialogContent></Dialog>;
}
