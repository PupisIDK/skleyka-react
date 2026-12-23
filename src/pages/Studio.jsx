import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import EmptyState from '../components/EmptyState';
import { courseImage } from '../data/courses';

// Страница управления курсами: просмотр, создание, изменение и удаление.
export default function Studio({ courses, remove }) {
  // pending хранит курс, выбранный для удаления, до подтверждения.
  const [pending, setPending] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const dialog = useRef(null);
  const create = (
    <Link className="btn primary" to="/studio/new">
      <Plus size={18} />
      Создать курс
    </Link>
  );
  return (
    <section className="inner">
      <div className="page-head">
        <h1>Управление курсами</h1>
        {create}
      </div>
      {courses.length ? (
        <ul className="studio-list">
          {courses.map((c) => (
            <li key={c.id}>
              <img src={courseImage(c)} alt="" />
              <div className="studio-name">
                <span>{c.category}</span>
                <Link to={'/courses/' + c.id}>{c.title}</Link>
                <small>{c.author}</small>
              </div>
              <div className="actions">
                <Link
                  className="icon-btn"
                  aria-label={'Редактировать: ' + c.title}
                  to={'/studio/' + c.id + '/edit'}
                >
                  <Pencil size={17} />
                </Link>
                <button
                  className="icon-btn danger-icon"
                  aria-label={'Удалить: ' + c.title}
                  onClick={() => {
                    setPending(c);
                    dialog.current.showModal();
                  }}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title="В каталоге пока нет курсов">Создайте первый курс в студии.</EmptyState>
      )}
      <dialog ref={dialog} aria-labelledby="delete-heading" onClose={() => { setPending(null); setError(''); }}>
        <h2 id="delete-heading">Удалить курс?</h2>
        <p>
          Курс «{pending?.title}» исчезнет из каталога и избранного. Восстановить его будет нельзя.
        </p>
        {error && <p role="alert" className="error">{error}</p>}
        <div className="dialog-actions">
          <button className="btn" autoFocus disabled={busy} onClick={() => dialog.current.close()}>
            Отмена
          </button>
          <button
            className="btn danger"
            disabled={busy}
            onClick={async () => {
              setBusy(true); setError('');
              try { if (pending) await remove(pending.id); dialog.current.close(); }
              catch (err) { setError(err.message); }
              finally { setBusy(false); }
            }}
          >
            Удалить
          </button>
        </div>
      </dialog>
    </section>
  );
}
