// ===== Initialize AOS (Animate On Scroll) =====
AOS.init({
  duration: 1000,
  once: true,
  offset: 100,
  easing: 'ease-out'
});

// ===== Falling Flowers Animation =====
function createFallingFlowers() {
  const container = document.getElementById('fallingFlowers');
  const flowers = ['🌸', '🌺', '🌼', '🌷', '🥀', '💐'];
  const numberOfFlowers = 15;

  for (let i = 0; i < numberOfFlowers; i++) {
    const flower = document.createElement('div');
    flower.className = 'flower';
    flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    flower.style.left = Math.random() * 100 + '%';
    flower.style.animationDuration = (Math.random() * 5 + 10) + 's';
    flower.style.animationDelay = Math.random() * 5 + 's';
    flower.style.fontSize = (Math.random() * 10 + 15) + 'px';
    container.appendChild(flower);
  }
}

// ===== Sparkle Effect =====
function createSparkles() {
  const container = document.getElementById('sparkleContainer');
  const numberOfSparkles = 30;

  for (let i = 0; i < numberOfSparkles; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(sparkle);
  }
}

// ===== Background Music Control =====
let isPlaying = false;
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

musicToggle.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicToggle.classList.remove('playing');
    isPlaying = false;
  } else {
    bgMusic.play().catch(error => {
      console.log('Music playback failed:', error);
      // Show user-friendly message
      alert('Không thể phát nhạc. Vui lòng kiểm tra file nhạc hoặc quyền trình duyệt.');
    });
    musicToggle.classList.add('playing');
    isPlaying = true;
  }
});

// Auto-play music on first user interaction
document.addEventListener('click', function playOnFirstClick() {
  if (!isPlaying) {
    bgMusic.play().catch(error => {
      console.log('Auto-play failed:', error);
    });
    musicToggle.classList.add('playing');
    isPlaying = true;
  }
  document.removeEventListener('click', playOnFirstClick);
}, { once: true });

// ===== Countdown Timer =====
function updateCountdown() {
  // Set your wedding date here (YYYY, MM-1, DD, HH, MM, SS)
  const weddingDate = new Date(2025, 11, 15, 18, 0, 0).getTime();

  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance < 0) {
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// ===== Gallery Swiper =====
const gallerySwiper = new Swiper('.gallery-swiper', {
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  effect: 'slide',
  speed: 800,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 20
    },
    768: {
      slidesPerView: 1,
      spaceBetween: 30
    },
    1024: {
      slidesPerView: 1,
      spaceBetween: 40
    }
  }
});

// ===== Google Maps Integration =====
window.openMap = function(coordinates) {
  const url = `https://www.google.com/maps?q=${coordinates}`;
  window.open(url, '_blank');
};

// ===== RSVP Form Submission =====
const rsvpForm = document.getElementById('rsvpForm');

rsvpForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Get form values
  const formData = {
    fullName: document.getElementById('fullName').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    guests: document.getElementById('guests').value,
    attendance: document.getElementById('attendance').value,
    message: document.getElementById('message').value
  };

  // Validation
  if (!formData.fullName || !formData.attendance) {
    alert('Vui lòng điền đầy đủ thông tin bắt buộc!');
    return;
  }

  // Here you can send the data to your backend or Google Sheets
  console.log('RSVP Data:', formData);

  // For now, just show success message
  alert('Cảm ơn bạn đã xác nhận! Chúng tôi rất mong được gặp bạn trong ngày trọng đại.');

  // Reset form
  rsvpForm.reset();

  // You can integrate with:
  // - Google Sheets API
  // - Firebase
  // - Your own backend API
  // Example:
  // fetch('/api/rsvp', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(formData)
  // })
});

// ===== Social Share Functions =====
window.shareOnFacebook = function() {
  const url = encodeURIComponent(window.location.href);
  const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
  window.open(shareUrl, '_blank', 'width=600,height=400');
};

window.shareOnZalo = function() {
  const url = encodeURIComponent(window.location.href);
  const shareUrl = `https://zalo.me/share?url=${url}`;
  window.open(shareUrl, '_blank', 'width=600,height=400');
};

