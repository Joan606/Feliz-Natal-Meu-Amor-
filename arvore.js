// TROQUE AQUI: nome do arquivo e legenda de cada foto
const fotos = [
  ['foto1.jpg','Seu biquinho e eu sem entender nada'],
  ['foto2.jpg','Juntinhos'],
  ['foto3.jpg','Meu sorriso favorito'],
  ['foto4.jpg','Você faz careta, eu faço festa'],
  ['foto5.jpg','Nossa melhor careta'],
  ['foto6.jpg','Com você até a bagunça é boa']
];
const posicoes = [[200,130],[163,230],[240,235],[120,340],[203,355],[282,335]];
const NS = 'http://www.w3.org/2000/svg';
function criar(tag, attrs, pai){
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  pai.appendChild(e);
  return e;
}
const $ = id => document.getElementById(id);

// pinheiro: galhos caídos, fileira por fileira, de baixo para cima
let semente = 7;
const sorte = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
const verdes = ['#06261a','#0c3f29','#155a37','#2a7a48','#5f9e62'];
criar('path', {d:'M200 55L345 405Q200 445 55 405Z', fill:'#072a1c'}, $('folhas'));
for (let fila = 13; fila >= 0; fila--) {
  const base = 80 + fila * 26.5, larg = 30 + fila * 12;
  criar('ellipse', {cx:200, cy:base+4, rx:larg*.85, ry:13, fill:'#021409', opacity:.45}, $('folhas'));
  let nevado = '';
  const d = verdes.map(() => '');
  let madeira = '';
  const galhos = 5 + Math.round(fila * .8);
  for (let i = 0; i < galhos; i++) {
    const u = (i / (galhos - 1)) * 2 - 1 + (sorte() - .5) * .15;
    const fx = 200 + u * larg, fy = base + Math.abs(u) * 6 + sorte() * 14;
    const cx = 200 + u * larg * .5, cy = base - 24;
    madeira += `M200 ${base-28}Q${cx} ${cy} ${fx} ${fy}`;
    for (let t = .2; t <= 1; t += .045) {
      const q = 1 - t;
      const x = q*q*200 + 2*q*t*cx + t*t*fx, y = q*q*(base-28) + 2*q*t*cy + t*t*fy;
      if (t > .45 && sorte() > .72) nevado += `M${(x-3).toFixed(1)} ${(y-2).toFixed(1)}q3 -3 ${(5+sorte()*5).toFixed(1)} ${(sorte()*2).toFixed(1)}`;
      for (let n = 0; n < 7; n++) {
        const tom = Math.min(4, Math.floor(sorte() * 3 + t * 1.6 + (sorte() > .9)));
        d[tom] += `M${x.toFixed(1)} ${y.toFixed(1)}q${(u*6+(sorte()-.5)*9).toFixed(1)} ${(sorte()*5).toFixed(1)} ${(u*8+(sorte()-.5)*20).toFixed(1)} ${(sorte()*19-5).toFixed(1)}`;
      }
    }
    if (sorte() > .72) criar('ellipse', {cx:fx, cy:fy, rx:7, ry:3, fill:'#fff', opacity:.95}, $('folhas'));
  }
  criar('path', {d:madeira, stroke:'#0a4a2a', 'stroke-width':6}, $('folhas'));
  d.forEach((p, i) => criar('path', {d:p, stroke:verdes[i], 'stroke-width':1.3}, $('folhas')));
  criar('path', {d:nevado, stroke:'#eef5ff', 'stroke-width':2.8, opacity:.85}, $('folhas'));
}

const esfera = criar('radialGradient', {id:'esfera', cx:'35%', cy:'30%', r:'75%'}, $('arvore').querySelector('defs'));
[[0,'#fff',.85],[.25,'#fff',.1],[.65,'#000',.05],[1,'#000',.6]].forEach(([o,c,a]) => criar('stop', {offset:o, 'stop-color':c, 'stop-opacity':a}, esfera));

// enfeites pequenos com brilho e fitinha
[[182,103],[222,108],[162,163],[240,160],[197,180],[128,222],[275,225],[200,278],[150,288],[255,295],[85,315],[318,312],[92,390],[155,405],[250,408],[312,395],[55,420],[348,418],[205,420]].forEach(([x,y], i) => {
  const cor = ['#a3172b','#ffc400','#1fa8ff','#ff5fc0'][i % 4];
  criar('path', {d:`M${x} ${y-16}v9`, stroke:'#f3cf7a', 'stroke-width':1.5}, $('enfeites'));
  criar('circle', {cx:x, cy:y, r:8.5, fill:cor}, $('enfeites'));
  criar('circle', {cx:x, cy:y, r:8.5, fill:'url(#esfera)'}, $('enfeites'));
  criar('circle', {cx:x-3, cy:y-3, r:2.5, fill:'#ffffffcc'}, $('enfeites'));
});

