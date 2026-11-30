import { useEffect, useRef, useState } from 'react';
import { BookOpen, Brain, Heart, House } from 'lucide-react';
import { Button } from '@/components/ui/button';
import home from '@/assets/app-home.png.asset.json';
import games from '@/assets/app-games.png.asset.json';
import reading from '@/assets/app-reading.png.asset.json';
import movement from '@/assets/app-movement.png.asset.json';

const features = [
  { name: 'Inicio', icon: House, title: 'Tu día empieza aquí.', text: 'Tu espacio para descubrir la rutina de hoy y disfrutar de música y radio.', image: home.url, alt: 'Pantalla real de Inicio de MENTE VIVA con la pestaña Inicio seleccionada' },
  { name: 'Juegos', icon: Brain, title: 'Un reto para cada día.', text: 'Memoria, atención y lógica. Bingo, sudoku y sopa de letras para seguir jugando a tu ritmo.', image: games.url, alt: 'Pantalla real de Juegos de MENTE VIVA con bingo, sudoku y sopa de letras' },
  { name: 'Leer', icon: BookOpen, title: 'Siempre hay otra historia.', text: 'Historias, poesía y libros. Un espacio para alimentar la curiosidad y disfrutar de la lectura.', image: reading.url, alt: 'Pantalla real de Leer de MENTE VIVA con historias, recuerdos y poesía' },
  { name: 'Actívate', icon: Heart, title: 'Cuerpo y ánimo en marcha.', text: 'Ejercicios físicos y movimiento. Estiramientos y actividades para cultivar hábitos activos.', image: movement.url, alt: 'Pantalla real de Actívate de MENTE VIVA con ejercicios y estiramientos' },
];

export function DeviceFrame({ image, alt, tablet = false, eager = false }: { image: string; alt: string; tablet?: boolean; eager?: boolean }) {
  return <div className={`real-device ${tablet ? 'real-tablet' : 'real-phone'}`}><span className="device-camera" aria-hidden="true"/><div className="device-screen"><img src={image} alt={alt} width={768} height={1670} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} /></div></div>;
}

export function HeroDevices() {
  return <div className="hero-devices"><DeviceFrame image={games.url} alt="MENTE VIVA: pantalla real de Juegos en un iPad" tablet eager /><DeviceFrame image={home.url} alt="MENTE VIVA: pantalla real de Inicio en un iPhone" eager /></div>;
}

export function RealAppStory() {
  const [active, setActive] = useState(0);
  const story = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const steps = story.current?.querySelectorAll<HTMLElement>('[data-feature]');
    if (!steps) return;
    let observer: IntersectionObserver | undefined;
    const observe = () => {
      observer?.disconnect();
      const focus = window.innerHeight * (window.matchMedia('(max-width: 760px)').matches ? .77 : .53);
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset['feature']));
        });
      }, { rootMargin: `-${focus}px 0px -${window.innerHeight - focus - 2}px 0px`, threshold: 0 });
      steps.forEach(step => observer?.observe(step));
    };
    observe();
    window.addEventListener('resize', observe);
    return () => { observer?.disconnect(); window.removeEventListener('resize', observe); };
  }, []);
  return <div className="real-app-story" ref={story}>
    <div className="story-device-sticky"><div className="story-device"><div className="real-device real-phone"><span className="device-camera" aria-hidden="true"/><div className="device-screen">{features.map((feature, i) => <img key={feature.name} src={feature.image} alt={feature.alt} width={768} height={1670} loading="lazy" className={active === i ? 'screen-active' : ''} aria-hidden={active !== i} />)}</div></div></div><div className="story-tabs" role="tablist" aria-label="Áreas de la aplicación">{features.map((feature, i) => <Button key={feature.name} variant="ghost" role="tab" id={`feature-tab-${i}`} aria-controls={`feature-${i}`} aria-selected={active === i} className={active === i ? 'active' : ''} onClick={() => {
      const target = document.getElementById(`feature-${i}`);
      if (!target) return;
      setActive(i);
      const focus = window.innerHeight * (window.matchMedia('(max-width: 760px)').matches ? .77 : .53);
      window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top + target.offsetHeight / 2 - focus, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }}><feature.icon />{feature.name}</Button>)}</div></div>
    <div className="story-steps">{features.map((feature, i) => <article id={`feature-${i}`} key={feature.name} data-feature={i} className={`story-step ${active === i ? 'active' : ''}`} role="tabpanel" aria-labelledby={`feature-tab-${i}`}><span className="eyebrow">0{i + 1} / {feature.name.toUpperCase()}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div>
  </div>;
}