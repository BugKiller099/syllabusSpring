import test from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = 'http://localhost:3000';

test('Auth System Verification Suite', async (t) => {
  await t.test('1. Unauthenticated requests to /dashboard redirect to /login', async () => {
    const res = await fetch(`${BASE_URL}/dashboard`, { redirect: 'manual' });
    assert.equal(res.status, 307, 'Should redirect unauthenticated student');
    const location = res.headers.get('location');
    assert.ok(location?.includes('/login'), 'Redirect target should be /login');
    assert.ok(location?.includes('returnUrl=%2Fdashboard'), 'Should preserve returnUrl');
  });

  await t.test('2. Unauthenticated requests to /admin redirect to /login', async () => {
    const res = await fetch(`${BASE_URL}/admin`, { redirect: 'manual' });
    assert.equal(res.status, 307, 'Should redirect unauthenticated admin');
    const location = res.headers.get('location');
    assert.ok(location?.includes('/login'), 'Redirect target should be /login');
    assert.ok(location?.includes('returnUrl=%2Fadmin'), 'Should preserve returnUrl');
  });

  let studentCookie = '';
  await t.test('3. POST /api/auth/demo as student establishes session cookie', async () => {
    const res = await fetch(`${BASE_URL}/api/auth/demo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'student' }),
    });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.role, 'student');

    const setCookie = res.headers.get('set-cookie');
    assert.ok(setCookie?.includes('syllabus_demo_session=student'), 'Should set syllabus_demo_session cookie');
    studentCookie = setCookie.split(';')[0];
  });

  await t.test('4. Student session allows access to /dashboard and /mistakes', async () => {
    const res = await fetch(`${BASE_URL}/dashboard`, {
      headers: { Cookie: studentCookie },
      redirect: 'manual',
    });
    assert.equal(res.status, 200, 'Student should access /dashboard directly');

    const mistakesRes = await fetch(`${BASE_URL}/mistakes`, {
      headers: { Cookie: studentCookie },
      redirect: 'manual',
    });
    assert.equal(mistakesRes.status, 200, 'Student should access /mistakes directly');
  });

  await t.test('5. Student session cannot access /admin (redirects to /dashboard)', async () => {
    const res = await fetch(`${BASE_URL}/admin`, {
      headers: { Cookie: studentCookie },
      redirect: 'manual',
    });
    assert.equal(res.status, 307, 'Student should be redirected from /admin');
    const location = res.headers.get('location');
    assert.ok(location?.includes('/dashboard'), 'Student should be bounced to /dashboard');
  });

  let adminCookie = '';
  await t.test('6. POST /api/auth/demo as admin establishes admin session cookie', async () => {
    const res = await fetch(`${BASE_URL}/api/auth/demo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'admin' }),
    });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.role, 'admin');

    const setCookie = res.headers.get('set-cookie');
    assert.ok(setCookie?.includes('syllabus_demo_session=admin'));
    adminCookie = setCookie.split(';')[0];
  });

  await t.test('7. Admin session allows access to /admin console', async () => {
    const res = await fetch(`${BASE_URL}/admin`, {
      headers: { Cookie: adminCookie },
      redirect: 'manual',
    });
    assert.equal(res.status, 200, 'Admin should access /admin directly');
  });

  await t.test('8. POST /api/auth/register creates verified account', async () => {
    const testEmail = `auto_test_${Date.now()}@syllabusspring.in`;
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: testEmail,
        password: 'TestPassword123!',
        fullName: 'E2E Test Aspirant',
      }),
    });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.ok(data.userId, 'Should return created user id');
  });

  await t.test('9. POST /api/auth/logout clears session', async () => {
    const res = await fetch(`${BASE_URL}/api/auth/logout`, {
      method: 'POST',
    });
    assert.equal(res.status, 200);
    const setCookie = res.headers.get('set-cookie');
    assert.ok(setCookie?.includes('Max-Age=0') || setCookie?.includes('Expires='), 'Should clear cookie');
  });
});

