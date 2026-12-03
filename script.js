/* ===== DEVTOOLS & SOURCE PROTECTION ===== */
(function () {
  // 1. Disable right-click context menu
  document.addEventListener('contextmenu', e => e.preventDefault());

  // 2. Disable keyboard shortcuts (Inspect, View Source, Save Page)
  document.addEventListener('keydown', e => {
    // Disable F12
    if (e.key === 'F12') {
      e.preventDefault();
      return false;
    }
    // Disable Ctrl+Shift+I / Cmd+Option+I (Inspect)
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'i') {
      e.preventDefault();
      return false;
    }
    // Disable Ctrl+Shift+J / Cmd+Option+J (Console)
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'j') {
      e.preventDefault();
      return false;
    }
    // Disable Ctrl+Shift+C / Cmd+Option+C (Inspect Element)
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      return false;
    }
    // Disable Ctrl+U / Cmd+Option+U (View Source)
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'u') {
      e.preventDefault();
      return false;
    }
    // Disable Ctrl+S / Cmd+S (Save Page)
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      return false;
    }
  });

  // 3. DevTools Active Detection and Site Cloaking
  const checkDevTools = () => {
    const threshold = 160;
    const isDevToolsOpen =
      window.outerWidth - window.innerWidth > threshold ||
      window.outerHeight - window.innerHeight > threshold;

    if (isDevToolsOpen) {
      cloakPage();
    }
  };

  // Method B: Debugger pause loop (runs only when DevTools is opened)
  setInterval(() => {
    (function() {
      try {
        (function a(i) {
          if (('' + i / i).length !== 1 || i % 20 === 0) {
            (function() {}).constructor('debugger')();
          } else {
            debugger;
          }
          a(++i);
        })(0);
      } catch (e) {}
    })();
  }, 1000);

  function cloakPage() {
    document.body.innerHTML = `
      <div style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100vh;
        width: 100vw;
        background: #111827;
        color: #f3f4f6;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        text-align: center;
        padding: 20px;
        box-sizing: border-box;
      ">
        <h1 style="font-size: 2rem; margin-bottom: 10px;">Security Protection Enabled</h1>
        <p style="font-size: 1rem; color: #9ca3af; max-width: 500px;">
          To protect proprietary source code and assets, inspection tools are disabled on this site.
        </p>
      </div>
    `;
  }

  window.addEventListener('resize', checkDevTools);
  setInterval(checkDevTools, 1000);
})();

/* ===== LIVE CLOCK ===== */
(function updateClock() {
  const timeEl = document.getElementById('nav-clock-time');
  const ampmEl = document.getElementById('nav-clock-ampm');
  const dateEl = document.getElementById('nav-clock-date');

  function tick() {
    const now = new Date();
    let h = now.getHours();
    const m = now.getMinutes();
    const ampm = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    const hStr = String(h);
    const mStr = String(m).padStart(2, '0');

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dateStr = months[now.getMonth()] + ' ' + now.getDate();

    if (timeEl) timeEl.textContent = hStr + ':' + mStr;
    if (ampmEl) ampmEl.textContent = ampm;
    if (dateEl) dateEl.textContent = dateStr;
  }

  tick();
  setInterval(tick, 1000);
})();

/* ===== HERO CHARACTER COLORS ===== */
document.querySelectorAll('.hero-char').forEach(char => {
  const color = char.dataset.color;
  char.style.setProperty('--char-color', color);
});


/* ===== HERO ENTRANCE ANIMATION ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.hero-name .hero-char, .hero-subname .hero-char').forEach((ch, i) => {
      setTimeout(() => {
        ch.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        ch.style.opacity = '1';
        ch.style.transform = 'translateY(0)';
      }, i * 80);
    });
  }, 200);
});

// Set initial state
document.querySelectorAll('.hero-name .hero-char, .hero-subname .hero-char').forEach(ch => {
  ch.style.opacity = '0';
  ch.style.transform = 'translateY(60px)';
});

/* ===== TERMINAL TYPEWRITER ===== */
const terminalCommands = [
  {
    cmd: 'cat education.json',
    output: [
      { text: '{', class: 'accent' },
      { text: '  "university": "Vignan\'s Foundation (Deemed to be University)",', class: '' },
      { text: '  "cgpa": "7.96 / 10",', class: 'highlight' },
      { text: '  "period": "2023 - 2027",', class: '' },
      { text: '  "higher_secondary": "K.K.M College (75.2%)",', class: '' },
      { text: '  "schooling": "Oxford Public School (70.8%)"', class: '' },
      { text: '}', class: 'accent' },
    ]
  },
  {
    cmd: 'ls skills/',
    output: [
      { text: 'react.js next.js node.js', class: 'accent' },
      { text: 'mongodb mysql c-sharp java', class: 'accent' },
      { text: 'c-lang python javascript git', class: 'accent' }
    ]
  },
  {
    cmd: 'cat coding_profiles.txt',
    output: [
      { text: 'LeetCode:   leetcode.com/u/premsagar45', class: 'highlight' },
      { text: 'GFG:        geeksforgeeks.org/profile/premsagar45', class: 'highlight' },
      { text: 'CodeChef:   codechef.com/users/premsagar_45', class: '' },
      { text: 'Codeforces: codeforces.com/profile/ps6498911', class: '' }
    ]
  },
  {
    cmd: 'echo "Ready to build..."',
    output: [
      { text: 'Let\'s collaborate! 🚀', class: 'accent' }
    ]
  }
];

