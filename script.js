(() => {
  const $ = id => document.getElementById(id);
  const env = $('env'), card = $('card'), body = document.body;
  const openBtn = $('open'), replay = $('replay');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const RATIO = 1240 / 1748;   // proporzioni del biglietto
  let timers = [], state = 'closed', pose = 'inside';

  // posizione del biglietto: dentro la busta, sollevato, al centro dello schermo
  function place(next, animate = true) {
    pose = next;
    const W = env.offsetWidth, H = env.offsetHeight;
    const lifted = Math.max(W * .24, H * .95 + 8 - env.offsetTop);
    body.style.setProperty('--lift', lifted + 'px');
    const side = innerHeight < 500 && innerWidth > innerHeight;   // telefono in orizzontale
    const fw = Math.min(innerWidth * .94, (innerHeight - (side ? 20 : $('after').offsetHeight + 40)) * RATIO, 640), fh = fw / RATIO;
    // Nella busta il biglietto è di lato e ne occupa il 92% della larghezza, come uno vero
    const inW = W * .92, inH = inW * RATIO;
    let x = W / 2, y = H / 2, s = inW / fh, turn = -90;
    if (next === 'out') y = H * (-6 / 397) - inH / 2;      // tutto fuori dalla tasca
    if (next === 'center') {
      // offsetTop/Left ignorano le trasformazioni: aggiungo la discesa della busta
      x = innerWidth / 2 - env.offsetLeft;
      y = (side ? (innerHeight - fh) / 2 : Math.max(12, (innerHeight - $('after').offsetHeight - 20 - fh) / 2)) + fh / 2 - env.offsetTop - lifted;
      s = 1;
      turn = 0;                                           // si raddrizza
    }
    card.style.width = fw + 'px';
    card.style.height = fh + 'px';
    // spostamento, rotazione e ingrandimento hanno tempi diversi: scendendo prima
    // di ingrandirsi, il biglietto non esce dal bordo dello schermo
    const out = next === 'out';
    const move = out ? '1s cubic-bezier(.35,0,.2,1)' : '.75s cubic-bezier(.2,0,.2,1)';
    const grow = out ? '1s cubic-bezier(.35,0,.2,1)' : '1.15s cubic-bezier(.75,0,.25,1)';
    card.style.transition = animate && !calm.matches
      ? `translate ${move}, rotate ${grow}, scale ${grow}, box-shadow 1.15s` : 'none';
    card.style.translate = `${x}px ${y}px`;
    card.style.rotate = `${turn}deg`;
    card.style.scale = s;
    card.style.transform = `translate(${-fw / 2}px, ${-fh / 2}px)`;
  }

  const at = (ms, fn) => timers.push(setTimeout(fn, calm.matches ? ms / 40 : ms));

  function open() {
    if (state !== 'closed') return;      // ignora i clic ripetuti
    state = 'opening';
    body.classList.add('opening');
    at(650,  () => body.classList.add('lift'));
    at(2200, () => body.classList.add('behind'));
    at(2250, () => place('out'));
    at(3250, () => { body.classList.add('front'); place('center'); });
    at(4500, () => {
      state = 'open';
      body.classList.add('done');
      at(100, () => replay.focus({ preventScroll: true }));
    });
  }

  function reset() {
    timers.forEach(clearTimeout);
    timers = [];
    body.classList.add('instant');
    body.classList.remove('opening', 'lift', 'behind', 'front', 'done');
    place('inside', false);
    void body.offsetWidth;               // applica lo stato chiuso senza transizioni
    body.classList.remove('instant');
    state = 'closed';
    openBtn.focus({ preventScroll: true });
  }

  const zoom = $('zoom');
  const enlarge = () => { if (state !== 'open') return; zoom.showModal(); zoom.scrollTo((zoom.scrollWidth - zoom.clientWidth) / 2, 0); };
  $('enlarge').addEventListener('click', enlarge);
  card.addEventListener('click', enlarge);
  zoom.addEventListener('click', () => zoom.close());

  openBtn.addEventListener('click', open);
  replay.addEventListener('click', reset);
  addEventListener('resize', () => place(pose, false));

  // il sigillo è attivo solo quando le immagini sono pronte
  openBtn.disabled = true;
  Promise.all([...document.images].map(i => i.decode().catch(() => {}))).then(() => {
    place('inside', false);
    body.classList.add('ready');
    openBtn.disabled = false;
  });
})();
