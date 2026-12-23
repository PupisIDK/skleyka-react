import { useLocation } from 'react-router-dom';
import { ExternalLink, Bookmark } from 'lucide-react';
import { courseImage, money, hoursLabel } from '../data/courses';
import BackLink from '../components/BackLink';
// Подробная информация об одном курсе и его программе.
export default function CourseDetails({ course, saved, onToggle }) {
  // Адрес предыдущего каталога нужен для возврата с сохранёнными фильтрами.
  const { state } = useLocation();
  const c = course;
  const facts = [
    ['Программа для работы', c.program],
    ['Устройство', c.device],
    ['Уровень', c.level],
    ['Объём занятий', hoursLabel(c.hours)],
  ];
  return (
    <section className="inner">
      <BackLink to={state?.catalogPath || '/catalog'} />
      <div className="detail-top">
        <div>
          <h1>{c.title}</h1>
          <p className="lead">{c.description}</p>
          <dl>
            {facts.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <h2 className="detail-price">{money(c.price)}</h2>
          <div className="actions">
            {c.url && (
              <a className="btn primary" href={c.url} target="_blank" rel="noreferrer">
                На сайт школы <ExternalLink size={16} />
              </a>
            )}
            <button className="btn" aria-pressed={saved} onClick={() => onToggle(c.id)}>
              <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
              {saved ? 'В избранном' : 'В избранное'}
            </button>
          </div>
        </div>
        <img className="detail-cover" src={courseImage(c)} alt={c.photoAlt || c.title} />
      </div>
      <div className="detail-bottom">
        <section>
          <h2>План занятий</h2>
          <ol>
            {c.modules.map((part, index) => (
              <li key={index}>{part}</li>
            ))}
          </ol>
        </section>
        <section>
          <h2>Итоговая работа</h2>
          <p>{c.practice}</p>
          <p className="muted">Школа / ресурс: {c.author}</p>
        </section>
      </div>
    </section>
  );
}
