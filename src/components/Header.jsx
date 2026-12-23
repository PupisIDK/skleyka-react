import { useSaved } from '../context/SavedContext';
import { Bookmark } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

// Верхнее меню сайта. count — количество сохранённых курсов.
export default function Header() {
  const { saved } = useSaved();
  const count = saved.length;
  return (
    <header className="shell mast">
      <Link to="/" className="brand" aria-label="Склейка — главная">
        <span className="logo" aria-hidden="true" />
        <span>Склейка</span>
      </Link>
      <nav aria-label="Основная навигация">
        <NavLink end to="/">
          Главная
        </NavLink>
        <NavLink to="/catalog">Каталог</NavLink>
        <NavLink className="saved-link" to="/saved">
          <Bookmark size={20} />
          Избранное {count > 0 && <span className="badge">{count}</span>}
        </NavLink>
      </nav>
    </header>
  );
}
