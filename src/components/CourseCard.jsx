import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { courseImage, hoursLabel, money } from '../data/courses';

// Карточка одного курса. course — данные курса, saved — наличие в избранном.
// onToggle — функция для закладки, children — дополнительные элементы карточки.
export default function CourseCard({
  course,
  saved,
  onToggle,
  catalogPath = '/catalog',
  children,
}) {
  return (
    <article className="card">
      {/* Фото курса и кнопка добавления в избранное. */}
      <div className="cover">
        <img src={courseImage(course)} alt={course.photoAlt || course.title} />
        <button
          className={'bookmark' + (saved ? ' marked' : '')}
          aria-label={(saved ? 'Убрать из избранного: ' : 'В избранное: ') + course.title}
          aria-pressed={saved}
          onClick={() => onToggle(course.id)}
        >
          <Bookmark size={22} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="card-body">
        <h2>{course.title}</h2>
        <p className="description">{course.description}</p>
        <div className="meta">
          {course.program} <i>·</i> {course.device}
        </div>
        <div className="card-facts">
          <span className="muted">
            {course.level} <i>·</i> {hoursLabel(course.hours)}
          </span>
          <small>{course.author}</small>
        </div>
        <div className="card-actions">
          <span className={'price' + (course.price ? ' paid' : '')}>{money(course.price)}</span>
          <Link
            className="btn primary"
            aria-label={'О курсе: ' + course.title}
            to={'/courses/' + course.id}
            state={{ catalogPath }}
          >
            О курсе
          </Link>
        </div>
        {/* Дополнительный флажок выбора курса на странице избранного. */}
        {children}
      </div>
    </article>
  );
}