// pisca-pisca: cada lâmpada tem halo, soquete e ritmo próprio
const tons = ['#ffc56b','#ff6b5e','#5fe08f','#66b8ff','#ffc56b'];
const defs = $('arvore').querySelector('defs');
tons.forEach((cor, i) => {
  const g = criar('radialGradient', {id:'h'+i}, defs);
  [[0,.95],[.3,.45],[1,0]].forEach(([o,a]) => criar('stop', {offset:o, 'stop-color':cor, 'stop-opacity':a}, g));
});
let k = 0;
document.querySelectorAll('.fio').forEach(fio => {
  const total = fio.getTotalLength();
  for (let d = 4; d < total; d += 13 + sorte() * 5, k++) {
    const p = fio.getPointAtLength(d), i = k % 5;
    const lamp = criar('g', {transform:`translate(${p.x} ${p.y}) rotate(${sorte()*70-35})`}, $('luzes'));
    criar('rect', {x:-1.5, y:0, width:3, height:3.5, fill:'#0b3324'}, lamp);
    const acesa = criar('g', {class:'luz'}, lamp);
    criar('circle', {cy:6, r:11, fill:`url(#h${i})`}, acesa);
    criar('ellipse', {cy:6.5, rx:2.2, ry:3.6, fill:tons[i]}, acesa);
    criar('ellipse', {cy:6, rx:.9, ry:1.8, fill:'#fffbe8'}, acesa);
    acesa.style.animationDuration = 1.8 + sorte() * 2.6 + 's';
    acesa.style.animationDelay = -sorte() * 4 + 's';
  }
});

// bolinhas com fotos
fotos.forEach(([arquivo, texto], i) => {
  const [x, y] = posicoes[i];
  const g = criar('g', {class:'bola', tabindex:0, role:'button', 'aria-label':texto}, $('bolas'));
  g.style.animationDelay = -i * .5 + 's';
  const R = 16; // tamanho da bolinha com foto
  criar('rect', {x:x-4, y:y-R-5, width:8, height:6, rx:1.5, fill:'#d9b45a'}, g);
  criar('circle', {cx:x, cy:y, r:R, fill:'#8f1b2c'}, g);
  const clip = criar('clipPath', {id:'c'+i}, g);
  criar('circle', {cx:x, cy:y, r:R}, clip);
  const img = criar('image', {href:arquivo, x:x-R, y:y-R, width:R*2, height:R*2, preserveAspectRatio:'xMidYMid slice', 'clip-path':`url(#c${i})`}, g);
  let ok = true;
  img.addEventListener('error', () => { ok = false; img.remove(); });
  // mesmo reflexo das outras bolas, para disfarçar
  criar('circle', {cx:x, cy:y, r:R, fill:'url(#esfera)', opacity:.55}, g);
  criar('circle', {class:'aro', cx:x, cy:y, r:R, fill:'none'}, g);
  // brilho piscando: a pista de que essa bolinha tem foto
  const pista = criar('text', {class:'luz', x:x+R-2, y:y-R+5, 'text-anchor':'middle', fill:'#fff6b0', 'font-size':13}, g);
  pista.textContent = '✦';
  pista.style.animationDelay = -i * .4 + 's';
  // área de toque um pouco maior que a bolinha
  criar('circle', {cx:x, cy:y, r:R+7, fill:'transparent'}, g);

  const abrir = () => {
    atual = i;
    $('nav').hidden = false;
    $('conta').textContent = `${i+1} de ${fotos.length}`;
    $('extra').innerHTML = '';
    $('grande').hidden = !ok;
    if (ok) $('grande').src = arquivo;
    $('legenda').textContent = ok ? texto : 'Coloque o arquivo ' + arquivo + ' na pasta do site.';
    $('modal').classList.add('aberto');
    $('fechar').focus();
  };
  g.addEventListener('click', abrir);
  g.addEventListener('keydown', e => { if (e.key === 'Enter') abrir(); });
});
let tique, atual = 0;
const passar = d => $('bolas').children[(atual + d + fotos.length) % fotos.length].dispatchEvent(new MouseEvent('click'));
$('ant').onclick = () => passar(-1);
$('prox').onclick = () => passar(1);
$('fechar').onclick = () => { clearInterval(tique); $('modal').classList.remove('aberto'); };

