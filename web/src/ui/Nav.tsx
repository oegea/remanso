import { Link, useLocation } from 'wouter';
import { Icon, type IconName } from './Icon';
import { WaveMark } from './Wave';
import { L } from '../i18n';

/** Clave del nombre en `L.common.nav`: el texto se lee al pintar, en el idioma vigente. */
type NavKey = keyof typeof L.common.nav;
type Dest = { href: string; key: NavKey; icon: IconName };

export const navLabel = (d: Dest) => L.common.nav[d.key];

const DESTS: Dest[] = [
  { href: '/', key: 'today', icon: 'today' },
  { href: '/diario', key: 'diary', icon: 'diary' },
  { href: '/meditar', key: 'meditate', icon: 'meditate' },
  { href: '/objetivos', key: 'goals', icon: 'goals' },
  { href: '/mas', key: 'more', icon: 'more' },
];

const SIDE_EXTRA: Dest[] = [
  { href: '/cuadernos', key: 'notebooks', icon: 'notebooks' },
  { href: '/tareas', key: 'tasks', icon: 'tasks' },
  { href: '/recordatorios', key: 'reminders', icon: 'reminders' },
  { href: '/revision', key: 'review', icon: 'review' },
  { href: '/impulsos', key: 'impulses', icon: 'impulse' },
  { href: '/sonidos', key: 'sounds', icon: 'sound' },
  { href: '/buscar', key: 'search', icon: 'search' },
  { href: '/ajustes', key: 'settings', icon: 'settings' },
];

function active(loc: string, href: string) {
  if (href === '/') return loc === '/';
  if (loc === '/impulso') loc = '/impulsos'; // el recorrido pertenece a la sección Impulsos
  if (href === '/mas') return ['/mas', ...SIDE_EXTRA.map((d) => d.href)].some((h) => loc === h || loc.startsWith(h + '/'));
  return loc === href || loc.startsWith(href + '/');
}

/** Barra inferior (móvil). */
export function TabBar() {
  const [loc] = useLocation();
  return (
    <nav className="tabbar" aria-label={L.common.sections}>
      {DESTS.map((d) => (
        <Link key={d.href} href={d.href} className={`tab ${active(loc, d.href) ? 'is-active' : ''}`} aria-current={active(loc, d.href) ? 'page' : undefined}>
          <Icon name={d.icon} />
          <span>{navLabel(d)}</span>
        </Link>
      ))}
    </nav>
  );
}

/** Barra lateral (escritorio): todos los destinos visibles. */
export function Sidebar() {
  const [loc] = useLocation();
  const all = [...DESTS.filter((d) => d.href !== '/mas'), ...SIDE_EXTRA];
  return (
    <nav className="sidebar" aria-label={L.common.sections}>
      <div className="sidebar-brand row">
        <WaveMark size={24} className="t-muted" />
        <span style={{ fontWeight: 600 }}>Remanso</span>
      </div>
      {all.map((d) => (
        <Link key={d.href} href={d.href} className={`side-item ${active(loc, d.href) ? 'is-active' : ''}`} aria-current={active(loc, d.href) ? 'page' : undefined}>
          <Icon name={d.icon} />
          <span>{navLabel(d)}</span>
        </Link>
      ))}
    </nav>
  );
}

export { SIDE_EXTRA };
