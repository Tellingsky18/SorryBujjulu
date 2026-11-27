/**
 * APOLOGY WEBSITE INTERACTIVE SCRIPT (FOR BUJJULU & MINNULU FROM MINNU)
 * Handles Scene Navigation, Envelope Unfolding, Music & Web Audio Synthesizer,
 * Floating Hearts, Realistic Plush Teddy Bears Hugging Squeeze, and Rich Rose Petal Showers.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ================= STATE & ELEMENTS =================
  let currentScene = 1;
  let soundEnabled = true;
  let userInteracted = false;
  let musicStarted = false;
  let hugCount = 0; // Starts at 0
  let isHuggingActive = false; // Debounce flag to prevent overlapping glitch

  // Scene Elements
  const scenes = {
    1: document.getElementById('scene-1'),
    2: document.getElementById('scene-2'),
    3: document.getElementById('scene-3'),
    4: document.getElementById('scene-4'),
    5: document.getElementById('scene-5'),
  };

  const trackerDots = document.querySelectorAll('.tracker-dot');

  // Interactive Buttons & Triggers
  const btnOpenYes = document.getElementById('btn-open-yes');
  const btnOpenNo = document.getElementById('btn-open-no');
  const btnForgiveListen = document.getElementById('btn-forgive-listen');
  const interactiveEnvelope = document.getElementById('interactive-envelope');
  const btnToSurprise = document.getElementById('btn-to-surprise');
  const btnSendLove = document.getElementById('btn-send-love');
  const btnReplay = document.getElementById('btn-replay');
  const soundToggle = document.getElementById('sound-toggle');
  const themeToggle = document.getElementById('theme-toggle');
  const promiseModal = document.getElementById('promise-modal');
  const btnPromiseAccept = document.getElementById('btn-promise-accept');
  const letterScrollContainer = document.getElementById('letter-reading-scroll');
  const letterBottomMarker = document.getElementById('letter-bottom-marker');
  const letterReadStatus = document.getElementById('letter-read-status');
  const loveCounter = document.getElementById('love-counter');
  const counterNum = document.getElementById('counter-num');
  const hugStage = document.getElementById('hug-stage');
  const hugToast = document.getElementById('hug-toast');
  const heartsContainer = document.getElementById('floating-hearts-container');
  const bgMusic = document.getElementById('bg-music');

  let hasAcceptedPromise = false;
  let hasReachedBottom = false;

  // ================= BACKGROUND MUSIC CONTROLLER =================
  // Starts ONLY when the envelope is opened, loops continuously, handles missing MP3 gracefully
  function startMusicIfPermitted() {
    if (!bgMusic || musicStarted) return;
    bgMusic.volume = 0.45;
    bgMusic.loop = true;

    if (soundEnabled) {
      const playPromise = bgMusic.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            musicStarted = true;
          })
          .catch((err) => {
            console.log('Audio file (assets/our-song.mp3) waiting for user interaction or file placement:', err);
          });
      }
    }
  }

  // ================= WEB AUDIO API SYNTHESIZER =================
  // Pure soft chimes that work even if MP3 file is not present
  let audioCtx = null;

  function initAudio() {
    userInteracted = true;
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playTone(freq, duration = 0.25, type = 'sine', gainVal = 0.12) {
    if (!soundEnabled || !userInteracted || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn('Audio playback error', e);
    }
  }

  // ================= TUNED B MAJOR SYNTHESIZED SOUND MOTIFS =================
  // Musical notes tuned to B Major scale (B, C#, D#, E, F#, G#, A#)
  // Reference frequencies: B3=246.94Hz, D#4=311.13Hz, F#4=369.99Hz, A#4=466.16Hz, B4=493.88Hz, D#5=622.25Hz, F#5=739.99Hz, B5=987.77Hz
  const sounds = {
    // Happy ascending chime in B Major triad (B4 -> D#5 -> F#5 -> B5)
    happyChime: () => {
      initAudio();
      setTimeout(() => playTone(493.88, 0.22, 'sine', 0.14), 0);   // B4
      setTimeout(() => playTone(622.25, 0.24, 'sine', 0.14), 100); // D#5
      setTimeout(() => playTone(739.99, 0.28, 'sine', 0.15), 200); // F#5
      setTimeout(() => playTone(987.77, 0.42, 'triangle', 0.13), 300); // B5
    },
    // Gentle mournful sigh resolving down to B Major tonic (F#4 -> D#4 -> B3)
    sadSigh: () => {
      initAudio();
      setTimeout(() => playTone(369.99, 0.24, 'sine', 0.14), 0);   // F#4
      setTimeout(() => playTone(311.13, 0.25, 'sine', 0.13), 150); // D#4
      setTimeout(() => playTone(246.94, 0.48, 'sine', 0.12), 300); // B3
    },
    // Crisp wax seal break in B Major (F#5 -> B5)
    sealBreak: () => {
      initAudio();
      setTimeout(() => playTone(739.99, 0.12, 'triangle', 0.12), 0);  // F#5
      setTimeout(() => playTone(987.77, 0.20, 'sine', 0.15), 80);     // B5
    },
    // Uplifting romantic letter unfolding in B Major (F#4 -> B4 -> D#5 -> F#5)
    unfoldLetter: () => {
      initAudio();
      setTimeout(() => playTone(369.99, 0.20, 'sine', 0.12), 0);   // F#4
      setTimeout(() => playTone(493.88, 0.24, 'sine', 0.14), 120); // B4
      setTimeout(() => playTone(622.25, 0.32, 'triangle', 0.15), 240); // D#5
      setTimeout(() => playTone(739.99, 0.48, 'sine', 0.14), 380); // F#5
    },
    // Romantic music-box hug arpeggio in B Major (B3, D#4, F#4, A#4, B4, D#5, F#5)
    hugBurst: () => {
      initAudio();
      const arpeggio = [246.94, 311.13, 369.99, 466.16, 493.88, 622.25, 739.99]; // B3, D#4, F#4, A#4, B4, D#5, F#5
      arpeggio.forEach((note, idx) => {
        setTimeout(() => playTone(note, 0.32, 'triangle', 0.12), idx * 80);
      });
    },
    // Soft sweet pop in B Major (B4)
    softPop: () => {
      initAudio();
      playTone(493.88, 0.12, 'sine', 0.12); // B4
    },
    // Promise accepted sweet chime in B Major (B4 -> F#5)
    promiseChime: () => {
      initAudio();
      setTimeout(() => playTone(493.88, 0.20, 'sine', 0.14), 0);   // B4
      setTimeout(() => playTone(739.99, 0.35, 'triangle', 0.14), 120); // F#5
    },
    // Reading completed unlock celebration chime in B Major (B3 -> D#4 -> F#4 -> B4)
    unlockChime: () => {
      initAudio();
      setTimeout(() => playTone(246.94, 0.16, 'sine', 0.12), 0);   // B3
      setTimeout(() => playTone(311.13, 0.18, 'sine', 0.13), 90);  // D#4
      setTimeout(() => playTone(369.99, 0.20, 'sine', 0.14), 180); // F#4
      setTimeout(() => playTone(493.88, 0.45, 'triangle', 0.16), 270); // B4
    }
  };

  // Sound toggle button click: controls BOTH synth chimes & custom bg-music
  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      initAudio();
      soundEnabled = !soundEnabled;
      const soundText = soundToggle.querySelector('.sound-text');
      const soundIcon = soundToggle.querySelector('.sound-icon');
      
      if (soundEnabled) {
        soundToggle.classList.remove('muted');
        soundIcon.textContent = '🔔';
        soundText.textContent = 'Sound: ON';
        if (bgMusic && musicStarted) {
          bgMusic.play().catch(() => {});
        }
        sounds.happyChime();
      } else {
        soundToggle.classList.add('muted');
        soundIcon.textContent = '🔕';
        soundText.textContent = 'Sound: OFF';
        if (bgMusic) {
          bgMusic.pause();
        }
      }
    });
  }

  // ================= THEME CONTROLLER (LIGHT / DARK NIGHT) =================
  let currentTheme = 'light';
  try {
    const saved = localStorage.getItem('bujjulu_theme');
    if (saved === 'dark' || saved === 'light') {
      currentTheme = saved;
    }
  } catch (e) {}

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('bujjulu_theme', theme);
    } catch (e) {}

    if (themeToggle) {
      const themeIcon = themeToggle.querySelector('.theme-icon');
      const themeText = themeToggle.querySelector('.theme-text');
      if (theme === 'dark') {
        if (themeIcon) themeIcon.textContent = '☀️';
        if (themeText) themeText.textContent = 'Day';
        themeToggle.setAttribute('title', 'Switch to romantic day theme');
        themeToggle.setAttribute('aria-label', 'Switch to romantic day theme');
      } else {
        if (themeIcon) themeIcon.textContent = '🌙';
        if (themeText) themeText.textContent = 'Night';
        themeToggle.setAttribute('title', 'Switch to romantic night theme');
        themeToggle.setAttribute('aria-label', 'Switch to romantic night theme');
      }
    }
  }

  applyTheme(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      initAudio();
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      sounds.softPop();
      spawnHeartBurst(themeToggle);
    });
  }

  // ================= SCENE NAVIGATION =================
  function showScene(sceneNumber) {
    currentScene = sceneNumber;

    // Background softness adjustment for letter scene
    if (sceneNumber === 4) {
      document.body.classList.add('soft-dim');
    } else {
      document.body.classList.remove('soft-dim');
    }

    // Switch active class across scenes
    Object.keys(scenes).forEach((key) => {
      const scene = scenes[key];
      if (parseInt(key, 10) === sceneNumber) {
        scene.classList.add('active');
      } else {
        scene.classList.remove('active');
      }
    });

    // Update progress tracker dots
    const trackerMap = { 1: 0, 2: 0, 3: 1, 4: 2, 5: 3 };
    const activeDotIndex = trackerMap[sceneNumber] ?? 0;

    trackerDots.forEach((dot, idx) => {
      if (idx === activeDotIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
      if (idx < activeDotIndex) {
        dot.classList.add('completed');
      } else {
        dot.classList.remove('completed');
      }
    });

    // Scroll smoothly to top of content
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Scene specific trigger logic
    if (sceneNumber === 4) {
      if (letterScrollContainer) {
        letterScrollContainer.scrollTop = 0;
      }
      if (!hasAcceptedPromise) {
        showPromiseModal();
      } else {
        triggerStaggeredLetterReveal();
      }
    } else if (sceneNumber === 5) {
      triggerInitialHugSequence();
    }
  }

  // ================= SCENE 1: YES / NO CLICKS =================
  btnOpenYes.addEventListener('click', () => {
    sounds.happyChime();
    spawnHeartBurst(btnOpenYes);
    setTimeout(() => {
      showScene(3); // To Secret Envelope
    }, 320);
  });

  btnOpenNo.addEventListener('click', () => {
    sounds.sadSigh();
    showScene(2); // To Playful Ragebait
  });

  // ================= SCENE 2: FORGIVE / LISTEN CLICK =================
  btnForgiveListen.addEventListener('click', () => {
    sounds.happyChime();
    spawnHeartBurst(btnForgiveListen);
    setTimeout(() => {
      showScene(3); // To Secret Envelope
    }, 320);
  });

  // ================= SCENE 3: ENVELOPE OPENING & MUSIC START =================
  let envelopeOpening = false;

  function openEnvelope() {
    if (envelopeOpening) return;
    envelopeOpening = true;

    initAudio();
    sounds.sealBreak();

    // START MUSIC on envelope unseal/open
    startMusicIfPermitted();

    interactiveEnvelope.classList.add('opening');
    spawnHeartBurst(interactiveEnvelope);

    // After wax seal break & letter peek slide out, navigate to Scene 4 (Letter)
    setTimeout(() => {
      sounds.unfoldLetter();
      showScene(4);
      envelopeOpening = false;
      interactiveEnvelope.classList.remove('opening');
    }, 1250);
  }

  interactiveEnvelope.addEventListener('click', openEnvelope);
  interactiveEnvelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });

  // ================= SCENE 4: STAGGERED LETTER REVEAL =================
  function triggerStaggeredLetterReveal() {
    const paragraphs = document.querySelectorAll('.letter-paragraph');

    // Reset initial reveal states
    paragraphs.forEach((p) => p.classList.remove('revealed'));

    // Stagger reveal smoothly without making the user wait too long
    paragraphs.forEach((p, idx) => {
      setTimeout(() => {
        p.classList.add('revealed');
      }, 120 + idx * 80);
    });
  }

  // ================= PROMISE MODAL & READING LOCK =================
  function showPromiseModal() {
    if (!promiseModal) return;
    promiseModal.classList.remove('hidden', 'closing');
    promiseModal.classList.add('showing');
    promiseModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closePromiseModal() {
    if (!promiseModal) return;
    sounds.promiseChime();
    promiseModal.classList.remove('showing');
    promiseModal.classList.add('closing');
    document.body.classList.remove('modal-open');

    setTimeout(() => {
      promiseModal.classList.add('hidden');
      promiseModal.classList.remove('closing');
      promiseModal.setAttribute('aria-hidden', 'true');
      hasAcceptedPromise = true;
      triggerStaggeredLetterReveal();
      setTimeout(checkLetterScrollBottom, 500);
    }, 320);
  }

  if (btnPromiseAccept) {
    btnPromiseAccept.addEventListener('click', () => {
      spawnHeartBurst(btnPromiseAccept);
      closePromiseModal();
    });
  }

  function checkLetterScrollBottom() {
    if (!hasAcceptedPromise || hasReachedBottom) return;
    if (!letterScrollContainer) return;

    // Tolerance accounts for fractional pixels and mobile viewport elastic scrolling
    const tolerance = 25;
    const scrollBottom = letterScrollContainer.scrollTop + letterScrollContainer.clientHeight;
    const scrollLimit = letterScrollContainer.scrollHeight - tolerance;
    let reached = scrollBottom >= scrollLimit;

    // Direct geometric check on the bottom sentinel marker
    if (letterBottomMarker) {
      const mRect = letterBottomMarker.getBoundingClientRect();
      const sRect = letterScrollContainer.getBoundingClientRect();
      if (mRect.top <= sRect.bottom + 20) {
        reached = true;
      }
    }

    if (reached) {
      unlockNextButton();
    }
  }

  function unlockNextButton() {
    if (hasReachedBottom) return;
    hasReachedBottom = true;
    if (!btnToSurprise) return;

    btnToSurprise.disabled = false;
    btnToSurprise.removeAttribute('aria-disabled');
    btnToSurprise.classList.remove('btn-locked');
    btnToSurprise.classList.add('btn-unlocked');

    if (letterReadStatus) {
      letterReadStatus.classList.add('unlocked');
      letterReadStatus.innerHTML = '<span class="status-icon">💖</span> <span class="status-text">You read my whole heart 💗</span>';
    }

    sounds.unlockChime();
    spawnHeartBurst(btnToSurprise);
  }

  if (letterScrollContainer) {
    letterScrollContainer.addEventListener('scroll', checkLetterScrollBottom, { passive: true });
    letterScrollContainer.addEventListener('touchmove', checkLetterScrollBottom, { passive: true });
  }
  window.addEventListener('scroll', checkLetterScrollBottom, { passive: true });
  window.addEventListener('resize', checkLetterScrollBottom, { passive: true });

  // IntersectionObserver as secondary reliable safety net
  if ('IntersectionObserver' in window && letterBottomMarker && letterScrollContainer) {
    const bottomObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          checkLetterScrollBottom();
        }
      });
    }, { root: letterScrollContainer, threshold: 0.8 });
    bottomObserver.observe(letterBottomMarker);
  }

  btnToSurprise.addEventListener('click', () => {
    if (!hasReachedBottom || !hasAcceptedPromise) {
      sounds.sadSigh();
      if (letterReadStatus) {
        letterReadStatus.classList.add('shake');
        setTimeout(() => letterReadStatus.classList.remove('shake'), 600);
      }
      return;
    }
    sounds.happyChime();
    spawnHeartBurst(btnToSurprise);
    setTimeout(() => {
      showScene(5);
    }, 320);
  });

  // ================= SCENE 5: TWO REALISTIC PLUSH BEARS HUG SEQUENCE =================
  function triggerInitialHugSequence() {
    if (!hugStage) return;
    hugStage.classList.remove('hugging');
    hugStage.classList.remove('love-bounce');
    
    // Smooth step-by-step embrace lasting ~2.4s, then keeping bears in hugging pose
    setTimeout(() => {
      hugStage.classList.add('hugging');
      sounds.hugBurst();
      // Burst initial floating hearts & sparkles
      for (let i = 0; i < 18; i++) {
        setTimeout(createFloatingHeart, i * 75);
      }
    }, 450);
  }

  // Final button: "DHA MANCHIGA UNDAM NANA ❤️" (Repeatable & debounced!)
  btnSendLove.addEventListener('click', () => {
    initAudio();
    hugCount++;
    sounds.happyChime();

    // Ensure bears are in hugging state
    if (hugStage) {
      if (!hugStage.classList.contains('hugging')) {
        hugStage.classList.add('hugging');
      }

      // Re-trigger animation cleanly using reflow
      hugStage.classList.remove('love-bounce');
      void hugStage.offsetWidth; // Force CSS reflow
      hugStage.classList.add('love-bounce');

      // Return to normal idle breathing pose after 2.5s
      if (!isHuggingActive) {
        isHuggingActive = true;
        setTimeout(() => {
          if (hugStage) hugStage.classList.remove('love-bounce');
          isHuggingActive = false;
        }, 2500);
      }
    }

    // Spawn button particle burst
    spawnHeartBurst(btnSendLove);

    // Shower the screen with hearts, roses, sparkles, and hugging emojis
    showerLoveEmojis();

    // Update Counter for Minnulu
    loveCounter.classList.remove('hidden');
    counterNum.textContent = hugCount;

    // Show small sweet toast message: "One more hug for my Minnulu 🫂❤️"
    if (hugToast) {
      hugToast.classList.remove('hidden');
      hugToast.style.animation = 'none';
      void hugToast.offsetWidth; // Trigger reflow
      hugToast.style.animation = 'toastFade 3.2s ease forwards';
    }

    // Gentle button feedback
    btnSendLove.style.transform = 'scale(0.96)';
    setTimeout(() => {
      btnSendLove.style.transform = '';
    }, 150);
  });

  // Rich Emoji Shower with roses, hugging emojis, sparkles and hearts
  function showerLoveEmojis() {
    const emojis = ['❤️', '💗', '🌹', '🫂', '🥺', '🧸', '🌸', '✨', '💖', '🐻', '🥰'];
    for (let i = 0; i < 28; i++) {
      setTimeout(() => {
        if (!heartsContainer) return;
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        const startX = Math.random() * 92 + 2; // 2vw to 94vw
        const duration = 3.2 + Math.random() * 3.5;
        const size = 1.1 + Math.random() * 0.9;

        heart.style.left = `${startX}vw`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.fontSize = `${size}rem`;
        heart.style.zIndex = '50';

        heartsContainer.appendChild(heart);

        setTimeout(() => {
          heart.remove();
        }, duration * 1000);
      }, i * 65);
    }
  }

  btnReplay.addEventListener('click', () => {
    sounds.softPop();
    // Reset promise and reading lock state for fresh replay
    hasAcceptedPromise = false;
    hasReachedBottom = false;
    if (btnToSurprise) {
      btnToSurprise.disabled = true;
      btnToSurprise.setAttribute('aria-disabled', 'true');
      btnToSurprise.classList.remove('btn-unlocked');
      btnToSurprise.classList.add('btn-locked');
    }
    if (letterReadStatus) {
      letterReadStatus.classList.remove('unlocked');
      letterReadStatus.innerHTML = '<span class="status-icon">🔒</span> <span class="status-text">Read every word, my Bujjulu 🥺💗</span>';
    }
    if (letterScrollContainer) {
      letterScrollContainer.scrollTop = 0;
    }
    showScene(1);
  });

  // ================= AMBIENT FLOATING HEARTS & FALLING ROSE PETALS =================
  const heartIcons = ['💖', '💕', '💗', '🌸', '✨', '🤍', '🧸', '🌹'];

  function createFloatingHeart() {
    if (!heartsContainer) return;

    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = heartIcons[Math.floor(Math.random() * heartIcons.length)];
    
    const startX = Math.random() * 95;
    const duration = 5.5 + Math.random() * 4.5;
    const size = 0.9 + Math.random() * 0.9;

    heart.style.left = `${startX}vw`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.fontSize = `${size}rem`;

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  }

  function createFallingPetal() {
    if (!heartsContainer) return;

    const petal = document.createElement('div');
    petal.className = 'falling-petal';
    petal.textContent = Math.random() > 0.4 ? '🌸' : '🌹';

    const startX = Math.random() * 95;
    const duration = 7 + Math.random() * 6;
    const size = 0.85 + Math.random() * 0.6;

    petal.style.left = `${startX}vw`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.fontSize = `${size}rem`;

    heartsContainer.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, duration * 1000);
  }

  // Periodic ambient floating hearts and falling petals
  setInterval(() => {
    if (document.visibilityState === 'visible') {
      createFloatingHeart();
      if (Math.random() > 0.45) {
        createFallingPetal();
      }
    }
  }, 2200);

  // Initial batch
  for (let i = 0; i < 3; i++) {
    setTimeout(createFloatingHeart, i * 600);
  }
  setTimeout(createFallingPetal, 1200);

  // ================= CLICK PARTICLE BURST HELPER =================
  function spawnHeartBurst(targetElement) {
    if (!targetElement) return;
    const rect = targetElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const burstParticles = ['❤️', '💗', '🌹', '🫂', '🥺', '🧸', '🌸', '✨', '💖'];

    for (let i = 0; i < 12; i++) {
      const p = document.createElement('div');
      p.textContent = burstParticles[Math.floor(Math.random() * burstParticles.length)];
      p.style.position = 'fixed';
      p.style.left = `${centerX}px`;
      p.style.top = `${centerY}px`;
      p.style.fontSize = '1.35rem';
      p.style.pointerEvents = 'none';
      p.style.zIndex = '9999';
      p.style.transition = 'all 0.85s cubic-bezier(0.25, 1, 0.5, 1)';
      document.body.appendChild(p);

      const angle = (i / 12) * (Math.PI * 2) + (Math.random() * 0.4 - 0.2);
      const distance = 45 + Math.random() * 65;
      const targetX = Math.cos(angle) * distance;
      const targetY = Math.sin(angle) * distance;

      requestAnimationFrame(() => {
        p.style.transform = `translate(${targetX}px, ${targetY}px) scale(0)`;
        p.style.opacity = '0';
      });

      setTimeout(() => {
        p.remove();
      }, 900);
    }
  }
});
