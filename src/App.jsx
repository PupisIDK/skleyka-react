import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { getCourses, createCourse, updateCourse, deleteCourse } from './data/api';
import { useSaved } from './context/SavedContext';
import Header from './components/Header';
import EmptyState from './components/EmptyState';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Saved from './pages/Saved';
import Compare from './pages/Compare';
import CourseDetails from './pages/CourseDetails';
import CourseForm from './pages/CourseForm';
import Studio from './pages/Studio';

function NotFound() {
  return (
    <EmptyState
      title="Страница не найдена"
      action={
        <Link className="btn primary" to="/catalog">
          В каталог
        </Link>
      }
    >
      Курс мог быть удалён. Выберите другой в каталоге.
    </EmptyState>
  );
}

// Находит курс по идентификатору из адреса и открывает нужный экран.
function CourseRoute({ courses, saved, onToggle, save, edit }) {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);
  if (!course) return <NotFound />;
  if (edit) return <CourseForm key={id} course={course} courses={courses} save={save} />;
  return <CourseDetails course={course} saved={saved.includes(id)} onToggle={onToggle} />;
}
// Главный компонент: хранит данные и связывает страницы приложения.
export default function App() {
  const [courses, setCourses] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [selected, setSelected] = useState([]);
  const { saved, toggle, forget, storageError } = useSaved();
  const { pathname } = useLocation();
  // Загружает каталог при открытии сайта или повторной попытке.
  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    getCourses(controller.signal).then(data => {
      if (!Array.isArray(data)) throw new Error('Неверный формат ответа');
      setCourses(data);
      setStatus(data.length ? 'success' : 'empty');
    }).catch(err => {
      if (controller.signal.aborted) return;
      setError(err.message);
      setStatus('error');
    });
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      (document.querySelector('main h1')?.textContent || 'Каталог курсов') + ' · Склейка';
  }, [pathname]);

  function onToggle(id) {
    toggle(id);
    setSelected(old => old.filter(key => key !== id));
  }
  // Сначала ждём ответ сервера, затем меняем список на экране.
  async function save(course) {
    const exists = courses.some(c => c.id === course.id);
    const result = await (exists ? updateCourse(course) : createCourse(course));
    setCourses(old => exists ? old.map(c => c.id === result.id ? result : c) : [result, ...old]);
    setStatus('success');
  }
  async function remove(id) {
    await deleteCourse(id);
    const next = courses.filter(c => c.id !== id);
    setCourses(next);
    setStatus(next.length ? 'success' : 'empty');
    forget(id);
    setSelected(old => old.filter(key => key !== id));
  }
  const shared = { courses, saved, onToggle };
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main').focus();
        }}
      >
        К содержимому
      </a>
      <Header />
      <main id="main" className="shell" tabIndex={-1}>
        {storageError && (
          <p role="alert">
            Сохранение в браузере недоступно. Изменения действуют до перезагрузки страницы.
          </p>
        )}
        {/* Маршруты определяют, какую страницу показать по текущему адресу. */}
        {status === 'loading' ? <p role="status" className="api-state">Загрузка курсов…</p> :
          status === 'error' ? <EmptyState title="Не удалось загрузить курсы" action={<button className="btn primary" onClick={() => setAttempt(n => n + 1)}>Повторить</button>}>{error}</EmptyState> : <>
        {status === 'empty' && <p role="status" className="api-state">Каталог пока пуст. Можно создать курс в разделе управления.</p>}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog {...shared} />} />
          <Route path="/courses/:id" element={<CourseRoute {...shared} />} />
          <Route
            path="/saved"
            element={<Saved {...shared} selected={selected} setSelected={setSelected} />}
          />
          <Route path="/compare" element={<Compare courses={courses} saved={saved} />} />
          <Route path="/studio" element={<Studio courses={courses} remove={remove} />} />
          <Route path="/studio/new" element={<CourseForm courses={courses} save={save} />} />
          <Route
            path="/studio/:id/edit"
            element={<CourseRoute courses={courses} edit save={save} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </>}
      </main>
      <footer className="shell">
        <p>Склейка · Учебный каталог по видеомонтажу</p>
        <Link to="/studio">Управление курсами</Link>
      </footer>
    </>
  );
}
