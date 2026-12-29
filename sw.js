// Service worker da Marginália. VERSAO e ARQUIVOS são preenchidos no build por scripts/gerar-sw.mjs
// (todos os arquivos do site estático): depois da primeira visita, o app abre sem internet.
const VERSAO = "cf385cac2c76";
const ARQUIVOS = ["/404.html","/__next.__PAGE__.txt","/__next._tree.txt","/_next/static/cUbuWNOchwTi3g7LIGPW_/_buildManifest.js","/_next/static/cUbuWNOchwTi3g7LIGPW_/_clientMiddlewareManifest.js","/_next/static/cUbuWNOchwTi3g7LIGPW_/_ssgManifest.js","/_next/static/chunks/00dha4bv0k4a_.js","/_next/static/chunks/04cx558k-aih-.js","/_next/static/chunks/05zewkxo4wb1l.js","/_next/static/chunks/0cz1d0mv5g_q7.js","/_next/static/chunks/0qksoduomxsqp.js","/_next/static/chunks/14xp3sfndcori.js","/_next/static/chunks/18o__pc2tifsh.js","/_next/static/chunks/198tj39ckx2zz.js","/_next/static/chunks/20nnedw2j5yu1.js","/_next/static/chunks/23dhjxm02o49k.js","/_next/static/chunks/2a3q8z_d0dqz6.js","/_next/static/chunks/2cl_0s2s5r68e.js","/_next/static/chunks/2eej_hvepw-wb.js","/_next/static/chunks/2px1uxw9nxm97.js","/_next/static/chunks/2vldpgdw42qt9.js","/_next/static/chunks/2xgw47p_9zq9j.js","/_next/static/chunks/2xlpzodv_5te-.js","/_next/static/chunks/2zjk46n2r4va3.js","/_next/static/chunks/3-ar6m2-x0474.js","/_next/static/chunks/32vr9tcz1tlk1.js","/_next/static/chunks/34uj27_zmv66t.js","/_next/static/chunks/39vdsdf5lw4g3.js","/_next/static/chunks/3hjeodbbw1n8x.js","/_next/static/chunks/3kb0mpovur4_r.js","/_next/static/chunks/3kd0gwfm-w7nu.js","/_next/static/chunks/3l4jyj9ggx1_s.js","/_next/static/chunks/3ltgzs004wuz2.js","/_next/static/chunks/3pzk07spn7h-d.js","/_next/static/chunks/3ximpjk04v115.css","/_next/static/chunks/3y4dtvioueu9x.js","/_next/static/chunks/3ztt11bz57bgr.js","/_next/static/chunks/turbopack-2lihmh2pdnr2x.js","/_next/static/media/016f413c39673ab5-s.3hdclex1x_th1.woff2","/_next/static/media/1162af63fcaf8ea1-s.42z9vm7u0i9n-.woff2","/_next/static/media/3d3978563ae3a09d-s.0l8w208wxq0b6.woff2","/_next/static/media/3fa4db8b844e05e3-s.0g4pmka8j2u20.woff2","/_next/static/media/449ca871b3feda0d-s.40cuxcnm0oaf2.woff2","/_next/static/media/5ae16e032a695779-s.07-q_h5lq3omo.woff2","/_next/static/media/5c5bef65b50d46b5-s.24z3xhdtefne-.woff2","/_next/static/media/5f7025a340c0f0da-s.p.27fa3ydrbgk29.woff2","/_next/static/media/5f8811ef018a909c-s.1iu7q7yw-zhgt.woff2","/_next/static/media/604f3468f3aca351-s.p.0zb6_9j98fvm-.woff2","/_next/static/media/7274a653206caeca-s.26afxfjuoa9fw.woff2","/_next/static/media/73c8302d2fdfe340-s.30xqm3yldpj47.woff2","/_next/static/media/7c52e903be9475d0-s.374pt361uf0i1.woff2","/_next/static/media/7e9bef65aac3123c-s.1yd4_i3e35931.woff2","/_next/static/media/89b61c968bcb128d-s.0cu0ymttrfic-.woff2","/_next/static/media/9f5be66613d9c872-s.27korwsf9c79u.woff2","/_next/static/media/a6b537d2d7915fee-s.0rgnxg2b64rzs.woff2","/_next/static/media/ac7f8c1f4d6555e4-s.0ip40b8wahlg_.woff2","/_next/static/media/apple-icon.1l7kdqu-9gprb.png","/_next/static/media/bfb4a1ca3c7f5395-s.19z0m3vc7o74g.woff2","/_next/static/media/c40ab104e8736d09-s.40nt-n84502dc.woff2","/_next/static/media/c974309cb591fe01-s.1v7x_qdpnbwoz.woff2","/_next/static/media/ca77c3e9113c98bb-s.1thpl3j71vtxe.woff2","/_next/static/media/cfe9c2fe62ba3ef4-s.32x6y39z_3rlw.woff2","/_next/static/media/ec33ee2db8337cf3-s.3fktc8x8zr9e8.woff2","/_next/static/media/fedb2de3d7241a62-s.0g2162x3jbg9n.woff2","/_next/static/media/ff88af711673de4c-s.1h7k3aqd68qji.woff2","/_next/static/media/icon.1gexbqvuejf4_.svg","/_not-found.html","/_not-found.txt","/_not-found/__next._not-found.__PAGE__.txt","/_not-found/__next._tree.txt","/apple-icon.png","/autores","/autores.txt","/autores/__next._tree.txt","/autores/__next.autores.__PAGE__.txt","/autores/adler.webp","/autores/agostinho.webp","/autores/camus.webp","/autores/clarice.webp","/autores/dostoievski.webp","/autores/dumas.webp","/autores/garcia-marquez.webp","/autores/graciliano.webp","/autores/han.webp","/autores/homero.webp","/autores/kierkegaard.webp","/autores/machado.webp","/autores/mira-y-lopez.webp","/autores/orwell.webp","/autores/pessoa.webp","/autores/platao.webp","/autores/saramago.webp","/autores/sertillanges.webp","/autores/shakespeare.webp","/autores/tolstoi.webp","/autores/turgueniev.webp","/autores/verissimo.webp","/biblioteca","/biblioteca.txt","/biblioteca/__next._tree.txt","/biblioteca/__next.biblioteca.__PAGE__.txt","/configuracoes","/configuracoes.txt","/configuracoes/__next._tree.txt","/configuracoes/__next.configuracoes.__PAGE__.txt","/design","/design.txt","/design/__next._tree.txt","/design/__next.design.__PAGE__.txt","/icon.svg","/icones/icone-192.png","/icones/icone-512.png","/icones/icone-mascaravel-512.png","/icones/icone.svg","/","/index.txt","/leitura","/leitura.txt","/leitura/__next._tree.txt","/leitura/__next.leitura.__PAGE__.txt","/livro","/livro.txt","/livro/__next._tree.txt","/livro/__next.livro.__PAGE__.txt","/manifest.webmanifest","/notas","/notas.txt","/notas/__next._tree.txt","/notas/__next.notas.__PAGE__.txt","/resumo","/resumo.txt","/resumo/__next._tree.txt","/resumo/__next.resumo.__PAGE__.txt"];
const CACHE = `marginalia-${VERSAO}`;
/** Com rede lenta, a página guardada aparece depois deste tempo (a nova fica para a próxima vez). */
const ESPERA_REDE_MS = 3000;