let currentCmdIndex = 0;
let charIndex = 0;
let isTyping = false;
let outputShown = false;

const typedCmdEl = document.getElementById('typed-cmd');
const terminalOutputEl = document.getElementById('terminal-output');
const termCursor = document.getElementById('term-cursor');

function typeCommand() {
  if (!typedCmdEl) return;
  const cmd = terminalCommands[currentCmdIndex];
  if (charIndex <= cmd.cmd.length) {
    typedCmdEl.textContent = cmd.cmd.slice(0, charIndex);
    charIndex++;
    setTimeout(typeCommand, 60 + Math.random() * 40);
  } else {
    // Show output after short pause
    setTimeout(() => showOutput(cmd.output), 400);
  }
}

function showOutput(lines) {
  terminalOutputEl.innerHTML = '';
  lines.forEach((line, i) => {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = `terminal-output-line ${line.class || ''}`;
      el.textContent = line.text;
      terminalOutputEl.appendChild(el);
    }, i * 80);
  });
  // Move to next command
  const totalDelay = lines.length * 80 + 2000;
  setTimeout(() => nextCommand(), totalDelay);
}

function nextCommand() {
  currentCmdIndex = (currentCmdIndex + 1) % terminalCommands.length;
  charIndex = 0;
  typedCmdEl.textContent = '';
  terminalOutputEl.innerHTML = '';
  setTimeout(typeCommand, 500);
}

// Start terminal
setTimeout(typeCommand, 1500);

/* ===== SCROLL REVEAL ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

/* ===== STATS COUNTER ===== */
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      animateCounter(el, target);
      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => statsObserver.observe(el));

