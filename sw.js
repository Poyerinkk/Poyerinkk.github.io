// Service worker da Marginália. VERSAO e ARQUIVOS são preenchidos no build por scripts/gerar-sw.mjs
// (todos os arquivos do site estático): depois da primeira visita, o app abre sem internet.
const VERSAO = "b85e6e950405";
const ARQUIVOS = ["/404.html","/__next.__PAGE__.txt","/__next._tree.txt","/_next/static/GTzM6HSzbneVzqcEtxmSp/_buildManifest.js","/_next/static/GTzM6HSzbneVzqcEtxmSp/_clientMiddlewareManifest.js","/_next/static/GTzM6HSzbneVzqcEtxmSp/_ssgManifest.js","/_next/static/chunks/09a3j3x3d0w8o.js","/_next/static/chunks/0_aaz3-erkc3s.js","/_next/static/chunks/0bnqxnon5m8nd.js","/_next/static/chunks/0cis2pgi7lcv3.js","/_next/static/chunks/0cz1d0mv5g_q7.js","/_next/static/chunks/0h9rxlhpu4_us.js","/_next/static/chunks/0qksoduomxsqp.js","/_next/static/chunks/0tjlpfob-xt-z.js","/_next/static/chunks/0xkv0l5_51azu.js","/_next/static/chunks/1ab07xgjdcuo_.js","/_next/static/chunks/1mf5xlhcrrk5w.js","/_next/static/chunks/1opbs7vegmlzk.js","/_next/static/chunks/1p9m63_-q62kh.js","/_next/static/chunks/22g6qs07dcafq.js","/_next/static/chunks/23kq31nl04duk.js","/_next/static/chunks/24na-mjhqrj7n.js","/_next/static/chunks/25dwk4-uvxgc4.js","/_next/static/chunks/27g4gocit8vss.js","/_next/static/chunks/2cl_0s2s5r68e.js","/_next/static/chunks/2fpq7y6l_u37c.js","/_next/static/chunks/2u-chh5vuq3f6.js","/_next/static/chunks/2yun3z4kbsq_p.js","/_next/static/chunks/2z6umbucrf--o.js","/_next/static/chunks/32veuep2suhrv.js","/_next/static/chunks/34uj27_zmv66t.js","/_next/static/chunks/366bsspgy50hp.js","/_next/static/chunks/3ao071glo2r3z.js","/_next/static/chunks/3g5qouutx06sy.js","/_next/static/chunks/3hkgjpdk7dipd.js","/_next/static/chunks/3kd0gwfm-w7nu.js","/_next/static/chunks/3l4jyj9ggx1_s.js","/_next/static/chunks/3ltgzs004wuz2.js","/_next/static/chunks/3mtskbvqkw9y5.css","/_next/static/chunks/3x3984y3y0wv1.js","/_next/static/chunks/407hhigs69-fb.js","/_next/static/chunks/40tu0s9y6dyog.js","/_next/static/chunks/43edg7i76hudy.js","/_next/static/chunks/turbopack-2lihmh2pdnr2x.js","/_next/static/media/016f413c39673ab5-s.3hdclex1x_th1.woff2","/_next/static/media/1162af63fcaf8ea1-s.42z9vm7u0i9n-.woff2","/_next/static/media/3d3978563ae3a09d-s.0l8w208wxq0b6.woff2","/_next/static/media/3fa4db8b844e05e3-s.0g4pmka8j2u20.woff2","/_next/static/media/449ca871b3feda0d-s.40cuxcnm0oaf2.woff2","/_next/static/media/5ae16e032a695779-s.07-q_h5lq3omo.woff2","/_next/static/media/5c5bef65b50d46b5-s.24z3xhdtefne-.woff2","/_next/static/media/5f7025a340c0f0da-s.p.27fa3ydrbgk29.woff2","/_next/static/media/5f8811ef018a909c-s.1iu7q7yw-zhgt.woff2","/_next/static/media/604f3468f3aca351-s.p.0zb6_9j98fvm-.woff2","/_next/static/media/7274a653206caeca-s.26afxfjuoa9fw.woff2","/_next/static/media/73c8302d2fdfe340-s.30xqm3yldpj47.woff2","/_next/static/media/7c52e903be9475d0-s.374pt361uf0i1.woff2","/_next/static/media/7e9bef65aac3123c-s.1yd4_i3e35931.woff2","/_next/static/media/89b61c968bcb128d-s.0cu0ymttrfic-.woff2","/_next/static/media/9f5be66613d9c872-s.27korwsf9c79u.woff2","/_next/static/media/a6b537d2d7915fee-s.0rgnxg2b64rzs.woff2","/_next/static/media/ac7f8c1f4d6555e4-s.0ip40b8wahlg_.woff2","/_next/static/media/apple-icon.0nnhm_x_75ki0.png","/_next/static/media/b8a08b3e87623269-s.2j4rchl9vxjpe.woff2","/_next/static/media/bfb4a1ca3c7f5395-s.19z0m3vc7o74g.woff2","/_next/static/media/c40ab104e8736d09-s.40nt-n84502dc.woff2","/_next/static/media/c974309cb591fe01-s.1v7x_qdpnbwoz.woff2","/_next/static/media/ca77c3e9113c98bb-s.1thpl3j71vtxe.woff2","/_next/static/media/ce0291d0b15c698f-s.0r-aug8-zqa75.woff2","/_next/static/media/cfe9c2fe62ba3ef4-s.32x6y39z_3rlw.woff2","/_next/static/media/ec33ee2db8337cf3-s.3fktc8x8zr9e8.woff2","/_next/static/media/fedb2de3d7241a62-s.0g2162x3jbg9n.woff2","/_next/static/media/ff88af711673de4c-s.1h7k3aqd68qji.woff2","/_next/static/media/icon.1dbjjb80mdjvf.svg","/_not-found.html","/_not-found.txt","/_not-found/__next._not-found.__PAGE__.txt","/_not-found/__next._tree.txt","/apple-icon.png","/autores","/autores.txt","/autores/__next._tree.txt","/autores/__next.autores.__PAGE__.txt","/autores/adler.webp","/autores/agostinho.webp","/autores/camus.webp","/autores/clarice.webp","/autores/dostoievski.webp","/autores/dumas.webp","/autores/garcia-marquez.webp","/autores/graciliano.webp","/autores/han.webp","/autores/homero.webp","/autores/kierkegaard.webp","/autores/machado.webp","/autores/mira-y-lopez.webp","/autores/orwell.webp","/autores/pessoa.webp","/autores/platao.webp","/autores/saramago.webp","/autores/sertillanges.webp","/autores/shakespeare.webp","/autores/tolstoi.webp","/autores/turgueniev.webp","/autores/verissimo.webp","/biblioteca","/biblioteca.txt","/biblioteca/__next._tree.txt","/biblioteca/__next.biblioteca.__PAGE__.txt","/configuracoes","/configuracoes.txt","/configuracoes/__next._tree.txt","/configuracoes/__next.configuracoes.__PAGE__.txt","/design","/design.txt","/design/__next._tree.txt","/design/__next.design.__PAGE__.txt","/icon.svg","/icones/icone-192.png","/icones/icone-512.png","/icones/icone-mascaravel-512.png","/icones/icone.svg","/","/index.txt","/leitura","/leitura.txt","/leitura/__next._tree.txt","/leitura/__next.leitura.__PAGE__.txt","/ler","/ler.txt","/ler/__next._tree.txt","/ler/__next.ler.__PAGE__.txt","/livro","/livro.txt","/livro/__next._tree.txt","/livro/__next.livro.__PAGE__.txt","/manifest.webmanifest","/notas","/notas.txt","/notas/__next._tree.txt","/notas/__next.notas.__PAGE__.txt","/ornamentos/busto-noite.webp","/ornamentos/busto.webp","/ornamentos/capitel.webp","/ornamentos/coluna.webp","/ornamentos/frontao.webp","/ornamentos/pensador-noite.webp","/ornamentos/pensador.webp","/ornamentos/rabiscos/ampulheta.svg","/ornamentos/rabiscos/caveira.svg","/ornamentos/rabiscos/igreja.svg","/ornamentos/rabiscos/livro.svg","/ornamentos/rabiscos/louros.svg","/ornamentos/rabiscos/montanha.svg","/ornamentos/rabiscos/navio.svg","/ornamentos/rabiscos/pena.svg","/ornamentos/rabiscos/seta.svg","/ornamentos/rabiscos/sublinhado.svg","/ornamentos/rabiscos/tinteiro.svg","/ornamentos/rabiscos/vela.svg","/plano","/plano.txt","/plano/__next._tree.txt","/plano/__next.plano.__PAGE__.txt","/resumo","/resumo.txt","/resumo/__next._tree.txt","/resumo/__next.resumo.__PAGE__.txt"];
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
