/* ============================================================
   ♥ Love Site — Unified JavaScript
   Together since 2025.10.26 · For 翁钰隆
   Effects: starfield, heart particles, cursor trail, lightbox,
   navigation, music, scroll reveal, countdown, 3D tilt
   ============================================================ */

// === Global Config ===
var LOVE_CONFIG = {
  startDate: new Date('2025-10-26'),
  partnerName: '翁钰隆',
  imageList: [
    '29b2dc8e06569f1644b34bfa517097a5.jpg',
    '3fd5c529320872e42da15d9f8fd700b2.jpg',
    '4e13f978c85e2cb8ab807b79b28de550.jpg',
    '54aa0076f5f971bbe3ff90edcf0decdd.jpg',
    '550694c4ccc2add4aafad028e017293d.jpg',
    '5827e3e63209ef725527905bd6b7e4b2.jpg',
    '5862df17728150f23bf22bbfb5cb11ff.jpg',
    '7039df3fa207305e5adf2b643e97b6f2.jpg',
    '8474d285a89cfa03087031b2bbf38a31.jpg',
    '88ee283f3e12d6071691114bbae4b579.jpg',
    '8e1733dfebf52ceb19a7c11b9634f3c6.jpg',
    '945ec86662c21a978761903feefa4bff.jpg',
    'bc1e282688a0e6bd667ba58164c8185a.jpg',
    'beea666221f93e6fb0e1096a400e6947.jpg',
    'c3ee30db65dde517abe549fa4c78667c.jpg',
    'c494f71643d0a1615b09d1ea2bc62657.jpg',
    'ecd879d16d5d8d7521873aeb41786eaa.jpg'
  ],
  captions: [
    '最美的瞬间', '和你在一起', '甜蜜时光', '我们的故事',
    '珍贵的你', '幸福时刻', '爱在日常', '心之所向',
    '温柔岁月', '一起走过的路', '你的笑容', '永远珍藏',
    '我们的回忆', '最美的相遇', '一直一直', '属于我们的',
    'Forever Love'
  ]
};

// Make accessible globally (for inline onclick handlers)
var IMAGE_LIST = LOVE_CONFIG.imageList;
var CAPTIONS = LOVE_CONFIG.captions;

// ==================== DOM Ready ====================
document.addEventListener('DOMContentLoaded', function() {
  initStarfield();
  initHeartParticles();
  initCursorTrail();
  initNavigation();
  initMusicToggle();
  initScrollReveal();
  initLightboxEvents();
  updateDaysCounter();
  setInterval(updateDaysCounter, 60000);
  setInterval(updateAnniversaryCountdown, 1000);
  updateAnniversaryCountdown();

  // Add page exit transition for internal links
  initPageTransitions();
});

// ==================== Starfield Background ====================
function initStarfield() {
  var canvas = document.getElementById('starfield');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var stars = [];
  var STAR_COUNT = 200;
  var animId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function Star() {
    this.reset = function(initial) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 5;
      this.size = Math.random() * 2 + 0.5;
      this.speed = Math.random() * 0.3 + 0.1;
      this.opacity = Math.random() * 0.7 + 0.3;
      this.twinkleSpeed = Math.random() * 0.02 + 0.005;
      this.twinkleOffset = Math.random() * Math.PI * 2;
      var r = Math.random();
      if (r < 0.15) this.hue = 330 + Math.random() * 30;
      else if (r < 0.25) this.hue = 270 + Math.random() * 30;
      else if (r < 0.3) this.hue = 45 + Math.random() * 10;
      else this.hue = null;
    };
    this.reset(true);
  }

  Star.prototype.update = function() {
    this.y += this.speed;
    if (this.y > canvas.height + 5) this.reset(false);
  };

  Star.prototype.draw = function(frame) {
    var twinkle = Math.sin(frame * this.twinkleSpeed + this.twinkleOffset) * 0.3 + 0.7;
    var alpha = this.opacity * twinkle;
    ctx.save();
    ctx.globalAlpha = alpha;
    if (this.hue !== null) {
      ctx.fillStyle = 'hsl(' + this.hue + ', 80%, 80%)';
      ctx.shadowColor = 'hsl(' + this.hue + ', 80%, 70%)';
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(255,255,255,0.5)';
    }
    ctx.shadowBlur = this.size * 3;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  for (var i = 0; i < STAR_COUNT; i++) {
    stars.push(new Star());
  }

  var frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;
    for (var i = 0; i < stars.length; i++) {
      stars[i].update();
      stars[i].draw(frame);
    }
    animId = requestAnimationFrame(animate);
  }
  animate();

  // Pause when tab hidden
  document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
      cancelAnimationFrame(animId);
    } else {
      animId = requestAnimationFrame(animate);
    }
  });
}

