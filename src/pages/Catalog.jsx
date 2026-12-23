import { useLocation, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { categories, programs, devices, levels, counted } from '../data/courses';
import CourseCard from '../components/CourseCard';
import EmptyState from '../components/EmptyState';

const filters = [
  ['program', 'Программа для работы', programs],
  ['device', 'Устройство', devices],
  ['level', 'Уровень', levels],
  ['category', 'Направление', categories],
];
const normalize = (text) => text.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();
// Страница каталога: поиск, фильтры и список карточек.
export default function Catalog({ courses, saved, onToggle }) {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const query = params.get('q') || '';
  const words = normalize(query).split(/\s+/).filter(Boolean);

  // Обновляет выбранный фильтр в адресе страницы, не сбрасывая остальные.
  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  function reset() {
    setParams({}, { replace: true });
  }
  // Отбирает курсы, подходящие под поисковый запрос и все активные фильтры.
  const matches = courses.filter((c) => {
    const searchText = normalize(
      [c.title, c.description, c.category, c.program, c.topics, c.practice, ...c.modules].join(' '),
    );
    return (
      words.every((word) => searchText.includes(word)) &&
      filters.every(
        ([key]) =>
          !params.get(key) ||
          c[key] === params.get(key) ||
          (key === 'category' && c.extraCategory === params.get(key)),
      ) &&
      (params.get('free') !== '1' || c.price === 0)
    );
  });
  return (
    <section className="inner">
      <h1>Каталог курсов</h1>
      <div className="search-row">
        <label className="search">
          <Search />
          <input
            type="search"
            aria-label="Поиск по каталогу"
            value={query}
            onChange={(e) => update('q', e.target.value)}
            placeholder="Например, монтаж интервью"
          />
        </label>
        <strong aria-live="polite">
          Найдено {counted(matches.length, { one: 'курс', few: 'курса', many: 'курсов' })}
        </strong>
      </div>
      <div className="catalog-layout">
        <form className="filters" aria-label="Фильтры курсов" onSubmit={(e) => e.preventDefault()}>
          <h2>Фильтры</h2>
          {filters.map(([key, label, options]) => (
            <label key={key}>
              {label}
              <select value={params.get(key) || ''} onChange={(e) => update(key, e.target.value)}>
                <option value="">Все варианты</option>
                {options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          ))}
          <label className="check">
            <input
              type="checkbox"
              checked={params.get('free') === '1'}
              onChange={(e) => update('free', e.target.checked ? '1' : '')}
            />{' '}
            Бесплатно
          </label>
          <button className="link-button" type="button" onClick={reset}>
            Сбросить фильтры
          </button>
        </form>
        {matches.length ? (
          <div className="course-grid">
            {matches.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                saved={saved.includes(course.id)}
                onToggle={onToggle}
                catalogPath={location.pathname + location.search}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Курсы не найдены"
            action={
              <button className="btn" onClick={reset}>
                Показать все курсы
              </button>
            }
          >
            Попробуйте другой запрос или снимите один из фильтров.
          </EmptyState>
        )}
      </div>
    </section>
  );
}
