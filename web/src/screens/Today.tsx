import { useMemo, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { session } from '../app/session';
import { bumpData, useDataVersion } from '../app/useSession';
import * as diary from '../domain/diary';
import * as tk from '../domain/tasks';
import * as rm from '../domain/reminders';
import * as goals from '../domain/goals';
import * as actions from '../domain/actions';
import * as reviews from '../domain/reviews';
import * as prompts from '../domain/prompts';
import * as imp from '../domain/impulses';
import * as sup from '../domain/support';
import { Answers } from './Review';
import { TaskDetail, TaskList } from './Tasks';
import { SupportSheet } from './Support';
import { HELP } from '../text/help';
import { fmtDateLong, fmtRelativeDays, fmtDateCompact, fmtTime, today, nowTs, tsToDay, weekStart } from '../domain/dates';
import { Icon, type IconName } from '../ui/Icon';
import { WaveMark } from '../ui/Wave';
import { announce } from '../ui/Live';
import { T } from '../text/texts';
import { L, fmt, plural } from '../i18n';

/**
 * Lo de hoy en la pantalla de resumen: vencidas y previstas o con límite hoy, hasta
 * TODAY_MAX (una lista corta de prioridades, como las «informal priority lists» que
 * describen Bellotti et al., 2004); debajo, más apagado, lo de los próximos días.
 */
const TODAY_MAX = 6;
const NEXT_MAX = 3;

/** Hoy: la fecha y, sólo si existen, lo pendiente y lo previsto. */
export function Today() {
  const dataVersion = useDataVersion();
  const db = session.db!;
  const [, navigate] = useLocation();
  const t = today();
  const now = nowTs();
  const data = useMemo(() => {
    const lastEntry = diary.lastEntryDay(db);
    const pending = tk.countPending(db, t);
    const todayTasks = tk.forToday(db, t);
    const nextTasks = tk.forNextDays(db, t);
    const due = rm.due(db, now);
    const active = goals.activeCount(db);
    const acts = actions.listActive(db).filter((a) => Schedule_plannedOn(a, t)).map((a) => ({ a, st: actions.statusOn(db, a.id, t) }));
    const dueGoals = goals.dueForReview(db, now).length;
    const weekly = reviews.weeklyAvailable(db, t, session.state.prefs.weeklyReviewDay);
    const hour = new Date().getHours();
    const openOn = prompts.setEnabled(db, 'open') && !reviews.doneToday(db, 'open', t);
    const closeOn = prompts.setEnabled(db, 'close') && !reviews.doneToday(db, 'close', t);
    // La apertura se propone al abrir la aplicación; el cierre, a partir de las ocho de la tarde.
    const openAvail = openOn && hour < 20;
    const closeAvail = closeOn && hour >= 20;
    const propose: 'open' | 'close' | null = openAvail && !reviews.dismissed(db, 'open', t) ? 'open' : closeAvail && !reviews.dismissed(db, 'close', t) ? 'close' : null;
    const openAnswers = reviews.todayAnswers(db, 'open', t);
    const closeAnswers = reviews.todayAnswers(db, 'close', t);
    const impulses7 = imp.pattern(db, null, now).total_7;
    const lastOpen = Number(db.scalar<string>("SELECT value FROM settings WHERE key = 'last_open'") ?? 0);
    const support = sup.shouldShow(db, now);
    return { lastEntry, pending, todayTasks, nextTasks, support, due, active, acts, dueGoals, weekly, lastOpen, openAvail, closeAvail, propose, openAnswers, closeAnswers, impulses7 };
  }, [db, dataVersion, t, now]);

  const [openTask, setOpenTask] = useState<tk.Task | null>(null);
  const [support, setSupport] = useState(false);
  const write = () => {
    const id = diary.create(db);
    bumpData();
    navigate(`/diario/${id}?nueva=1`);
  };
  const empty = !data.lastEntry && data.pending === 0 && data.due.length === 0 && data.active === 0 && !data.propose && data.impulses7 === 0;

  return (
    <div className="screen">
      <div className="content screen-body">
        <header className="today-date">
          <div className="brand-mobile" aria-hidden="true"><WaveMark size={26} className="t-muted" /></div>
          <h1 className="t-date">{fmtDateLong(t)}</h1>
        </header>
        <WelcomeBack lastOpen={data.lastOpen} pending={data.pending} due={data.due.length} />
        {data.propose && (
          <section className="card stack" style={{ marginBottom: 16 }} aria-labelledby="h-propose">
            <h2 id="h-propose" className="t-lead" style={{ fontWeight: 600 }}>{data.propose === 'open' ? HELP.TODAY_CARD_OPEN_TITLE : HELP.TODAY_CARD_CLOSE_TITLE}</h2>
            <p className="t-muted">{data.propose === 'open' ? HELP.TODAY_CARD_OPEN_BODY : HELP.TODAY_CARD_CLOSE_BODY}</p>
            <div className="row">
              <button className="btn btn-primary" onClick={() => navigate(`/revision/sesion/${data.propose}`)}>{HELP.TODAY_CARD_START}</button>
              <button className="btn btn-text" onClick={() => { reviews.dismiss(db, data.propose!, t); bumpData(); }}>{HELP.TODAY_CARD_LATER}</button>
            </div>
          </section>
        )}
        <section className="stack" aria-labelledby="h-escribir">
          <button className="card row" style={{ width: '100%', textAlign: 'left' }} onClick={write}>
            <Icon name="diary" className="t-muted" />
            <span className="grow">
              <span id="h-escribir" className="t-lead" style={{ fontWeight: 600, display: 'block' }}>{L.today.write}</span>
              <span className="t-foot t-muted">{data.lastEntry ? fmt(L.today.lastEntry, { when: fmtRelativeDays(data.lastEntry, t) }) : T.HOME_NO_ENTRIES}</span>
            </span>
            <Icon name="forward" className="t-faint" />
          </button>
          <Shortcuts />
        </section>

        {data.openAnswers.length > 0 && (
          <section className="stack" style={{ marginTop: 24 }} aria-labelledby="h-open-ans">
            <h2 id="h-open-ans" className="list-head" style={{ padding: 0 }}>{HELP.TODAY_ANSWERS_OPEN}</h2>
            <div className="card"><Answers answers={data.openAnswers} /></div>
          </section>
        )}
        {data.closeAnswers.length > 0 && (
          <section className="stack" style={{ marginTop: 24 }} aria-labelledby="h-close-ans">
            <h2 id="h-close-ans" className="list-head" style={{ padding: 0 }}>{HELP.TODAY_ANSWERS_CLOSE}</h2>
            <div className="card"><Answers answers={data.closeAnswers} /></div>
          </section>
        )}
        {data.due.length > 0 && (
          <section className="stack" style={{ marginTop: 24 }} aria-labelledby="h-rec">
            <h2 id="h-rec" className="list-head" style={{ padding: 0 }}>{T.REMINDERS_DUE}</h2>
            <div className="card" style={{ padding: '0 16px' }}>
              {data.due.slice(0, 3).map((r) => (
                <div key={r.id} className="list-item" style={{ minHeight: 48 }}>
                  <span className="t-foot num" style={{ color: 'var(--warn)' }}>{tsToDay(rm.effectiveAt(r)) === t ? fmt(L.today.dueToday, { time: fmtTime(rm.effectiveAt(r)) }) : fmtDateCompact(tsToDay(rm.effectiveAt(r)), t)}</span>
                  <span className="grow ellipsis">{r.title}</span>
                  <button className="btn btn-text" onClick={() => { rm.dismiss(db, r.id); bumpData(); announce(L.today.reminderClosed); }}>{L.today.done}</button>
                </div>
              ))}
              {data.due.length > 3 && <Link href="/recordatorios" className="list-item t-foot">{fmt(L.today.andMore, { n: data.due.length - 3 })}</Link>}
            </div>
          </section>
        )}

        {data.acts.length > 0 && (
          <section className="stack" style={{ marginTop: 24 }} aria-labelledby="h-hoy">
            <h2 id="h-hoy" className="list-head" style={{ padding: 0 }}>{T.HOME_TODAY}</h2>
            <div className="card" style={{ padding: '0 16px' }}>
              {data.acts.map(({ a, st }) => (
                // Toda la fila marca la acción (el texto no lleva a ningún sitio): la bolita sólo enseña el estado.
                <button key={a.id} className="list-item" style={{ minHeight: 48 }} aria-label={fmt(st === true ? L.today.actionDone : st === false ? L.today.actionNotDone : L.today.actionBlank, { name: a.name })}
                  onClick={() => { const next = st === undefined ? true : st ? false : null; actions.log(db, a.id, t, next, ''); bumpData(); if (next === false) announce(`${T.LAPSE_LINE1}`); }}>
                  <span className="check-slot" aria-hidden="true"><span className={`dot ${st === true ? 'is-done' : st === false ? 'is-not' : 'is-blank'}`} style={{ width: 20, height: 20 }} /></span>
                  <span className="grow"><span>{a.name}</span>{a.cue && <span className="meta" style={{ display: 'block' }}>{a.cue}</span>}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {(data.todayTasks.length > 0 || data.nextTasks.length > 0) && (
          <section className="stack" style={{ marginTop: 24 }} aria-labelledby="h-tasks">
            <h2 id="h-tasks" className="list-head" style={{ padding: 0 }}>{HELP.TODAY_TASKS}</h2>
            {data.todayTasks.length === 0 ? <p className="t-foot t-muted">{T.TASKS_EMPTY_TODAY[0]}</p> : (
              <div className="card" style={{ padding: '0 16px' }}>
                <TaskList tasks={data.todayTasks.slice(0, TODAY_MAX)} today={t} onOpen={setOpenTask} bucket="today" />
                {data.todayTasks.length > TODAY_MAX && <Link href="/tareas" className="list-item t-foot">{fmt(L.today.andMore, { n: data.todayTasks.length - TODAY_MAX })}</Link>}
              </div>
            )}
            {data.nextTasks.length > 0 && (
              <div className="stack" style={{ gap: 4 }}>
                <h3 className="t-foot t-muted" style={{ fontWeight: 600, margin: '8px 0 0' }}>{HELP.TODAY_TASKS_NEXT}</h3>
                <TaskList tasks={data.nextTasks.slice(0, NEXT_MAX)} today={t} onOpen={setOpenTask} muted />
              </div>
            )}
            <Link href="/tareas" className="btn btn-text" style={{ alignSelf: 'flex-start', marginLeft: -8 }}>{HELP.TODAY_TASKS_ALL}</Link>
          </section>
        )}

        <section className="stack" style={{ marginTop: 24 }}>
          {data.active > 0 && <Link href="/objetivos" className="list-item"><Icon name="goals" className="t-muted" /><span className="grow">{plural(data.active, L.today.activeGoals)}{data.dueGoals ? ` · ${fmt(L.today.goalsDue, { n: data.dueGoals })}` : ''}</span><Icon name="forward" className="t-faint" /></Link>}
          {data.openAvail && <Link href="/revision/sesion/open" className="list-item"><Icon name="review" className="t-muted" /><span className="grow">{HELP.TODAY_OPEN_LINK}</span><Icon name="forward" className="t-faint" /></Link>}
          {data.closeAvail && <Link href="/revision/sesion/close" className="list-item"><Icon name="review" className="t-muted" /><span className="grow">{HELP.TODAY_CLOSE_LINK}</span><Icon name="forward" className="t-faint" /></Link>}
          {data.impulses7 > 0 && <Link href="/impulsos" className="list-item"><Icon name="impulse" className="t-muted" /><span className="grow">{plural(data.impulses7, L.today.impulsesWeek)}</span><Icon name="forward" className="t-faint" /></Link>}
          {data.weekly && <Link href="/revision" className="list-item"><Icon name="review" className="t-muted" /><span className="grow">{L.today.weeklyAvailable}</span><Icon name="forward" className="t-faint" /></Link>}
        </section>

        {data.support && (
          <section className="card stack" style={{ marginTop: 24 }} aria-labelledby="h-support">
            <h2 id="h-support" className="t-lead" style={{ fontWeight: 600 }}>{HELP.SUPPORT_TITLE}</h2>
            {HELP.SUPPORT_BODY.map((p) => <p key={p} className="t-muted">{p}</p>)}
            <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
              <button className="btn btn-primary" onClick={() => setSupport(true)}>{HELP.SUPPORT_GO}</button>
              <button className="btn btn-text" onClick={() => { sup.later(db, now); bumpData(); }}>{HELP.SUPPORT_LATER}</button>
              <button className="btn btn-text" onClick={() => { sup.never(db); bumpData(); announce(L.today.supportNever); }}>{HELP.SUPPORT_NEVER}</button>
            </div>
            <p className="t-foot t-faint" style={{ margin: 0 }}>{HELP.SUPPORT_OPENS}</p>
          </section>
        )}

        {empty && <div className="stack" style={{ marginTop: 24 }}>{HELP.TODAY_EMPTY.map((p) => <p key={p} className="t-muted">{p}</p>)}</div>}
      </div>
      {openTask && <TaskDetail task={openTask} onClose={() => setOpenTask(null)} />}
      <SupportSheet open={support} onClose={() => setSupport(false)} />
    </div>
  );
}

/**
 * Atajos a secciones que viven en «Más»: una fila con desplazamiento horizontal en móvil, a
 * pocas, con la última asomando para que se vea que sigue (NN/g: ≤ 5 elementos, ilusión de
 * continuidad). Nada esencial depende de ellos: todo está también en «Más». En escritorio la
 * barra lateral ya lo muestra todo, así que no aparecen.
 */
const shortcuts = (): { href: string; label: string; icon: IconName }[] => [
  { href: '/impulsos', label: L.today.shortcutImpulses, icon: 'impulse' },
  { href: '/sonidos', label: L.today.shortcutSounds, icon: 'sound' },
  { href: '/tareas', label: L.today.shortcutTasks, icon: 'tasks' },
  { href: '/revision', label: L.today.shortcutReview, icon: 'review' },
  { href: '/cuadernos', label: L.today.shortcutNotebooks, icon: 'notebooks' },
];

function Shortcuts() {
  return (
    <nav className="shortcuts" aria-label={L.today.shortcuts}>
      {shortcuts().map((s) => (
        <Link key={s.href} href={s.href} className="shortcut">
          <Icon name={s.icon} size={22} />
          <span>{s.label}</span>
        </Link>
      ))}
    </nav>
  );
}

function Schedule_plannedOn(a: actions.Action, day: string): boolean {
  return actions.Schedule.plannedOn(a.schedule, day);
}

/** Aviso único y neutro al volver tras ≥ 3 días (regla E §8.13). */
function WelcomeBack({ lastOpen, pending, due }: { lastOpen: number; pending: number; due: number }) {
  const db = session.db!;
  const t = today();
  const days = lastOpen ? Math.floor((Date.now() / 1000 - lastOpen) / 86_400) : 0;
  const shownKey = `welcome_shown_${weekStart(t)}_${t}`;
  const already = sessionStorage.getItem(shownKey);
  if (!lastOpen || days < 3 || already || (pending + due === 0)) {
    if (!already) { db.run("INSERT INTO settings(key, value) VALUES ('last_open', ?1) ON CONFLICT(key) DO UPDATE SET value = excluded.value", [String(Math.floor(Date.now() / 1000))]); sessionStorage.setItem(shownKey, '1'); }
    return null;
  }
  return (
    <div className="notice stack" style={{ marginBottom: 16 }}>
      <p>{fmt(T.WELCOME_BACK_LINE1, { n: days })}</p>
      <p>{fmt(T.WELCOME_BACK_LINE2, { t: plural(pending, T.WELCOME_BACK_TASKS), r: plural(due, T.WELCOME_BACK_REMINDERS) })}</p>
      <p className="t-muted">{T.WELCOME_BACK_LINE3}</p>
      <button className="btn btn-text" onClick={() => { sessionStorage.setItem(shownKey, '1'); db.run("INSERT INTO settings(key, value) VALUES ('last_open', ?1) ON CONFLICT(key) DO UPDATE SET value = excluded.value", [String(Math.floor(Date.now() / 1000))]); bumpData(); }}>{L.today.gotIt}</button>
    </div>
  );
}