function animateCounter(el, target) {
  const duration = 2000;
  const start = performance.now();
  const startValue = 0;

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
    const current = Math.round(startValue + (target - startValue) * eased);
    el.textContent = current.toLocaleString() + '+';
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

/* ===== PROJECT MODAL ===== */
function openProject(name, desc, link, color) {
  document.getElementById('modal-title').textContent = name;
  document.getElementById('modal-desc').textContent = desc;
  
  const linkEl = document.getElementById('modal-link');
  linkEl.href = link;
  
  if (link.includes('github.com')) {
    linkEl.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" />
      </svg>
      View on GitHub
    `;
  } else {
    linkEl.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
        <polyline points="15 3 21 3 21 9"></polyline>
        <line x1="10" y1="14" x2="21" y2="3"></line>
      </svg>
      Visit
    `;
  }

  document.getElementById('modal-accent').style.background = color;
  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ===== RESUME MODAL ===== */
function openResume() {
  document.getElementById('resume-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeResume(e) {
  // If called from overlay click, only close if clicking the backdrop itself
  if (e && e.target !== document.getElementById('resume-modal')) return;
  document.getElementById('resume-modal').classList.remove('open');
  document.body.style.overflow = '';
}

function downloadResume() {
  fetch('RESUME.pdf')
    .then(res => res.blob())
    .then(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = 'Prem_Sagar_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    })
    .catch(() => {
      // Fallback: open in new tab if fetch fails (e.g. file:// protocol)
      window.open('RESUME.pdf', '_blank');
    });
}

// Close on escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    document.getElementById('resume-modal').classList.remove('open');
    document.body.style.overflow = '';
  }
});


/* ===== LOAD MORE PROJECTS ===== */
function toggleMoreProjects() {
  const btn = document.getElementById('load-more-btn');
  
  // Find all elements with class '.hidden-project' that are currently hidden
  const allHidden = Array.from(document.querySelectorAll('.hidden-project')).filter(
    card => card.style.display === 'none' || card.style.display === ''
  );

  if (allHidden.length > 0) {
    // Show the first 3 hidden projects
    const batchToShow = allHidden.slice(0, 3);
    batchToShow.forEach((card, i) => {
      card.style.display = 'block';
      setTimeout(() => card.classList.add('visible'), 50 + i * 100);
    });

    // Check if there are any hidden projects left after showing this batch
    const remainingHidden = allHidden.slice(3);
    if (remainingHidden.length === 0) {
      // All projects are shown! Transform the button to redirect link mode.
      btn.innerHTML = `
        Visit GitHub to see More
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
          <polyline points="15 3 21 3 21 9"></polyline>
          <line x1="10" y1="14" x2="21" y2="3"></line>
        </svg>
      `;
      btn.classList.add('github-redirect-mode');
    }
  } else {
    // If all projects are shown, clicking the button redirects to GitHub
    window.open('https://github.com/prem45sagar', '_blank');
  }
}

/* ===== CONTACT FORM — Web3Forms ===== */
// ─────────────────────────────────────────────────────────────
// To activate email sending:
//  1. Go to https://web3forms.com/
//  2. Enter: ps6498911@gmail.com  → click "Create Access Key"
//  3. Check your Gmail inbox → copy the access key they sent
//  4. Paste it below ↓
// ─────────────────────────────────────────────────────────────
const WEB3FORMS_ACCESS_KEY = 'ffb6ab7d-8413-433d-8729-e1d623fa3194';

function handleFormSubmit(e) {
  e.preventDefault();

  const btn = document.getElementById('form-submit-btn');
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  // Loading state
  btn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
    Sending...
  `;
  btn.disabled = true;

  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    name: name,
    email: email,
    subject: subject,
    message: message
  };

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(payload),
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        // ✅ Success
        btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l5 5l10 -10"/></svg>
          Sent!
        `;
        btn.style.background = '#10b981';
        showToast('success');
        e.target.reset();
      } else {
        throw new Error(data.message || 'Submission failed');
      }

      setTimeout(() => {
        btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14l11 -11"/><path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5"/></svg>
          Send Message
        `;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    })
    .catch(err => {
      console.error('Web3Forms error:', err);
      // ❌ Error
      btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
        Failed – Try Again
      `;
      btn.style.background = '#ef4444';
      showToast('error');

      setTimeout(() => {
        btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14l11 -11"/><path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5"/></svg>
          Send Message
        `;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    });
}

function showToast(type = 'success') {
  const toast = document.getElementById('toast');
  if (type === 'error') {
    toast.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
      Something went wrong. Please try again or email me directly.
    `;
    toast.style.background = '#ef4444';
  } else {
    toast.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l5 5l10 -10"/></svg>
      Message sent! I'll get back to you soon. ✓
    `;
    toast.style.background = '';
  }
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
    toast.style.background = '';
  }, 4000);
}

function copyEmailToClipboard(e) {
  const email = "ps6498911@gmail.com";
  navigator.clipboard.writeText(email).then(() => {
    const toast = document.getElementById('toast');
    if (toast) {
      toast.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path></svg>
        Email copied to clipboard! Opening mail client...
      `;
      toast.style.background = '#10b981';
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
        toast.style.background = '';
      }, 4000);
    }
  });
}

/* ===== NAVBAR SCROLL EFFECT ===== */
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

/* ===== SPARK / SPARKLE CURSOR EFFECT (Hero section) ===== */
const heroSection = document.getElementById('hero');
const sparks = [];

heroSection?.addEventListener('mousemove', (e) => {
  createSpark(e.clientX, e.clientY);
});

