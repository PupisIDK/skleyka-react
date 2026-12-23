// Общая функция HTTP-запросов: проверяет статус ответа и читает JSON.
async function request(path = '', options = {}) {
  const response = await fetch('/api/courses' + path, {
    ...options,
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Ошибка HTTP ' + response.status);
  return data;
}
export const getCourses = (signal) => request('', { signal });
export const createCourse = (course) => request('', { method: 'POST', body: JSON.stringify(course) });
export const updateCourse = (course) => request('/' + encodeURIComponent(course.id), { method: 'PUT', body: JSON.stringify(course) });
export const deleteCourse = (id) => request('/' + encodeURIComponent(id), { method: 'DELETE' });
