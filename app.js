/* ==========================================================================
   Islamic Nikkah Canvas Ambient Particle Engine
   Floating Gold Dust & Falling Velvet Rose Petals
   ========================================================================== */

(function () {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let petals = [];

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Particle Class for Gold Sparkles
  class GoldParticle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedY = -(Math.random() * 0.4 + 0.1);
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.8 + 0.2;
      this.pulseSpeed = Math.random() * 0.02 + 0.005;
      this.color = Math.random() > 0.3 ? '#D4AF37' : '#FFF099';
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      this.opacity += Math.sin(Date.now() * this.pulseSpeed) * 0.01;

      if (this.y < -10 || this.x < -10 || this.x > width + 10) {
        this.y = height + 10;
        this.x = Math.random() * width;
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0.1, Math.min(1, this.opacity));
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#D4AF37';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Rose Petal Class
  class RosePetal {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = -20;
      this.size = Math.random() * 10 + 8;
      this.speedY = Math.random() * 1.2 + 0.6;
      this.speedX = Math.random() * 0.6 - 0.3;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.03;
      this.oscillationSpeed = Math.random() * 0.03 + 0.01;
      this.opacity = Math.random() * 0.6 + 0.4;
      this.color = Math.random() > 0.5 ? 'rgba(200, 75, 49, 0.7)' : 'rgba(217, 119, 127, 0.65)';
    }

    update() {
      this.y += this.speedY;
      this.x += Math.sin(this.y * this.oscillationSpeed) * 0.8 + this.speedX;
      this.rotation += this.rotationSpeed;

      if (this.y > height + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = this.opacity;

      // Draw Petal Shape
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(this.size / 2, -this.size / 2, this.size, 0, 0, this.size);
      ctx.bezierCurveTo(-this.size, 0, -this.size / 2, -this.size / 2, 0, 0);
      ctx.fill();

      ctx.restore();
    }
  }

  // Initialize Particles & Petals
  const numParticles = Math.min(Math.floor(window.innerWidth / 12), 70);
  const numPetals = Math.min(Math.floor(window.innerWidth / 40), 20);

  for (let i = 0; i < numParticles; i++) {
    particles.push(new GoldParticle());
  }

  for (let i = 0; i < numPetals; i++) {
    petals.push(new RosePetal());
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    petals.forEach(petal => {
      petal.update();
      petal.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
})();


/* ==========================================================================
   Comprehensive Islamic Audio Engine (YouTube Only)
   ========================================================================== */

let ytPlayer = null;
let isPlaying = false;
let timeCheckInterval = null;

function startTimeChecking() {
  if (timeCheckInterval) clearInterval(timeCheckInterval);
  timeCheckInterval = setInterval(() => {
    if (ytPlayer && ytPlayer.getCurrentTime) {
      const currentTime = ytPlayer.getCurrentTime();
      if (currentTime >= 110 || currentTime < 33) {
        ytPlayer.seekTo(33, true);
      }
    }
  }, 250);
}

function stopTimeChecking() {
  if (timeCheckInterval) {
    clearInterval(timeCheckInterval);
    timeCheckInterval = null;
  }
}

// YouTube Iframe API Ready Callback
window.onYouTubeIframeAPIReady = function() {
  try {
    ytPlayer = new YT.Player('ytAudioPlayer', {
      events: {
        'onReady': (event) => {
          event.target.seekTo(33, true);
          // Try to play immediately (usually requires user gesture, but we try anyway)
          try {
            event.target.playVideo();
            event.target.unMute();
          } catch (e) {
            console.log('Autoplay blocked, waiting for user gesture.');
          }
        },
        'onStateChange': (event) => {
          if (event.data === YT.PlayerState.PLAYING) {
            setAudioState(true);
            startTimeChecking();
          } else {
            stopTimeChecking();
            if (event.data === YT.PlayerState.ENDED) {
              ytPlayer.seekTo(33, true);
              ytPlayer.playVideo();
            }
          }
        }
      }
    });
  } catch (e) {
    console.log('YouTube API init error:', e);
  }
};

function setAudioState(active) {
  isPlaying = active;
  const audioBar = document.getElementById('audioBar');
  const audioIcon = document.getElementById('audioIcon');
  const audioBtnText = document.getElementById('audioBtnText');

  if (active) {
    if (audioBar) audioBar.classList.add('playing');
    if (audioIcon) audioIcon.className = 'fas fa-pause';
    if (audioBtnText) audioBtnText.textContent = 'Pause Music';
  } else {
    if (audioBar) audioBar.classList.remove('playing');
    if (audioIcon) audioIcon.className = 'fas fa-play';
    if (audioBtnText) audioBtnText.textContent = 'Play Music';
  }
}

function playNasheed() {
  if (isPlaying) {
    pauseNasheed();
    return;
  }

  if (ytPlayer && ytPlayer.playVideo) {
    try {
      ytPlayer.seekTo(33, true);
      ytPlayer.playVideo();
      ytPlayer.unMute();
      setAudioState(true);
    } catch (e) {
      console.log('YT play error:', e);
    }
  }
}

function pauseNasheed() {
  if (ytPlayer && ytPlayer.pauseVideo) {
    try {
      ytPlayer.pauseVideo();
    } catch (e) {}
  }
  setAudioState(false);
}

// User Interaction Trigger (browsers require user tap/click/scroll to play sound)
function handleFirstUserClick() {
  if (!isPlaying) {
    playNasheed();
  }
  document.removeEventListener('click', handleFirstUserClick);
  document.removeEventListener('touchstart', handleFirstUserClick);
  document.removeEventListener('scroll', handleFirstUserClick);
}

document.addEventListener('click', handleFirstUserClick, { once: true });
document.addEventListener('touchstart', handleFirstUserClick, { once: true });
document.addEventListener('scroll', handleFirstUserClick, { once: true });


/* ==========================================================================
   Marriage Day Selfie Booth & Unique Frame Engine
   ========================================================================== */

(function () {
  const video = document.getElementById('webcamVideo');
  const canvas = document.getElementById('selfieCanvas');
  const ctx = canvas.getContext('2d');
  const placeholder = document.getElementById('cameraPlaceholder');
  const fileInput = document.getElementById('photoFileInput');

  const startCamBtn = document.getElementById('startCamBtn');
  const captureBtn = document.getElementById('captureBtn');
  const triggerUploadBtn = document.getElementById('triggerUploadBtn');
  const downloadBtn = document.getElementById('downloadSelfieBtn');
  const postGalleryBtn = document.getElementById('postToGalleryBtn');

  const tabWebcamBtn = document.getElementById('tabWebcamBtn');
  const tabUploadBtn = document.getElementById('tabUploadBtn');
  const exportButtons = document.getElementById('exportButtons');
  const galleryGrid = document.getElementById('guestGalleryGrid');

  let mediaStream = null;
  let activeImage = null;
  let selectedFrame = 'gold-royal';
  let selectedSticker = 'barakallah';

  // Forcibly clear any previous demo selfie data in browser local storage
  localStorage.removeItem('nikkah_selfies');
  const defaultSelfies = [];

  /* --------------------------------------------------------------------------
     Frame & Customization Options Listeners
     -------------------------------------------------------------------------- */
  document.querySelectorAll('.frame-opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.frame-opt-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedFrame = btn.dataset.frame;
      redrawCanvas();
    });
  });

  document.querySelectorAll('.sticker-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sticker-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSticker = btn.dataset.sticker;
      redrawCanvas();
    });
  });

  /* --------------------------------------------------------------------------
     Camera & Upload Handlers
     -------------------------------------------------------------------------- */
  if (startCamBtn) {
    startCamBtn.addEventListener('click', startWebcam);
  }

  function startWebcam() {
    if (mediaStream) {
      mediaStream.getTracks().forEach(track => track.stop());
    }

    navigator.mediaDevices.getUserMedia({ video: { width: 800, height: 800, facingMode: 'user' } })
      .then(stream => {
        mediaStream = stream;
        video.srcObject = stream;
        video.classList.add('active');
        canvas.classList.remove('active');
        placeholder.style.display = 'none';

        captureBtn.disabled = false;
        startCamBtn.innerHTML = '<i class="fas fa-arrows-rotate"></i> Reset Camera';
        exportButtons.style.display = 'none';
      })
      .catch(err => {
        alert('Camera access denied or unavailable. Please use the Upload Photo option instead!');
        console.error('Camera Error:', err);
      });
  }

  if (captureBtn) {
    captureBtn.addEventListener('click', () => {
      if (!mediaStream) return;

      ctx.save();
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      ctx.restore();

      const img = new Image();
      img.src = canvas.toDataURL('image/png');
      img.onload = () => {
        activeImage = img;
        video.classList.remove('active');
        canvas.classList.add('active');
        redrawCanvas();
        exportButtons.style.display = 'flex';
      };
    });
  }

  if (triggerUploadBtn && fileInput) {
    triggerUploadBtn.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          activeImage = img;
          if (mediaStream) {
            mediaStream.getTracks().forEach(track => track.stop());
            video.classList.remove('active');
          }
          placeholder.style.display = 'none';
          canvas.classList.add('active');
          redrawCanvas();
          exportButtons.style.display = 'flex';
        };
      };
      reader.readAsDataURL(file);
    });
  }

  if (tabWebcamBtn && tabUploadBtn) {
    tabWebcamBtn.addEventListener('click', () => {
      tabWebcamBtn.classList.add('active');
      tabUploadBtn.classList.remove('active');
      startWebcam();
    });

    tabUploadBtn.addEventListener('click', () => {
      tabUploadBtn.classList.add('active');
      tabWebcamBtn.classList.remove('active');
      fileInput.click();
    });
  }

  /* --------------------------------------------------------------------------
     Canvas Rendering & Custom Frame Engine
     -------------------------------------------------------------------------- */
  function redrawCanvas() {
    if (!activeImage) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Draw User Photo (Cover Crop)
    const aspect = activeImage.width / activeImage.height;
    let dw, dh, dx, dy;
    if (aspect > 1) {
      dh = canvas.height;
      dw = canvas.height * aspect;
      dx = (canvas.width - dw) / 2;
      dy = 0;
    } else {
      dw = canvas.width;
      dh = canvas.width / aspect;
      dx = 0;
      dy = (canvas.height - dh) / 2;
    }
    ctx.drawImage(activeImage, dx, dy, dw, dh);

    // 2. Draw Frame Overlay
    drawOverlayFrame(selectedFrame);

    // 3. Draw Sticker Badge if selected
    if (selectedSticker !== 'none') {
      drawStickerBadge(selectedSticker);
    }
  }

  function drawOverlayFrame(frameType) {
    const w = canvas.width;
    const h = canvas.height;

    ctx.save();

    if (frameType === 'gold-royal') {
      // Unique Double Liquid Gold Border
      ctx.lineWidth = 26;
      ctx.strokeStyle = '#FFD700';
      ctx.strokeRect(13, 13, w - 26, h - 26);

      ctx.lineWidth = 4;
      ctx.strokeStyle = '#FFF099';
      ctx.strokeRect(32, 32, w - 64, h - 64);

      // Top Islamic Arch Ornament
      ctx.fillStyle = '#04291B';
      ctx.beginPath();
      ctx.arc(w / 2, 0, 150, 0, Math.PI);
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#FFD700';
      ctx.stroke();

      // Top Calligraphy Text
      ctx.fillStyle = '#FFD700';
      ctx.font = 'bold 26px "Amiri", serif';
      ctx.textAlign = 'center';
      ctx.fillText('بَارَكَ اللَّهُ لَكَ', w / 2, 58);

      // Bottom Banner Box
      ctx.fillStyle = 'rgba(4, 41, 27, 0.92)';
      ctx.fillRect(35, h - 110, w - 70, 80);
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#FFD700';
      ctx.strokeRect(35, h - 110, w - 70, 80);

      ctx.fillStyle = '#FFF099';
      ctx.font = 'bold 24px "Cinzel Decorative", serif';
      ctx.fillText('NUFAIL ADHIL weds SANFIYA THASINI', w / 2, h - 72);

      ctx.fillStyle = '#D1E5DC';
      ctx.font = '16px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Nikkah Celebration • August 27, 2026', w / 2, h - 45);

    } else if (frameType === 'emerald-arch') {
      // Deep Emerald & Gold Arch Frame
      ctx.lineWidth = 30;
      ctx.strokeStyle = '#0B4630';
      ctx.strokeRect(15, 15, w - 30, h - 30);

      ctx.lineWidth = 6;
      ctx.strokeStyle = '#FFD700';
      ctx.strokeRect(35, 35, w - 70, h - 70);

      // Bottom Banner
      ctx.fillStyle = '#0B4630';
      ctx.fillRect(0, h - 90, w, 90);

      ctx.fillStyle = '#FFD700';
      ctx.font = 'bold 22px "Cinzel Decorative", serif';
      ctx.textAlign = 'center';
      ctx.fillText('ADHIL WEDS THASINI', w / 2, h - 50);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Kalarikkal Convention Centre, Palakkad', w / 2, h - 25);

    } else if (frameType === 'crescent-blessing') {
      // Crescent Frame
      ctx.lineWidth = 20;
      ctx.strokeStyle = '#FFD700';
      ctx.strokeRect(10, 10, w - 20, h - 20);

      // Bottom Banner
      ctx.fillStyle = 'rgba(4, 41, 27, 0.9)';
      ctx.fillRect(60, h - 100, w - 120, 70);
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#FFD700';
      ctx.strokeRect(60, h - 100, w - 120, 70);

      ctx.fillStyle = '#FFF099';
      ctx.font = 'bold 22px "Amiri", serif';
      ctx.textAlign = 'center';
      ctx.fillText('Barakallahu Laka • Adhil weds Thasini', w / 2, h - 58);
    }

    ctx.restore();
  }

  function drawStickerBadge(sticker) {
    const w = canvas.width;
    ctx.save();
    ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';

    let text = '';
    if (sticker === 'barakallah') text = '✨ Barakallah';
    if (sticker === 'mashallah') text = '🌸 Mashallah';

    if (text) {
      const textWidth = ctx.measureText(text).width;
      const px = w - textWidth - 80;
      const py = 75;

      ctx.fillStyle = '#FFD700';
      ctx.fillRect(px, py, textWidth + 30, 40);

      ctx.fillStyle = '#04291B';
      ctx.fillText(text, px + 15, py + 26);
    }

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
     Export & Live Gallery Storage
     -------------------------------------------------------------------------- */
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const link = document.createElement('a');
      link.download = 'Adhil-weds-Thasini-Nikkah-Selfie-2026.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  }

  if (postGalleryBtn) {
    postGalleryBtn.addEventListener('click', () => {
      const dataUrl = canvas.toDataURL('image/png');

      let savedSelfies = JSON.parse(localStorage.getItem('nikkah_selfies')) || [];
      savedSelfies.unshift({
        name: 'Nikkah Guest',
        time: 'Just now',
        img: dataUrl
      });

      localStorage.setItem('nikkah_selfies', JSON.stringify(savedSelfies));
      renderGallery();
      alert('Alhamdulillah! Your selfie has been added to Adhil weds Thasini Wedding Wall!');
    });
  }

  function renderGallery() {
    if (!galleryGrid) return;
    let savedSelfies = JSON.parse(localStorage.getItem('nikkah_selfies')) || defaultSelfies;

    if (savedSelfies.length === 0) {
      galleryGrid.innerHTML = '';
      return;
    }

    galleryGrid.innerHTML = savedSelfies.map(s => `
      <div class="gallery-card">
        <img src="${s.img}" class="gallery-img" alt="Wedding Guest Selfie">
        <div class="gallery-card-info">
          <div class="gallery-card-name">${escapeHtml(s.name)}</div>
          <div class="gallery-card-time">${escapeHtml(s.time)}</div>
        </div>
      </div>
    `).join('');
  }

  renderGallery();

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[m]));
  }
})();


