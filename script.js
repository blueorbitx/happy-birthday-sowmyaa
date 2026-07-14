/* ============================================================
   🎬 SOWMYA BIRTHDAY MOVIE — script.js
   ============================================================
   HOW TO ADD YOUR PHOTOS & VIDEOS:
   1. Put all your files inside the  media/  folder
   2. Add them to the PLAYLIST below
   3. type: "photo"  →  shows for PHOTO_SECONDS seconds
      type: "video"  →  plays until the video ends (auto)
   ============================================================ */

// ✏️ HOW LONG EACH PHOTO STAYS ON SCREEN (in seconds)
const PHOTO_SECONDS = 2;

// ✏️ YOUR PLAYLIST — add/remove/reorder as you like!
// Just make sure the filenames match exactly what's in your media/ folder
const PLAYLIST = [

 
  { type: "photo", file: "media/photo2.jpeg" },
  { type: "video", file: "media/video1.mp4" },

  { type: "photo", file: "media/photo3.jpeg" },
  { type: "photo", file: "media/photo4.jpeg" },
  { type: "video", file: "media/video2.mp4" },

  { type: "photo", file: "media/photo5.jpeg" },
  { type: "photo", file: "media/photo6.jpeg" },
  { type: "video", file: "media/video3.mp4" },

  { type: "photo", file: "media/photo7.jpeg" },
  { type: "photo", file: "media/photo8.jpeg" },
  { type: "video", file: "media/video4.mp4" },

  { type: "photo", file: "media/photo10.jpeg" },
  { type: "photo", file: "media/photo11.jpeg" },
  { type: "video", file: "media/video5.mp4" },

  { type: "photo", file: "media/photo12.jpeg" },
  { type: "photo", file: "media/photo13.jpeg" },
  { type: "video", file: "media/video6.mp4" },

  { type: "photo", file: "media/photo14.jpeg" },
  { type: "photo", file: "media/photo15.jpeg" },
  { type: "video", file: "media/video7.mp4" },

  { type: "photo", file: "media/photo16.jpeg" },
  { type: "photo", file: "media/photo17.jpeg" },
  { type: "video", file: "media/video8.mp4" },

  { type: "photo", file: "media/photo18.jpeg" },
  { type: "photo", file: "media/photo19.jpeg" },
  { type: "video", file: "media/video9.mp4" },

  { type: "photo", file: "media/photo20.jpeg" },
  { type: "photo", file: "media/photo21.jpeg" },
  { type: "video", file: "media/video10.mp4" },

  { type: "photo", file: "media/photo22.jpeg" },
  { type: "photo", file: "media/photo23.jpeg" },
  { type: "video", file: "media/video11.mp4" },

  { type: "photo", file: "media/photo24.jpeg" },
  { type: "photo", file: "media/photo25.jpeg" },
  { type: "video", file: "media/video12.mp4" },

  { type: "photo", file: "media/photo26.jpeg" },
  { type: "photo", file: "media/photo27.jpeg" },
  { type: "video", file: "media/video13.mp4" },

  { type: "photo", file: "media/photo28.jpeg" },
  { type: "photo", file: "media/photo29.jpeg" },
  { type: "video", file: "media/video14.mp4" },

  { type: "photo", file: "media/photo30.jpeg" },
  { type: "photo", file: "media/photo31.jpeg" },
  { type: "video", file: "media/video15.mp4" },

  { type: "photo", file: "media/photo32.jpeg" },
  { type: "photo", file: "media/photo33.jpeg" },
  { type: "video", file: "media/video16.mp4" },

  { type: "photo", file: "media/photo34.jpeg" },
  { type: "photo", file: "media/photo35.jpeg" },
  { type: "video", file: "media/video17.mp4" },

  { type: "video", file: "media/video18.mp4" },
  { type: "video", file: "media/video19.mp4" },
  { type: "video", file: "media/video20.mp4" },
  { type: "video", file: "media/video21.mp4" },
  { type: "video", file: "media/video22.mp4" },
  { type: "video", file: "media/video23.mp4" }

];

