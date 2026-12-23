import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { makeServer } from './api.mjs';

test('REST API: чтение, CRUD, ошибки, пустой список, сохранение', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'skleyka-'));
  const file = join(dir, 'courses.json');
  let server = await makeServer({file});
  const listen = async () => { await new Promise(r => server.listen(0, '127.0.0.1', r)); return `http://127.0.0.1:${server.address().port}/api/courses`; };
  let url = await listen();
  t.after(async () => { await new Promise(r => server.close(r)); await rm(dir, {recursive:true, force:true}); });
  const call = (path='', method='GET', data) => fetch(url+path, {method, headers:{'Content-Type':'application/json'}, body:data === undefined ? undefined : JSON.stringify(data)});
  let courses;
  await t.test('GET: шесть исходных курсов', async () => { const r=await call(); assert.equal(r.status,200); courses=await r.json(); assert.equal(courses.length,6); });
  const item={...courses[0],id:'test-course',title:'Тестовый курс'};
  await t.test('POST: создание', async () => { assert.equal((await call('', 'POST', item)).status,201); });
  await t.test('GET: чтение по id', async () => { assert.equal((await (await call('/test-course')).json()).title,item.title); });
  await t.test('PUT: изменение', async () => { assert.equal((await call('/test-course','PUT',{...item,hours:9})).status,200); assert.equal((await (await call('/test-course')).json()).hours,9); });
  await t.test('400: неверные данные', async () => { assert.equal((await call('','POST',{})).status,400); });
  await t.test('409: повтор id', async () => { assert.equal((await call('','POST',item)).status,409); });
  await t.test('Данные сохраняются после перезапуска', async () => { await new Promise(r=>server.close(r)); server=await makeServer({file}); url=await listen(); assert.equal((await (await call('/test-course')).json()).hours,9); });
  await t.test('DELETE и 404', async () => { assert.equal((await call('/test-course','DELETE')).status,200); assert.equal((await call('/test-course')).status,404); });
  await t.test('Пустой каталог: GET возвращает []', async () => { for(const c of courses) assert.equal((await call('/'+c.id,'DELETE')).status,200); assert.deepEqual(await (await call()).json(),[]); });
});