// A versão nova espera a página pedir para assumir ("ativar", enviado pelo app ao abrir ou voltar
// a ele), e então o app recarrega uma vez: nunca há página de uma versão com arquivos de outra.
self.addEventListener("install", (evento) => {
  evento.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ARQUIVOS)));
});

self.addEventListener("message", (evento) => {
  if (evento.data === "ativar") self.skipWaiting();
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((chaves) => Promise.all(chaves.filter((c) => c.startsWith("marginalia-") && c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim()),
  );
});

/** Chave da página no cache: o caminho sem a busca e sem barra no fim ("/livro?id=…" → "/livro"). */
function arquivoDaPagina(url) {
  return url.pathname.replace(/(.)\/$/, "$1");
}

/** Guarda uma cópia sem atrasar a resposta; falha ao guardar (ex.: sem espaço) não estraga nada. */
function guardar(evento, chave, resposta) {
  if (resposta.ok && resposta.type === "basic") {
    const copia = resposta.clone();
    evento.waitUntil(caches.open(CACHE).then((cache) => cache.put(chave, copia)).catch(() => {}));
  }
  return resposta;
}

/** Resposta que veio de um redirecionamento não serve para navegação: refaz sem a marca. */
const semRedirecionamento = (r) => (r && r.redirected ? new Response(r.body, r) : r);

/**
 * Rede primeiro (versão nova); offline ou lenta, a guardada. Vale para as páginas e para os dados de
 * navegação (.txt): os dois precisam ser da mesma versão, senão a página nova lê dados da antiga.
 */
async function redePrimeiro(evento, chave) {
  const daRede = fetch(evento.request).then((r) => guardar(evento, chave, r));
  daRede.catch(() => {}); // se a guardada ganhar a corrida, a falha da rede não vira erro solto
  const guardada = caches.match(chave, { ignoreSearch: true }).then(semRedirecionamento);
  const lenta = new Promise((resolve) => setTimeout(resolve, ESPERA_REDE_MS)).then(() => guardada);
  try {
    const resposta = await Promise.race([daRede, lenta]);
    if (resposta) return resposta;
    return await daRede;
  } catch {
    return (await guardada) ?? Response.error();
  }
}

/** Arquivos com hash no nome (/_next/static): nunca mudam; cache primeiro, o que faltar vem da rede. */
async function estatico(evento) {
  const guardado = await caches.match(evento.request, { ignoreSearch: true });
  return guardado ?? guardar(evento, evento.request, await fetch(evento.request));
}

self.addEventListener("fetch", (evento) => {
  const { request } = evento;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") evento.respondWith(redePrimeiro(evento, arquivoDaPagina(url)));
  else if (url.pathname.startsWith("/_next/static/")) evento.respondWith(estatico(evento));
  else evento.respondWith(redePrimeiro(evento, url.pathname));
});
