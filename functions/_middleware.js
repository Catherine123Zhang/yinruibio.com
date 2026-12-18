// 301 www → apex (canonical host is yinruibio.com) + noindex on Cloudflare Pages preview domains
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === 'www.yinruibio.com') {
    url.protocol = 'https:';
    url.hostname = 'yinruibio.com';
    return Response.redirect(url.toString(), 301);
  }
  const response = await next();
  if (url.hostname.endsWith('.pages.dev')) {
    const headers = new Headers(response.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    const body = [101, 204, 205, 304].includes(response.status) ? null : response.body;
    return new Response(body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
  return response;
}
