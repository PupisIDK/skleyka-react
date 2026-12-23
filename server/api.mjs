import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { resolve, extname, dirname, sep } from 'node:path';
import { initialCourses } from './seed.mjs';

// Сервер хранит каталог в JSON-файле, а не в браузере.
export async function makeServer({ file = resolve('server/courses.json'), dist = resolve('dist') } = {}) {
  await mkdir(dirname(file), { recursive: true });
  let courses;
  try { courses = JSON.parse(await readFile(file, 'utf8')); }
  catch (error) {
    if (error.code !== 'ENOENT') throw error;
    courses = structuredClone(initialCourses);
    await writeFile(file, JSON.stringify(courses, null, 2));
  }
  let queue = Promise.resolve();
  // Записываем изменения последовательно, чтобы запросы не перезаписывали друг друга.
  function change(fn) {
    const task = queue.then(async () => {
      const next = fn(courses);
      await writeFile(file + '.tmp', JSON.stringify(next, null, 2));
      await rename(file + '.tmp', file);
      courses = next;
    });
    queue = task.catch(() => {});
    return task;
  }
  return createServer(async (req, res) => {
    const json = (status, data) => { res.writeHead(status, {'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store'}); res.end(JSON.stringify(data)); };
    const path = new URL(req.url, 'http://localhost').pathname;
    try {
      const match = /^\/api\/courses(?:\/([^/]+))?$/.exec(path);
      if (match) {
        const id = match[1] && decodeURIComponent(match[1]);
        if (req.method === 'GET') {
          const item = id ? courses.find(c => c.id === id) : courses;
          return item ? json(200, item) : json(404, {message:'Курс не найден'});
        }
        if (req.method === 'DELETE' && id) {
          await change(old => { if (!old.some(c => c.id === id)) throw Object.assign(new Error('Курс не найден'), {status:404}); return old.filter(c => c.id !== id); });
          return json(200, {id});
        }
        if ((req.method === 'POST' && !id) || (req.method === 'PUT' && id)) {
          let body = '';
          for await (const chunk of req) { body += chunk; if (body.length > 3000000) throw Object.assign(new Error('Слишком большой запрос'), {status:413}); }
          let c; try { c = JSON.parse(body); } catch { return json(400, {message:'Некорректный JSON'}); }
          if (!c || typeof c.id !== 'string' || !c.id || !['title','author','category','program','device','level','description','topics','practice'].every(k => typeof c[k] === 'string' && c[k].trim()) || c.title.trim().length < 3 || !Number.isInteger(c.hours) || c.hours < 1 || c.hours > 1000 || !Number.isInteger(c.price) || c.price < 0 || c.price > 1000000 || !Array.isArray(c.modules) || !c.modules.length || !c.modules.every(m => typeof m === 'string') || (c.url && !/^https?:\/\//i.test(c.url))) return json(400, {message:'Проверьте данные курса'});
          await change(old => {
            const exists = old.some(x => x.id === c.id);
            if (id && (id !== c.id || !exists)) throw Object.assign(new Error('Курс не найден'), {status:404});
            if (!id && exists) throw Object.assign(new Error('Курс уже существует'), {status:409});
            return id ? old.map(x => x.id === id ? c : x) : [c, ...old];
          });
          return json(id ? 200 : 201, c);
        }
        return json(405, {message:'Метод не поддерживается'});
      }
      if (path.startsWith('/api/')) return json(404, {message:'Адрес API не найден'});
      // В production этот же сервер отдаёт готовую сборку Vite.
      const target = resolve(dist, '.' + (path === '/' ? '/index.html' : path));
      if (!target.startsWith(dist + sep)) return json(403, {message:'Доступ запрещён'});
      const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.ttf':'font/ttf','.svg':'image/svg+xml','.txt':'text/plain'};
      try { const data = await readFile(target); res.writeHead(200, {'Content-Type':types[extname(target)] || 'application/octet-stream'}); res.end(data); }
      catch { json(404, {message:'Файл не найден. Выполните npm run build.'}); }
    } catch (error) { json(error.status || 500, {message:error.status ? error.message : 'Ошибка сервера'}); }
  });
}
