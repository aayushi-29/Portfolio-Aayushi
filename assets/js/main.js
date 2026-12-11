// Footer year
var yearEl = document.getElementById('year');
if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

// Scroll reveal
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });

// Mobile menu toggle
var burger = document.getElementById('navBurger');
var mobileMenu = document.getElementById('mobileMenu');
if (burger && mobileMenu) {
  burger.addEventListener('click', function () {
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { mobileMenu.classList.remove('open'); });
  });
}

// Subtle 3D tilt on glass cards (mouse-driven, resets on leave)
function initTilt(selector) {
  var isTouch = window.matchMedia && window.matchMedia('(hover: none)').matches;
  if (isTouch) return;
  document.querySelectorAll(selector).forEach(function (card) {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = 'true';
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var cx = rect.width / 2, cy = rect.height / 2;
      var rotateY = ((x - cx) / cx) * 5;
      var rotateX = -((y - cy) / cy) * 5;
      card.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-4px)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });
}
initTilt('.skill-card');
initTilt('.project-card');
initTilt('.nav-card');
window.initTilt = initTilt;

// Count-up animation for hero stat numbers
document.querySelectorAll('.stat .num').forEach(function (el) {
  var span = el.querySelector('span');
  if (!span) return;
  var target = parseFloat(span.textContent.replace(/[^0-9.]/g, ''));
  if (isNaN(target)) return;
  var decimals = (span.textContent.split('.')[1] || '').length;
  var started = false;
  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !started) {
        started = true;
        var start = null;
        var duration = 1100;
        function step(ts) {
          if (!start) start = ts;
          var progress = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          span.textContent = (target * eased).toFixed(decimals);
          if (progress < 1) requestAnimationFrame(step);
          else span.textContent = target.toFixed(decimals);
        }
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counterObserver.observe(el);
});