// ==================== Heart Particles ====================
function initHeartParticles() {
  var canvas = document.getElementById('heartParticles');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var hearts = [];
  var MAX_HEARTS = 35;
  var animId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function FloatingHeart() {
    this.reset = function(initial) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 30;
      this.size = Math.random() * 16 + 8;
      this.speedY = Math.random() * 0.5 + 0.2;
      this.speedX = Math.random() * 0.3 - 0.15;
      this.opacity = Math.random() * 0.45 + 0.15;
      this.wobbleSpeed = Math.random() * 0.01 + 0.005;
      this.wobbleOffset = Math.random() * Math.PI * 2;
    };
    this.reset(true);
  }

  FloatingHeart.prototype.update = function(frame) {
    this.y -= this.speedY;
    this.x += Math.sin(frame * this.wobbleSpeed + this.wobbleOffset) * 0.3 + this.speedX;
    if (this.y < -40) this.reset(false);
    if (this.x < -20) this.x = canvas.width + 20;
    if (this.x > canvas.width + 20) this.x = -20;
  };

  FloatingHeart.prototype.draw = function() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = '#ff6b9d';
    ctx.shadowColor = 'rgba(255,105,157,0.5)';
    ctx.shadowBlur = this.size * 3;
    ctx.font = this.size + 'px serif';
    ctx.fillText('♥', this.x - this.size / 2, this.y + this.size / 3);
    ctx.restore();
  };

  for (var i = 0; i < MAX_HEARTS; i++) {
    hearts.push(new FloatingHeart());
  }

  var frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;
    for (var i = 0; i < hearts.length; i++) {
      hearts[i].update(frame);
      hearts[i].draw();
    }
    animId = requestAnimationFrame(animate);
  }
  animate();

  document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
      cancelAnimationFrame(animId);
    } else {
      animId = requestAnimationFrame(animate);
    }
  });
}

// ==================== Cursor Trail ====================
function initCursorTrail() {
  var trail = document.createElement('div');
  trail.className = 'cursor-trail';
  document.body.appendChild(trail);

  var mouseX = 0, mouseY = 0;
  var trailX = 0, trailY = 0;
  var moveTimeout;

  document.addEventListener('mousemove', function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    trail.classList.add('visible');
    clearTimeout(moveTimeout);
    moveTimeout = setTimeout(function() {
      trail.classList.remove('visible');
    }, 500);
  });

  // Sparkles on click (not on lightbox/interactive elements)
  document.addEventListener('click', function(e) {
    if (e.target.closest('.lightbox-overlay') ||
        e.target.closest('.music-fab') ||
        e.target.closest('.nav-toggle') ||
        e.target.closest('button') ||
        e.target.closest('a')) return;
    spawnSparkles(e.clientX, e.clientY);
  });

  function animate() {
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;
    trail.style.left = trailX + 'px';
    trail.style.top = trailY + 'px';
    requestAnimationFrame(animate);
  }
  animate();
}

// ==================== Click Sparkles ====================
function spawnSparkles(x, y) {
  var count = 10;
  for (var i = 0; i < count; i++) {
    (function(idx) {
      var sparkle = document.createElement('div');
      var angle = (Math.PI * 2 * idx) / count;
      var distance = Math.random() * 50 + 25;
      var size = Math.random() * 8 + 3;
      var isHeart = Math.random() > 0.5;
      var colors = ['#ff6b9d', '#ff99cc', '#f5c842', '#c471ed', '#ff4081'];
      var color = colors[Math.floor(Math.random() * colors.length)];

      sparkle.style.cssText = [
        'position: fixed',
        'left: ' + x + 'px',
        'top: ' + y + 'px',
        'width: ' + size + 'px',
        'height: ' + size + 'px',
        'pointer-events: none',
        'z-index: 9999',
        'color: ' + color,
        'font-size: ' + size + 'px',
        'transition: all 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'opacity: 1'
      ].join(';');
      sparkle.textContent = isHeart ? '♥' : '✦';
      document.body.appendChild(sparkle);

      requestAnimationFrame(function() {
        sparkle.style.transform = 'translate(' + (Math.cos(angle) * distance) + 'px, ' + (Math.sin(angle) * distance) + 'px) scale(0) rotate(180deg)';
        sparkle.style.opacity = '0';
      });

      setTimeout(function() { sparkle.remove(); }, 1000);
    })(i);
  }
}