window.shareOnInstagram = function() {
  // Instagram doesn't have a direct share URL, so we'll copy the link
  copyLink();
  alert('Link đã được sao chép! Bạn có thể dán vào Instagram Story hoặc Bio.');
};

window.copyLink = function() {
  const url = window.location.href;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => {
      alert('Link đã được sao chép vào clipboard!');
    }).catch(err => {
      console.error('Failed to copy:', err);
      fallbackCopyTextToClipboard(url);
    });
  } else {
    fallbackCopyTextToClipboard(url);
  }
};

function fallbackCopyTextToClipboard(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.top = '0';
  textArea.style.left = '0';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    document.execCommand('copy');
    alert('Link đã được sao chép vào clipboard!');
  } catch (err) {
    console.error('Failed to copy:', err);
    alert('Không thể sao chép link. Vui lòng thử lại.');
  }

  document.body.removeChild(textArea);
}

// ===== Smooth Scrolling for Navigation =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===== Lazy Loading Images =====
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// ===== Scroll Progress Indicator =====
function updateScrollProgress() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercentage = (scrollTop / scrollHeight) * 100;

  // You can use this to create a progress bar if needed
  // document.getElementById('progressBar').style.width = scrollPercentage + '%';
}

window.addEventListener('scroll', updateScrollProgress);

// ===== Parallax Effect for Hero Section =====
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero-content');
  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    hero.style.opacity = 1 - (scrolled / 600);
  }
});

// ===== Add Loading Animation =====
window.addEventListener('load', () => {
  document.body.classList.add('loaded');

  // Initialize falling flowers and sparkles after page load
  createFallingFlowers();
  createSparkles();
});

// ===== Form Input Animation =====
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

formInputs.forEach(input => {
  input.addEventListener('focus', () => {
    input.parentElement.classList.add('focused');
  });

  input.addEventListener('blur', () => {
    if (!input.value) {
      input.parentElement.classList.remove('focused');
    }
  });
});

// ===== Mobile Menu Toggle (if needed) =====
// If you add a mobile navigation menu later
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', () => {
    document.body.classList.toggle('menu-open');
  });
}

// ===== Prevent Form Resubmission =====
if (window.history.replaceState) {
  window.history.replaceState(null, null, window.location.href);
}

// ===== Console Message =====
console.log('%c💍 Thiệp Cưới Online 💍', 'font-size: 20px; color: #d4af37; font-weight: bold;');
console.log('%cMade with ❤️', 'font-size: 14px; color: #666;');

// ===== Accessibility: Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
  // Add keyboard shortcuts if needed
  if (e.key === 'm' || e.key === 'M') {
    // Toggle music with 'M' key
    musicToggle.click();
  }
});

// ===== Performance: Debounce Function =====
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Use debounce for scroll events
const debouncedScrollHandler = debounce(() => {
  // Add any scroll-based functionality here
  updateScrollProgress();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// ===== SEO: Add Schema.org structured data =====
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Lễ Cưới A & B",
  "startDate": "2025-12-15T18:00",
  "endDate": "2025-12-15T22:00",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": {
    "@type": "Place",
    "name": "Nhà hàng tiệc cưới ABC",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "456 Đường XYZ",
      "addressLocality": "Quận 3",
      "addressRegion": "TP.HCM",
      "addressCountry": "VN"
    }
  },
  "organizer": {
    "@type": "Person",
    "name": "Nguyễn Văn A & Trần Thị B"
  }
};

const script = document.createElement('script');
script.type = 'application/ld+json';
script.text = JSON.stringify(schemaData);
document.head.appendChild(script);

// ===== Analytics Placeholder =====
// Add your analytics tracking code here
// Example: Google Analytics, Facebook Pixel, etc.
function trackEvent(category, action, label) {
  console.log('Event tracked:', { category, action, label });
  // if (window.gtag) {
  //   gtag('event', action, {
  //     'event_category': category,
  //     'event_label': label
  //   });
  // }
}

// Track RSVP submissions
rsvpForm.addEventListener('submit', () => {
  trackEvent('RSVP', 'submit', 'form_submission');
});

// Track social shares
document.querySelectorAll('.share-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const platform = e.currentTarget.className.split(' ')[1];
    trackEvent('Social', 'share', platform);
  });
});

console.log('✅ Wedding Invitation Page Initialized Successfully!');
