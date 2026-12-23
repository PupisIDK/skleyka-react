import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { preparePhoto } from '../data/photo';
import BackLink from '../components/BackLink';
import { categories, programs, levels, devices, coverHashes, courseImage } from '../data/courses';

const fields = [
  ['title', 'Название курса'],
  ['author', 'Школа или автор'],
  ['category', 'Направление', categories],
  ['extraCategory', 'Дополнительное направление', ['', ...categories]],
  ['program', 'Программа для работы', programs],
  ['device', 'Устройство', devices],
  ['level', 'Уровень', levels],
  ['hours', 'Длительность в часах', 'number'],
  ['price', 'Стоимость в рублях', 'number'],
  ['description', 'Итоговая работа для карточки'],
  ['topics', 'Темы занятий'],
  ['practice', 'Практическое задание', 'textarea'],
  ['modules', 'План занятий (по одному занятию на строку)', 'textarea'],
  ['url', 'Сайт школы (необязательно)', 'url'],
];
const optional = ['extraCategory', 'url'];
const empty = {
  extraCategory: '',
  title: '',
  author: '',
  category: categories[0],
  program: programs[0],
  device: devices[0],
  level: levels[0],
  hours: '',
  price: '',
  description: '',
  topics: '',
  practice: '',
  modules: '',
  url: '',
};

// Проверяет поля формы и возвращает сообщения об ошибках.
function errorsFor(values) {
  const errors = {};
  for (const [key] of fields) {
    if (!optional.includes(key) && String(values[key]).trim() === '')
      errors[key] = 'Заполните это поле.';
  }
  if (values.title.trim().length < 3) errors.title = 'Название должно содержать хотя бы 3 символа.';
  for (const [key, min, max] of [
    ['hours', 1, 1000],
    ['price', 0, 1000000],
  ]) {
    const number = Number(values[key]);
    if (
      String(values[key]).trim() === '' ||
      !Number.isInteger(number) ||
      number < min ||
      number > max
    )
      errors[key] = 'Введите целое число от ' + min + ' до ' + max + '.';
  }
  if (values.url.trim()) {
    try {
      if (!['https:', 'http:'].includes(new URL(values.url.trim()).protocol)) throw new Error();
    } catch {
      errors.url = 'Введите полный адрес сайта с https:// или http://.';
    }
  }
  return errors;
}
// Общая форма создания и редактирования курса.
export default function CourseForm({ course, courses, save }) {
  // Начальное состояние формы: данные существующего курса или пустые поля.
  const [values, setValues] = useState(() =>
    course ? { ...empty, ...course, modules: course.modules.join('\n') } : empty,
  );
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  async function submit(event) {
    event.preventDefault();
    const issues = errorsFor(values);
    const form = event.currentTarget;
    if (!course && !file) issues.photo = 'Выберите отдельную фотографию для курса.';
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      event.currentTarget.elements.namedItem(first).focus();
      return;
    }
    if (busy) return;
    let picture = {};
    if (file) {
      setBusy(true);
      try {
        picture = await preparePhoto(file);
        // При редактировании фото текущего курса не считается повтором.
        const duplicate = courses.some(
          (other) =>
            other.id !== course?.id &&
            ((other.photoHash || coverHashes[other.cover]) === picture.photoHash ||
              other.photo === picture.photo),
        );
        if (duplicate) throw new Error('Эта фотография уже используется в другом курсе.');
      } catch (error) {
        setErrors({ photo: error.message });
        setBusy(false);
        form.elements.namedItem('photo').focus();
        return;
      }
    }
    const clean = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, String(v).trim()]));
    // Идентификатор отличает новый курс от существующего при сохранении.
    const id = course?.id || crypto.randomUUID();
    setBusy(true);
    try {
    await save({
      ...clean,
      extraCategory: clean.extraCategory === clean.category ? '' : clean.extraCategory,
      id,
      hours: Number(clean.hours),
      price: Number(clean.price),
      modules: clean.modules
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      ...picture,
      photoAlt: file ? 'Фотография к курсу «' + clean.title + '»' : course?.photoAlt,
    });
    navigate('/courses/' + id);
    } catch (error) {
      setErrors({ submit: error.message });
    } finally { setBusy(false); }
  }
  return (
    <section className="inner">
      <BackLink to="/studio">Управление курсами</BackLink>
      <h1>{course ? 'Редактировать курс' : 'Новый курс'}</h1>
      <form className="editor" onSubmit={submit} noValidate>
        {fields.map(([key, label, kind]) => {
          const options = Array.isArray(kind);
          const Component = options ? 'select' : kind === 'textarea' ? 'textarea' : 'input';
          return (
            <label key={key} className={kind === 'textarea' ? 'span-all' : ''}>
              {label}
              <Component
                name={key}
                type={Component === 'input' ? kind || 'text' : undefined}
                maxLength={Component === 'select' ? undefined : kind === 'textarea' ? 1800 : 160}
                value={values[key]}
                required={!optional.includes(key)}
                aria-invalid={Boolean(errors[key])}
                aria-describedby={errors[key] ? 'error-' + key : undefined}
                onChange={(e) => {
                  setValues({ ...values, [key]: e.target.value });
                  setErrors({ ...errors, [key]: '' });
                }}
              >
                {options
                  ? kind.map((o) => (
                      <option key={o} value={o}>
                        {o || 'Не выбрано'}
                      </option>
                    ))
                  : undefined}
              </Component>
              {errors[key] && (
                <small className="error" id={'error-' + key}>
                  {errors[key]}
                </small>
              )}
            </label>
          );
        })}
        <label className="span-all">
          Фотография курса
          {course && <img className="form-photo" src={courseImage(course)} alt="Текущая обложка" />}
          <input
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-invalid={Boolean(errors.photo)}
            aria-describedby="photo-hint"
            onChange={(e) => {
              setFile(e.target.files[0] || null);
              setErrors({ ...errors, photo: '' });
            }}
          />
          <small id="photo-hint">
            {errors.photo || 'Выберите свой снимок в JPEG, PNG или WebP.'}
          </small>
        </label>
        {errors.submit && <p role="alert" className="error span-all">{errors.submit}</p>}
        <div className="actions span-all">
          <button className="btn primary" disabled={busy}>
            {course ? 'Сохранить изменения' : 'Создать курс'}
          </button>
          <Link className="btn" to="/studio">
            Отмена
          </Link>
        </div>
      </form>
    </section>
  );
}
