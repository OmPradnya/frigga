import 'dotenv/config';
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';

process.env.NODE_ENV = 'test';
const { default: app, Expense } = await import('./server.js');

let server;
let baseUrl;

before(async () => {
  const testUri = new URL(process.env.MONGO_URI);
  testUri.pathname = '/expense_test';
  await mongoose.connect(testUri.toString());
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      baseUrl = `http://127.0.0.1:${server.address().port}/api/expenses`;
      resolve();
    });
  });
});

after(async () => {
  await Expense.deleteMany({});
  await mongoose.disconnect();
  await new Promise((resolve) => server.close(resolve));
});

test('POST /api/expenses with invalid data returns 400', async () => {
  const res = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: '', amount: -5 }),
  });
  const data = await res.json();
  assert.equal(res.status, 400);
  assert.ok(data.error);
});

test('POST -> GET -> DELETE /api/expenses works end-to-end', async () => {
  const postRes = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Coffee', amount: 120, category: 'Food' }),
  });
  assert.equal(postRes.status, 201);
  const created = await postRes.json();
  assert.equal(created.title, 'Coffee');

  const getRes = await fetch(baseUrl);
  assert.equal(getRes.status, 200);
  const list = await getRes.json();
  assert.ok(list.some((item) => item._id === created._id));

  const delRes = await fetch(`${baseUrl}/${created._id}`, { method: 'DELETE' });
  assert.equal(delRes.status, 200);
});
