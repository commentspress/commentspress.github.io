// Where CommentsPress is installed, and the short name from its Sites page.
const HOST = 'https://comments.example.com';
const SITE = 'default';

async function request(method, path, body, token) {
  const url = new URL(`${HOST}/api/v1${path}`);
  url.searchParams.set('client', SITE);
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  const answer = await fetch(url, { method, headers, body: body && JSON.stringify(body) });
  const data = await answer.json();
  if (!answer.ok) throw new Error(data.error.message);
  return data;
}

const comments = (page) => `/pages/comments?slug=${encodeURIComponent(page)}`;

export const listComments = (page, token) => request('GET', `${comments(page)}&per_page=100`, null, token);
export const addComment = (page, comment, token) => request('POST', comments(page), comment, token);
export const signIn = (email, password) => request('POST', '/auth/login', { email, password });
export const sendMessage = (message) => request('POST', '/contact', message);
