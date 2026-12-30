// Answers the components on the documentation pages in the browser, the way the
// API does, so a preview needs no server and keeps nothing.
const page = {
  data: [
    { id: 'a1', body: 'Does this work on a static site? Mine is built with Jekyll.', parent_id: null, display_name: 'Ana', created_at: '2026-12-28 09:12:40', updated_at: '2026-12-28 09:12:40',
      children: [{ id: 'a2', body: 'Yes, it is one script tag. I use it on Hugo.', parent_id: 'a1', display_name: 'Ben', created_at: '2026-12-28 09:32:05', updated_at: '2026-12-28 09:32:05' }] },
    { id: 'b1', body: 'Moved a small blog over last week. It took about ten minutes.', parent_id: null, display_name: 'Chidi', created_at: '2026-12-29 17:03:11', updated_at: '2026-12-29 17:03:11' },
  ],
  page_info: { exists: true, deleted_at: null, locked_comments: false, manual_pages: false, moderate_comments: false, unlimited_replies: false },
};
const name = (email) => email.split('@')[0];
let added = 0;

function answer(method, path, body, token) {
  if (path === '/auth/login') {
    const user = { id: 'you', display_name: name(body.email), email: body.email, client_level: 1 };
    return [200, { user, access_token: body.email, refresh_token: 'sample', token_type: 'Bearer', expires_in: 3600 }];
  }
  if (path === '/contact') return [201, { status: 'received' }];
  if (method === 'GET') {
    return [200, { data: page.data, meta: { total: page.data.length, page: 1, per_page: 100, total_pages: 1 }, page_info: page.page_info }];
  }
  if (!token) return [401, { error: { code: 'unauthorized', message: 'Authentication required to comment.' } }];
  const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
  const comment = { id: `new${++added}`, body: body.body, parent_id: body.parent_id ?? null, user_id: 'you', display_name: name(token), created_at: now, updated_at: now };
  const parent = page.data.find((item) => item.id === body.parent_id);
  if (parent) (parent.children ??= []).push(comment);
  else page.data.push(comment);
  return [201, { ...comment, reviewed_at: null, held: false }];
}

const real = window.fetch;
window.fetch = async (url, options = {}) => {
  const { origin, pathname } = new URL(url, location.href);
  if (origin !== 'https://comments.example.com') return real(url, options);
  await new Promise((done) => setTimeout(done, 200));
  const token = options.headers?.Authorization?.slice('Bearer '.length);
  const [status, data] = answer(options.method, pathname.replace('/api/v1', ''), options.body && JSON.parse(options.body), token);
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
};
