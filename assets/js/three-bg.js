// Subtle animated particle-field background, built with three.js.
// Degrades gracefully: if three.js failed to load, the CSS gradient backdrop still looks good on its own.
(function () {
  if (!window.THREE) return;
  var canvas = document.getElementById('three-canvas');
  if (!canvas) return;

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  var isSmall = window.innerWidth < 760;
  var count = isSmall ? 320 : 850;

  var geometry = new THREE.BufferGeometry();
  var positions = new Float32Array(count * 3);
  var colors = new Float32Array(count * 3);
  var sizes = new Float32Array(count);

  var palette = [
    [0.49, 0.83, 0.99], // accent cyan
    [0.65, 0.55, 0.98], // accent purple
    [0.20, 0.83, 0.60]  // accent green
  ];

  for (var i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 70;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 46;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 46;

    var c = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = c[0];
    colors[i * 3 + 1] = c[1];
    colors[i * 3 + 2] = c[2];

    sizes[i] = Math.random() * 0.14 + 0.05;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  var material = new THREE.PointsMaterial({
    size: 0.17,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  var points = new THREE.Points(geometry, material);
  scene.add(points);

  // A few larger, slower "satellite" particles for depth
  var satGeo = new THREE.BufferGeometry();
  var satCount = isSmall ? 12 : 26;
  var satPos = new Float32Array(satCount * 3);
  for (var j = 0; j < satCount; j++) {
    satPos[j * 3] = (Math.random() - 0.5) * 60;
    satPos[j * 3 + 1] = (Math.random() - 0.5) * 36;
    satPos[j * 3 + 2] = (Math.random() - 0.5) * 20 - 6;
  }
  satGeo.setAttribute('position', new THREE.BufferAttribute(satPos, 3));
  var satMat = new THREE.PointsMaterial({
    size: 0.5,
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  var satellites = new THREE.Points(satGeo, satMat);
  scene.add(satellites);

  var mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', function (e) {
    mouseX = (e.clientX / window.innerWidth - 0.5);
    mouseY = (e.clientY / window.innerHeight - 0.5);
  }, { passive: true });

  window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  var clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    var t = clock.getElapsedTime();

    if (!reduceMotion) {
      points.rotation.y = t * 0.025;
      points.rotation.x = t * 0.008;
      satellites.rotation.y = -t * 0.015;

      camera.position.x += (mouseX * 4 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 3 - camera.position.y) * 0.02;
      camera.lookAt(scene.position);
    }

    renderer.render(scene, camera);
  }
  animate();
})();
