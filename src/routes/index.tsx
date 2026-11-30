import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Brain, Check, ChevronDown, ChevronUp, ChevronRight, Heart, LogIn, Menu, Users, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { HeroDevices, RealAppStory } from '@/components/mente-viva/real-app-preview';
import { DemoDialog } from '@/components/mente-viva/demo-dialog';
import { plans, priceFor } from '@/lib/plans';
import family from '@/assets/family-moments.jpg';
import reading from '@/assets/senior-reading.jpg.asset.json';
import movement from '@/assets/senior-movement.jpg.asset.json';
import connection from '@/assets/senior-connection.jpg.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'MENTE VIVA · Una mente activa. Una vida llena de posibilidades.' },
    { name: 'description', content: 'MENTE VIVA, la aplicación para personas mayores: juegos, lectura, movimiento y ocio. Planes para residencias y asociaciones desde 99 € al mes.' },
    { property: 'og:title', content: 'MENTE VIVA · Cuidar la mente es cuidar la vida' },
    { property: 'og:description', content: 'Una plataforma para seguir aprendiendo, mantenerse activo y compartir momentos. Descubre MENTE VIVA para tu residencia.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});
const benefits = [
  { icon: Brain, title: 'Estimulación cognitiva.', text: 'Juegos para ejercitar la memoria, la atención y la lógica.', image: reading.url, alt: 'Una pareja comparte una lectura en casa' },
  { icon: Heart, title: 'Bienestar y hábitos activos.', text: 'Movimiento y ejercicios para dar espacio al bienestar de cada día.', image: movement.url, alt: 'Dos personas mayores realizan estiramientos juntos' },
  { icon: Users, title: 'Aprender, disfrutar y conectar.', text: 'Lecturas, entretenimiento y momentos para compartir en familia.', image: connection.url, alt: 'Una mujer mayor comparte una conversación con una mujer joven' },
];
function Brand() { return <a href="#inicio" className="brand" aria-label="MENTE VIVA, inicio"><img src="/mente-viva-logo.webp" alt="" /><span><span className="brand-name">mente viva</span><span className="brand-tag">CUIDAR LA MENTE. VIVIR LA VIDA.</span></span></a>; }
function Index() {
  const [menu, setMenu] = useState(false);
  const [annual, setAnnual] = useState(false);
  const [openFeatures, setOpenFeatures] = useState<string>();
  const [demo, setDemo] = useState(false);
  const [plan, setPlan] = useState<string>();
  const [legal, setLegal] = useState<'privacy'|'terms'|'social'|null>(null);
  const openDemo = (selected?: string) => { setPlan(selected); setDemo(true); setMenu(false); };
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.querySelector('main');
    root?.classList.add('motion-ready');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .08 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
    return () => { observer.disconnect(); root?.classList.remove('motion-ready'); };
  }, []);
  return <>
    <header className="site-header" id="inicio"><Brand/><nav className="desktop-nav" aria-label="Navegación principal"><a href="#descubre">La aplicación</a><a href="#beneficios">Beneficios</a><a href="#precios">Precios</a></nav><div className="header-actions"><Button variant="hero" className="header-cta" onClick={() => openDemo()}>Solicitar información <ArrowUpRight/></Button><a className="login-link" href="/login" aria-label="Acceder al panel de Mente Viva"><LogIn aria-hidden="true"/> Login</a><Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</Button></div>{menu && <nav className="mobile-nav" aria-label="Navegación móvil">{[['descubre','La aplicación'],['beneficios','Beneficios'],['precios','Precios']].map(([id,label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}</nav>}</header>
    <main>
      <section className="hero product-hero" aria-label="MENTE VIVA"><div className="product-hero-copy"><span className="eyebrow">MENTE VIVA · LA APLICACIÓN PARA PERSONAS MAYORES</span><h1>Una mente activa.<br/><em>Una vida llena de posibilidades.</em></h1><p>La aplicación para que las personas mayores sigan jugando, leyendo, aprendiendo y disfrutando de cada día.</p><div className="product-hero-actions"><Button variant="hero" size="premium" asChild><a href="#descubre">Descubrir la aplicación <ArrowUpRight/></a></Button></div></div><HeroDevices/></section>
      <section className="section discover real-discover" id="descubre"><div className="section-inner"><div className="section-heading reveal"><span className="eyebrow">CONOCE LA APLICACIÓN</span><h2>Tu día. Tu ritmo.<br/><span>Muchas formas de disfrutar.</span></h2></div><RealAppStory/></div></section>
      <section className="section benefits compact-benefits" id="beneficios"><div className="section-inner"><div className="section-heading reveal"><span className="eyebrow">BIENESTAR QUE SE COMPARTE</span><h2>Porque cuidar la mente es cuidar<br/>los momentos que compartimos.</h2></div><div className="benefits-three">{benefits.map(b => <article className="benefit-item reveal" key={b.title}><img src={b.image} width={1000} height={667} loading="lazy" alt={b.alt}/><span className="benefit-icon"><b.icon size={20}/></span><h3>{b.title}</h3><p>{b.text}</p></article>)}</div></div></section>
      <section className="section pricing-section" id="precios"><div className="section-inner" id="residencias"><div className="section-heading pricing-heading reveal"><h2><span className="pricing-title-primary">Cuidar mejor.</span><br/><span className="pricing-title-muted">Empieza por elegir tu plan.</span></h2><p>Elige la opción que acompaña las necesidades de tu residencia o asociación.</p></div><div className="billing-toggle" role="group" aria-label="Periodo de facturación"><Button variant="ghost" className={!annual ? 'active' : ''} aria-pressed={!annual} onClick={() => setAnnual(false)}>Mensual</Button><Button variant="ghost" className={annual ? 'active' : ''} aria-pressed={annual} onClick={() => setAnnual(true)}>Anual <small>2 meses gratis</small></Button></div><div className="pricing-grid">{plans.map((p,i) => <article className={`price-plan ${i === 1 ? 'popular' : ''}`} key={p.name}>{i === 1 && <span className="popular-label">RECOMENDADO</span>}<h3>{p.name}</h3><div className="price-number" data-testid={`price-${p.name}`}>{priceFor(p,annual).toLocaleString('es-ES')} €</div><p className="price-period">{annual ? '/año · pago anual' : '/mes'}</p><div className="plan-limits"><p className="resident-limit">Hasta <strong>{p.residents} residentes</strong></p><p className="employee-limit">{Number.isFinite(p.employees) ? <>Hasta <strong>{p.employees} empleados</strong></> : <strong>Empleados ilimitados</strong>}</p></div><button type="button" className="plan-features-trigger" aria-expanded={openFeatures === p.name} aria-controls="selected-plan-features" onClick={() => setOpenFeatures(current => current === p.name ? undefined : p.name)}>{openFeatures === p.name ? 'Ocultar funcionalidades' : 'Ver funcionalidades del plan'}{openFeatures === p.name ? <ChevronUp aria-hidden="true"/> : <ChevronDown aria-hidden="true"/>}</button><Button variant={i === 1 ? 'hero' : 'outline'} size="premium" onClick={() => openDemo(p.name)}>Elegir {p.name}<ArrowUpRight/></Button></article>)}</div>{openFeatures && <section className="plan-features-panel" id="selected-plan-features" aria-live="polite" aria-labelledby="selected-plan-features-title"><h3 id="selected-plan-features-title">Funcionalidades de {plans.find(p => p.name === openFeatures)?.name}</h3><ul>{plans.find(p => p.name === openFeatures)?.features.map(feature => <li key={feature}><Check aria-hidden="true"/><span>{feature}</span></li>)}</ul></section>}<p className="prices-note">Precios en euros. Pago anual: 10 meses de precio, 12 meses para disfrutar.</p></div></section>
      <section className="closing"><img src={family} width={1920} height={1024} loading="lazy" alt="Tres generaciones comparten un momento feliz en familia"/><div className="closing-content reveal"><span className="eyebrow">CUIDAR LA MENTE. CUIDAR LA VIDA.</span><h2>Los mejores momentos<br/>todavía están por llegar.</h2><p>Cada conversación, cada recuerdo y cada sonrisa merece ser disfrutada. En MENTE VIVA creemos que cuidar la mente es también cuidar la vida.</p><Button variant="glass" size="premium" onClick={() => openDemo()}>Solicitar demostración <ArrowUpRight/></Button></div></section>
    </main>
    <footer className="site-footer"><div className="section-inner"><div className="footer-top"><div className="footer-brand"><Brand/><p>Una mente activa. Una vida llena de posibilidades.</p></div><div className="footer-links"><div><strong>MENTE VIVA</strong><a href="#descubre">La aplicación</a><a href="#beneficios">Beneficios</a><a href="#precios">Planes y precios</a></div><div><strong>JUNTOS, MEJOR</strong><a href="#residencias">Para residencias</a><Button variant="link" className="footer-link-button" onClick={() => openDemo()}>Contacto <ArrowUpRight/></Button><Button variant="link" className="footer-link-button" onClick={() => setLegal('social')}>Redes sociales <ArrowUpRight/></Button></div></div></div><div className="footer-bottom"><span>© 2026 MENTE VIVA. Todos los derechos reservados.</span><div><Button variant="link" className="footer-link-button" onClick={() => setLegal('privacy')}>Política de privacidad</Button><Button variant="link" className="footer-link-button" onClick={() => setLegal('terms')}>Términos y condiciones</Button><span>Hecho para vivir mejor <Heart size={10} className="inline ml-1"/></span></div></div></div></footer>
    <DemoDialog open={demo} onOpenChange={setDemo} plan={plan}/>
    <Dialog open={legal !== null} onOpenChange={open => { if (!open) setLegal(null); }}><DialogContent className="demo-dialog"><DialogTitle>{legal === 'privacy' ? 'Política de privacidad' : legal === 'terms' ? 'Términos y condiciones' : 'Conectemos'}</DialogTitle><DialogDescription>{legal === 'social' ? 'MENTE VIVA, más cerca de ti.' : 'Información de MENTE VIVA'}</DialogDescription><div className="legal-body">{legal === 'privacy' ? <><p>El formulario recoge tu nombre, correo profesional, centro y número aproximado de residentes exclusivamente para atender tu solicitud. Los datos no se muestran públicamente ni se utilizan para publicidad en esta página.</p><p>No se emplean cookies publicitarias. La información se guarda en un servicio con acceso restringido.</p><p>La identificación del responsable, el contacto para ejercer tus derechos y los plazos de conservación están pendientes de confirmación antes de la publicación.</p></> : legal === 'terms' ? <><p>Esta página presenta MENTE VIVA y permite solicitar una demostración. Las capturas muestran la aplicación MENTE VIVA.</p><p>Los precios se expresan en dólares estadounidenses. La opción anual equivale a diez mensualidades por doce meses. La solicitud de demostración no supone una contratación ni un cobro.</p><p>Los datos del titular y las condiciones completas de contratación están pendientes de confirmación antes de la publicación.</p></> : <><p>Los perfiles oficiales de MENTE VIVA se incorporarán próximamente.</p><Button variant="hero" onClick={() => { setLegal(null); openDemo(); }}>Contactar con MENTE VIVA <ArrowDownRight/></Button></>}</div></DialogContent></Dialog>
  </>;
}
