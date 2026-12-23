import { Link, createSearchParams } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import EmptyState from '../components/EmptyState';
// Страница избранного: сохранённые курсы и выбор для сравнения.
export default function Saved({ courses, saved, onToggle, selected, setSelected }) {
  const list = courses.filter((c) => saved.includes(c.id));

  // Для сравнения можно отметить до трёх курсов.
  function select(id) {
    setSelected((previous) =>
      previous.includes(id) ? previous.filter((key) => key !== id) : [...previous, id].slice(0, 3),
    );
  }
  return (
    <section className="inner">
      <h1>Избранное</h1>
      {list.length ? (
        <>
          <div className="selection-bar">
            <p>Отметьте от двух до трёх курсов для сравнения.</p>
            {selected.length >= 2 ? (
              <Link className="btn primary" to={'/compare?' + createSearchParams({ id: selected })}>
                Сравнить ({selected.length})
              </Link>
            ) : (
              <button className="btn" disabled>
                Сравнить ({selected.length})
              </button>
            )}
          </div>
          <div className="course-grid saved-grid">
            {list.map((c) => (
              <CourseCard key={c.id} course={c} saved onToggle={onToggle}>
                <label className="check compare-check">
                  <input
                    type="checkbox"
                    checked={selected.includes(c.id)}
                    onChange={() => select(c.id)}
                    disabled={!selected.includes(c.id) && selected.length >= 3}
                  />
                  Для сравнения
                </label>
              </CourseCard>
            ))}
          </div>
        </>
      ) : (
        <EmptyState
          title="Пока нет избранных курсов"
          action={
            <Link className="btn primary" to="/catalog">
              Перейти в каталог
            </Link>
          }
        >
          Сохраните интересный курс с помощью закладки на карточке.
        </EmptyState>
      )}
    </section>
  );
}
