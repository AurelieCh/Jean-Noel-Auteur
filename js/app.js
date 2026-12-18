{
  /*
   * Point de raccord entre index.html et style.scss :
   * les conteneurs #files, #case, #tbl et #livre sont remplis à partir du catalogue B.
   * Les classes .in, .js et les variables CSS --lx/--ly/--mx/--my pilotent ensuite les effets visuels.
   */
  const BASE = 'https://publishfr.bookmundo.com/site/?r=userwebsite/index&id=jeanNOEL/bookdetails/';
  // Catalogue central des livres : les mêmes entrées alimentent les fiches, la chronologie et les commandes.
  // Clés abrégées : t=titre, s=sous-titre, p=prix, pg=pages, d=date, y=année, g=genre,
  // nw=nouveauté, role=place dans la chronologie, acc=extrait masqué, r=résumé.
  const B = [
    {
      id: '22097002',
      t: 'L’Affaire Mélusine',
      s: 'Une enquête du Commissaire Tricot',
      p: '13,99 €',
      pg: 305,
      cover: 'assets/img/affaire-melusine.png',
      d: '21/11/2026',
      y: 2026,
      g: 'Roman',
      nw: 1,
      role: 'Commandant à Bellevue, Tricot face à la petite Mélusine et à un secret de famille.',
      acc: 'Une fillette de huit ans se fait arrêter pour vol à l’étalage et affirme être ‖la fille du commandant‖ qui l’interroge. Ce dernier va devoir remonter le fil d’un secret de famille pour découvrir la vérité.',
      r: 'Au commissariat de Bellevue, le commandant Firmin Tricot pensait avoir tout vu. Jusqu’au jour où une petite voleuse de huit ans, Mélusine, prétend être sa fille. Entre scepticisme et vertige, Firmin se lance dans une enquête qui le mène à travers des registres de famille, des dossiers médicaux et un journal intime longtemps caché. Peu à peu se dessine l’histoire d’Éloïse Capet, disparue trop tôt, et celle de sa fille. Firmin et sa compagne Proserpine vont devoir choisir ce qu’ils sont prêts à offrir à cette enfant venue de nulle part. Un roman sur les liens du sang, ceux qu’on choisit, et les familles qu’on construit envers et contre tout.'
    },
    {
      id: '22088448',
      t: 'Mystère en librairie',
      s: 'Une enquête du Commissaire Firmin Tricot',
      p: '11,96 €',
      pg: 99,
      cover: 'assets/img/mystere-en-librairie.png',
      d: '12/08/2026',
      y: 2026,
      g: 'Policier',
      role: 'Devenu commissaire, Tricot enquête sur une librairie très étrange.',
      acc: 'Le Commissaire Firmin Tricot et son équipe enquêtent sur des ‖disparitions‖ apparemment liées à l’ouverture récente de la librairie « Nouvelles Vies ».',
      r: 'Une librairie ouvre ses portes dans notre ville… et les événements étranges se multiplient. Pourquoi le préfet s’inquiète-t-il pour sa belle-sœur ? Pourquoi la femme du boucher a-t-elle disparu sans laisser de trace ? Firmin Tricot, épaulé par ses proches, se lance dans une enquête où les faux-semblants sont nombreux. Derrière ce qui ressemble à une simple secte se cache peut-être une réalité bien plus inquiétante…'
    },
    {
      id: '22011260',
      t: 'Mystère à Étretat',
      s: 'La dernière enquête de l’Inspecteur Principal Tricot',
      p: '12,96 €',
      pg: 162,
      cover: 'assets/img/mystere-etretat.png',
      d: '01/09/2025',
      y: 2025,
      g: 'Policier',
      role: 'Inspecteur principal, sous les ordres de la redoutable Commissaire Rachecat.',
      acc: 'Lorsque le téléphone a sonné ce matin-là, l’Inspecteur Principal Tricot ignorait que toute cette aventure l’entraînerait vers ‖une enquête étrange‖.',
      r: 'La Patronne, c’est la Commissaire Principale Lucile Rachecat : hautement diplômée, ancienne directrice des services spéciaux, arrivée au commissariat pour en relever le niveau. Une poigne de fer dans un gant de velours… Neuf heures vingt, Tricot et son équipe entrent dans son bureau, en retard. « Ce que je vais vous dire doit rester strictement confidentiel. Je vous ai choisis parce que vous êtes mes meilleurs éléments… » Voilà comment l’enquête leur a été confiée.'
    },
    {
      id: '224811',
      t: 'Vénusia',
      s: 'L’histoire d’une rencontre inoubliable, un soir, dans les rues de nos villes',
      p: '9,95 €',
      pg: 84,
      cover: 'assets/img/venusia.png',
      d: '04/05/2020',
      y: 2020,
      g: 'Conte',
      acc: 'Un conte humaniste : une étoile lointaine découvre la Terre sous les traits d’‖une petite fille‖, avant de regagner sa place au fond de l’univers.',
      r: '« Il y a maintenant de nombreuses années que tout cela est arrivé. Je n’en ai jamais parlé, peut-être par peur du ridicule. » Pendant longtemps, le narrateur n’a pas osé raconter cette rencontre. Puis il a compris que le ridicule ne tuait plus, et que le meilleur moyen de ne rien oublier de nos bons moments, c’est d’accepter d’en parler et de les faire connaître.'
    }
  ];
  // Notes courtes affichées sur les fiches ; l'ISBN reste séparé car il n'est affiché que dans le tableau.
  const NT = {
    '22097002': 'Une petite voleuse de huit ans prétend être la fille du commandant. À vérifier.',
    '22088448': 'Pourquoi le préfet s’inquiète-t-il pour sa belle-sœur ? Pourquoi la femme du boucher a-t-elle disparu ?',
    '22011260': 'Rendez-vous chez la Patronne à 9 h 20. L’équipe est en retard.',
    '224811': 'Une étoile, une petite fille, un soir dans la rue.'
  };
  const PS={'22097002':'Interrogatoire d’une suspecte de huit ans : le commandant n’en sort pas indemne.','22088448':'Plusieurs disparus, une seule librairie. Le commissaire a déjà demandé s’il y avait une carte de fidélité. Pour l’enquête.','22011260':'Arrivés en retard chez la Patronne. L’équipe plaide les embouteillages (non retenu).','224811':'Dossier sans suspect ni coupable. Seule infraction : un excès de tendresse.'};
  const AN={'22011260':'Arrive en retard chez la Patronne. Ça commence bien.','22088448':'Promotion. Les ennuis suivent, comme d’habitude.','22097002':'Une fillette de huit ans et plus de questions que de réponses.'};
  const red = s => s.replace(/‖(.+?)‖/g, '<button type="button" class="red" aria-pressed="false">$1</button>');
  // Rendu du catalogue : les identifiants ici correspondent aux points d'ancrage vides de index.html.
  document.getElementById('files').innerHTML = B.map(b => `<article class="sheet file" data-g="${b.g}" data-book="${b.id}">
 <button class="cover-preview" type="button" data-book="${b.id}" aria-label="Afficher la couverture de ${b.t}" aria-expanded="false"><img src="${b.cover}" alt=""><span>Voir la couverture</span></button>
 <div class="file-paper">
 ${b.nw ? '<span class="st">Nouveau</span>' : ''}
 <h3>${b.t}</h3><p class="sub2">${b.s}</p><p class="marg">${NT[b.id]}</p>
 <p class="excerpt">${red(b.acc)}</p>
 <details><summary>Lire le résumé</summary><p>${b.r}</p></details>
 <p class="meta">${b.pg} pages, broché, paru le ${b.d}</p>
 <p class="ps">${PS[b.id]}</p>
 <div class="buy"><span class="price">${b.p}</span><a class="btn" href="${BASE + b.id}" target="_blank" rel="noopener">Commander</a></div>
 </div></article>`).join('');
  document.getElementById('files').addEventListener('click', e => {
    const r = e.target.closest('.red');
    if (r) r.setAttribute('aria-pressed', r.getAttribute('aria-pressed') !== 'true')
  });
  document.getElementById('files').addEventListener('click', e => {
    const cover = e.target.closest('.cover-preview');
    if (!cover) return;
    const isOpen = cover.getAttribute('aria-expanded') === 'true';
    const book = B.find(item => item.id === cover.dataset.book);
    if (!book) return;
    cover.setAttribute('aria-expanded', String(!isOpen));
    cover.setAttribute('aria-label', `${isOpen ? 'Afficher' : 'Replier'} la couverture de ${book.t}`);
    cover.querySelector('span').textContent = isOpen ? 'Voir la couverture' : 'Replier la couverture';
    cover.closest('.file').classList.toggle('cover-open', !isOpen);
  });
  document.getElementById('case').innerHTML = [B[2], B[1], B[0]].map(b => `<li><span class="y">${b.y}</span><div class="timeline-card"><strong>${b.t}</strong><p>${b.role}</p><p class="an">${AN[b.id]}</p></div></li>`).join('');
  const sel = document.getElementById('livre');
  B.forEach(b => {
    const o = document.createElement('option');
    o.textContent = b.t;
    sel.appendChild(o)
  });
  const IS = {
    '22097002': '9789403918891',
    '22088448': '9789403918518',
    '22011260': '9789403809595',
    '224811': '9789463989022'
  };
  document.getElementById('tbl').innerHTML = B.map(b => `<tr><td><strong>${b.t}</strong></td><td class="n">${b.pg} p.</td><td class="n isbn">${IS[b.id]}</td><td class="n">${b.p}</td><td class="n"><a class="btn" href="${BASE + b.id}" target="_blank" rel="noopener">Commander</a></td></tr>`).join('');

  // Contact : validation côté navigateur, puis composition du message via le client mail de la personne.
  const MAIL = 'jean.noel.auteur@gmx.fr', cp = document.getElementById('copyMail');
  cp.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(MAIL);
      cp.textContent='Adresse copiée. Pièce à conviction sécurisée.'
    } catch (e) {
      cp.textContent = MAIL
    }
    setTimeout(() => cp.textContent = 'Copier l’adresse', 2500)
  });
  const f = document.getElementById('form'), err = document.getElementById('err'), out = document.getElementById('out');
  f.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const nom = v('nom'), em = v('email'), msg = v('msg'), suj = v('sujet'), liv = v('livre');
    if (!nom || !msg || !/^\S+@\S+\.\S+$/.test(em)) {
      err.textContent = 'Déposition incomplète : il me faut votre nom, un e-mail valide et votre message.';
      return
    }
    err.textContent = '';
    const subject = suj + (liv ? ' – ' + liv : ''), body = msg + '\n\n' + nom + '\n' + em;
    const href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    out.textContent = '';
    const p = document.createElement('p');
    p.className = 'note';
    p.textContent = 'Déposition prête. Votre messagerie devrait s’ouvrir. Si ce n’est pas le cas, copiez le message et envoyez-le à ' + MAIL + '.';
    const a = document.createElement('a');
    a.href = href;
    a.className = 'btn';
    a.textContent = 'Ouvrir ma messagerie';
    const c = document.createElement('button');
    c.type = 'button';
    c.className = 'btn ghost copy-message';
    c.textContent = 'Copier le message';
    c.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('Sujet : ' + subject + '\n\n' + body);
        c.textContent = 'Message copié'
      } catch (_) {
        c.textContent = 'Copie impossible'
      }
    });
    out.append(p, a, c);
    try {
      location.href = href
    } catch (_) {
    }
  });

  // Décor animé du bandeau : canvas, éclair et curseur lumineux, avec animation suspendue si réduite.
  /* pluie + lampe */
  const hero = document.getElementById('accueil'), cv = document.getElementById('rain'), x = cv.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W, H, D = [];
  let T = [], LB = null;
  const mk = () => {
    const y = Math.random() * H;
    return {x: Math.random() * W, y, ty: y, r: 2 + Math.random() * 4, s: 0}
  };
  const bolt = () => {
    let px = W * (.15 + Math.random() * .7), py = 0;
    const p = [[px, py]];
    while (py < H * .62) {
      px += (Math.random() - .5) * 64;
      py += 14 + Math.random() * 26;
      p.push([px, py])
    }
    return p
  };

  /**
   * Redimensionne le canvas et régénère les gouttes de pluie.
   */
  function size() {
    W = cv.width = hero.clientWidth;
    H = cv.height = hero.clientHeight;
    D = Array.from({length: Math.round(W / 5)}, () => {
      const z = Math.random();
      return {x: Math.random() * W, y: Math.random() * H, z, l: 8 + z * 26, v: 6 + z * 16, a: .1 + z * .4}
    });
    T = []
  }

  /**
   * Dessine le décor animé : pluie, éclair et lampe.
   * @param t Temps écoulé depuis le début de l'animation, en millisecondes.
   */
  function draw(t = 0) {
    x.clearRect(0, 0, W, H);
    const w = .14 + .1 * Math.sin(t / 3100) + .06 * Math.sin(t / 890);
    if (LB && t < LB.u) {
      const a = Math.max(0, (LB.u - t) / LB.d);
      x.save();
      x.shadowColor = '#bcd6ff';
      x.shadowBlur = 20;
      x.strokeStyle = 'rgba(240,246,255,' + a + ')';
      x.lineWidth = 2.2;
      x.beginPath();
      LB.p.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]));
      x.stroke();
      x.restore()
    }
    for (const d of D) {
      x.strokeStyle = 'rgba(170,200,220,' + d.a + ')';
      x.lineWidth = .6 + d.z * 1.1;
      x.beginPath();
      x.moveTo(d.x, d.y);
      x.lineTo(d.x - d.l * w, d.y + d.l);
      x.stroke();
      if (!calm) {
        d.y += d.v;
        d.x -= d.v * w;
        if (d.y > H || d.x < -30) {
          d.y = -30;
          d.x = Math.random() * (W + 60)
        }
      }
    }
    for (const p of T) {
      if (!calm) {
        if (!p.s && Math.random() < .002) p.s = .5 + Math.random() * 1.6;
        if (p.s) {
          p.y += p.s;
          p.s = Math.random() < .015 ? 0 : p.s * .996 + (Math.random() < .05 ? .3 : 0)
        } else p.ty += (p.y - p.ty) * .004;
        if (p.y > H + 10) {
          Object.assign(p, mk());
          p.y = p.ty = Math.random() * H * .5
        }
      }
      x.strokeStyle = 'rgba(190,215,230,.1)';
      x.lineWidth = p.r * .6;
      x.beginPath();
      x.moveTo(p.x, p.ty);
      x.lineTo(p.x, p.y);
      x.stroke();
      const g = x.createRadialGradient(p.x - p.r * .3, p.y - p.r * .3, 0, p.x, p.y, p.r * 1.3);
      g.addColorStop(0, 'rgba(255,225,170,.55)');
      g.addColorStop(1, 'rgba(150,180,200,.12)');
      x.fillStyle = g;
      x.beginPath();
      x.ellipse(p.x, p.y, p.r * .8, p.r * 1.15, 0, 0, 7);
      x.fill()
    }
    if (!calm) requestAnimationFrame(draw)
  }

  size();
  draw();
  addEventListener('resize', () => {
    size();
    if (calm) draw()
  });
  addEventListener('pointermove', e => {
    const s = document.documentElement.style;
    s.setProperty('--lx', e.clientX + 'px');
    s.setProperty('--ly', e.clientY + 'px')
  });
  const fl = document.getElementById('flash'), ec = document.getElementById('eclair');

  /**
   * Déclenche un éclair et un coup de tonnerre après un délai aléatoire.
   */
  function strike() {
    const n = performance.now();
    LB = {p: bolt(), u: n + 650, d: 650};
    thunder(.7 + Math.random() * 2.3);
    fl.animate([{opacity: 0}, {opacity: .8}, {opacity: .1}, {opacity: .65}, {opacity: 0}], {duration: 900});
    ec.animate([{opacity: 0}, {opacity: .3}, {opacity: .04}, {opacity: .2}, {opacity: 0}], {duration: 1000})
  }

  /**
   * Déclenche un éclair toutes les 7 à 17 secondes, sauf si l'utilisateur a choisi une préférence de mouvement réduit.
   */
  if (!calm) {
    setTimeout(strike, 3500);
    (function z() {
      setTimeout(() => {
        strike();
        z()
      }, 7000 + Math.random() * 10000)
    })()
  }
  if (!calm) {
    document.documentElement.classList.add('js');
    const h = document.querySelector('.hero h1'), tx = h.textContent;
    h.setAttribute('aria-label', tx);
    h.innerHTML = [...tx].map((c, i) => `<span class="hc" aria-hidden="true" style="animation:tp .01s forwards ${300 + i * 95}ms">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
    const io = new IntersectionObserver(es => es.forEach((e, i) => {
      if (e.isIntersecting) {
        e.target.style.transitionDelay = (i * 110) + 'ms';
        e.target.classList.add('in');
        if (e.target.matches('.case') && calm) e.target.querySelectorAll('li').forEach((_, index) => setTimeout(playPin, index * 140));
        io.unobserve(e.target)
      }
    }), {threshold: .15});
    document.querySelectorAll('.sheet:not(.file),.case').forEach(el => io.observe(el));
  }
  // Les observateurs ajoutent .in au bon moment ; SCSS utilise cette classe pour révéler les éléments.
  document.querySelectorAll('.case li').forEach(pin => {
    pin.addEventListener('transitionend', event => {
      if (event.target === pin && event.pseudoElement === '::before' && event.propertyName === 'scale') playPin();
    });
  });
  const paperScenes = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      playPaper();
      paperScenes.unobserve(e.target)
    }
  }), {threshold: .15});
  document.querySelectorAll('.sheet:not(.file)').forEach(el => paperScenes.observe(el));
  const dossiers = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      playPaper();
      const stamp = e.target.querySelector('.st');
      if (stamp) revealStamp(stamp);
      dossiers.unobserve(e.target)
    }
  }), {threshold: .2, rootMargin: '0px 0px -6% 0px'});
  document.querySelectorAll('.files .file').forEach((el, i) => {
    el.style.setProperty('--reveal-delay', (i * 140) + 'ms');
    dossiers.observe(el)
  });
  const lk = [...document.querySelectorAll('nav .links a')], so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) lk.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id))
  }), {rootMargin: '-45% 0px -50% 0px'});
  document.querySelectorAll('main section').forEach(s => so.observe(s));

  // L'ambiance sonore est initialisée au premier geste utilisateur pour respecter les politiques des navigateurs.
  let AC = null, FX = null, TN = null, rain = null, investigation = null, snd = false, soundPending = false,
    typewriterPlayed = false, lastPaper = -1, pendingArchiveSounds = [];
  const sb = document.getElementById('snd');
  let paperSounds = [], stampSound = null, typewriterSound = null;

  /**
    * Prépare les sons et les buffers audio pour la pluie, l’investigation, le tonnerre et les effets sonores.
   */
  function prepareSound() {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (!FX) {
      FX = AC.createGain();
      FX.gain.value = 0;
      FX.connect(AC.destination);
      TN = AC.createBuffer(1, AC.sampleRate * 5, AC.sampleRate);
      const noise = TN.getChannelData(0);
      for (let i = 0; i < noise.length; i++) noise[i] = Math.random() * 2 - 1;
    }
    if (!rain) {
      rain = new Audio('assets/mp3/rain.mp3');
      rain.loop = true;
      rain.preload = 'none';
      rain.volume = .05;
    }
    if (!investigation) {
      investigation = new Audio('assets/mp3/investigation.mp3');
      investigation.loop = true;
      investigation.preload = 'none';
      investigation.volume = .02;
    }
    if (!paperSounds.length) {
      paperSounds = [1, 2, 3, 4].map(number => {
        const audio = new Audio(`assets/mp3/paper_sound_${number}.mp3`);
        audio.preload = 'none';
        audio.volume = .14;
        return audio;
      });
      stampSound = new Audio('assets/mp3/stamp.mp3');
      stampSound.preload = 'none';
      stampSound.volume = .24;
      typewriterSound = new Audio('assets/mp3/wrtting_machine.mp3');
      typewriterSound.preload = 'none';
      typewriterSound.volume = .16;
      typewriterSound.playbackRate = 3.4;
    }
  }

  /**
   * Joue un coup de tonnerre après un délai donné.
   * @param delay Délai en secondes avant le coup de tonnerre.
   */
  function thunder(delay) {
    if (!snd || !AC || !FX) return;
    const t = AC.currentTime + delay, s = AC.createBufferSource();
    s.buffer = TN;
    const f = AC.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(280, t);
    f.frequency.exponentialRampToValueAtTime(55, t + 3.6);
    const g = AC.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(.6, t + .18);
    g.gain.linearRampToValueAtTime(.25, t + .9);
    g.gain.exponentialRampToValueAtTime(.001, t + 4.2);
    s.connect(f);
    f.connect(g);
    g.connect(FX);
    s.start(t);
    s.stop(t + 4.4);
  }

  /**
   * Joue un effet sonore donné.
   * @param audio L’élément audio à jouer.
   */
  function playEffect(audio) {
    if (!snd || !audio) return;
    try {
      audio.currentTime = 0;
      audio.play().catch(error => console.error(`Impossible de lire l’effet sonore ${audio.src}.`, error));
    } catch (error) {
      console.error(`Impossible de lire l’effet sonore ${audio.src}.`, error);
    }
  }

  /**
   * Joue un effet sonore de papier froissé.
   */
  function playPaper() {
    if (!snd) {
      pendingArchiveSounds.push('paper');
      return
    }
    if (!paperSounds.length) return;
    let next = Math.floor(Math.random() * (paperSounds.length - 1));
    if (lastPaper >= 0 && next >= lastPaper) next++;
    lastPaper = next;
    playEffect(paperSounds[next]);
  }

  /**
   * Joue un effet sonore de tampon.
   */
  function playStamp() {
    if (!snd) {
      pendingArchiveSounds.push('stamp');
      return
    }
    playEffect(stampSound);
  }

  /**
   * Joue un effet sonore de clou ou d’épingle.
   */
  function playPin() {
    if (!snd) {
      pendingArchiveSounds.push('pin');
      return
    }
    if (!AC || AC.state !== 'running' || !FX || !TN) return;
    const t = AC.currentTime, noise = AC.createBufferSource(), filter = AC.createBiquadFilter(),
      noiseGain = AC.createGain();
    noise.buffer = TN;
    filter.type = 'highpass';
    filter.frequency.value = 1300;
    noiseGain.gain.setValueAtTime(.0001, t);
    noiseGain.gain.linearRampToValueAtTime(.11, t + .003);
    noiseGain.gain.exponentialRampToValueAtTime(.0001, t + .045);
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(FX);
    noise.start(t, Math.random() * 4, .05);
    noise.stop(t + .05);
    const tap = AC.createOscillator(), tapGain = AC.createGain();
    tap.type = 'triangle';
    tap.frequency.setValueAtTime(760, t);
    tap.frequency.exponentialRampToValueAtTime(360, t + .035);
    tapGain.gain.setValueAtTime(.0001, t);
    tapGain.gain.linearRampToValueAtTime(.08, t + .003);
    tapGain.gain.exponentialRampToValueAtTime(.0001, t + .045);
    tap.connect(tapGain);
    tapGain.connect(FX);
    tap.start(t);
    tap.stop(t + .05);
  }

  /**
   * Déclenche l’animation du tampon et joue le son associé lorsque la transition CSS est terminée.
   * @param stamp L’élément HTML représentant le tampon.
   */
  function revealStamp(stamp) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTimeout(playStamp, 120);
      return
    }
    const onImpact = event => {
      if (event.target !== stamp || event.propertyName !== 'scale') return;
      stamp.removeEventListener('transitionend', onImpact);
      playStamp();
    };
    stamp.addEventListener('transitionend', onImpact);
  }

  /**
   * Joue tous les effets sonores en attente dans l’ordre où ils ont été ajoutés à la liste pendingArchiveSounds.
   */
  function playPendingArchiveSounds() {
    pendingArchiveSounds.splice(0).forEach(effect => effect === 'stamp' ? playStamp() : effect === 'pin' ? playPin() : playPaper());
  }

  /**
   * Joue l’animation du texte en mode machine à écrire et le son associé, mais seulement une fois.
   */
  function playTypewriter() {
    if (typewriterPlayed) return;
    const letters = [...document.querySelectorAll('.hero h1 .hc')];
    if (!letters.length) return;
    typewriterPlayed = true;
    letters.forEach((letter, index) => {
      letter.style.animation = 'none';
      letter.style.opacity = '0';
      void letter.offsetWidth;
      letter.style.animation = `tp .01s forwards ${index * 75}ms`;
    });
    if (snd && typewriterSound) {
      typewriterSound.currentTime = 0;
      typewriterSound.play().then(() => setTimeout(() => typewriterSound.pause(), 2600)).catch(error => console.error(`Impossible de lire l’effet sonore ${typewriterSound.src}.`, error));
    }
  }

  /**
   * Arrête tous les effets sonores en cours de lecture et réinitialise leur position de lecture à zéro.
   */
  function stopEffects() {
    [typewriterSound, stampSound, ...paperSounds].forEach(audio => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0
      }
    });
  }

  /**
   * Active l’ambiance sonore en préparant les sons et en les jouant, tout en gérant les erreurs et l’état de l’interface utilisateur.
   * @returns {Promise<void>} Une promesse qui se résout lorsque l’activation de l’ambiance sonore est terminée.
   */
  async function startSound() {
    if (soundPending) return;
    soundPending = true;
    sb.disabled = true;
    try {
      prepareSound();
      await Promise.all([rain.play(), investigation.play(), AC.resume()]);
      snd = true;
      FX.gain.setTargetAtTime(.18, AC.currentTime, .8);
      sb.setAttribute('aria-pressed', 'true');
      sb.textContent = 'Ambiance : activée';
      pendingArchiveSounds.length=0;
      playTypewriter();
      document.removeEventListener('pointerdown', activateOnInteraction);
      document.removeEventListener('keydown', activateOnInteraction);
    } catch (error) {
      rain?.pause();
      investigation?.pause();
      snd = false;
      sb.setAttribute('aria-pressed', 'false');
      if (error.name === 'NotAllowedError') {
        sb.textContent = 'Activer l’ambiance';
      } else {
        console.error('Impossible de lire les pistes audio du dossier assets/mp3.', error);
        sb.textContent = 'Audio indisponible';
      }
    } finally {
      soundPending = false;
      sb.disabled = false;
    }
  }

  /**
   * Active l’ambiance sonore lorsqu’un utilisateur interagit avec la page, sauf si l’interaction se produit sur le bouton d’activation de l’ambiance sonore ou à l’intérieur de celui-ci.
   * @param event L’événement d’interaction de l’utilisateur (pointerdown ou keydown).
   */
  function activateOnInteraction(event) {
    if (event.target === sb || sb.contains(event.target)) return;
    startSound();
  }

  document.addEventListener('pointerdown', activateOnInteraction);
  document.addEventListener('keydown', activateOnInteraction);
  sb.addEventListener('click', () => {
    if (soundPending) return;
    if (snd) {
      snd = false;
      rain?.pause();
      investigation?.pause();
      stopEffects();
      pendingArchiveSounds.length = 0;
      if (AC && FX) FX.gain.setTargetAtTime(0, AC.currentTime, .3);
      sb.setAttribute('aria-pressed', 'false');
      sb.textContent = 'Ambiance : coupée';
    } else startSound();
  });
  startSound();
  document.addEventListener('visibilitychange', async () => {
    if (!AC) return;
    if (document.hidden) {
      AC.suspend();
      if (snd) {
        rain.pause();
        investigation.pause();
        stopEffects()
      }
    } else if (snd) {
      try {
        await Promise.all([AC.resume(), rain.play(), investigation.play()])
      } catch (error) {
        console.error('Impossible de reprendre les pistes audio.', error)
      }
    }
  });
  const TITRE=document.title;document.addEventListener('visibilitychange',()=>{document.title=document.hidden?'Tricot vous cherche… – Jean Noël':TITRE});
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    hero.style.setProperty('--my', (e.clientY - r.top) + 'px')
  });
}
