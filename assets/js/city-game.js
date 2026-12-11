/* ============================================================
   AAYUSHI CITY — a drivable, GTA-style 3D portfolio.
   Everything (city, car, lighting, sound) is generated procedurally
   in code — no external model/audio files, so it stays small,
   fast and license-clean.
   ============================================================ */
(function () {
  if (!window.THREE) {
    document.getElementById('loadingMessage').textContent =
      '3D engine failed to load — check your connection, or use Skip to resume.';
    return;
  }

  // ---------------------------------------------------------------
  // Zone / section definitions — the actual portfolio content lives
  // here. Each zone is one building in the city.
  // ---------------------------------------------------------------
  var ZONES = [
    {
      id: 'about', num: '01', label: 'ABOUT', color: 0x7dd3fc, kind: 'campus',
      buildingName: 'DATA LAB', sub: 'Who’s building this city',
      angle: -90, panelTitle: 'About Aayushi',
      html:
        '<p>I\'m a <b>Data Analyst and AI Developer</b> with hands-on experience across Python, SQL, Power BI, Machine Learning and NLP — data cleaning, EDA, feature engineering, dashboards, and end-to-end ML systems.</p>' +
        '<p>I\'ve shipped projects with Pandas, Scikit-learn, FastAPI, LangChain and Power BI, with a consistent focus on measurable performance improvements, not just notebook demos.</p>' +
        '<div class="panel-tags">' +
        '<span class="ptag">Data &amp; Analytics</span><span class="ptag">ML &amp; NLP</span><span class="ptag">Applied AI Systems</span><span class="ptag">Cloud &amp; Infra</span>' +
        '</div>' +
        '<a class="panel-link" href="about.html">Full about page →</a>'
    },
    {
      id: 'skills', num: '02', label: 'SKILLS', color: 0xa78bfa, kind: 'towers',
      buildingName: 'TOOLKIT TOWER', sub: 'Languages, ML, cloud & data tools',
      angle: -18, panelTitle: 'Toolkit',
      html:
        '<div class="panel-skill-grid">' +
          '<div><h4>Languages</h4><div class="ptag-row"><span class="ptag">Python</span><span class="ptag">SQL</span><span class="ptag">JavaScript</span></div></div>' +
          '<div><h4>ML &amp; AI</h4><div class="ptag-row"><span class="ptag">Machine Learning</span><span class="ptag">NLP</span><span class="ptag">LLMs</span><span class="ptag">RAG</span></div></div>' +
          '<div><h4>Frameworks</h4><div class="ptag-row"><span class="ptag">FastAPI</span><span class="ptag">LangChain</span><span class="ptag">REST API</span><span class="ptag">Git</span></div></div>' +
          '<div><h4>Data &amp; Cloud</h4><div class="ptag-row"><span class="ptag">Power BI</span><span class="ptag">ETL</span><span class="ptag">AWS</span><span class="ptag">S3 / RDS</span></div></div>' +
        '</div>' +
        '<a class="panel-link" href="skills.html">Full skills page →</a>'
    },
    {
      id: 'projects', num: '03', label: 'PROJECTS', color: 0x34d399, kind: 'boulevard',
      buildingName: 'TECHNICAL HUB', sub: 'TruthLens AI · RegTech Copilot',
      angle: 54, panelTitle: 'Selected Work',
      html:
        '<div class="panel-project"><h4>TruthLens AI</h4><p>Real-time multilingual misinformation detection — Logistic Regression, TF-IDF &amp; FAISS, <b>96.89%</b> semantic retrieval accuracy across 700+ records, shipped as a Streamlit dashboard with XAI.</p></div>' +
        '<div class="panel-project"><h4>RegTech Copilot</h4><p>AI compliance assistant — OCR pipeline extracting requirements from <b>50+</b> GST/RBI/SEBI circulars, with Google Calendar–synced task scheduling.</p></div>' +
        '<a class="panel-link" href="projects.html">Full projects page + live GitHub feed →</a>',
      projectTags: ['TruthLens AI', 'RegTech Copilot']
    },
    {
      id: 'experience', num: '04', label: 'EXPERIENCE', color: 0xfb923c, kind: 'office',
      buildingName: 'CAREER DECK', sub: 'Food Monk Innovations · M.Tech · 9.27 CGPA',
      angle: 126, panelTitle: 'Experience',
      html:
        '<div class="panel-project"><h4>Data Analyst Intern — Food Monk Innovations</h4><span class="panel-sub">Jan 2026 – Apr 2026 · Pune, India</span>' +
        '<p>Analyzed client business data using SQL, Excel and Power BI to track KPIs; contributed to BI/ETL pipelines; applied AWS (S3, RDS, CloudWatch) for storage and monitoring.</p></div>' +
        '<div class="panel-project"><h4>M.Tech, Computer Engineering</h4><span class="panel-sub">SVKM\'s Dwarkadas J. Sanghvi College · CGPA 9.27/10</span></div>' +
        '<a class="panel-link" href="experience.html">Full experience page →</a>'
    },
    {
      id: 'contact', num: '05', label: 'CONTACT', color: 0xf472b6, kind: 'garage',
      buildingName: 'COMMS TOWER', sub: 'Email · GitHub · LinkedIn',
      angle: 198, panelTitle: 'Get In Touch',
      html:
        '<p>Always glad to talk data, ML systems or new ideas.</p>' +
        '<div class="panel-contact-row">' +
          '<a class="panel-link" href="mailto:aayushisave@gmail.com">aayushisave@gmail.com</a>' +
          '<a class="panel-link" href="https://github.com/aayushi-29" target="_blank" rel="noopener">github.com/aayushi-29</a>' +
          '<a class="panel-link" href="https://linkedin.com/in/aayushi-save" target="_blank" rel="noopener">LinkedIn</a>' +
        '</div>'
    }
  ];

  var MISSION_CARDS = [
    { overline: 'Aayushi City', title: 'TAKING THE WHEEL' },
    { overline: 'Chapter 01', title: 'THE JOURNEY' },
    { overline: 'Chapter 02', title: 'BUILT ON DATA' },
    { overline: 'Chapter 03', title: 'SHIPPED, NOT JUST STUDIED' }
  ];

  var RING_RADIUS = 72;
  var BUILDING_RADIUS = 9;
  var TRIGGER_RADIUS = 17;
  var WORLD_BOUNDARY = 118;
  var CAR_RADIUS = 1.3;

  ZONES.forEach(function (z) {
    var rad = z.angle * Math.PI / 180;
    z.x = Math.sin(rad) * RING_RADIUS;
    z.z = Math.cos(rad) * RING_RADIUS;
  });

  // ---------------------------------------------------------------
  // Loading screen sequencing
  // ---------------------------------------------------------------
  var loadingSteps = [
    'Paving the roads…',
    'Raising the skyline…',
    'Hanging neon signs…',
    'Mixing bloom & reflections…',
    'Planting palm trees…',
    'Tuning the engine…',
    'Loading skills.dat…'
  ];
  var loadingMessageEl = document.getElementById('loadingMessage');
  var loadingBarEl = document.getElementById('loadingBar');
  var startBtn = document.getElementById('startBtn');
  var loadingScreen = document.getElementById('loadingScreen');
  var stepIndex = 0;

  function runLoadingSequence() {
    loadingMessageEl.textContent = loadingSteps[stepIndex];
    var pct = Math.round(((stepIndex + 1) / loadingSteps.length) * 100);
    loadingBarEl.style.width = pct + '%';
    stepIndex++;
    if (stepIndex < loadingSteps.length) {
      setTimeout(runLoadingSequence, 420);
    } else {
      loadingMessageEl.textContent = 'Ready.';
      startBtn.classList.add('ready');
      startBtn.disabled = false;
    }
  }
  runLoadingSequence();

  // ---------------------------------------------------------------
  // Audio — everything synthesized with WebAudio oscillators.
  // No external/copyrighted audio files.
  // ---------------------------------------------------------------
  var AudioEngine = {
    ctx: null,
    engineOsc: null,
    engineGain: null,
    muted: false,
    init: function () {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      this.ctx = new Ctx();

      var osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      var filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 500;
      var gain = this.ctx.createGain();
      gain.gain.value = 0;
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      this.engineOsc = osc;
      this.engineFilter = filter;
      this.engineGain = gain;
    },
    updateEngine: function (speedFrac) {
      if (!this.ctx || this.muted) return;
      var f = 70 + Math.abs(speedFrac) * 260;
      this.engineOsc.frequency.setTargetAtTime(f, this.ctx.currentTime, 0.05);
      this.engineFilter.frequency.setTargetAtTime(300 + Math.abs(speedFrac) * 1800, this.ctx.currentTime, 0.05);
      this.engineGain.gain.setTargetAtTime(0.025 + Math.abs(speedFrac) * 0.05, this.ctx.currentTime, 0.08);
    },
    blip: function (freq) {
      if (!this.ctx || this.muted) return;
      var o = this.ctx.createOscillator();
      var g = this.ctx.createGain();
      o.type = 'square';
      o.frequency.value = freq || 660;
      g.gain.value = 0.06;
      o.connect(g);
      g.connect(this.ctx.destination);
      o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.18);
      o.stop(this.ctx.currentTime + 0.2);
    },
    setMuted: function (m) {
      this.muted = m;
      if (this.engineGain) this.engineGain.gain.value = 0;
    }
  };

  // ---------------------------------------------------------------
  // Three.js scene setup
  // ---------------------------------------------------------------
  var canvas = document.getElementById('cityCanvas');
  var scene = new THREE.Scene();
  var isMobile = /Mobi|Android/i.test(navigator.userAgent) || window.innerWidth < 760;

  var camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 800);

  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  if (THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;

  // Sunset gradient sky via canvas texture
  function buildSkyTexture() {
    var c = document.createElement('canvas');
    c.width = 2; c.height = 256;
    var ctx = c.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, '#0b1028');
    g.addColorStop(0.45, '#2b2250');
    g.addColorStop(0.72, '#aa5a6e');
    g.addColorStop(0.86, '#f0935a');
    g.addColorStop(1, '#ffd9a0');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 2, 256);
    var tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace || tex.colorSpace;
    return tex;
  }
  scene.background = buildSkyTexture();
  scene.fog = new THREE.FogExp2(0x2b2245, 0.0062);

  // ---------------------------------------------------------------
  // Procedural "environment" cube map — cheap fake reflections for
  // glossy car paint / wet road, built entirely from canvas gradients
  // (no external HDRI, stays license-clean + tiny).
  // ---------------------------------------------------------------
  function buildEnvMap() {
    var faces = [];
    var specs = [
      ['#2b2250', '#aa5a6e'], ['#1a1430', '#7dd3fc'],
      ['#ffd9a0', '#0b1028'], ['#0b1028', '#0b1028'],
      ['#3a2a55', '#f472b6'], ['#2b2250', '#34d399']
    ];
    specs.forEach(function (pair) {
      var c = document.createElement('canvas');
      c.width = 64; c.height = 64;
      var ctx = c.getContext('2d');
      var g = ctx.createLinearGradient(0, 0, 0, 64);
      g.addColorStop(0, pair[0]); g.addColorStop(1, pair[1]);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
      // a soft bright streak to read as a specular highlight when reflected
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.fillRect(0, 26, 64, 6);
      faces.push(c);
    });
    var cube = new THREE.CubeTexture(faces);
    cube.needsUpdate = true;
    return cube;
  }
  var envMap = buildEnvMap();
  scene.environment = envMap;

  // Lighting
  var hemi = new THREE.HemisphereLight(0xffd9a0, 0x14102a, 0.75);
  scene.add(hemi);
  var sun = new THREE.DirectionalLight(0xffb37a, 1.15);
  sun.position.set(-60, 45, -30);
  sun.castShadow = !isMobile;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -140;
  sun.shadow.camera.right = 140;
  sun.shadow.camera.top = 140;
  sun.shadow.camera.bottom = -140;
  sun.shadow.camera.far = 300;
  scene.add(sun);
  scene.add(new THREE.AmbientLight(0x404070, 0.35));

  // Ground (asphalt) with simple lane-marking texture
  function buildGroundTexture() {
    var c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#25262c';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 4;
    ctx.setLineDash([24, 22]);
    for (var i = 0; i < 512; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(24, 24);
    return tex;
  }
  var ground = new THREE.Mesh(
    new THREE.CircleGeometry(WORLD_BOUNDARY + 20, 64),
    new THREE.MeshStandardMaterial({ map: buildGroundTexture(), roughness: 0.95 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Wet-road sheen: a low-opacity planar reflector laid just above the
  // asphalt so the neon skyline streaks across the road like wet tarmac.
  (function buildWetRoad() {
    if (!THREE.Reflector) return;
    try {
      var geo = new THREE.CircleGeometry(WORLD_BOUNDARY + 18, 64);
      var wet = new THREE.Reflector(geo, {
        clipBias: 0.003,
        textureWidth: isMobile ? 256 : 512,
        textureHeight: isMobile ? 256 : 512,
        color: 0x18181f
      });
      wet.material.transparent = true;
      wet.material.opacity = isMobile ? 0.14 : 0.22;
      wet.rotation.x = -Math.PI / 2;
      wet.position.y = 0.012;
      scene.add(wet);
    } catch (e) { /* reflector unsupported on this device — plain asphalt still looks fine */ }
  })();

  // Boundary ring glow (visual edge-of-world marker)
  var boundary = new THREE.Mesh(
    new THREE.RingGeometry(WORLD_BOUNDARY - 1, WORLD_BOUNDARY + 1, 64),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
  );
  boundary.rotation.x = -Math.PI / 2;
  boundary.position.y = 0.05;
  scene.add(boundary);

  // ---------------------------------------------------------------
  // Buildings (= zones) with a floating neon label (CSS sprite)
  // ---------------------------------------------------------------
  function textSprite(text, colorHex, fontSize, w, h, scaleX, scaleY) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var ctx = c.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    ctx.font = '700 ' + fontSize + 'px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var colorStr = '#' + colorHex.toString(16).padStart(6, '0');
    ctx.shadowColor = colorStr;
    ctx.shadowBlur = fontSize * 0.6;
    ctx.fillStyle = colorStr;
    ctx.fillText(text, w / 2, h / 2);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(text, w / 2, h / 2);
    var tex = new THREE.CanvasTexture(c);
    var mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
    var sprite = new THREE.Sprite(mat);
    sprite.scale.set(scaleX, scaleY, 1);
    return sprite;
  }

  function buildBuilding(zone) {
    var group = new THREE.Group();
    var height = 16 + Math.random() * 14;
    var width = BUILDING_RADIUS * 1.6;

    var bodyMat = new THREE.MeshStandardMaterial({ color: 0x1b1d2a, roughness: 0.55, metalness: 0.25, envMap: envMap, envMapIntensity: 0.4 });
    var body = new THREE.Mesh(new THREE.BoxGeometry(width, height, width), bodyMat);
    body.position.y = height / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    // a stepped-back upper tier for a skyline silhouette, like the reel's towers
    var tierH = height * 0.32;
    var tier = new THREE.Mesh(
      new THREE.BoxGeometry(width * 0.62, tierH, width * 0.62),
      bodyMat
    );
    tier.position.y = height + tierH / 2;
    tier.castShadow = true;
    group.add(tier);

    // thin antenna with a blinking tip
    var antenna = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 6, 6),
      new THREE.MeshStandardMaterial({ color: 0x333642 })
    );
    antenna.position.y = height + tierH + 3;
    group.add(antenna);
    var tip = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xff3b57, emissive: 0xff3b57, emissiveIntensity: 1.6 })
    );
    tip.position.y = height + tierH + 6;
    group.add(tip);
    zone.blinkTip = tip;

    // window grid texture (emissive)
    var wc = document.createElement('canvas');
    wc.width = 128; wc.height = 256;
    var wctx = wc.getContext('2d');
    wctx.fillStyle = '#10131f';
    wctx.fillRect(0, 0, 128, 256);
    for (var y = 6; y < 256; y += 18) {
      for (var x = 6; x < 128; x += 16) {
        wctx.fillStyle = Math.random() > 0.55 ? 'rgba(255,214,140,0.95)' : 'rgba(255,255,255,0.05)';
        wctx.fillRect(x, y, 9, 11);
      }
    }
    var winTex = new THREE.CanvasTexture(wc);
    winTex.wrapS = winTex.wrapT = THREE.RepeatWrapping;
    var winMat = new THREE.MeshStandardMaterial({ map: winTex, emissive: 0xffd98c, emissiveMap: winTex, emissiveIntensity: 0.55, roughness: 0.8 });
    var windows = new THREE.Mesh(new THREE.BoxGeometry(width + 0.05, height, width + 0.05), winMat);
    windows.position.y = height / 2;
    group.add(windows);

    // rooftop sign band with zone color
    var band = new THREE.Mesh(
      new THREE.BoxGeometry(width + 0.4, 1.6, width + 0.4),
      new THREE.MeshStandardMaterial({ color: zone.color, emissive: zone.color, emissiveIntensity: 0.9 })
    );
    band.position.y = height + 0.9;
    group.add(band);

    // big contextual building-name sign (what the reel's "Technical Hub" style signage does)
    var nameLabel = textSprite(zone.buildingName, zone.color, 50, 640, 160, 19, 4.75);
    nameLabel.position.set(0, height + 9.4, 0);
    group.add(nameLabel);

    // small category tag underneath, e.g. "03 · PROJECTS"
    var tagLabel = textSprite(zone.num + ' · ' + zone.label, 0xffffff, 34, 420, 90, 9.5, 2.05);
    tagLabel.material.opacity = 0.85;
    tagLabel.position.set(0, height + 6.3, 0);
    group.add(tagLabel);

    decorateByKind(zone, group, height, width);

    group.position.set(zone.x, 0, zone.z);
    scene.add(group);
    zone.mesh = group;
    zone.collisionRadius = width * 0.62;
    zone.height = height;
  }

  // Per-district silhouette variation — "make the city feel designed"
  // rather than five identical boxes with different labels.
  function decorateByKind(zone, group, height, width) {
    if (zone.kind === 'campus') {
      // a low, wide plaza step at the base — reads as a campus entrance
      var plaza = new THREE.Mesh(
        new THREE.CylinderGeometry(width * 1.15, width * 1.25, 0.6, 24),
        new THREE.MeshStandardMaterial({ color: 0x1a1c28, roughness: 0.85 })
      );
      plaza.position.y = 0.3;
      plaza.receiveShadow = true;
      group.add(plaza);
      // a lower annex building beside the tower
      var annex = new THREE.Mesh(
        new THREE.BoxGeometry(width * 0.9, height * 0.3, width * 0.7),
        new THREE.MeshStandardMaterial({ color: 0x1b1d2a, roughness: 0.6, metalness: 0.2 })
      );
      annex.position.set(width * 1.05, height * 0.15, 0);
      annex.castShadow = true;
      group.add(annex);
    } else if (zone.kind === 'towers') {
      // satellite towers of varied height, a tech-district skyline cluster
      [[-width * 0.95, 0.55, -width * 0.35], [width * 0.85, 0.72, width * 0.5]].forEach(function (p) {
        var h2 = height * p[1];
        var sat = new THREE.Mesh(
          new THREE.BoxGeometry(width * 0.4, h2, width * 0.4),
          new THREE.MeshStandardMaterial({ color: 0x191b26, roughness: 0.5, metalness: 0.3, emissive: zone.color, emissiveIntensity: 0.08 })
        );
        sat.position.set(p[0], h2 / 2, p[2]);
        sat.castShadow = true;
        group.add(sat);
      });
    } else if (zone.kind === 'boulevard') {
      // short monument pillars flanking the building, boulevard-landmark feel
      [-1, 1].forEach(function (side) {
        var pillar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.6, 0.7, 7, 8),
          new THREE.MeshStandardMaterial({ color: zone.color, emissive: zone.color, emissiveIntensity: 0.6 })
        );
        pillar.position.set(side * (width * 0.95 + 2), 3.5, width * 0.6);
        group.add(pillar);
      });
    } else if (zone.kind === 'office') {
      // a secondary lower wing to read as an office complex, plus a flagpole
      var wing = new THREE.Mesh(
        new THREE.BoxGeometry(width * 0.75, height * 0.45, width * 0.95),
        new THREE.MeshStandardMaterial({ color: 0x1c1e2b, roughness: 0.65, metalness: 0.15 })
      );
      wing.position.set(-width * 0.9, height * 0.225, 0);
      wing.castShadow = true;
      group.add(wing);
    } else if (zone.kind === 'garage') {
      // a lower garage/rollup-door structure in front — the "contact garage" from the guide
      var doorW = width * 0.95;
      var doorMat = new THREE.MeshStandardMaterial({ color: 0x23252f, roughness: 0.7, metalness: 0.25 });
      var doorBuilding = new THREE.Mesh(new THREE.BoxGeometry(doorW, 5.5, width * 0.9), doorMat);
      doorBuilding.position.set(0, 2.75, width * 0.95);
      doorBuilding.castShadow = true;
      group.add(doorBuilding);
      // rolling-door slats texture
      var dc = document.createElement('canvas');
      dc.width = 128; dc.height = 64;
      var dctx = dc.getContext('2d');
      dctx.fillStyle = '#2a2c38'; dctx.fillRect(0, 0, 128, 64);
      dctx.strokeStyle = 'rgba(0,0,0,0.35)'; dctx.lineWidth = 3;
      for (var dy = 0; dy < 64; dy += 8) { dctx.beginPath(); dctx.moveTo(0, dy); dctx.lineTo(128, dy); dctx.stroke(); }
      var doorTex = new THREE.CanvasTexture(dc);
      var doorPanel = new THREE.Mesh(
        new THREE.BoxGeometry(doorW * 0.7, 3.4, 0.2),
        new THREE.MeshStandardMaterial({ map: doorTex, emissive: zone.color, emissiveIntensity: 0.12 })
      );
      doorPanel.position.set(0, 1.9, width * 0.95 + width * 0.45 + 0.1);
      group.add(doorPanel);
    }
  }
  ZONES.forEach(buildBuilding);

  // ---------------------------------------------------------------
  // Road-surface typography — painted district callouts on the
  // asphalt itself, as the reel's "world is the interface" style.
  // ---------------------------------------------------------------
  function roadLabel(text, colorHex) {
    var c = document.createElement('canvas');
    c.width = 1024; c.height = 256;
    var ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 1024, 256);
    ctx.font = '700 150px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var colorStr = '#' + colorHex.toString(16).padStart(6, '0');
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fillText(text, 512, 128);
    var tex = new THREE.CanvasTexture(c);
    var plane = new THREE.Mesh(
      new THREE.PlaneGeometry(22, 5.5),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.55, depthWrite: false })
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = 0.02;
    return plane;
  }
  ZONES.forEach(function (z) {
    var dirX = z.x / RING_RADIUS, dirZ = z.z / RING_RADIUS;
    var label = roadLabel('→ ' + z.label, z.color);
    var labelDist = RING_RADIUS * 0.52;
    label.position.x = dirX * labelDist;
    label.position.z = dirZ * labelDist;
    label.rotation.z = Math.atan2(dirX, dirZ);
    scene.add(label);
  });

  // A billboard on the Projects boulevard calling out a headline stat —
  // the guide's "billboard for a project title / one short statement".
  (function buildBillboard() {
    var projZone = ZONES.filter(function (z) { return z.id === 'projects'; })[0];
    if (!projZone) return;
    var frameMat = new THREE.MeshStandardMaterial({ color: 0x14151e, roughness: 0.7 });
    var postGeo = new THREE.CylinderGeometry(0.25, 0.25, 8, 6);
    var dirX = projZone.x / RING_RADIUS, dirZ = projZone.z / RING_RADIUS;
    var bx = projZone.x - dirX * (BUILDING_RADIUS * 2.6);
    var bz = projZone.z - dirZ * (BUILDING_RADIUS * 2.6);
    [-3.2, 3.2].forEach(function (off) {
      var post = new THREE.Mesh(postGeo, frameMat);
      post.position.set(bx + off, 4, bz);
      scene.add(post);
    });
    var boardTex = (function () {
      var c = document.createElement('canvas');
      c.width = 640; c.height = 220;
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#0d1a14'; ctx.fillRect(0, 0, 640, 220);
      ctx.fillStyle = '#34d399';
      ctx.font = '700 46px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TRUTHLENS AI', 320, 90);
      ctx.fillStyle = '#e6fff4';
      ctx.font = '600 28px "JetBrains Mono", monospace';
      ctx.fillText('96.89% retrieval accuracy', 320, 150);
      return new THREE.CanvasTexture(c);
    })();
    var board = new THREE.Mesh(
      new THREE.PlaneGeometry(7.5, 2.6),
      new THREE.MeshBasicMaterial({ map: boardTex })
    );
    board.position.set(bx, 6, bz + 0.05);
    board.lookAt(0, 6, 0);
    scene.add(board);
    var backlight = new THREE.PointLight(0x34d399, 0.8, 14);
    backlight.position.set(bx, 6, bz - 1);
    scene.add(backlight);
  })();

  // Floating project-name tags near the Projects building — small
  // quest-marker-style badges distinct from the big zone banner.
  var floatingTags = [];
  (function buildProjectTags() {
    var projZone = ZONES.filter(function (z) { return z.projectTags; })[0];
    if (!projZone) return;
    projZone.projectTags.forEach(function (name, i) {
      var sprite = textSprite(name, 0x34d399, 38, 420, 100, 7, 1.7);
      sprite.material.opacity = 0.92;
      var angleOff = (i - (projZone.projectTags.length - 1) / 2) * 0.9;
      var dist = BUILDING_RADIUS * 1.9;
      sprite.position.set(
        projZone.x + Math.sin(angleOff) * dist,
        9 + i * 3.2,
        projZone.z + Math.cos(angleOff) * dist
      );
      scene.add(sprite);
      floatingTags.push({ sprite: sprite, baseY: sprite.position.y, phase: i * 1.7 });
    });
  })();

  // Decorative palm trees + street lamps scattered around (no collision — purely visual)
  function palmTree(x, z) {
    var g = new THREE.Group();
    var trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.3, 5, 6),
      new THREE.MeshStandardMaterial({ color: 0x5c4330, roughness: 0.9 })
    );
    trunk.position.y = 2.5;
    trunk.castShadow = true;
    g.add(trunk);
    var leafMat = new THREE.MeshStandardMaterial({ color: 0x1f7a4d, roughness: 0.8 });
    for (var i = 0; i < 6; i++) {
      var leaf = new THREE.Mesh(new THREE.ConeGeometry(0.5, 3.4, 5), leafMat);
      leaf.position.set(0, 5.2, 0);
      leaf.rotation.z = Math.PI / 2.6;
      leaf.rotation.y = (i / 6) * Math.PI * 2;
      leaf.position.x += Math.cos((i / 6) * Math.PI * 2) * 1.1;
      leaf.position.z += Math.sin((i / 6) * Math.PI * 2) * 1.1;
      leaf.castShadow = true;
      g.add(leaf);
    }
    g.position.set(x, 0, z);
    scene.add(g);
  }
  function streetLamp(x, z) {
    var g = new THREE.Group();
    var pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.12, 5.5, 6),
      new THREE.MeshStandardMaterial({ color: 0x222634 })
    );
    pole.position.y = 2.75;
    g.add(pole);
    var bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xffe3a3, emissive: 0xffe3a3, emissiveIntensity: 1.4 })
    );
    bulb.position.y = 5.5;
    g.add(bulb);
    g.position.set(x, 0, z);
    scene.add(g);
  }
  for (var i = 0; i < 26; i++) {
    var a = Math.random() * Math.PI * 2;
    var r = 30 + Math.random() * 80;
    var px = Math.sin(a) * r, pz = Math.cos(a) * r;
    // keep clear of buildings
    var tooClose = ZONES.some(function (z) { return Math.hypot(px - z.x, pz - z.z) < 16; });
    if (tooClose) continue;
    if (Math.random() > 0.5) palmTree(px, pz); else streetLamp(px, pz);
  }

  // ---------------------------------------------------------------
  // Car
  // ---------------------------------------------------------------
  function buildCar() {
    var car = new THREE.Group();

    var paintMat = new THREE.MeshPhysicalMaterial({
      color: 0xff3b4c, metalness: 0.65, roughness: 0.22,
      clearcoat: 1, clearcoatRoughness: 0.08,
      envMap: envMap, envMapIntensity: 1.1
    });
    var glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x11141c, metalness: 0.2, roughness: 0.05,
      transparent: true, opacity: 0.88, envMap: envMap, envMapIntensity: 1
    });
    var darkMat = new THREE.MeshStandardMaterial({ color: 0x14151b, roughness: 0.6, metalness: 0.3 });

    // main lower body
    var body = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.55, 4.1), paintMat);
    body.position.y = 0.55;
    body.castShadow = true;
    car.add(body);

    // sloped hood (wedge via rotated box) and matching trunk slope
    var hood = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.5, 1.3), paintMat);
    hood.position.set(0, 0.76, -1.55);
    hood.rotation.x = 0.22;
    hood.castShadow = true;
    car.add(hood);
    var trunk = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.45, 1.0), paintMat);
    trunk.position.set(0, 0.82, 1.7);
    trunk.rotation.x = -0.18;
    trunk.castShadow = true;
    car.add(trunk);

    // cabin / glass greenhouse, tapered toward the back
    var cabin = new THREE.Mesh(
      new THREE.BoxGeometry(1.62, 0.5, 1.9),
      glassMat
    );
    cabin.position.set(0, 1.08, -0.15);
    cabin.rotation.x = 0.05;
    cabin.castShadow = true;
    car.add(cabin);
    var roof = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 1.2), paintMat);
    roof.position.set(0, 1.35, -0.3);
    car.add(roof);

    // front splitter + rear spoiler (silhouette details that read clearly at speed)
    var splitter = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.08, 0.4), darkMat);
    splitter.position.set(0, 0.28, -2.05);
    car.add(splitter);

    var strutGeo = new THREE.BoxGeometry(0.08, 0.3, 0.08);
    [-0.75, 0.75].forEach(function (x) {
      var strut = new THREE.Mesh(strutGeo, darkMat);
      strut.position.set(x, 1.05, 1.95);
      car.add(strut);
    });
    var wing = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.5), darkMat);
    wing.position.set(0, 1.22, 1.95);
    car.add(wing);

    // wing mirrors
    [-1.02, 1.02].forEach(function (x) {
      var mirror = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.16, 0.32), darkMat);
      mirror.position.set(x, 1.02, -0.7);
      car.add(mirror);
    });

    // alloy-look wheels: tyre torus + hub cylinder, grouped per corner
    var wheelPositions = [
      [-1.02, 0.42, 1.25], [1.02, 0.42, 1.25],
      [-1.02, 0.42, -1.25], [1.02, 0.42, -1.25]
    ];
    var tyreMat = new THREE.MeshStandardMaterial({ color: 0x0c0c0f, roughness: 0.9 });
    var rimMat = new THREE.MeshStandardMaterial({ color: 0xcfd3da, metalness: 0.9, roughness: 0.25, envMap: envMap, envMapIntensity: 1 });
    var wheels = wheelPositions.map(function (p) {
      var wgroup = new THREE.Group();
      var tyre = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.14, 8, 16), tyreMat);
      wgroup.add(tyre);
      var rim = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.3, 12), rimMat);
      rim.rotation.z = Math.PI / 2;
      wgroup.add(rim);
      wgroup.rotation.z = Math.PI / 2;
      wgroup.position.set(p[0], p[1], p[2]);
      wgroup.castShadow = true;
      car.add(wgroup);
      return wgroup;
    });

    var tailMat = new THREE.MeshStandardMaterial({ color: 0xff2d3d, emissive: 0xff2d3d, emissiveIntensity: 1.3 });
    [[-0.8, 0.65, 2.02], [0.8, 0.65, 2.02]].forEach(function (p) {
      var t = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.08), tailMat);
      t.position.set(p[0], p[1], p[2]);
      car.add(t);
    });

    var headMat = new THREE.MeshStandardMaterial({ color: 0xfff3cf, emissive: 0xfff3cf, emissiveIntensity: 1.1 });
    [[-0.8, 0.6, -2.08], [0.8, 0.6, -2.08]].forEach(function (p) {
      var h = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.08), headMat);
      h.position.set(p[0], p[1], p[2]);
      car.add(h);
    });

    var headlight = new THREE.SpotLight(0xfff3cf, 1.6, 40, Math.PI / 6, 0.5, 1.2);
    headlight.position.set(0, 1, -2);
    headlight.target.position.set(0, 0, -14);
    car.add(headlight);
    car.add(headlight.target);

    car.wheels = wheels;
    car.position.set(0, 0, RING_RADIUS + 20);
    scene.add(car);
    return car;
  }
  var car = buildCar();

  var carState = {
    speed: 0,
    heading: Math.PI,
    maxSpeed: 30,
    accel: 20,
    brakeDecel: 32,
    friction: 11,
    turnRate: 2.3
  };

  // ---------------------------------------------------------------
  // Input
  // ---------------------------------------------------------------
  var input = { forward: false, back: false, left: false, right: false };

  window.addEventListener('keydown', function (e) {
    switch (e.key) {
      case 'ArrowUp': case 'w': case 'W': input.forward = true; break;
      case 'ArrowDown': case 's': case 'S': input.back = true; break;
      case 'ArrowLeft': case 'a': case 'A': input.left = true; break;
      case 'ArrowRight': case 'd': case 'D': input.right = true; break;
      case 'e': case 'E': case 'Enter': tryOpenActiveZone(); break;
      case 'Escape': closePanel(); break;
    }
  });
  window.addEventListener('keyup', function (e) {
    switch (e.key) {
      case 'ArrowUp': case 'w': case 'W': input.forward = false; break;
      case 'ArrowDown': case 's': case 'S': input.back = false; break;
      case 'ArrowLeft': case 'a': case 'A': input.left = false; break;
      case 'ArrowRight': case 'd': case 'D': input.right = false; break;
    }
  });

  // Touch controls
  function bindHold(id, flagSetter) {
    var el = document.getElementById(id);
    if (!el) return;
    var set = function (v) { return function (ev) { ev.preventDefault(); flagSetter(v); }; };
    el.addEventListener('touchstart', set(true), { passive: false });
    el.addEventListener('touchend', set(false), { passive: false });
    el.addEventListener('touchcancel', set(false), { passive: false });
    el.addEventListener('mousedown', set(true));
    el.addEventListener('mouseup', set(false));
    el.addEventListener('mouseleave', set(false));
  }
  bindHold('touchUp', function (v) { input.forward = v; });
  bindHold('touchDown', function (v) { input.back = v; });
  bindHold('touchLeft', function (v) { input.left = v; });
  bindHold('touchRight', function (v) { input.right = v; });

  // ---------------------------------------------------------------
  // Zones / panel logic
  // ---------------------------------------------------------------
  var activeZone = null;
  var enteredZones = {};
  var panelOpen = false;
  var prompt = document.getElementById('zonePrompt');
  var banner = document.getElementById('zoneBanner');
  var panel = document.getElementById('zonePanel');
  var panelTitleEl = document.getElementById('panelTitle');
  var panelBodyEl = document.getElementById('panelBody');
  var closePanelBtn = document.getElementById('closePanelBtn');

  function showBanner(zone) {
    banner.innerHTML =
      '<span class="banner-num">' + zone.num + ' — ' + zone.buildingName + '</span>' +
      '<span class="banner-label">' + zone.label + '</span>' +
      '<span class="banner-sub">' + zone.sub + '</span>';
    banner.style.setProperty('--banner-rgb', hexToRgbStr(zone.color));
    banner.classList.remove('play');
    void banner.offsetWidth;
    banner.classList.add('play');
    AudioEngine.blip(520);
  }

  // Mission-style chapter cards — periodic cinematic title cards,
  // distinct from the per-building zone banner.
  var missionEl = document.getElementById('missionCard');
  var missionIndex = 0;
  function showMission() {
    var m = MISSION_CARDS[missionIndex % MISSION_CARDS.length];
    missionIndex++;
    missionEl.querySelector('.mission-overline').textContent = m.overline;
    missionEl.querySelector('.mission-title').textContent = m.title;
    missionEl.classList.remove('play');
    void missionEl.offsetWidth;
    missionEl.classList.add('play');
  }
  function scheduleMissions() {
    showMission();
    setInterval(showMission, 32000);
  }

  function updateZones() {
    if (panelOpen) return;
    var nearest = null, nearestDist = Infinity;
    ZONES.forEach(function (z) {
      var d = Math.hypot(car.position.x - z.x, car.position.z - z.z);
      if (d < TRIGGER_RADIUS && d < nearestDist) { nearest = z; nearestDist = d; }
      if (d >= TRIGGER_RADIUS + 4 && enteredZones[z.id]) enteredZones[z.id] = false;
    });
    activeZone = nearest;
    if (nearest) {
      prompt.style.display = 'block';
      prompt.textContent = 'Press E — View ' + nearest.label;
      if (!enteredZones[nearest.id]) {
        enteredZones[nearest.id] = true;
        showBanner(nearest);
      }
    } else {
      prompt.style.display = 'none';
    }
  }

  function tryOpenActiveZone() {
    if (!activeZone || panelOpen) return;
    panelTitleEl.textContent = activeZone.panelTitle;
    panelBodyEl.innerHTML = activeZone.html;
    panel.style.setProperty('--accent-rgb', hexToRgbStr(activeZone.color));
    panel.classList.add('open');
    panelOpen = true;
    AudioEngine.blip(780);
  }
  function closePanel() {
    if (!panelOpen) return;
    panel.classList.remove('open');
    panelOpen = false;
  }
  closePanelBtn.addEventListener('click', closePanel);
  panel.addEventListener('click', function (e) { if (e.target === panel) closePanel(); });

  function hexToRgbStr(hex) {
    var r = (hex >> 16) & 255, g = (hex >> 8) & 255, b = hex & 255;
    return r + ',' + g + ',' + b;
  }

  // ---------------------------------------------------------------
  // Radar HUD
  // ---------------------------------------------------------------
  var radarDotsEl = document.getElementById('radarDots');
  var radarDots = ZONES.map(function (z) {
    var dot = document.createElement('div');
    dot.className = 'radar-dot';
    dot.style.background = '#' + z.color.toString(16).padStart(6, '0');
    radarDotsEl.appendChild(dot);
    return dot;
  });
  var RADAR_RANGE = 130;
  function updateRadar() {
    ZONES.forEach(function (z, i) {
      var dx = z.x - car.position.x, dz = z.z - car.position.z;
      // rotate into car-space so "up" on radar = forward
      var cosH = Math.cos(-carState.heading), sinH = Math.sin(-carState.heading);
      var rx = dx * cosH - dz * sinH;
      var rz = dx * sinH + dz * cosH;
      var dist = Math.min(Math.hypot(rx, rz), RADAR_RANGE);
      var scale = 42 / RADAR_RANGE;
      var px = rx * scale, py = rz * scale;
      radarDots[i].style.transform = 'translate(' + px + 'px,' + py + 'px)';
    });
  }

  // ---------------------------------------------------------------
  // Camera follow
  // ---------------------------------------------------------------
  var camOffset = new THREE.Vector3(0, 5.2, 10.5);
  var camTargetPos = new THREE.Vector3();
  var camLookAt = new THREE.Vector3();

  function updateCamera() {
    var forward = new THREE.Vector3(Math.sin(carState.heading), 0, Math.cos(carState.heading));
    var desired = car.position.clone().sub(forward.clone().multiplyScalar(camOffset.z)).add(new THREE.Vector3(0, camOffset.y, 0));
    camTargetPos.lerp(desired, 0.08);
    camera.position.copy(camTargetPos);
    camLookAt.lerp(car.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0.15);
    camera.lookAt(camLookAt);
  }

  // ---------------------------------------------------------------
  // Physics update
  // ---------------------------------------------------------------
  var speedoEl = document.getElementById('speedoValue');

  function updateCar(dt) {
    if (panelOpen) { carState.speed *= 0.9; return; }

    if (input.forward) carState.speed += carState.accel * dt;
    else if (input.back) carState.speed -= carState.brakeDecel * dt;
    else {
      var f = carState.friction * dt;
      if (carState.speed > 0) carState.speed = Math.max(0, carState.speed - f);
      else carState.speed = Math.min(0, carState.speed + f);
    }
    carState.speed = Math.max(-carState.maxSpeed * 0.5, Math.min(carState.maxSpeed, carState.speed));

    var speedFrac = carState.speed / carState.maxSpeed;
    var turnInput = (input.left ? 1 : 0) - (input.right ? 1 : 0);
    var speedSteerFactor = Math.max(0.2, Math.min(1, Math.abs(speedFrac) * 1.6));
    var dir = carState.speed < 0 ? -1 : 1;
    carState.heading += turnInput * carState.turnRate * dt * speedSteerFactor * dir;

    var forward = new THREE.Vector3(Math.sin(carState.heading), 0, Math.cos(carState.heading));
    var newPos = car.position.clone().add(forward.multiplyScalar(carState.speed * dt));

    // Building collisions
    ZONES.forEach(function (z) {
      var dx = newPos.x - z.x, dz = newPos.z - z.z;
      var d = Math.hypot(dx, dz);
      var minD = z.collisionRadius + CAR_RADIUS;
      if (d < minD && d > 0.0001) {
        var nx = dx / d, nz = dz / d;
        newPos.x = z.x + nx * minD;
        newPos.z = z.z + nz * minD;
        carState.speed *= 0.25;
      }
    });

    // World boundary
    var distFromCenter = Math.hypot(newPos.x, newPos.z);
    if (distFromCenter > WORLD_BOUNDARY - CAR_RADIUS) {
      var scale = (WORLD_BOUNDARY - CAR_RADIUS) / distFromCenter;
      newPos.x *= scale; newPos.z *= scale;
      carState.speed *= 0.3;
    }

    car.position.copy(newPos);
    car.position.y = 0;
    car.rotation.y = carState.heading;

    car.wheels.forEach(function (w) { w.rotation.x -= carState.speed * dt * 1.4; });

    AudioEngine.updateEngine(speedFrac);
    speedoEl.textContent = Math.round(Math.abs(carState.speed) * 4.2);
  }

  // ---------------------------------------------------------------
  // Ambient animation: blinking antenna tips + bobbing project tags
  // ---------------------------------------------------------------
  var animClock = 0;
  function updateAmbient(dt) {
    animClock += dt;
    ZONES.forEach(function (z) {
      if (z.blinkTip) {
        var on = Math.floor(animClock * 1.6) % 2 === 0;
        z.blinkTip.material.emissiveIntensity = on ? 1.6 : 0.15;
      }
    });
    floatingTags.forEach(function (t) {
      t.sprite.position.y = t.baseY + Math.sin(animClock * 1.1 + t.phase) * 0.5;
    });
  }

  // ---------------------------------------------------------------
  // Post-processing: bloom for the neon-city look, with a safe
  // fallback to plain rendering if the composer can't be built.
  // ---------------------------------------------------------------
  var composer = null;
  try {
    if (THREE.EffectComposer && THREE.RenderPass && THREE.UnrealBloomPass) {
      composer = new THREE.EffectComposer(renderer);
      composer.addPass(new THREE.RenderPass(scene, camera));
      var bloom = new THREE.UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        isMobile ? 0.28 : 0.42,
        0.3,
        0.86
      );
      composer.addPass(bloom);
    }
  } catch (e) { composer = null; }

  // ---------------------------------------------------------------
  // Resize
  // ---------------------------------------------------------------
  window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (composer) composer.setSize(window.innerWidth, window.innerHeight);
  });

  // ---------------------------------------------------------------
  // Main loop
  // ---------------------------------------------------------------
  var clock = new THREE.Clock();
  var running = false;

  function render() {
    if (composer) composer.render(); else renderer.render(scene, camera);
  }

  // ---------------------------------------------------------------
  // Cinematic opening: aerial descent into the chase-cam, per the
  // guide's "opening -> character/car reveal -> ignition" structure.
  // Entirely a camera/light tween — no external video needed.
  // ---------------------------------------------------------------
  var intro = { active: false, t0: 0, duration: 3400 };
  var introFrom = { pos: new THREE.Vector3(0, 95, RING_RADIUS + 70), look: new THREE.Vector3(0, 0, 0) };
  var introTo = (function () {
    var forward = new THREE.Vector3(Math.sin(carState.heading), 0, Math.cos(carState.heading));
    var pos = car.position.clone().sub(forward.clone().multiplyScalar(camOffset.z)).add(new THREE.Vector3(0, camOffset.y, 0));
    var look = car.position.clone().add(new THREE.Vector3(0, 1.2, 0));
    return { pos: pos, look: look };
  })();
  var skipIntroBtn = document.getElementById('skipIntroBtn');

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function startIntro() {
    intro.active = true;
    intro.t0 = performance.now();
    camera.position.copy(introFrom.pos);
    camera.lookAt(introFrom.look);
    skipIntroBtn.classList.add('visible');
  }

  function finishIntro() {
    if (!intro.active) return;
    intro.active = false;
    skipIntroBtn.classList.remove('visible');
    camTargetPos.copy(introTo.pos);
    camLookAt.copy(introTo.look);
    camera.position.copy(introTo.pos);
    camera.lookAt(introTo.look);
    running = true;
    AudioEngine.blip(880);
    scheduleMissions();
  }
  skipIntroBtn.addEventListener('click', finishIntro);

  function updateIntro() {
    var t = Math.min(1, (performance.now() - intro.t0) / intro.duration);
    var e = easeOutCubic(t);
    var pos = introFrom.pos.clone().lerp(introTo.pos, e);
    var look = introFrom.look.clone().lerp(introTo.look, e);
    camera.position.copy(pos);
    camera.lookAt(look);
    if (t >= 1) finishIntro();
  }

  function animate() {
    requestAnimationFrame(animate);
    if (intro.active) { updateIntro(); render(); return; }
    if (!running) { render(); return; }
    var dt = Math.min(clock.getDelta(), 0.05);
    updateCar(dt);
    updateZones();
    updateRadar();
    updateCamera();
    updateAmbient(dt);
    render();
  }
  animate();

  // ---------------------------------------------------------------
  // Start button — unlocks audio (user gesture), plays the aerial
  // intro, then hands control to the player.
  // ---------------------------------------------------------------
  startBtn.addEventListener('click', function () {
    if (startBtn.disabled) return;
    AudioEngine.init();
    loadingScreen.classList.add('hide');
    document.getElementById('hud').classList.add('visible');
    setTimeout(function () { loadingScreen.style.display = 'none'; }, 700);
    clock.getDelta(); // flush the idle time accumulated on the loading screen
    startIntro();
  });

  // Mute toggle
  var muteBtn = document.getElementById('muteBtn');
  muteBtn.addEventListener('click', function () {
    var m = !AudioEngine.muted;
    AudioEngine.setMuted(m);
    muteBtn.textContent = m ? '🔇' : '🔊';
  });
})();