// ==================== Navigation ====================
function initNavigation() {
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');

  if (!nav) return;

  window.addEventListener('scroll', function() {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  if (toggle && links) {
    toggle.addEventListener('click', function() {
      links.classList.toggle('open');
      var spans = toggle.querySelectorAll('span');
      if (links.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    // Close mobile menu on link click
    links.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() {
        links.classList.remove('open');
        var spans = toggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      });
    });
  }

  // Highlight active page
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function(a) {
    if (a.getAttribute('href') === currentPage) {
      a.classList.add('active');
    }
  });
}

// ==================== Page Transitions ====================
function initPageTransitions() {
  // Create transition overlay if not exists
  var overlay = document.getElementById('pageTransition');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'pageTransition';
    overlay.className = 'page-transition';
    overlay.innerHTML = '<div class="loader-heart">♥</div>';
    document.body.appendChild(overlay);
  }

  // Intercept internal nav links for smooth transition
  document.querySelectorAll('.nav-links a, a.btn').forEach(function(link) {
    if (link.hostname === window.location.hostname &&
        link.getAttribute('href') &&
        link.getAttribute('href').indexOf('#') !== 0 &&
        !link.hasAttribute('download') &&
        !link.getAttribute('target')) {
      link.addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        if (!href || href === '#' || href.startsWith('javascript:')) return;
        e.preventDefault();
        overlay.classList.add('active');
        setTimeout(function() {
          window.location.href = href;
        }, 400);
      });
    }
  });

  // Fade in on page load
  if (overlay.classList.contains('active')) {
    setTimeout(function() {
      overlay.classList.remove('active');
    }, 200);
  }
}

// ==================== Music Toggle ====================
function initMusicToggle() {
  var fab = document.querySelector('.music-fab');
  if (!fab) return;
  var playing = false;

  // Try to find or create audio element
  var audio = document.getElementById('bgMusic');
  if (!audio) {
    // Check if music.mp3 exists - the browser will handle 404 gracefully
    audio = document.createElement('audio');
    audio.id = 'bgMusic';
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.5;
    // Try common music file names
    audio.src = 'music.mp3';
    document.body.appendChild(audio);
  }

  fab.addEventListener('click', function() {
    playing = !playing;
    if (playing) {
      fab.classList.add('playing');
      fab.innerHTML = '♪';
      fab.title = '暂停音乐';
      audio.play().catch(function() {
        // No music file - just show visual feedback
        fab.classList.add('playing');
      });
    } else {
      fab.classList.remove('playing');
      fab.innerHTML = '♫';
      fab.title = '播放音乐';
      audio.pause();
    }
  });
}

// ==================== Scroll Reveal ====================
function initScrollReveal() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.timeline-node, .reveal-on-scroll').forEach(function(el) {
    observer.observe(el);
  });
}

// ==================== Days Counter ====================
function updateDaysCounter() {
  var now = new Date();
  var diff = Math.floor((now - LOVE_CONFIG.startDate) / (1000 * 60 * 60 * 24));
  document.querySelectorAll('.days-number').forEach(function(el) {
    var current = parseInt(el.textContent) || 0;
    if (current !== diff) {
      animateNumber(el, current, diff);
    }
  });
}