/* ==========================================================================
   Adhil Nufail weds Sanfiya Thasini Nikkah Website
   Main Interactive Application Module
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initCalendarLink();
  initGuestbook();
  initVenueActions();
  initSocialSharing();
  initScrollEffects();
});

/* --------------------------------------------------------------------------
   1. Dynamic Countdown Timer
   Target: August 27, 2026, 11:00 AM IST (Asia/Kolkata +05:30)
   -------------------------------------------------------------------------- */
function initCountdown() {
  const targetDate = new Date('2026-08-27T11:00:00+05:30').getTime();

  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  function updateClock() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      document.getElementById('countdownClock').innerHTML = `
        <div class="wedding-today-badge">
          <i class="fas fa-heart-circle-check"></i>
          <h3>Today is the Blessed Nikkah Day!</h3>
          <p>Alhamdulillah! Mubarak to Adhil Nufail & Sanfiya Thasini!</p>
        </div>
      `;
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* --------------------------------------------------------------------------
   2. Google Calendar Integration Link
   -------------------------------------------------------------------------- */
function initCalendarLink() {
  const calendarBtn = document.getElementById('addToCalendarBtn');
  if (!calendarBtn) return;

  const eventTitle = encodeURIComponent('Nikkah: Adhil Nufail weds Sanfiya Thasini');
  const eventDetails = encodeURIComponent('Join us in celebrating the holy Nikkah of Adhil Nufail and Sanfiya Thasini on August 27, 2026 at 11:00 AM.');
  const eventLocation = encodeURIComponent('Kalarikkal Convention Centre, Palakkad, Kerala');
  
  const startDate = '20260827T053000Z';
  const endDate = '20260827T093000Z';

  const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${eventTitle}&dates=${startDate}/${endDate}&details=${eventDetails}&location=${eventLocation}`;

  calendarBtn.href = googleCalUrl;
}

/* --------------------------------------------------------------------------
   3. Venue Copy Address Logic
   -------------------------------------------------------------------------- */
function initVenueActions() {
  const copyBtn = document.getElementById('copyAddressBtn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', () => {
    const address = 'Kalarikkal Convention Centre, Palakkad, Kerala, India';
    navigator.clipboard.writeText(address).then(() => {
      showToast('Venue address copied to clipboard!');
    }).catch(() => {
      showToast('Address: ' + address);
    });
  });
}

/* --------------------------------------------------------------------------
   4. Guestbook & Dua Wall (Cleared Initial State)
   -------------------------------------------------------------------------- */
const defaultWishes = [];

function initGuestbook() {
  const wishesForm = document.getElementById('wishesForm');
  const wishesWall = document.getElementById('wishesWall');

  if (!wishesWall) return;

  // Clear previous test wishes from local browser storage
  localStorage.removeItem('nikkah_wishes');
  let wishes = JSON.parse(localStorage.getItem('nikkah_wishes')) || defaultWishes;

  function renderWishes() {
    if (wishes.length === 0) {
      wishesWall.innerHTML = '';
      return;
    }

    wishesWall.innerHTML = wishes.map(w => `
      <div class="wish-card">
        <div class="wish-header">
          <span class="wish-author"><i class="fas fa-heart" style="color: var(--gold-main); margin-right: 6px;"></i> ${escapeHtml(w.name)}</span>
          <span class="wish-time">${escapeHtml(w.time)}</span>
        </div>
        <p class="wish-body">"${escapeHtml(w.message)}"</p>
      </div>
    `).join('');
  }

  renderWishes();

  if (wishesForm) {
    wishesForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('guestName');
      const msgInput = document.getElementById('guestMessage');

      if (!nameInput.value.trim() || !msgInput.value.trim()) return;

      const newWish = {
        name: nameInput.value.trim(),
        message: msgInput.value.trim(),
        time: 'Just now'
      };

      wishes.unshift(newWish);
      localStorage.setItem('nikkah_wishes', JSON.stringify(wishes));

      renderWishes();
      wishesForm.reset();
      showToast('Jazakallah Khair! Your blessings have been posted to the couple.');
    });
  }
}

/* --------------------------------------------------------------------------
   5. Social Sharing & WhatsApp Invitation
   -------------------------------------------------------------------------- */
function initSocialSharing() {
  const waBtn = document.getElementById('shareWhatsappBtn');
  const copyLinkBtn = document.getElementById('copyLinkBtn');

  const shareText = encodeURIComponent(
    '✨ You are cordially invited to the Nikkah of Adhil Nufail weds Sanfiya Thasini!\n' +
    '🗓 Date: August 27, 2026 at 11:00 AM\n' +
    '📍 Venue: Kalarikkal Convention Centre, Palakkad\n\n' +
    'View the wedding invitation & share your prayers here: '
  );

  if (waBtn) {
    waBtn.addEventListener('click', () => {
      const url = `https://api.whatsapp.com/send?text=${shareText}${encodeURIComponent(window.location.href)}`;
      window.open(url, '_blank');
    });
  }

  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(window.location.href).then(() => {
        showToast('Invitation link copied!');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   6. Scroll Reveal Effects & Navigation Highlight
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });
}

/* Helper Functions */
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'custom-toast';
  toast.style.cssText = `
    position: fixed;
    top: 30px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--gold-liquid);
    color: var(--primary-emerald-dark);
    padding: 12px 26px;
    border-radius: 30px;
    font-weight: 700;
    font-size: 0.9rem;
    z-index: 10000;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
    animation: fadeInOut 3s forwards;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 3000);
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }[m]));
}