// presentes: face, lateral, tampa, estampa, fita de cetim, laço e sombra
const caixas = $('presentes');
function presente(x, y, w, h, papel, fita, estampa, id, grupo = caixas) {
  const g = criar('g', {}, grupo), m = x + w/2, t = y - 9;
  const forma = (d, fill, extra = {}) => criar('path', {d, fill, stroke:'#00000055', 'stroke-width':.4, 'stroke-linejoin':'round', ...extra}, g);
  const cetim = criar('linearGradient', {id:'f'+id}, defs);
  [[0,'#0006'],[.45,'#fff9'],[1,'#0005']].forEach(([o,c]) => criar('stop', {offset:o, 'stop-color':c}, cetim));
  const fitar = d => { forma(d, fita); forma(d, `url(#f${id})`); };
  criar('ellipse', {cx:m+8, cy:y+h+2, rx:w*.68, ry:7, fill:'#00000055'}, g);
  forma(`M${x} ${y}h${w}v${h}h${-w}z`, papel);
  forma(`M${x+w} ${y}l12 -8v${h}l-12 8z`, papel);
  forma(`M${x+w} ${y}l12 -8v${h}l-12 8z`, '#00000066');
  for (let py = y+14, l = 0; py < y+h-3; py += 11, l++)
    for (let px = x+7 + (l%2)*6; px < x+w-4; px += 12) {
      if (estampa === 'bola') criar('circle', {cx:px, cy:py, r:1.8, fill:'#ffffff99'}, g);
      else forma(`M${px-3} ${py}h6M${px} ${py-3}v6M${px-2} ${py-2}l4 4M${px+2} ${py-2}l-4 4`, 'none', {stroke:fita === '#b3202f' ? '#1d6b45' : '#ffffff99', 'stroke-width':.8});
    }
  // volume: luz vinda da esquerda e sombra no pé da caixa
  forma(`M${x} ${y}h${w}v${h}h${-w}z`, 'url(#luzCaixa)');
  forma(`M${x} ${y+h-10}h${w}v10h${-w}z`, '#00000030');
  forma(`M${x} ${y}h${w}v7h${-w}z`, '#00000066');
  fitar(`M${m-5} ${y}h10v${h}h-10z`);
  // tampa
  forma(`M${x-3} ${t}l12 -8h${w+6}l-12 8z`, papel);
  forma(`M${x-3} ${t}l12 -8h${w+6}l-12 8z`, '#ffffff40');
  forma(`M${x-3} ${t}h${w+6}v10h${-w-6}z`, papel);
  forma(`M${x+w+3} ${t}l12 -8v10l-12 8z`, papel);
  forma(`M${x+w+3} ${t}l12 -8v10l-12 8z`, '#00000055');
  forma(`M${x-3} ${t}h${w+6}v10h${-w-6}z`, 'url(#luzCaixa)');
  fitar(`M${m-5} ${t}h10v10h-10z`);
  fitar(`M${m-5} ${t}l12 -8h10l-12 8z`);
  // laço
  const cx = m+5, cy = t-5;
  fitar(`M${cx} ${cy}l-14 13l1 -7l-8 1l14 -10zM${cx} ${cy}l15 12l-1 -7l8 0l-15 -9z`);
  fitar(`M${cx} ${cy}C${cx-32} ${cy-27} ${cx-34} ${cy+8} ${cx} ${cy}zM${cx} ${cy}C${cx+32} ${cy-27} ${cx+34} ${cy+8} ${cx} ${cy}z`);
  forma(`M${cx-3} ${cy-2}Q${cx-20} ${cy-13} ${cx-20} ${cy-3}Q${cx-15} ${cy+1} ${cx-3} ${cy-2}M${cx+3} ${cy-2}Q${cx+20} ${cy-13} ${cx+20} ${cy-3}Q${cx+15} ${cy+1} ${cx+3} ${cy-2}`, '#00000050');
  fitar(`M${cx-5} ${cy-5}h10q3 5 0 9h-10q-3 -5 0 -9z`);
  // neve pousada na tampa
  forma(`M${x-2} ${t}q6 -7 14 -4q5 -4 9 1q-4 5 -10 3q-6 4 -13 0zM${x+w-14} ${t-6}q8 -5 16 -2q8 0 6 4q-6 4 -11 1q-7 3 -11 -3z`, '#f4f8ff', {stroke:'none', opacity:.95});
}
const luzCaixa = criar('linearGradient', {id:'luzCaixa'}, defs);
[[0,'#fff',.22],[.3,'#fff',.05],[1,'#000',.45]].forEach(([o,c,a]) => criar('stop', {offset:o, 'stop-color':c, 'stop-opacity':a}, luzCaixa));

