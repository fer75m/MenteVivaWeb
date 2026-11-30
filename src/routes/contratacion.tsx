import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronRight, LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { plans, priceFor } from '@/lib/plans';

type Billing = 'monthly' | 'annual';
type FormState = {
  name: string; email: string; password: string;
  centerName: string; centerType: string; address: string; city: string; postalCode: string; phone: string; taxId: string;
  billingName: string; billingEmail: string; billingAddress: string; billingTaxId: string;
};
const emptyForm: FormState = {
  name: '', email: '', password: '', centerName: '', centerType: '', address: '', city: '', postalCode: '', phone: '', taxId: '',
  billingName: '', billingEmail: '', billingAddress: '', billingTaxId: '',
};

export const Route = createFileRoute('/contratacion')({
  head: () => ({ meta: [
    { title: 'Crea tu cuenta · MENTE VIVA' },
    { name: 'description', content: 'Elige tu plan y configura MENTE VIVA para tu residencia o asociación.' },
  ] }),
  component: ContractPage,
});

function ContractPage() {
  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<string>('Bienestar');
  const [billing, setBilling] = useState<Billing>('monthly');
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const incomingPlan = params.get('plan');
    const incomingBilling = params.get('billing');
    if (plans.some(p => p.name === incomingPlan)) setSelectedPlan(incomingPlan!);
    if (incomingBilling === 'annual' || incomingBilling === 'monthly') setBilling(incomingBilling);
    try {
      const saved = localStorage.getItem('mente-viva-contract-draft');
      if (saved) {
        const draft = JSON.parse(saved);
        if (draft.form) setForm({ ...emptyForm, ...draft.form });
        if (draft.step >= 1 && draft.step <= 3) setStep(draft.step);
        if (plans.some(p => p.name === draft.selectedPlan)) setSelectedPlan(draft.selectedPlan);
        if (draft.billing === 'annual' || draft.billing === 'monthly') setBilling(draft.billing);
      }
    } catch { /* Ignore an invalid local draft and start clean. */ }
    // A fresh selection from the landing page takes priority over an older local draft.
    if (plans.some(p => p.name === incomingPlan)) { setSelectedPlan(incomingPlan!); setStep(1); }
    if (incomingBilling === 'annual' || incomingBilling === 'monthly') setBilling(incomingBilling);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const safeForm = { ...form, password: '' };
    localStorage.setItem('mente-viva-contract-draft', JSON.stringify({ step, selectedPlan, billing, form: safeForm }));
  }, [ready, step, selectedPlan, billing, form]);

  const plan = plans.find(p => p.name === selectedPlan) ?? plans[2];
  const amount = priceFor(plan, billing === 'annual');
  const monthlyEquivalent = plan.monthly;
  const update = (key: keyof FormState, value: string) => setForm(current => ({ ...current, [key]: value }));
  const validate = (fields: (keyof FormState)[]) => {
    const next: Record<string, string> = {};
    fields.forEach(key => {
      const value = form[key].trim();
      if (!value) next[key] = 'Este campo es obligatorio.';
    });
    if (fields.includes('email') && form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Introduce un correo electrónico válido.';
    if (fields.includes('password') && form.password && form.password.length < 8) next.password = 'La contraseña debe tener al menos 8 caracteres.';
    if (fields.includes('billingEmail') && form.billingEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.billingEmail)) next.billingEmail = 'Introduce un correo electrónico válido.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const accountFields: (keyof FormState)[] = ['name', 'email', 'password'];
  const centerFields: (keyof FormState)[] = ['centerName', 'centerType', 'address', 'city', 'postalCode', 'phone'];
  const billingFields: (keyof FormState)[] = ['billingName', 'billingEmail', 'billingAddress'];
  const goNext = () => {
    setNotice('');
    if (step === 1 && !validate(accountFields)) return;
    if (step === 2 && !validate(centerFields)) return;
    if (step === 3 && !validate(billingFields)) return;
    setErrors({});
    if (step < 3) setStep(value => value + 1);
    else setNotice('Tu resumen está listo. La conexión de pagos se habilitará en una siguiente fase.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const goBack = () => { setErrors({}); setNotice(''); setStep(value => Math.max(1, value - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const field = (key: keyof FormState, label: string, type = 'text', placeholder = '') => (
    <label className="contract-field" key={key}>
      <span>{label}</span>
      <input type={type} value={form[key]} placeholder={placeholder} autoComplete={key === 'password' ? 'new-password' : key === 'email' || key === 'billingEmail' ? 'email' : 'off'} onChange={e => update(key, e.target.value)} aria-invalid={!!errors[key]} />
      {errors[key] && <small className="contract-error">{errors[key]}</small>}
    </label>
  );

  return <div className="contract-page">
    <header className="contract-header">
      <a href="/" className="contract-brand"><img src="/mente-viva-logo.webp" alt="" /><span>mente viva</span></a>
      <a href="/" className="contract-home">Volver a inicio <ChevronRight size={15}/></a>
    </header>
    <main className="contract-main">
      <div className="contract-intro"><span className="eyebrow">BIENVENIDO A MENTE VIVA</span><h1>Crea tu cuenta.</h1><p>Configura tu centro y elige cómo quieres disfrutar de MENTE VIVA.</p></div>
      <nav className="contract-progress" aria-label="Progreso de contratación">
        {['Cuenta', 'Tu centro', 'Pago'].map((label, index) => <div className={`contract-progress-step ${step === index + 1 ? 'current' : ''} ${step > index + 1 ? 'completed' : ''}`} key={label}><span className="contract-step-number">{step > index + 1 ? <Check size={15}/> : index + 1}</span><span>{label}</span>{index < 2 && <i/>}</div>)}
      </nav>
      <div className="contract-layout">
        <section className="contract-form-card">
          {step === 1 && <>
            <div className="contract-section-title"><span>PASO 1 · TU ACCESO</span><h2>Empieza por tu cuenta</h2><p>Selecciona el plan que mejor encaja con tu centro.</p></div>
            <div className="contract-billing" role="group" aria-label="Periodo de facturación">
              <button type="button" className={billing === 'monthly' ? 'selected' : ''} onClick={() => setBilling('monthly')}>Mensual</button>
              <button type="button" className={billing === 'annual' ? 'selected' : ''} onClick={() => setBilling('annual')}>Anual <small>2 meses gratis</small></button>
            </div>
            <div className="contract-label">ELIGE TU PLAN</div>
            <div className="contract-plans">{plans.map(p => {
              const active = selectedPlan === p.name;
              return <button type="button" key={p.name} className={`contract-plan ${active ? 'chosen' : ''}`} aria-pressed={active} onClick={() => setSelectedPlan(p.name)}>
                {p.name === 'Bienestar' && <span className="contract-recommended">RECOMENDADO</span>}
                <span className="contract-plan-check">{active && <Check size={13}/>}</span>
                <strong>{p.name}</strong><b>{p.monthly.toLocaleString('es-ES')} €<small>/mes</small></b>
                <span>Hasta {p.residents} residentes</span><span>{Number.isFinite(p.employees) ? `Hasta ${p.employees} empleados` : 'Empleados ilimitados'}</span>
                {billing === 'annual' && <em>{p.annual.toLocaleString('es-ES')} € / año</em>}
              </button>;
            })}</div>
            <div className="contract-section-title account-title"><span>TUS DATOS</span><h2>Crea tu acceso</h2></div>
            <div className="contract-fields">{field('name', 'Tu nombre', 'text', 'Nombre y apellidos')}{field('email', 'Correo electrónico', 'email', 'nombre@empresa.com')}{field('password', 'Contraseña', 'password', 'Mínimo 8 caracteres')}</div>
            <p className="contract-login-note">¿Ya tienes una cuenta? <a href="/login">Iniciar sesión</a></p>
          </>}
          {step === 2 && <>
            <div className="contract-section-title"><span>PASO 2 · CONFIGURACIÓN</span><h2>Cuéntanos sobre tu centro.</h2><p>Estos datos nos ayudarán a preparar el espacio de tu residencia o asociación.</p></div>
            <div className="contract-fields">{field('centerName', 'Nombre de la residencia o asociación', 'text', 'Nombre del centro')}
              <label className="contract-field"><span>Tipo de centro</span><select value={form.centerType} onChange={e => update('centerType', e.target.value)} aria-invalid={!!errors.centerType}><option value="">Selecciona una opción</option><option>Residencia de mayores</option><option>Centro de día</option><option>Asociación</option><option>Centro sociosanitario</option><option>Otro</option></select>{errors.centerType && <small className="contract-error">{errors.centerType}</small>}</label>
              {field('address', 'Dirección', 'text', 'Calle y número')}{field('city', 'Ciudad', 'text', 'Ciudad')}{field('postalCode', 'Código postal', 'text', 'Código postal')}{field('phone', 'Teléfono de contacto', 'tel', '+34 600 000 000')}{field('taxId', 'CIF / NIF (opcional)', 'text', 'Identificación fiscal')}</div>
          </>}
          {step === 3 && <>
            <div className="contract-section-title"><span>PASO 3 · RESUMEN</span><h2>Todo listo para continuar.</h2><p>Revisa los datos de facturación antes de conectar el método de pago.</p></div>
            <div className="contract-summary"><div><span>Plan seleccionado</span><strong>{plan.name}</strong></div><div><span>Periodicidad</span><strong>{billing === 'annual' ? 'Anual · 2 meses gratis' : 'Mensual'}</strong></div><div><span>Precio del plan</span><strong>{monthlyEquivalent.toLocaleString('es-ES')} € / mes</strong></div><div className="contract-total"><span>{billing === 'annual' ? 'Total anual a cobrar' : 'Total mensual a cobrar'}</span><strong>{amount.toLocaleString('es-ES')} € <small>/{billing === 'annual' ? 'año' : 'mes'}</small></strong></div></div>
            {billing === 'annual' && <p className="contract-annual-note">Con el pago anual abonas 10 mensualidades y disfrutas de 12 meses de servicio.</p>}
            <div className="contract-section-title account-title"><span>DATOS DE FACTURACIÓN</span><h2>¿A quién emitimos la factura?</h2></div>
            <div className="contract-fields">{field('billingName', 'Nombre o razón social', 'text', 'Nombre fiscal')}{field('billingEmail', 'Correo de facturación', 'email', 'facturacion@empresa.com')}{field('billingAddress', 'Dirección fiscal', 'text', 'Dirección completa')}{field('billingTaxId', 'CIF / NIF (opcional)', 'text', 'Identificación fiscal')}</div>
            <div className="contract-payment-placeholder"><LockKeyhole size={18}/><span>La pasarela de pago seguro se conectará en la siguiente fase. En este momento no se realizará ningún cobro.</span></div>
          </>}
          <div className="contract-actions">{step > 1 && <Button type="button" variant="outline" onClick={goBack}><ArrowLeft size={16}/> Atrás</Button>}<Button type="button" variant="hero" className="contract-next" onClick={goNext}>{step === 1 ? 'Continuar' : step === 2 ? 'Revisar contratación' : 'Finalizar revisión'} <ArrowRight size={16}/></Button></div>
          {notice && <p className="contract-notice" role="status">{notice}</p>}
          <p className="contract-secure"><LockKeyhole size={13}/> Tus datos se mantienen en este dispositivo durante este proceso de demostración.</p>
        </section>
        <aside className="contract-aside"><span className="eyebrow">TU SELECCIÓN</span><h3>{plan.name}</h3><p>{plan.residents} residentes · {Number.isFinite(plan.employees) ? `${plan.employees} empleados` : 'Empleados ilimitados'}</p><div className="contract-aside-price"><strong>{amount.toLocaleString('es-ES')} €</strong><span>/{billing === 'annual' ? 'año' : 'mes'}</span></div><div className="contract-aside-line"/><div className="contract-aside-row"><span>Facturación</span><strong>{billing === 'annual' ? 'Anual' : 'Mensual'}</strong></div>{billing === 'annual' && <div className="contract-aside-saving"><CheckCircle2 size={15}/> 2 meses gratis incluidos</div>}<div className="contract-aside-line"/><ul><li><Check size={15}/> Las 10 funcionalidades incluidas</li><li><Check size={15}/> Acceso al panel de gestión</li><li><Check size={15}/> Sin permanencia</li></ul><p className="contract-aside-help">¿Necesitas ayuda? <a href="mailto:hola@menteviva.app">Contacta con nosotros</a></p></aside>
      </div>
      <p className="contract-footnote">Al continuar, aceptas que tus datos se utilicen para preparar la contratación de MENTE VIVA.</p>
    </main>
  </div>;
}
