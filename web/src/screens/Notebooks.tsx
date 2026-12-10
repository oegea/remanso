import { useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'wouter';
import { session } from '../app/session';
import { bumpData, useDataVersion } from '../app/useSession';
import * as nb from '../domain/notebooks';
import { fmtDateCompact, tsToDay } from '../domain/dates';
import { Topbar } from '../ui/Topbar';
import { Icon } from '../ui/Icon';
import { Prompt, Confirm, Choice } from '../ui/Sheet';
import { announce } from '../ui/Live';
import { T } from '../text/texts';
import { L, fmt, plural } from '../i18n';

export function NotebookList() {
  const dataVersion = useDataVersion();
  const db = session.db!;
  const [showArchived, setShowArchived] = useState(false);
  const books = useMemo(() => nb.listNotebooks(db, showArchived), [db, dataVersion, showArchived]);
  const [sheet, setSheet] = useState<null | 'new' | { rename: nb.Notebook } | { del: nb.Notebook } | { menu: nb.Notebook }>(null);
  const [, navigate] = useLocation();
  const menuFor = sheet && typeof sheet === 'object' && 'menu' in sheet ? sheet.menu : null;
  return (
    <div className="screen">
      <Topbar title={T.NOTEBOOKS} actions={<button className="btn btn-primary" onClick={() => setSheet('new')}><Icon name="plus" /> {L.notes.newNotebook}</button>} />
      <div className="content screen-body">
        {books.length === 0 ? (
          <div className="empty"><p>{T.NOTEBOOKS_EMPTY[0]}</p><p>{L.notes.notebooksHint}</p></div>
        ) : (
          <div className="list">
            {books.map((b) => (
              <div key={b.id} className="list-item">
                <Link href={`/cuadernos/${b.id}`} className="grow" style={{ color: b.archived ? 'var(--ink-2)' : 'var(--ink)' }}>
                  <div>{b.name}</div>
                  <div className="meta">{b.archived ? T.NOTEBOOK_ARCHIVED + ' · ' : ''}{plural(b.note_count, L.notes.noteCount)}</div>
                </Link>
                <button className="btn btn-icon" aria-label={fmt(L.notes.notebookOptions, { name: b.name })} onClick={() => setSheet({ menu: b })}><Icon name="more" /></button>
              </div>
            ))}
          </div>
        )}
        <button className="btn btn-text" style={{ marginTop: 16 }} onClick={() => setShowArchived(!showArchived)}>{showArchived ? L.notes.hideArchivedNotebooks : L.notes.showArchivedNotebooks}</button>
      </div>
      <Prompt open={sheet === 'new'} onClose={() => setSheet(null)} title={T.NOTEBOOK_NAME_PROMPT} submitLabel={L.notes.create}
        onSubmit={(v) => { if (v.trim()) { const id = nb.createNotebook(db, v); bumpData(); navigate(`/cuadernos/${id}`); } }} />
      <Choice open={!!menuFor} onClose={() => setSheet(null)} title={menuFor?.name ?? ''} options={[L.notes.rename, menuFor?.archived ? T.UNARCHIVE : T.ARCHIVE, L.notes.deleteNotebookAndNotes]}
        onPick={(i) => {
          if (!menuFor) return;
          if (i === 0) setSheet({ rename: menuFor });
          else if (i === 1) { nb.setNotebookArchived(db, menuFor.id, !menuFor.archived); bumpData(); }
          else setSheet({ del: menuFor });
        }} />
      <Prompt open={!!(sheet && typeof sheet === 'object' && 'rename' in sheet)} onClose={() => setSheet(null)} title={T.NOTEBOOK_NAME_PROMPT}
        initial={sheet && typeof sheet === 'object' && 'rename' in sheet ? sheet.rename.name : ''}
        onSubmit={(v) => { if (sheet && typeof sheet === 'object' && 'rename' in sheet && v.trim()) { nb.renameNotebook(db, sheet.rename.id, v, sheet.rename.description); bumpData(); } }} />
      <Confirm open={!!(sheet && typeof sheet === 'object' && 'del' in sheet)} onClose={() => setSheet(null)} destructive title={L.notes.deleteNotebookTitle} body={T.NOTEBOOK_DELETE_CONFIRM} confirmLabel={L.notes.delete}
        onConfirm={() => { if (sheet && typeof sheet === 'object' && 'del' in sheet) { nb.deleteNotebook(db, sheet.del.id); bumpData(); announce(L.notes.notebookDeleted); } }} />
    </div>
  );
}

export function NoteList() {
  const dataVersion = useDataVersion();
  const { nb: nbStr } = useParams<{ nb: string }>();
  const nbId = Number(nbStr);
  const db = session.db!;
  const [, navigate] = useLocation();
  const [showArchived, setShowArchived] = useState(false);
  const book = useMemo(() => nb.getNotebook(db, nbId), [db, dataVersion, nbId]);
  const notes = useMemo(() => nb.listNotes(db, nbId, showArchived), [db, dataVersion, nbId, showArchived]);
  const [sheet, setSheet] = useState<null | 'new'>(null);
  if (!book) return null;
  return (
    <div className="screen">
      <Topbar title={book.name} back="/cuadernos" actions={<button className="btn btn-primary" onClick={() => setSheet('new')}><Icon name="plus" /> {L.notes.newNote}</button>} />
      <div className="content screen-body">
        {notes.length === 0 ? (
          <div className="empty"><p>{T.NOTES_EMPTY[0]}</p><p>{L.notes.notesEmptyHint}</p></div>
        ) : (
          <div className="list">
            {notes.map((n) => (
              <Link key={n.id} href={`/cuadernos/${nbId}/${n.id}`} className="entry-row">
                <div className="row">
                  {n.pinned && <Icon name="pin" size={14} className="t-muted" aria-label={T.NOTE_PINNED} />}
                  <span className="title ellipsis" style={{ color: n.archived ? 'var(--ink-2)' : undefined }}>{n.title || L.notes.untitled}</span>
                  <span className="grow" />
                  <span className="t-foot t-faint">{fmtDateCompact(tsToDay(n.updated_at))}</span>
                </div>
                {n.preview && <div className="preview">{n.preview}</div>}
              </Link>
            ))}
          </div>
        )}
        <button className="btn btn-text" style={{ marginTop: 16 }} onClick={() => setShowArchived(!showArchived)}>{showArchived ? L.notes.hideArchivedNotes : L.notes.showArchivedNotes}</button>
      </div>
      <Prompt open={sheet === 'new'} onClose={() => setSheet(null)} title={T.NOTE_TITLE_PROMPT} submitLabel={L.notes.create}
        onSubmit={(v) => { const id = nb.createNote(db, nbId, v); bumpData(); navigate(`/cuadernos/${nbId}/${id}?nueva=1`); }} />
    </div>
  );
}