/* ============================================================
   ⛔ DO NOT EDIT BELOW THIS LINE
   (unless you know what you're doing!)
   ============================================================ */

const PHOTO_MS = PHOTO_SECONDS * 1000;
let cur = 0;
let photoTimer = null;

const imgEl = document.getElementById('img-el');
const vidEl = document.getElementById('vid-el');

// ── Screen switching ──
function goTo(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('on'));
  document.getElementById(id).classList.add('on');
}

// ── S1: Netflix N auto-fades to S2 ──
window.addEventListener('load', () => {
  goTo('s1');
  setTimeout(() => {
    document.getElementById('s1').style.opacity = '0';
    setTimeout(() => goTo('s2'), 900);
  }, 3000);
});

// ── S3 → S4: Start the movie ──
function startMovie() {
  goTo('s4');
  cur = 0;
  showItem();
}

// ── Show current item in playlist ──
function showItem() {
  stopAll();
  const item = PLAYLIST[cur];
  if (item.type === 'photo') {
    playPhoto(item.file);
  } else {
    playVideo(item.file);
  }
}

// ── Show a photo ──
function playPhoto(src) {
  vidEl.style.display = 'none';
  vidEl.src = '';

  imgEl.style.opacity = '0';
  imgEl.src = src;
  imgEl.style.display = 'block';

  imgEl.onload = () => {
    imgEl.style.opacity = '1';
    // Auto-advance after PHOTO_SECONDS
    photoTimer = setTimeout(advance, PHOTO_MS);
  };

  // If image fails to load, still advance
  imgEl.onerror = () => {
    console.warn('Could not load:', src);
    photoTimer = setTimeout(advance, 1000);
  };
}

// ── Play a video ──
function playVideo(src) {
  imgEl.style.display = "none";

  vidEl.style.display = "block";
  vidEl.pause();
  vidEl.src = src;
  vidEl.load();

vidEl.onloadeddata = () => {
    vidEl.playbackRate = 1.25; // 25% faster
    vidEl.play();
};

  vidEl.onended = () => {
    advance();
  };

  vidEl.onerror = () => {
    console.log("Error loading video:", src);
    advance();
  };
}

// ── Stop everything ──
function stopAll() {
  clearTimeout(photoTimer);
  photoTimer = null;
  vidEl.onended = null;
  vidEl.onerror = null;
  vidEl.pause();
}

// ── Move to next item ──
function advance() {
  if (cur >= PLAYLIST.length - 1) {
    showEnding();
    return;
  }
  cur++;
  showItem();
}

// ── Show ending screen with confetti ──
function showEnding() {
  stopAll();
  goTo('s5');

  const container = document.getElementById('confetti');
  if (container.children.length > 0) return; // already created

  // Inject confetti animation keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes confettiFall {
      0%   { opacity: 0; transform: translateY(100vh) rotate(0deg) scale(0); }
      15%  { opacity: 1; }
      85%  { opacity: 0.9; }
      100% { opacity: 0; transform: translateY(-30px) translateX(var(--dx)) rotate(var(--rot)) scale(1.4); }
    }
  `;
  document.head.appendChild(style);

  const colors = ['#E50914','#ff6b6b','#ffffff','#ffcc00','#ff85e1','#74b9ff','#55efc4'];

  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    const size   = (3 + Math.random() * 6).toFixed(1);
    const dur    = (3 + Math.random() * 6).toFixed(1);
    const delay  = (Math.random() * 10).toFixed(1);
    const dx     = (Math.random() * 320 - 160).toFixed(0);
    const rot    = (Math.random() * 720 - 360).toFixed(0);
    const left   = (Math.random() * 100).toFixed(1);
    const color  = colors[Math.floor(Math.random() * colors.length)];
    const shape  = Math.random() > 0.5 ? '50%' : '2px'; // circle or square

    p.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      border-radius: ${shape};
      background: ${color};
      left: ${left}%;
      bottom: 0;
      opacity: 0;
      animation: confettiFall ${dur}s ease-in ${delay}s infinite;
      --dx: ${dx}px;
      --rot: ${rot}deg;
    `;
    container.appendChild(p);
  }
}