function animateNumber(el, from, to) {
  var duration = 800;
  var start = performance.now();
  function step(ts) {
    var progress = Math.min((ts - start) / duration, 1);
    var eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + (to - from) * eased);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ==================== Anniversary Countdown ====================
function updateAnniversaryCountdown() {
  var grids = document.querySelectorAll('.countdown-grid');
  if (!grids.length) return;

  var now = new Date();
  var anniversary = new Date(now.getFullYear(), 9, 26);
  if (now > anniversary) {
    anniversary = new Date(now.getFullYear() + 1, 9, 26);
  }
  var diff = anniversary - now;

  if (diff <= 0) {
    // Anniversary day!
    grids.forEach(function(grid) {
      var items = grid.querySelectorAll('.countdown-num');
      if (items.length >= 4) {
        items[0].textContent = '🎉';
        items[1].textContent = '周';
        items[2].textContent = '年';
        items[3].textContent = '♥';
      }
    });
    return;
  }

  var days = Math.floor(diff / (1000 * 60 * 60 * 24));
  var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((diff % (1000 * 60)) / 1000);

  grids.forEach(function(grid) {
    var items = grid.querySelectorAll('.countdown-num');
    if (items.length >= 4) {
      items[0].textContent = days;
      items[1].textContent = String(hours).padStart(2, '0');
      items[2].textContent = String(minutes).padStart(2, '0');
      items[3].textContent = String(seconds).padStart(2, '0');
    }
  });
}

// ==================== Lightbox (UNIFIED) ====================
var lightboxCurrentIndex = 0;

function initLightboxEvents() {
  var overlay = document.querySelector('.lightbox-overlay');
  if (!overlay) return;

  // Close on overlay click
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay || e.target.classList.contains('lightbox-close')) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (!overlay.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') lightboxNext();
    if (e.key === 'ArrowLeft') lightboxPrev();
  });

  // Touch swipe
  var touchStartX = 0;
  overlay.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
  });
  overlay.addEventListener('touchend', function(e) {
    var diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 60) {
      if (diff > 0) lightboxPrev();
      else lightboxNext();
    }
  });
}

function openLightbox(src) {
  var list = LOVE_CONFIG.imageList;
  lightboxCurrentIndex = list.indexOf(src);
  if (lightboxCurrentIndex === -1) lightboxCurrentIndex = 0;

  var overlay = document.querySelector('.lightbox-overlay');
  var img = overlay ? overlay.querySelector('img') : null;
  if (!overlay || !img) return;

  img.src = 'img/' + list[lightboxCurrentIndex];
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  var overlay = document.querySelector('.lightbox-overlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function lightboxNext() {
  var list = LOVE_CONFIG.imageList;
  lightboxCurrentIndex = (lightboxCurrentIndex + 1) % list.length;
  var img = document.querySelector('.lightbox-overlay img');
  if (img) {
    img.style.transform = 'scale(0.92)';
    img.style.opacity = '0.5';
    setTimeout(function() {
      img.src = 'img/' + list[lightboxCurrentIndex];
      img.style.transform = 'scale(1)';
      img.style.opacity = '1';
    }, 180);
  }
}

function lightboxPrev() {
  var list = LOVE_CONFIG.imageList;
  lightboxCurrentIndex = (lightboxCurrentIndex - 1 + list.length) % list.length;
  var img = document.querySelector('.lightbox-overlay img');
  if (img) {
    img.style.transform = 'scale(0.92)';
    img.style.opacity = '0.5';
    setTimeout(function() {
      img.src = 'img/' + list[lightboxCurrentIndex];
      img.style.transform = 'scale(1)';
      img.style.opacity = '1';
    }, 180);
  }
}

// Expose globally
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.lightboxNext = lightboxNext;
window.lightboxPrev = lightboxPrev;

// ==================== 3D Tilt Effect ====================
(function() {
  var ticking = false;
  document.addEventListener('mousemove', function(e) {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function() {
      document.querySelectorAll('.tilt-card').forEach(function(card) {
        var rect = card.getBoundingClientRect();
        if (e.clientX < rect.left || e.clientX > rect.right ||
            e.clientY < rect.top || e.clientY > rect.bottom) {
          card.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
          return;
        }
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = (e.clientY - rect.top - centerY) / centerY * -8;
        var rotateY = (e.clientX - rect.left - centerX) / centerX * 8;
        card.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
      });
      ticking = false;
    });
  });
})();

// ==================== Typewriter Effect ====================
function typewriter(el, text, speed, callback) {
  speed = speed || 60;
  var i = 0;
  el.textContent = '';
  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else if (callback) {
      callback();
    }
  }
  type();
}
window.typewriter = typewriter;

// ==================== Image Error Fallback ====================
document.addEventListener('error', function(e) {
  if (e.target.tagName === 'IMG' && e.target.src.indexOf('/img/') !== -1) {
    // Use the first image as fallback
    var firstImg = LOVE_CONFIG.imageList[0];
    if (e.target.src.indexOf(firstImg) === -1) {
      e.target.src = 'img/' + firstImg;
    }
  }
}, true);