// presentes de enfeite, atrás (não abrem)
[[28,420,46,42,'#17573a','#f0c866','bola'],[126,416,48,46,'#4f2466','#f3cf7a','neve'],[214,418,42,44,'#9c4a1c','#e9ddc0','bola'],[326,424,48,40,'#a3172b','#dfe6ee','neve']]
  .forEach((p, i) => presente(...p, i + 3, $('fundo')));
presente(72, 436, 62, 48, '#a3172b', '#f0c866', 'bola', 0);
presente(260, 428, 66, 56, '#173f73', '#dfe6ee', 'neve', 1);
presente(166, 455, 54, 34, '#e9ddc0', '#b3202f', 'neve', 2);

// estrela e presentes interativos
function mostrar(html) {
  $('nav').hidden = true;
  clearInterval(tique);
  $('grande').hidden = true;
  $('legenda').textContent = '';
  $('extra').innerHTML = html;
  $('modal').classList.add('aberto');
  $('fechar').focus();
}
function clicavel(el, nome, acao) {
  el.classList.add('clica');
  el.setAttribute('tabindex', 0);
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', nome);
  el.addEventListener('click', acao);
  el.addEventListener('keydown', e => { if (e.key === 'Enter') acao(); });
}

const INICIO = new Date(2025, 4, 24); // 24/05/2025 (mês começa em 0)
function tempoJuntos() {
  const agora = new Date();
  const somar = m => new Date(INICIO.getFullYear(), INICIO.getMonth() + m, INICIO.getDate());
  let meses = (agora.getFullYear() - INICIO.getFullYear()) * 12 + agora.getMonth() - INICIO.getMonth();
  if (somar(meses) > agora) meses--;
  const r = Math.floor((agora - somar(meses)) / 1000);
  $('anos').textContent = Math.floor(meses / 12);
  $('meses').textContent = meses % 12;
  $('dias').textContent = Math.floor(r / 86400);
  $('hora').textContent = [r / 3600 % 24, r / 60 % 60, r % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':');
}
clicavel(document.querySelector('.estrela'), 'Nosso tempo juntos', () => {
  mostrar(`<div class="contador">
    <svg class="estrelaOuro" viewBox="0 0 100 100"><path fill="#d9a63a" stroke="#b98a25" stroke-linejoin="round" d="M50 4L62 36L96 38L69 59L79 92L50 73L21 92L31 59L4 38L38 36Z"/><path fill="#f6d77e" d="M50 4V52L38 36ZM50 52L96 38L69 59ZM50 52L79 92L50 73ZM50 52L21 92L31 59ZM50 52L4 38L38 36Z"/></svg>
    <p class="frase">Nossa estrela brilha há</p>
    <div class="numeros"><div><b id="anos"></b>anos</div><div><b id="meses"></b>meses</div><div><b id="dias"></b>dias</div></div>
    <p class="contando">e contando <span id="hora"></span></p>
    <p class="aviso">Jojo deixou uma carta para você</p>
    <svg class="cartinha" id="abrirCarta" viewBox="0 0 240 140" role="button" tabindex="0" aria-label="Abrir a carta">
      <rect x="4" y="4" width="232" height="132" rx="6" fill="#fbf3e2" stroke="#1f6b45" stroke-width="7" stroke-dasharray="14 10"/>
      <rect x="4" y="4" width="232" height="132" rx="6" fill="none" stroke="#b3202f" stroke-width="7" stroke-dasharray="14 34"/>
      <path d="M12 66H228M82 12V128" stroke="#b3202f" stroke-width="2.5"/>
      <path fill="none" stroke="#b3202f" stroke-width="2.5" d="M82 66c-30-26-34 8 0 0c34 8 30-26 0 0l-14 22M82 66l14 22"/>
      <rect x="192" y="18" width="30" height="36" fill="#fff" stroke="#b3202f" stroke-dasharray="3 2"/><text x="207" y="44" text-anchor="middle" font-size="22">🎄</text>
      <g fill="#2b2440" font-family="Caveat,cursive" text-anchor="middle"><text x="160" y="96" font-size="24">para minha princesa</text><text x="160" y="118" font-size="17">com amor, Jojo</text></g>
    </svg></div>`);
  $('abrirCarta').onclick = () => $('carta').onclick();
  $('abrirCarta').onkeydown = e => { if (e.key === 'Enter') $('carta').onclick(); };
  tempoJuntos();
  tique = setInterval(tempoJuntos, 1000);
});

