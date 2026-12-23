import { Link, useSearchParams } from 'react-router-dom';
import { hoursLabel, money } from '../data/courses';
import BackLink from '../components/BackLink';
import EmptyState from '../components/EmptyState';
const fields = [
  ['Итоговая работа', (c) => c.description],
  ['Практическое задание', (c) => c.practice],
  ['Темы занятий', (c) => c.topics],
  ['Программа для работы', (c) => c.program],
  ['Устройство', (c) => c.device],
  ['Уровень', (c) => c.level],
  ['Объём занятий', (c) => hoursLabel(c.hours)],
  ['Срок в неделях', () => 'Школа не указала'],
  ['Стоимость', (c) => money(c.price)],
  ['Школа / ресурс', (c) => c.author],
];
// Таблица сравнения характеристик выбранных курсов.
export default function Compare({ courses, saved }) {
  const [params] = useSearchParams();
  // Формирует список сравнения по уникальным идентификаторам сохранённых курсов.
  const list = [...new Set(params.getAll('id'))]
    .filter((id) => saved.includes(id))
    .map((id) => courses.find((c) => c.id === id))
    .filter(Boolean)
    .slice(0, 3);
  return (
    <section className="inner">
      <BackLink to="/saved">В избранное</BackLink>
      <h1>Сравнение курсов</h1>
      {list.length < 2 ? (
        <EmptyState
          title="Выберите минимум два курса"
          action={
            <Link className="btn primary" to="/saved">
              Открыть избранное
            </Link>
          }
        >
          Отметьте курсы для сравнения в избранном.
        </EmptyState>
      ) : (
        <div className="compare-scroll" tabIndex={0} role="region" aria-label="Таблица сравнения">
          <table>
            <thead>
              <tr>
                <th scope="col">Параметр</th>
                {list.map((c) => (
                  <th scope="col" key={c.id}>
                    <Link to={'/courses/' + c.id}>{c.title}</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fields.map(([name, get]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {list.map((c) => (
                    <td key={c.id}>{get(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
