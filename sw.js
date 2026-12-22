// Обрабатываем только переходы по сайту. Меню, цены и отправка заказов всегда идут напрямую в Directus.
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.mode !== 'navigate' || request.method !== 'GET' ||
      !request.url.startsWith(self.registration.scope)) return

  event.respondWith(fetch(request).catch(() => new Response(`<!doctype html>
<html lang="ru"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Очень просто · Нет соединения</title>
<style>
  html { -webkit-tap-highlight-color:transparent }
  a:active { scale:.96; opacity:.8 }
  body { margin:0; min-height:100vh; display:grid; place-items:center; text-align:center;
    font:16px/1.45 system-ui,sans-serif; color:#1a1414 }
  main { padding:24px; max-width:340px }
  h1 { font-size:26px }
  p { color:#5f5752 }
  a { display:inline-block; padding:14px 28px; margin-top:12px; border-radius:16px;
    background:linear-gradient(#e2271f,#b70f18); color:white; text-decoration:none; font-weight:700 }
</style>
<main><strong>Очень просто</strong><h1>Нет соединения</h1>
<p>Проверьте подключение к интернету и попробуйте ещё раз.</p>
<a href="">Повторить</a></main></html>`, {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  })))
})
