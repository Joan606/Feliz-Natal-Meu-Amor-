// cenário: aurora, montanhas nevadas, pinheiros e chão de neve
(() => {
  let s = 11;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  // cadeia de montanhas com encosta sombreada e neve irregular no pico
  const serra = (picos, cor) => picos.map(([x, y, w]) => {
    const base = 800, h = base - y, p = .28;
    let neve = `M${x} ${y}L${x + w*p} ${y + h*p}`;
    for (let i = 1; i < 8; i++) neve += `L${x + w*p - i*w*p/4} ${y + h*p + (i % 2 ? -18 : 16) + r()*14}`;
    return `<path fill="url(#${cor})" d="M${x-w} ${base}L${x-w*.45} ${y+h*.5}L${x} ${y}L${x+w*.5} ${y+h*.46}L${x+w} ${base}Z"/>
      <path fill="#14285a" opacity=".3" d="M${x} ${y}L${x+w} ${base}H${x+w*.25}L${x+w*.12} ${y+h*.5}Z"/>
      <path fill="url(#gelo)" d="${neve}L${x - w*p} ${y + h*p}Z"/>`;
  }).join('');
  let mata = '';
  for (let x = 0; x < 1600; x += 16 + r()*20) {
    const meio = Math.abs(x - 800) < 260, h = (meio ? 25 : 55) + r() * (meio ? 25 : 85), y = 735 + r()*30;
    let d = `M${x} ${y-h}`;
    for (let i = 1; i <= 4; i++) d += `L${x + i*h*.08} ${y - h + i*h/4}L${x + i*h*.035} ${y - h + i*h/4}`;
    for (let i = 4; i >= 1; i--) d += `L${x - i*h*.035} ${y - h + i*h/4}L${x - i*h*.08} ${y - h + i*h/4}`;
    mata += `<path fill="${r() > .5 ? '#1c3b57' : '#284d69'}" d="${d}Z"/>`;
  }
  document.body.insertAdjacentHTML('afterbegin', `<svg id="cenario" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>${grad('longe','#8d9fd6','#c9d3f2')}${grad('perto','#4c68a8','#a9bbe6')}${grad('gelo','#ffffff','#cfdcf7')}${grad('chao','#ffffff','#b9ccef')}</defs>
    <g class="aurora" fill="none" stroke-width="55" stroke-linecap="round"><path stroke="#4dffb8" d="M-50 260Q350 80 750 230T1650 150"/><path stroke="#7fd4ff" d="M-50 340Q450 190 900 300T1650 250"/></g>
    ${serra([[180,330,380],[620,400,330],[1080,350,400],[1500,300,360]], 'longe')}
    ${serra([[20,480,330],[420,540,300],[1250,500,360],[1620,520,300]], 'perto')}
    ${mata}
    <path fill="url(#chao)" d="M0 745Q300 700 620 748T1150 742T1600 725V900H0Z"/>
    <path fill="#fff" d="M0 815Q380 760 800 805T1600 790V900H0Z"/>
    <path fill="none" stroke="#a9bfe8" stroke-width="5" opacity=".6" d="M80 850q120-30 260-5M1180 845q150-35 300-8M600 875q180-25 380 0"/>
  </svg>`);
  document.body.prepend(document.getElementById('ceu'));
})();
