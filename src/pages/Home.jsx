import { useState } from 'react';
import { Link, useNavigate, createSearchParams } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import timeline from '../assets/images/timeline.webp';
import { categories, defaultCovers, covers } from '../data/courses';
// Главная страница с поиском и направлениями обучения.
export default function Home() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  // Обработчик поиска открывает каталог и передаёт введённый текст в адресе.
  function search(event) {
    event.preventDefault();
    const params = query.trim() ? '?' + createSearchParams({ q: query.trim() }) : '';
    navigate('/catalog' + params);
  }
  return (
    <>
      <section className="hero">
        <div>
          <h1>
            Чему хотите <br />
            научиться <br />в монтаже?
          </h1>
          <p>
            Выберите курс по задаче, программе
            <br className="desktop-break" /> и устройству
          </p>
          <form className="home-search" onSubmit={search}>
            <label className="search">
              <Search />
              <input
                aria-label="Поиск курсов"
                type="search"
                placeholder="Например, монтаж интервью"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <button className="btn primary">Найти</button>
          </form>
        </div>
        <img
          src={timeline}
          alt="Общий и крупный планы гончара над монтажной шкалой с видеорядом и звуковой дорожкой"
        />
      </section>
      <section className="directions">
        <h2>Направления</h2>
        <div className="direction-grid">
          {categories.map((category) => (
            <Link
              key={category}
              className="direction"
              to={'/catalog?' + createSearchParams({ category })}
            >
              <img src={covers[defaultCovers[category]]} alt="" />
              <span>
                {category}
                <ArrowRight size={22} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