// TROQUE AQUI o texto da carta
$('carta').onclick = () => mostrar(`<div class="papel"><h2>Minha princesa,</h2>
  <p>Este ano eu vi um casal que se escolheu todos os dias, nos sorrisos e também nas caretas.</p>
  <div class="polaroides"><figure><img src="foto3.jpg" alt=""><figcaption>nosso sorriso</figcaption></figure><figure><img src="foto6.jpg" alt=""><figcaption>nossas bagunças</figcaption></figure></div>
  <p>Cada bolinha desta árvore é uma lembrança, e cada presente é um carinho para o ano que vem.</p><p><i>Feliz Natal! Papai Noel 🎅</i></p></div>`);

// TROQUE AQUI o texto de cada vale
const vales = [
  ['Vale jantar', 'Um jantar especial, só nós dois.'],
  ['Vale filme', 'Você escolhe o filme e eu cuido da pipoca.'],
  ['Eu prometo', 'Continuar escolhendo você, todos os dias.']
];
[...caixas.children].forEach((caixa, i) => {
  const [titulo, texto] = vales[i];
  clicavel(caixa, 'Abrir presente ' + (i + 1), () => mostrar(`<div class="envelope"><div class="vale">
    <small>Natal de 2026</small><h2>${titulo}</h2><p>Para minha princesa</p><p>${texto}</p>
    <p><i>Com amor, Jojo</i></p><span class="selo">★</span></div></div>`));
});

// neve
for (let i = 0; i < 240; i++) {
  const n = document.createElement('i'), t = 2 + Math.random() * 5;
  n.className = 'neve';
  n.style.cssText = `left:${Math.random()*100}vw;width:${t}px;height:${t}px;opacity:${.3+Math.random()*.6};animation-duration:${7+Math.random()*9}s;animation-delay:-${Math.random()*14}s`;
  document.body.appendChild(n);
}
// música: toca o arquivo jingle.wav da pasta
const musica = $('player');
musica.volume = .6;
// se não houver snowman.mp3 na pasta, toca o jingle.wav
musica.addEventListener('error', () => {
  const proximo = {mp3:'snowman.m4a', m4a:'jingle.wav'}[musica.src.split('.').pop()];
  if (!proximo) return;
  const tocando = document.body.classList.contains('aberta');
  musica.src = proximo;
  if (tocando) musica.play().catch(() => {});
});
musica.src = 'snowman.mp3';
$('musica').onclick = () => {
  if (musica.paused) musica.play().catch(() => $('musica').textContent = '⚠️ Coloque o jingle.wav na pasta');
  else musica.pause();
};
const estado = () => {
  $('musica').classList.toggle('tocando', !musica.paused);
  $('estado').textContent = musica.paused ? 'toque para ouvir' : 'tocando para você';
};
musica.onplay = musica.onpause = estado;

// abertura: toque para a árvore aparecer (e a música começar)
$('abertura').onclick = () => {
  $('abertura').classList.add('saiu');
  document.body.classList.add('aberta');
  musica.play().catch(() => {});
};

// noite mágica
let extras = [];
$('magia').onclick = () => {
  const noite = document.body.classList.toggle('noite');
  $('magia').textContent = noite ? '☀️' : '🎁';
  $('magia').setAttribute('aria-pressed', noite);
  extras.forEach(e => e.remove());
  extras = [];
  if (!noite) return;
  const soltar = (classe, texto, css) => {
    const e = document.createElement('i');
    e.className = classe; e.textContent = texto; e.style.cssText = css;
    document.body.appendChild(e); extras.push(e);
  };
  for (let i = 0; i < 180; i++) {
    const t = 3 + Math.random() * 6;
    soltar('neve', '', `left:${Math.random()*100}vw;width:${t}px;height:${t}px;animation-duration:${5+Math.random()*7}s;animation-delay:-${Math.random()*12}s`);
  }
  for (let i = 0; i < 40; i++) soltar('faisca', '✦', `left:${Math.random()*100}vw;top:${Math.random()*100}vh;font-size:${8+Math.random()*18}px;animation-delay:-${Math.random()*2}s`);
  for (let i = 0; i < 18; i++) soltar('coracao', ['💖','🎁','✨'][i%3], `left:${Math.random()*95}vw;animation-delay:${Math.random()*1.5}s`);
};