function createSpark(x, y) {
  const spark = document.createElement('div');
  spark.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    width: ${4 + Math.random() * 6}px;
    height: ${4 + Math.random() * 6}px;
    border-radius: 50%;
    background: hsl(${Math.random() * 360}, 80%, 60%);
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    animation: sparkFade 0.8s ease forwards;
  `;
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 800);
}

// Add spark animation to document
const sparkStyle = document.createElement('style');
sparkStyle.textContent = `
  @keyframes sparkFade {
    0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    100% { opacity: 0; transform: translate(${(Math.random() - 0.5) * 60}px, ${-30 - Math.random() * 40}px) scale(0); }
  }
`;
document.head.appendChild(sparkStyle);

/* ===== FLOATING DOCK NAVIGATION ===== */
function scrollToSection(id) {
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    // Offset scroll to account for general spacing/headers
    const offset = 80;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = el.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

window.addEventListener('scroll', () => {
  const dock = document.getElementById('floating-dock');
  if (!dock) return;

  // Show dock after scrolling past hero
  if (window.scrollY > 300) {
    dock.classList.add('visible');
  } else {
    dock.classList.remove('visible');
  }

  // Highlight active section link
  const sections = ['projects', 'coding-profiles', 'resume', 'skills'];
  let currentActive = null;

  for (const sectionId of sections) {
    const el = document.getElementById(sectionId);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.3) {
        currentActive = sectionId;
      }
    }
  }

  document.querySelectorAll('.dock-link').forEach(btn => {
    const onclickStr = btn.getAttribute('onclick') || '';
    if (currentActive && onclickStr.includes(currentActive)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
});


/* ===== LIVE CODING PROFILE STATS ===== */
(function () {
  // Helper: update a stat element with animation
  function updateStat(id, value) {
    const el = document.getElementById(id);
    if (!el || value === null || value === undefined) return;
    const newText = String(value);
    if (el.textContent.trim() === newText) return; // No change
    el.textContent = newText;
    el.classList.remove('updated');
    void el.offsetWidth; // force reflow
    el.classList.add('updated');
  }

  // Helper: update difficulty bar widths + tooltips
  function updateBar(id, width, tooltip) {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.width = width + '%';
    el.setAttribute('data-tooltip', tooltip);
  }

  // ── LeetCode ──
  async function fetchLeetCode() {
    try {
      const [solvedRes, contestRes, calendarRes] = await Promise.allSettled([
        fetch('https://alfa-leetcode-api.onrender.com/premsagar45/solved'),
        fetch('https://alfa-leetcode-api.onrender.com/premsagar45/contest'),
        fetch('https://alfa-leetcode-api.onrender.com/premsagar45/calendar')
      ]);

      // Solved stats
      if (solvedRes.status === 'fulfilled' && solvedRes.value.ok) {
        const data = await solvedRes.value.json();
        const total = data.solvedProblem || 0;
        const easy = data.easySolved || 0;
        const medium = data.mediumSolved || 0;
        const hard = data.hardSolved || 0;

        updateStat('lc-problems', total);

        // Update difficulty bar
        if (total > 0) {
          const easyPct = Math.round((easy / total) * 100);
          const medPct = Math.round((medium / total) * 100);
          const hardPct = 100 - easyPct - medPct;
          updateBar('lc-easy-bar', easyPct, 'Easy: ' + easy);
          updateBar('lc-medium-bar', medPct, 'Medium: ' + medium);
          updateBar('lc-hard-bar', hardPct, 'Hard: ' + hard);
        }
      }

      // Contest rating
      if (contestRes.status === 'fulfilled' && contestRes.value.ok) {
        const data = await contestRes.value.json();
        if (data.contestRating) {
          updateStat('lc-rating', Math.round(data.contestRating));
        }
      }

      // Streak
      if (calendarRes.status === 'fulfilled' && calendarRes.value.ok) {
        const data = await calendarRes.value.json();
        if (data.streak !== undefined) {
          updateStat('lc-streak', data.streak);
        }
      }
    } catch (e) {
      // Silently fail — fallback values remain
      console.log('LeetCode API unavailable, using fallback values');
    }
  }

  // ── Codeforces ──
  async function fetchCodeforces() {
    try {
      const res = await fetch('https://codeforces.com/api/user.info?handles=ps6498911');
      if (!res.ok) return;
      const data = await res.json();
      if (data.status !== 'OK' || !data.result || !data.result[0]) return;

      const user = data.result[0];

      // Rank
      if (user.rank) {
        const rank = user.rank.charAt(0).toUpperCase() + user.rank.slice(1);
        updateStat('cf-rank', rank);

        // Color the rank text based on Codeforces rank colors
        const rankEl = document.getElementById('cf-rank');
        if (rankEl) {
          const rankColors = {
            'Newbie': '#808080',
            'Pupil': '#008000',
            'Specialist': '#03A89E',
            'Expert': '#0000FF',
            'Candidate master': '#AA00AA',
            'Master': '#FF8C00',
            'International master': '#FF8C00',
            'Grandmaster': '#FF0000',
            'International grandmaster': '#FF0000',
            'Legendary grandmaster': '#FF0000'
          };
          rankEl.style.color = rankColors[rank] || '#00AA00';
        }
      }

      // Max rating
      if (user.maxRating) {
        updateStat('cf-rating', user.maxRating);
      } else if (user.rating) {
        updateStat('cf-rating', user.rating);
      }

      // Contribution
      updateStat('cf-friends', user.contribution || 0);
    } catch (e) {
      console.log('Codeforces API unavailable, using fallback values');
    }
  }

  // Fetch all stats on page load
  fetchLeetCode();
  fetchCodeforces();
})();

/* ===== TERMINAL THEME TOGGLE ===== */
function toggleTerminalTheme() {
  const card = document.querySelector('.terminal-card');
  const moon = document.querySelector('.theme-icon-moon');
  const sun = document.querySelector('.theme-icon-sun');
  
  if (card && moon && sun) {
    const isLight = card.classList.toggle('light-mode');
    if (isLight) {
      moon.style.display = 'none';
      sun.style.display = 'block';
    } else {
      moon.style.display = 'block';
      sun.style.display = 'none';
    }
  }
}
