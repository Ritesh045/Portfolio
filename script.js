document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Mouse Glow Update ---
  document.addEventListener('mousemove', (e) => {
    document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
  });

  // --- 2. Typewriter Effect ---
  const roles = [
    "Full Stack Developer",
    "Web Developer",
    "Data Engineer",
    "AI/ML Engineer",
    "Data Analyst"
  ];
  
  let currentRoleIdx = 0;
  let currentCharIdx = 0;
  let isDeleting = false;
  const typeTextElement = document.getElementById('typewriter-text');
  const typeSpeed = 100;
  const eraseSpeed = 50;
  const pauseTime = 2000;

  function typeEffect() {
    const currentRole = roles[currentRoleIdx];
    
    if (isDeleting) {
      // Remove character
      typeTextElement.textContent = currentRole.substring(0, currentCharIdx - 1);
      currentCharIdx--;
    } else {
      // Add character
      typeTextElement.textContent = currentRole.substring(0, currentCharIdx + 1);
      currentCharIdx++;
    }

    let delay = isDeleting ? eraseSpeed : typeSpeed;

    if (!isDeleting && currentCharIdx === currentRole.length) {
      // Fully typed: pause and start deleting
      delay = pauseTime;
      isDeleting = true;
    } else if (isDeleting && currentCharIdx === 0) {
      // Fully erased: switch roles
      isDeleting = false;
      currentRoleIdx = (currentRoleIdx + 1) % roles.length;
      delay = 500;
    }

    setTimeout(typeEffect, delay);
  }

  if (typeTextElement) {
    typeEffect();
  }

  // --- 3. Scroll Reveal & Active Section Observer ---
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  const revealItems = document.querySelectorAll('.reveal-item');

  // Intersection Observer for Scroll Reveals
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Reveal once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealItems.forEach(item => {
    revealObserver.observe(item);
  });

  // Intersection Observer for Active Navigation Links
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('text-cyan-400', 'border-cyan-400');
            link.classList.remove('text-slate-400', 'border-transparent');
          } else {
            link.classList.remove('text-cyan-400', 'border-cyan-400');
            link.classList.add('text-slate-400', 'border-transparent');
          }
        });
      }
    });
  }, {
    threshold: 0.3
  });

  sections.forEach(section => {
    navObserver.observe(section);
  });

  // --- 4. Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('flex');
    });

    // Close menu when clicking on links
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
      });
    });
  }

  // --- 5. Projects Database & Spotlight Modal ---
  const projectsData = {
    "blog-platform": {
      title: "AI-Powered Blog Platform",
      category: "Full Stack / AI Integration",
      tagline: "A production-grade CMS platform featuring smart AI moderation and suggestion workflows.",
      stack: ["React", "Flask", "MongoDB", "Python", "BERT NLP Model", "Tailwind CSS"],
      problem: "Standard blogs lack automatic safety protocols, requiring heavy manual moderation, and fail to aid users in writing better headlines or content layout suggestions.",
      solution: "Engineered a dual-service setup. Users compose content on a modern React UI, which writes to MongoDB via Flask. Parallel NLP pipelines intercept inputs, scoring content for spam, hate speech, and alignment suggestions.",
      outcomes: [
        "Constructed a high-accuracy BERT classifier running via Python pipeline for content check.",
        "Created an intuitive CRUD workflow for document creation, drafting, and user tracking.",
        "Integrated modern auth keys with custom route protection hooks."
      ],
      github: "https://github.com/Ritesh045",
      live: "#"
    },
    "movie-recommender": {
      title: "Movie Recommendation System",
      category: "AI / ML / Data Science",
      tagline: "Content-based engine presenting predictive movie suggestion workflows using distance similarities.",
      stack: ["Python", "Scikit-Learn", "Streamlit", "Pandas", "NumPy", "TF-IDF"],
      problem: "Providing rapid, dynamic recommendations to users based on textual description similarities without relying on massive, latency-heavy compute databases.",
      solution: "Engineered an ML-driven matching model using Cosine Similarity vectors over preprocessed metadata strings (genre, cast, crew, synopsis). Served through an interactive Streamlit frontend.",
      outcomes: [
        "Processed raw dataset entries utilizing Pandas for text extraction and stop-word removals.",
        "Calculated TF-IDF vector matrices to represent semantic relationships between movies.",
        "Built responsive stream-ready dashboard allowing instant lookup queries with sub-second latencies."
      ],
      github: "https://github.com/Ritesh045",
      live: "#"
    },
    "fairdeal-ai": {
      title: "FairDeal AI - Negotiation Platform",
      category: "Full Stack / AI",
      tagline: "Interactive buyer-seller automated bidding negotiation system running automated agents.",
      stack: ["HTML5", "CSS3", "JavaScript", "Flask", "Python NLP", "Tailwind CSS"],
      problem: "E-commerce bidding systems require human moderation, causing lag in negotiations, drop-off rates, and static discount losses.",
      solution: "Developed an AI-agent pricing negotiator representing the seller. Buyers input offers, and the background engine computes counter-offers based on profit bounds, customer scores, and sentiment.",
      outcomes: [
        "Built interactive chat panel with responsive bubble messages.",
        "Engineered algorithmic pricing model that moves smoothly toward equilibrium based on current demand indicators.",
        "Demonstrated automated close rates of up to 78% on test checkout cases."
      ],
      github: "https://github.com/Ritesh045/fairdeal",
      live: "#"
    },
    "sales-dashboard": {
      title: "Madhav E-Commerce Sales Dashboard",
      category: "Data Analytics / BI",
      tagline: "Premium interactive analytics solution mapping store execution matrices to business intelligence.",
      stack: ["Power BI", "DAX", "KPI"],
      problem: "Store metrics were hidden in raw CSV records, rendering monthly sales reviews slow and preventing regional comparison insights.",
      solution: "Connected dirty datasets into Power BI, designed structural data models, and deployed DAX queries to show YTD Profits, Category Splitting, and Order Quantities.",
      outcomes: [
        "Cleaned, loaded, and formatted transactional sheets with Power Query Editor.",
        "Designed KPI cards and custom slicers for target mapping.",
        "Synthesized regional profit charts showing a 12% revenue leak due to delivery costs in specific zones."
      ],
      github: "https://github.com/Ritesh045/PowerBI-Dashboards",
      live: "#"
    },
    "prime-dashboard": {
      title: "Prime Video Analysis",
      category: "Data Analytics / BI",
      tagline: "High-impact visual story reflecting content profiles, ratings, and runtime correlations.",
      stack: ["Power BI", "DAX", "KPI"],
      problem: "Media catalogs are unstructured, making it hard to identify optimal genre releases, content ratings, or country distribution plans.",
      solution: "Constructed an interactive analysis dashboard modeling movies and TV shows to uncover content clusters, growth over decades, and rating densities.",
      outcomes: [
        "Transformed dirty content descriptors to clean, modeled attributes.",
        "Created dynamic genre-by-rating grids highlighting content concentrations.",
        "Developed filters for localized release strategies to optimize user acquisition."
      ],
      github: "https://github.com/Ritesh045/Prime-Video-Content-Analytics",
      live: "#"
    },
    "career-portal-ui": {
      title: "Modern Career Portal UI Concept",
      category: "UI Engineering / Frontend Design",
      tagline: "Highly polished multi-step job registration application and candidate layout interface.",
      stack: ["HTML5", "Tailwind CSS", "JavaScript", "Custom Animations"],
      problem: "Traditional registration workflows feel tedious, leading to candidates dropping off during multi-step applications.",
      solution: "Created a glassmorphic interface with progressive disclosure forms, step-tracking nodes, and custom field validation feedback.",
      outcomes: [
        "Implemented validation for credentials and role options.",
        "Styled custom transitions showing interactive progress tracks.",
        "Designed dark mode interface inspired by modern SaaS portals."
      ],
      github: "https://github.com/Ritesh045",
      live: "#"
    },
    "lumiere-hotel": {
      title: "Lumière Hotel Website",
      category: "Full Stack / Web Design / Hospitality",
      tagline: "A premium, live-deployed luxury hotel website with stunning UI, room showcases, and guest experience design.",
      stack: ["Python", "Flask", "JWT", "React"],
      problem: "Luxury hospitality brands need a digital presence that matches their premium physical experience — yet most hotel websites feel generic and outdated.",
      solution: "Designed and built a fully custom, responsive hotel website with an immersive hero section, interactive room booking, restaurant menus, image galleries, and booking-ready interface.",
      outcomes: [
        "Designed and developed a premium luxury hotel website featuring cinematic hero sections, elegant layouts, and immersive user experiences.",
        "Implemented fully responsive pages with interactive room booking, restaurant menus, image galleries, and seamless navigation across desktop, tablet, and mobile devices.",
        "Enhanced user engagement with smooth scroll animations, glassmorphism UI components, hover interactions, and modern CSS transitions for a premium visual experience.",
        "Optimized frontend performance using semantic HTML5, Bootstrap 5, modular CSS, and JavaScript, delivering fast loading times and a clean, maintainable codebase."
      ],
      github: "https://github.com/Ritesh045/Hotel-Website-",
      live: "https://lumiere-hotel-website.netlify.app/"
    },
    "hatch-dream": {
      title: "HatchDream Academy",
      category: "Frontend Engineering / Education",
      tagline: "A premium, fully responsive coaching institute website featuring fluid animations and an interactive student diagnostic test portal.",
      stack: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Unsplash Assets", "Vercel Deploy"],
      problem: "Coaching institute portals are frequently cluttered, slow to load, and fail to offer structured visual guides or interactive practice tools for competitive examination preparations.",
      solution: "Designed and engineered a high-performance, mobile-first responsive landing page and multi-path course directory. Integrated a fully interactive client-side student diagnostic challenge system spanning multiple subject categories (JEE, NEET, Boards) with instant result evaluation.",
      outcomes: [
        "Crafted a visually stunning modern UI utilizing custom glassmorphism, responsive navigation drawers, and smooth keyframe hover animations.",
        "Engineered an interactive student diagnostic test panel enabling candidates to practice random 10-question quiz blocks with live score review.",
        "Built a multi-level course exploration dropdown and dynamic filters mapped to class boards (CBSE, State) and batches (Class 6th to 12th Plus).",
        "Optimized frontend performance using clean semantic HTML5 and utilities, ensuring fast viewport loading times on all standard desktop and mobile devices."
      ],
      github: "",
      live: "https://hatch-dream.vercel.app/"
    }
  };

  const projectModal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalTagline = document.getElementById('modal-tagline');
  const modalStack = document.getElementById('modal-stack');
  const modalProblem = document.getElementById('modal-problem');
  const modalSolution = document.getElementById('modal-solution');
  const modalOutcomes = document.getElementById('modal-outcomes');
  const modalGithub = document.getElementById('modal-github');
  const modalLive = document.getElementById('modal-live');

  // Open modal handler
  const openModal = (projectId) => {
    const data = projectsData[projectId];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalCategory.textContent = data.category;
    modalTagline.textContent = data.tagline;
    modalProblem.textContent = data.problem;
    modalSolution.textContent = data.solution;
    
    // Stack pills
    modalStack.innerHTML = '';
    data.stack.forEach(tech => {
      const pill = document.createElement('span');
      pill.className = "px-3 py-1 text-xs font-mono bg-cyan-950/40 text-cyan-400 border border-cyan-800/40 rounded-full";
      pill.textContent = tech;
      modalStack.appendChild(pill);
    });

    // Outcomes bullets
    modalOutcomes.innerHTML = '';
    data.outcomes.forEach(bullet => {
      const li = document.createElement('li');
      li.className = "flex items-start text-sm text-slate-300";
      li.innerHTML = `
        <span class="text-cyan-400 mr-2 mt-1">✦</span>
        <span>${bullet}</span>
      `;
      modalOutcomes.appendChild(li);
    });

    // Link URLs
    if (data.github && data.github !== "#" && data.github !== "") {
      modalGithub.href = data.github;
      modalGithub.classList.remove('hidden');
    } else {
      modalGithub.classList.add('hidden');
    }
    if (data.live && data.live !== "#") {
      modalLive.href = data.live;
      modalLive.classList.remove('hidden');
    } else {
      modalLive.classList.add('hidden');
    }

    // Show modal
    projectModal.classList.remove('hidden');
    projectModal.classList.add('flex');
    document.body.classList.add('modal-open');
  };

  const closeModal = () => {
    projectModal.classList.add('hidden');
    projectModal.classList.remove('flex');
    document.body.classList.remove('modal-open');
  };

  // Bind click handlers to cards
  document.querySelectorAll('.view-project-details').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('[data-project-id]');
      if (card) {
        openModal(card.getAttribute('data-project-id'));
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  // Close modal when clicking outside contents
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeModal();
      }
    });
  }

  // Escape key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !projectModal.classList.contains('hidden')) {
      closeModal();
    }
  });

  // --- 5b. Fullscreen Certificate Viewer Modal ---
  const certModal = document.getElementById('cert-fullscreen-modal');
  const certModalImg = document.getElementById('cert-modal-img');
  const certModalTitle = document.getElementById('cert-modal-title');
  const certModalClose = document.getElementById('cert-modal-close');

  const openCertModal = (src, title) => {
    if (!certModal || !certModalImg) return;
    certModalImg.src = src;
    if (certModalTitle) certModalTitle.textContent = title || 'Certificate Preview';
    certModal.classList.remove('hidden');
    certModal.classList.add('flex');
    document.body.classList.add('modal-open');
  };

  const closeCertModal = () => {
    if (!certModal) return;
    certModal.classList.add('hidden');
    certModal.classList.remove('flex');
    document.body.classList.remove('modal-open');
  };

  document.querySelectorAll('.view-cert-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const src = btn.getAttribute('data-cert-src');
      const title = btn.getAttribute('data-cert-title');
      if (src) openCertModal(src, title);
    });
  });

  if (certModalClose) {
    certModalClose.addEventListener('click', closeCertModal);
  }

  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal || e.target.classList.contains('overflow-y-auto') || e.target.id === 'cert-fullscreen-modal') {
        closeCertModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal && !certModal.classList.contains('hidden')) {
      closeCertModal();
    }
  });

  // --- 5c. Resume Modal Handler ---
  const resumeModal = document.getElementById('resume-modal');
  const resumeModalClose = document.getElementById('resume-modal-close');

  const closeResumeModal = () => {
    if (!resumeModal) return;
    resumeModal.classList.add('hidden');
    resumeModal.classList.remove('flex');
    document.body.classList.remove('modal-open');
  };

  if (resumeModalClose) {
    resumeModalClose.addEventListener('click', closeResumeModal);
  }

  document.querySelectorAll('.open-resume-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (!resumeModal) return;
      resumeModal.classList.remove('hidden');
      resumeModal.classList.add('flex');
      document.body.classList.add('modal-open');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && resumeModal && !resumeModal.classList.contains('hidden')) {
      closeResumeModal();
    }
  });

  // --- 6. Projects Filtering System ---
  const filterButtons = document.querySelectorAll('.tab-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-categories').split(' ');
        if (filterVal === 'all' || categories.includes(filterVal)) {
          card.classList.remove('hidden');
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.classList.add('hidden');
          }, 300);
        }
      });
    });
  });

  // --- 7. Skills Tab Switcher ---
  const skillCategoryBtns = document.querySelectorAll('.skill-tab-btn');
  const skillGrids = document.querySelectorAll('.skill-grid-content');

  skillCategoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      skillCategoryBtns.forEach(b => {
        b.classList.remove('border-cyan-400', 'text-cyan-400', 'bg-cyan-950/20');
        b.classList.add('border-slate-800', 'text-slate-400');
      });
      btn.classList.remove('border-slate-800', 'text-slate-400');
      btn.classList.add('border-cyan-400', 'text-cyan-400', 'bg-cyan-950/20');

      const category = btn.getAttribute('data-skill-category');
      skillGrids.forEach(grid => {
        if (grid.getAttribute('id') === `skill-grid-${category}`) {
          grid.classList.remove('hidden');
          grid.classList.add('grid');
        } else {
          grid.classList.remove('grid');
          grid.classList.add('hidden');
        }
      });

      if (category !== 'aiml' && typeof window.closeCvLab === 'function') {
        window.closeCvLab();
      }
    });
  });

  // --- 8. Contact Form Handler (Mock Submission) ---
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Sending Email...
      `;

      try {
        const formData = new FormData(contactForm);

        // Dynamically inject API Key from local config / environment
        const apiKey = (typeof CONFIG !== 'undefined' && CONFIG.WEB3FORMS_ACCESS_KEY) 
          ? CONFIG.WEB3FORMS_ACCESS_KEY 
          : 'd17f20ca-4aa4-4837-ad52-7530fdc94cf7';
          
        formData.set("access_key", apiKey);

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });

        const data = await response.json();

        if (data.success) {
          formStatus.classList.remove('hidden', 'text-amber-400', 'text-red-400');
          formStatus.classList.add('text-emerald-400');
          formStatus.textContent = "✓ " + (data.message || "Message sent successfully! Email dispatched to Ritesh.");
          contactForm.reset();
        } else {
          formStatus.classList.remove('hidden', 'text-emerald-400', 'text-red-400');
          formStatus.classList.add('text-amber-400');
          formStatus.textContent = "ℹ Notice: " + (data.message || "Web3Forms verification required.");
        }
      } catch (err) {
        console.warn('Submission error:', err);
        formStatus.classList.remove('hidden', 'text-emerald-400');
        formStatus.classList.add('text-red-400');
        formStatus.textContent = "⚠ Unable to submit form right now. Please try again or email directly.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        setTimeout(() => {
          formStatus.classList.add('hidden');
        }, 10000);
      }
    });
  }

  // --- 9. Stats Counter Animation ---
  const statsElements = document.querySelectorAll('.stat-counter');
  
  const triggerCounters = () => {
    statsElements.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'));
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1500; // 1.5 seconds
      const frameRate = 1000 / 60; // 60 FPS
      const totalFrames = Math.round(duration / frameRate);
      let frame = 0;

      const countInterval = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        // Ease out quad formula
        const easeProgress = progress * (2 - progress);
        const currentVal = Math.round(target * easeProgress);

        el.textContent = currentVal + suffix;

        if (frame >= totalFrames) {
          clearInterval(countInterval);
          el.textContent = target + suffix;
        }
      }, frameRate);
    });
  };

  // Trigger counters with a short delay for fluid loading feel
  setTimeout(triggerCounters, 400);

  // --- 10. Toast Notification Helper ---
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.remove('hidden', 'translate-y-10', 'opacity-0');
    toast.classList.add('flex', 'translate-y-0', 'opacity-100');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-10', 'opacity-0');
      setTimeout(() => {
        toast.classList.remove('flex');
        toast.classList.add('hidden');
      }, 300);
    }, 3000);
  };

  // --- 11. 1-Click Copy Email Handler ---
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('riteshpatil000777@gmail.com').then(() => {
        const copyText = document.getElementById('copy-email-text');
        if (copyText) copyText.textContent = 'Copied!';
        showToast('Email address copied to clipboard!');
        setTimeout(() => {
          if (copyText) copyText.textContent = 'Copy Email';
        }, 2500);
      }).catch(() => {
        showToast('riteshpatil000777@gmail.com');
      });
    });
  }

  // Ensure light mode is removed if previously set
  document.body.classList.remove('light-mode');
  localStorage.removeItem('portfolio-theme');

  // --- 13. Floating Back-To-Top Button ---
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn?.classList.remove('hidden');
      backToTopBtn?.classList.add('flex');
    } else {
      backToTopBtn?.classList.add('hidden');
      backToTopBtn?.classList.remove('flex');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- 14. Interactive Computer Vision & OpenCV Lab ---
  (function initComputerVisionLab() {
    const openBtn = document.getElementById('open-cv-lab-btn');
    const closeBtn = document.getElementById('close-cv-lab-btn');
    const modal = document.getElementById('cv-lab-modal');
    const panel = document.getElementById('cv-lab-panel');
    const canvas = document.getElementById('cv-demo-canvas');
    if (!openBtn || !modal || !panel || !canvas) return;

    const ctx = canvas.getContext('2d');
    const modeBtns = document.querySelectorAll('.cv-mode-btn');
    const hudMode = document.getElementById('cv-hud-mode');
    const hudFps = document.getElementById('cv-hud-fps');
    const hudCounts = document.getElementById('cv-hud-counts');
    const confSlider = document.getElementById('cv-conf-slider');
    const confValue = document.getElementById('cv-conf-value');
    const rescanBtn = document.getElementById('cv-rescan-btn');
    const playPauseBtn = document.getElementById('cv-play-pause-btn');
    const infoTitle = document.getElementById('cv-info-title');
    const infoDesc = document.getElementById('cv-info-desc');
    const pipelineBadge = document.getElementById('cv-pipeline-badge');
    const codeSnippet = document.getElementById('cv-code-snippet');

    const W = canvas.width;
    const H = canvas.height;
    const ROAD_TOP = 258;
    const ROAD_BOTTOM = 386;

    const CV_MODES = {
      detection: {
        hud: 'OBJECT DETECTION',
        latency: '18.2 ms',
        badge: 'cv2.dnn + NMS',
        title: 'Real-Time Multi-Class Object Detection (YOLO / OpenCV DNN)',
        desc: 'Runs a forward pass over each street frame, classifies pedestrians (person), vehicles (car), animals (dog), and drivable road zones, filters duplicates with Non-Maximum Suppression, and renders confidence-scored bounding boxes.',
        code: `blob = cv2.dnn.blobFromImage(frame, 1/255.0, (640, 640))\nnet.setInput(blob)\nboxes, scores, classes = postprocess(net.forward(), conf=0.70)\ncv2.rectangle(frame, (x1, y1), (x2, y2), color, 2)`
      },
      tracking: {
        hud: 'MULTI-OBJECT TRACKING',
        latency: '21.6 ms',
        badge: 'DeepSORT / Kalman',
        title: 'Persistent Multi-Object Tracking (Track IDs & Motion Trails)',
        desc: 'Associates detections across consecutive frames using Kalman Filter state prediction and IoU/appearance matching. Each person, car, and dog retains a persistent Track ID (#01, #02...) with trajectory history and velocity vectors.',
        code: `tracks = tracker.update(detections)  # Kalman + Hungarian\nfor t in tracks:\n    draw_trail(frame, t.history[-45:])\n    cv2.putText(frame, f"ID #{t.id} | {t.cls}", (t.x, t.y-8))`
      },
      edges: {
        hud: 'CANNY EDGE & LANE',
        latency: '6.4 ms',
        badge: 'cv2.Canny + Hough',
        title: 'Canny Edge Extraction & Hough Transform Road Lane Detection',
        desc: 'Applies Gaussian blur and dual-threshold Canny gradients to isolate structural contours of people, cars, and dogs, then fits Probabilistic Hough Lines to highlight road boundaries and lane markings.',
        code: `gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)\nedges = cv2.Canny(cv2.GaussianBlur(gray, (5,5), 0), 50, 150)\nlanes = cv2.HoughLinesP(roi_edges, 1, np.pi/180, 50)`
      },
      pose: {
        hud: 'POSE ESTIMATION',
        latency: '15.9 ms',
        badge: 'Keypoint Skeleton',
        title: 'Articulated Pose & Gait Keypoint Estimation',
        desc: 'Localizes anatomical joint coordinates (head, shoulders, elbows, wrists, hips, knees, ankles) in real time to analyze walking gait cycles, stride angles, and pedestrian posture.',
        code: `keypoints = pose_model.infer(person_roi)\nfor a, b in SKELETON_PAIRS:\n    cv2.line(frame, keypoints[a], keypoints[b], (0,240,255), 2)\nangle = compute_angle(hip, knee, ankle)`
      },
      segmentation: {
        hud: 'SEMANTIC SEGMENTATION',
        latency: '24.8 ms',
        badge: 'cv2.findContours',
        title: 'Pixel-Level Semantic Masks & Contour Extraction',
        desc: 'Partitions the street scene into pixel-accurate semantic regions—separating drivable road surface, vehicles, pedestrians, and animals with translucent polygon overlays and OpenCV contours.',
        code: `masks = seg_model.predict(frame)\ncontours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)\ncv2.fillPoly(overlay, contours, class_color)\ncv2.addWeighted(overlay, 0.45, frame, 0.55, 0, frame)`
      },
      features: {
        hud: 'FACE ROI & ORB FEATURES',
        latency: '9.1 ms',
        badge: 'Haar + ORB',
        title: 'Face Region Detection & ORB Keypoint Feature Matching',
        desc: 'Combines Haar Cascade / facial landmark localization on pedestrians with Oriented FAST and Rotated BRIEF (ORB) keypoints locked onto high-contrast corners for visual odometry and matching.',
        code: `faces = face_cascade.detectMultiScale(gray, 1.1, 5)\norb = cv2.ORB_create(nfeatures=500)\nkp, des = orb.detectAndCompute(gray, None)\nout = cv2.drawKeypoints(frame, kp, None, color=(0,240,255))`
      }
    };

    let isOpen = false;
    let isPlaying = true;
    let activeMode = 'detection';
    let confThreshold = 0.70;
    let rafId = null;
    let lastTs = 0;
    let frameCount = 0;
    let inferWarmupFrames = 0;
    let nextTrackId = 5;

    // Pre-computed subtle asphalt texture speckles (deterministic, no flicker)
    const asphaltSpecks = Array.from({ length: 240 }, (_, i) => ({
      x: ((i * 73) % W),
      y: ROAD_TOP + 6 + ((i * 37) % (H - ROAD_TOP - 10)),
      a: 0.03 + (i % 5) * 0.012
    }));

    // Realistic street scenario entities
    const entities = [
      {
        key: 'person1',
        cls: 'person',
        trackId: 1,
        x: 150,
        y: 254,
        vx: 0.54,
        dir: 1,
        scale: 1.0,
        baseConf: 0.95,
        color: '#0ea5e9',
        coatColor: '#334155',
        pantsColor: '#1e293b',
        skinColor: '#d6a887',
        hairColor: '#1e1b18',
        phase: 0,
        trail: []
      },
      {
        key: 'person2',
        cls: 'person',
        trackId: 2,
        x: 740,
        y: 262,
        vx: -0.46,
        dir: -1,
        scale: 0.94,
        baseConf: 0.87,
        color: '#38bdf8',
        coatColor: '#475569',
        pantsColor: '#0f172a',
        skinColor: '#c89775',
        hairColor: '#292524',
        phase: 2.1,
        trail: []
      },
      {
        key: 'car1',
        cls: 'car',
        trackId: 3,
        x: 240,
        y: 344,
        vx: 1.55,
        dir: 1,
        scale: 1.0,
        baseConf: 0.97,
        color: '#22c55e',
        phase: 0,
        trail: []
      },
      {
        key: 'dog1',
        cls: 'dog',
        trackId: 4,
        x: 215,
        y: 263,
        vx: 0.62,
        dir: 1,
        scale: 1.0,
        baseConf: 0.91,
        color: '#f59e0b',
        phase: 0.7,
        trail: []
      }
    ];

    function updateInfoPanel() {
      const cfg = CV_MODES[activeMode];
      if (!cfg) return;
      if (hudMode) hudMode.textContent = cfg.hud;
      if (hudFps) hudFps.textContent = `${isPlaying ? '30 FPS' : 'PAUSED'} \u2022 ${cfg.latency}`;
      if (infoTitle) infoTitle.textContent = cfg.title;
      if (infoDesc) infoDesc.textContent = cfg.desc;
      if (pipelineBadge) pipelineBadge.textContent = cfg.badge;
      if (codeSnippet) codeSnippet.textContent = cfg.code;
    }

    function triggerScan() {
      inferWarmupFrames = 14;
    }

    function openLab() {
      isOpen = true;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      panel.classList.add('cv-lab-open');
      document.body.classList.add('modal-open');
      openBtn.setAttribute('aria-expanded', 'true');
      updateInfoPanel();
      triggerScan();
      renderFrame();
      startLoop();
    }

    function closeLab() {
      isOpen = false;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      panel.classList.remove('cv-lab-open');
      document.body.classList.remove('modal-open');
      openBtn.setAttribute('aria-expanded', 'false');
      stopLoop();
    }

    window.closeCvLab = closeLab;

    openBtn.addEventListener('click', openLab);

    closeBtn?.addEventListener('click', closeLab);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLab();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) closeLab();
    });

    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        modeBtns.forEach(b => {
          b.classList.remove('active', 'border-cyan-400', 'bg-cyan-950/30', 'text-white');
          b.classList.add('border-slate-800', 'bg-slate-900/60', 'text-slate-300');
        });
        btn.classList.remove('border-slate-800', 'bg-slate-900/60', 'text-slate-300');
        btn.classList.add('active', 'text-white');
        activeMode = btn.getAttribute('data-cv-mode') || 'detection';
        updateInfoPanel();
        triggerScan();
        if (!isPlaying) renderFrame();
      });
    });

    confSlider?.addEventListener('input', (e) => {
      confThreshold = parseFloat(e.target.value);
      if (confValue) confValue.textContent = confThreshold.toFixed(2);
      if (!isPlaying) renderFrame();
    });

    rescanBtn?.addEventListener('click', () => {
      triggerScan();
      if (!isPlaying) {
        isPlaying = true;
        updatePlayButton();
        startLoop();
      }
    });

    function updatePlayButton() {
      if (!playPauseBtn) return;
      playPauseBtn.innerHTML = isPlaying
        ? '<i class="fa-solid fa-pause mr-1"></i> Pause'
        : '<i class="fa-solid fa-play mr-1"></i> Play';
      updateInfoPanel();
    }

    playPauseBtn?.addEventListener('click', () => {
      isPlaying = !isPlaying;
      updatePlayButton();
      if (isPlaying) startLoop();
      else stopLoop();
    });

    function computePersonGeometry(ent) {
      const s = ent.scale;
      const g = ent.phase;
      const stride = Math.sin(g);
      const strideOpp = Math.sin(g + Math.PI);
      const bob = Math.abs(Math.cos(g)) * 1.5 * s;

      const hip = { x: ent.x, y: ent.y - 40 * s - bob };
      const neck = { x: ent.x + ent.dir * 1.5 * s, y: hip.y - 33 * s };
      const head = { x: neck.x + ent.dir * 1.5 * s, y: neck.y - 13 * s };

      const legLen1 = 21 * s;
      const legLen2 = 20 * s;
      const hipAngleA = stride * 0.42;
      const kneeBendA = Math.max(0, -stride) * 0.45 + 0.08;
      const kneeA = {
        x: hip.x + Math.sin(hipAngleA) * legLen1 * ent.dir,
        y: hip.y + Math.cos(hipAngleA) * legLen1
      };
      const ankleA = {
        x: kneeA.x + Math.sin(hipAngleA - kneeBendA) * legLen2 * ent.dir,
        y: kneeA.y + Math.cos(hipAngleA - kneeBendA) * legLen2
      };

      const hipAngleB = strideOpp * 0.42;
      const kneeBendB = Math.max(0, -strideOpp) * 0.45 + 0.08;
      const kneeB = {
        x: hip.x + Math.sin(hipAngleB) * legLen1 * ent.dir,
        y: hip.y + Math.cos(hipAngleB) * legLen1
      };
      const ankleB = {
        x: kneeB.x + Math.sin(hipAngleB - kneeBendB) * legLen2 * ent.dir,
        y: kneeB.y + Math.cos(hipAngleB - kneeBendB) * legLen2
      };

      const shoulder = { x: neck.x, y: neck.y + 4 * s };
      const armSwingA = strideOpp * 0.38;
      const elbowA = {
        x: shoulder.x + Math.sin(armSwingA) * 15 * s * ent.dir,
        y: shoulder.y + Math.cos(armSwingA) * 15 * s
      };
      const wristA = {
        x: elbowA.x + Math.sin(armSwingA + 0.3) * 14 * s * ent.dir,
        y: elbowA.y + Math.cos(armSwingA + 0.3) * 14 * s
      };

      const armSwingB = stride * 0.38;
      const elbowB = {
        x: shoulder.x + Math.sin(armSwingB) * 15 * s * ent.dir,
        y: shoulder.y + Math.cos(armSwingB) * 15 * s
      };
      const wristB = {
        x: elbowB.x + Math.sin(armSwingB + 0.3) * 14 * s * ent.dir,
        y: elbowB.y + Math.cos(armSwingB + 0.3) * 14 * s
      };

      const xs = [head.x - 10 * s, ankleA.x, ankleB.x, wristA.x, wristB.x, head.x + 10 * s];
      const minX = Math.min(...xs) - 7 * s;
      const maxX = Math.max(...xs) + 7 * s;
      const minY = head.y - 12 * s;
      const maxY = Math.max(ankleA.y, ankleB.y) + 4 * s;

      return {
        joints: { head, neck, shoulder, hip, kneeA, ankleA, kneeB, ankleB, elbowA, wristA, elbowB, wristB },
        box: { x: minX, y: minY, w: maxX - minX, h: maxY - minY }
      };
    }

    function computeCarGeometry(ent) {
      const w = 166;
      const h = 60;
      return {
        box: { x: ent.x - w / 2, y: ent.y - h, w, h },
        wheels: [
          { x: ent.x - 49, y: ent.y - 8, r: 14 },
          { x: ent.x + 51, y: ent.y - 8, r: 14 }
        ]
      };
    }

    function computeDogGeometry(ent) {
      const g = ent.phase;
      const bob = Math.sin(g * 2) * 0.9;
      const cx = ent.x;
      const cy = ent.y - 20 + bob;
      const fLeg1 = Math.sin(g) * 7;
      const fLeg2 = Math.sin(g + Math.PI) * 7;
      const bLeg1 = Math.sin(g + 0.5) * 7;
      const bLeg2 = Math.sin(g + Math.PI + 0.5) * 7;
      const tailWag = Math.sin(g * 1.8) * 3;

      return {
        cx,
        cy,
        tailWag,
        legs: { fLeg1, fLeg2, bLeg1, bLeg2 },
        box: { x: cx - 31, y: cy - 22, w: 66, h: 40 }
      };
    }

    function updateEntities(dt) {
      frameCount += dt;
      if (inferWarmupFrames > 0) inferWarmupFrames = Math.max(0, inferWarmupFrames - dt);

      entities.forEach(ent => {
        ent.x += ent.vx * dt;
        ent.phase += Math.abs(ent.vx) * 0.11 * dt;

        const pad = ent.cls === 'car' ? 105 : 45;
        let wrapped = false;
        if (ent.vx > 0 && ent.x > W + pad) {
          ent.x = -pad;
          wrapped = true;
        } else if (ent.vx < 0 && ent.x < -pad) {
          ent.x = W + pad;
          wrapped = true;
        }

        if (wrapped) {
          ent.trail = [];
          ent.trackId = nextTrackId++;
        }

        const geo = getEntityBox(ent);
        const center = { x: geo.x + geo.w / 2, y: geo.y + geo.h / 2 };
        ent.trail.push(center);
        if (ent.trail.length > 55) ent.trail.shift();
      });
    }

    function getEntityBox(ent) {
      if (ent.cls === 'person') return computePersonGeometry(ent).box;
      if (ent.cls === 'car') return computeCarGeometry(ent).box;
      return computeDogGeometry(ent).box;
    }

    // --- Offscreen Caches for Zero-Lag 60 FPS Rendering ---
    function createBackgroundCache(edgeOnly) {
      const off = document.createElement('canvas');
      off.width = W;
      off.height = H;
      const bctx = off.getContext('2d');

      if (edgeOnly) {
        bctx.fillStyle = '#090d14';
        bctx.fillRect(0, 0, W, H);
      } else {
        const sky = bctx.createLinearGradient(0, 0, 0, ROAD_TOP);
        sky.addColorStop(0, '#141c2b');
        sky.addColorStop(0.65, '#222f43');
        sky.addColorStop(1, '#2d3a4f');
        bctx.fillStyle = sky;
        bctx.fillRect(0, 0, W, ROAD_TOP);
      }

      const buildings = [
        [10, 118, 78], [94, 88, 66], [166, 134, 88], [260, 96, 72],
        [338, 122, 92], [436, 82, 76], [518, 116, 88], [612, 94, 72],
        [690, 128, 84], [780, 84, 78], [864, 112, 88]
      ];
      buildings.forEach(([bx, by, bw]) => {
        if (edgeOnly) {
          bctx.strokeStyle = 'rgba(203, 213, 225, 0.25)';
          bctx.lineWidth = 1;
          bctx.strokeRect(bx, by, bw, ROAD_TOP - 24 - by);
        } else {
          bctx.fillStyle = '#182131';
          bctx.fillRect(bx, by, bw, ROAD_TOP - 24 - by);
          bctx.strokeStyle = 'rgba(15, 23, 42, 0.6)';
          bctx.strokeRect(bx, by, bw, ROAD_TOP - 24 - by);
          for (let wy = by + 12; wy < ROAD_TOP - 38; wy += 18) {
            for (let wx = bx + 10; wx < bx + bw - 12; wx += 16) {
              if ((wx + wy) % 32 === 0) {
                bctx.fillStyle = 'rgba(253, 230, 138, 0.13)';
                bctx.fillRect(wx, wy, 6, 8);
              }
            }
          }
        }
      });

      [62, 312, 668, 848].forEach(tx => {
        if (edgeOnly) {
          bctx.strokeStyle = 'rgba(203, 213, 225, 0.32)';
          bctx.beginPath();
          bctx.arc(tx, ROAD_TOP - 54, 20, 0, Math.PI * 2);
          bctx.stroke();
        } else {
          bctx.fillStyle = '#2a221b';
          bctx.fillRect(tx - 3, ROAD_TOP - 46, 6, 26);
          bctx.fillStyle = '#1d3027';
          bctx.beginPath();
          bctx.arc(tx, ROAD_TOP - 54, 21, 0, Math.PI * 2);
          bctx.arc(tx - 12, ROAD_TOP - 46, 14, 0, Math.PI * 2);
          bctx.arc(tx + 12, ROAD_TOP - 46, 14, 0, Math.PI * 2);
          bctx.fill();
        }
      });

      if (edgeOnly) {
        bctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
        bctx.beginPath();
        bctx.moveTo(0, ROAD_TOP - 24);
        bctx.lineTo(W, ROAD_TOP - 24);
        bctx.moveTo(0, ROAD_TOP);
        bctx.lineTo(W, ROAD_TOP);
        bctx.stroke();
      } else {
        bctx.fillStyle = '#384152';
        bctx.fillRect(0, ROAD_TOP - 24, W, 24);
        bctx.fillStyle = '#4b5563';
        bctx.fillRect(0, ROAD_TOP - 4, W, 5);
        bctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
        bctx.lineWidth = 1;
        for (let sx = 0; sx < W; sx += 64) {
          bctx.beginPath();
          bctx.moveTo(sx, ROAD_TOP - 24);
          bctx.lineTo(sx - 8, ROAD_TOP - 4);
          bctx.stroke();
        }
      }

      [180, 480, 790].forEach(lx => {
        if (edgeOnly) {
          bctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
          bctx.beginPath();
          bctx.moveTo(lx, ROAD_TOP - 20);
          bctx.lineTo(lx, 125);
          bctx.lineTo(lx + 22, 125);
          bctx.stroke();
        } else {
          bctx.strokeStyle = '#475569';
          bctx.lineWidth = 3;
          bctx.beginPath();
          bctx.moveTo(lx, ROAD_TOP - 20);
          bctx.lineTo(lx, 125);
          bctx.lineTo(lx + 24, 125);
          bctx.stroke();
          bctx.lineWidth = 1;

          const glow = bctx.createRadialGradient(lx + 24, 130, 2, lx + 24, 175, 115);
          glow.addColorStop(0, 'rgba(255, 224, 168, 0.20)');
          glow.addColorStop(1, 'rgba(255, 224, 168, 0)');
          bctx.fillStyle = glow;
          bctx.beginPath();
          bctx.moveTo(lx + 24, 125);
          bctx.lineTo(lx - 45, ROAD_TOP);
          bctx.lineTo(lx + 95, ROAD_TOP);
          bctx.closePath();
          bctx.fill();

          bctx.fillStyle = '#fde68a';
          bctx.beginPath();
          bctx.arc(lx + 24, 127, 3.2, 0, Math.PI * 2);
          bctx.fill();
        }
      });

      if (!edgeOnly) {
        const roadGrad = bctx.createLinearGradient(0, ROAD_TOP, 0, H);
        roadGrad.addColorStop(0, '#1e2430');
        roadGrad.addColorStop(1, '#131720');
        bctx.fillStyle = roadGrad;
        bctx.fillRect(0, ROAD_TOP + 1, W, H - ROAD_TOP);

        asphaltSpecks.forEach(s => {
          bctx.fillStyle = `rgba(255, 255, 255, ${s.a})`;
          bctx.fillRect(s.x, s.y, 1.5, 1.5);
        });
      }

      for (let i = 0; i < 4; i++) {
        const cy = ROAD_TOP + 18 + i * 26;
        if (edgeOnly) {
          bctx.strokeStyle = 'rgba(226, 232, 240, 0.68)';
          bctx.strokeRect(430, cy, 88, 13);
        } else {
          bctx.fillStyle = 'rgba(226, 232, 240, 0.34)';
          bctx.fillRect(430, cy, 88, 13);
        }
      }

      bctx.save();
      bctx.setLineDash([32, 24]);
      bctx.lineWidth = 3;
      bctx.strokeStyle = edgeOnly ? 'rgba(226, 232, 240, 0.55)' : 'rgba(234, 179, 8, 0.55)';
      bctx.beginPath();
      bctx.moveTo(0, 325);
      bctx.lineTo(W, 325);
      bctx.stroke();
      bctx.restore();

      // Subtle camera vignette baked into cache
      const vig = bctx.createRadialGradient(W / 2, H / 2, W * 0.34, W / 2, H / 2, W * 0.65);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(0,0,0,0.26)');
      bctx.fillStyle = vig;
      bctx.fillRect(0, 0, W, H);

      return off;
    }

    function createCarSprite(edgeOnly) {
      const cw = 330;
      const ch = 84;
      const off = document.createElement('canvas');
      off.width = cw;
      off.height = ch;
      const cctx = off.getContext('2d');
      const x = 10;
      const y = 10;
      const bodyW = 166;

      if (!edgeOnly) {
        cctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        cctx.beginPath();
        cctx.ellipse(x + bodyW / 2, y + 61, 78, 8.5, 0, 0, Math.PI * 2);
        cctx.fill();

        const beam = cctx.createLinearGradient(x + bodyW, y + 36, x + bodyW + 145, y + 36);
        beam.addColorStop(0, 'rgba(255, 244, 204, 0.20)');
        beam.addColorStop(1, 'rgba(255, 244, 204, 0)');
        cctx.fillStyle = beam;
        cctx.beginPath();
        cctx.moveTo(x + bodyW - 4, y + 32);
        cctx.lineTo(x + bodyW + 145, y + 14);
        cctx.lineTo(x + bodyW + 145, y + 62);
        cctx.lineTo(x + bodyW - 4, y + 40);
        cctx.closePath();
        cctx.fill();
      }

      // Detailed sedan body
      cctx.beginPath();
      cctx.moveTo(x + 6, y + 48);
      cctx.lineTo(x + 3, y + 32);
      cctx.lineTo(x + 11, y + 24);
      cctx.lineTo(x + 34, y + 22);
      cctx.lineTo(x + 54, y + 6);
      cctx.lineTo(x + 110, y + 6);
      cctx.lineTo(x + 136, y + 22);
      cctx.lineTo(x + 159, y + 27);
      cctx.lineTo(x + 164, y + 37);
      cctx.lineTo(x + 161, y + 48);
      cctx.closePath();

      if (edgeOnly) {
        cctx.strokeStyle = '#e2e8f0';
        cctx.lineWidth = 1.6;
        cctx.stroke();
      } else {
        const bodyGrad = cctx.createLinearGradient(x, y, x, y + 52);
        bodyGrad.addColorStop(0, '#78879b');
        bodyGrad.addColorStop(0.45, '#475569');
        bodyGrad.addColorStop(1, '#1e293b');
        cctx.fillStyle = bodyGrad;
        cctx.fill();
        cctx.strokeStyle = '#334155';
        cctx.lineWidth = 1;
        cctx.stroke();

        // Lower trim & door seam
        cctx.fillStyle = '#0f172a';
        cctx.fillRect(x + 12, y + 45, 144, 3);
        cctx.strokeStyle = 'rgba(15, 23, 42, 0.45)';
        cctx.beginPath();
        cctx.moveTo(x + 84, y + 22);
        cctx.lineTo(x + 84, y + 45);
        cctx.stroke();
        cctx.fillStyle = '#cbd5e1';
        cctx.fillRect(x + 70, y + 28, 7, 2);
      }

      // Cabin glass & B-pillar
      cctx.beginPath();
      cctx.moveTo(x + 40, y + 22);
      cctx.lineTo(x + 57, y + 10);
      cctx.lineTo(x + 106, y + 10);
      cctx.lineTo(x + 129, y + 22);
      cctx.closePath();
      if (edgeOnly) {
        cctx.strokeStyle = '#cbd5e1';
        cctx.lineWidth = 1.2;
        cctx.stroke();
      } else {
        const glassGrad = cctx.createLinearGradient(x, y + 10, x, y + 22);
        glassGrad.addColorStop(0, '#1e293b');
        glassGrad.addColorStop(1, '#090f1c');
        cctx.fillStyle = glassGrad;
        cctx.fill();
        cctx.fillStyle = '#334155';
        cctx.fillRect(x + 82, y + 10, 4, 12);
        // Subtle window sheen
        cctx.fillStyle = 'rgba(255,255,255,0.08)';
        cctx.beginPath();
        cctx.moveTo(x + 59, y + 11);
        cctx.lineTo(x + 72, y + 11);
        cctx.lineTo(x + 64, y + 21);
        cctx.lineTo(x + 51, y + 21);
        cctx.closePath();
        cctx.fill();
      }

      if (!edgeOnly) {
        cctx.fillStyle = '#fef9c3';
        cctx.fillRect(x + bodyW - 7, y + 30, 5, 6);
        cctx.fillStyle = '#dc2626';
        cctx.fillRect(x + 3, y + 30, 4, 7);
      }

      // Wheel housings
      [x + 34, x + 134].forEach(wx => {
        cctx.beginPath();
        cctx.arc(wx, y + 52, 14, 0, Math.PI * 2);
        if (edgeOnly) {
          cctx.strokeStyle = '#e2e8f0';
          cctx.lineWidth = 1.5;
          cctx.stroke();
        } else {
          cctx.fillStyle = '#090d16';
          cctx.fill();
          cctx.strokeStyle = '#334155';
          cctx.lineWidth = 2;
          cctx.stroke();
          cctx.fillStyle = '#94a3b8';
          cctx.beginPath();
          cctx.arc(wx, y + 52, 7, 0, Math.PI * 2);
          cctx.fill();
        }
      });

      return off;
    }

    const bgNormalCache = createBackgroundCache(false);
    const bgEdgeCache = createBackgroundCache(true);
    const carNormalSprite = createCarSprite(false);
    const carEdgeSprite = createCarSprite(true);

    function drawBackground(edgeOnly) {
      ctx.drawImage(edgeOnly ? bgEdgeCache : bgNormalCache, 0, 0);
    }

    function drawCameraHud() {
      ctx.save();
      ctx.fillStyle = 'rgba(10, 15, 25, 0.65)';
      ctx.fillRect(10, 10, 278, 22);
      ctx.font = '500 11px "Fira Code", monospace';
      ctx.fillStyle = '#e2e8f0';
      const sec = String(Math.floor(frameCount / 60) % 60).padStart(2, '0');
      const min = String(26 + (Math.floor(frameCount / 3600) % 30)).padStart(2, '0');
      ctx.fillText(`CAM-04 | 1080p 60fps | 23:${min}:${sec}`, 18, 25);
      ctx.restore();
    }

    function drawPerson(ent, edgeOnly, dimmed) {
      const { joints: j } = computePersonGeometry(ent);
      const s = ent.scale;
      ctx.save();
      if (dimmed) ctx.globalAlpha = 0.52;

      // Ground contact shadow
      if (!edgeOnly) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.beginPath();
        ctx.ellipse(ent.x, ent.y + 3, 15 * s, 4 * s, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Back leg + shoe
      ctx.lineCap = 'round';
      ctx.lineWidth = edgeOnly ? 1.5 : 8 * s;
      ctx.strokeStyle = edgeOnly ? '#cbd5e1' : '#0f172a';
      ctx.beginPath();
      ctx.moveTo(j.hip.x, j.hip.y);
      ctx.lineTo(j.kneeB.x, j.kneeB.y);
      ctx.lineTo(j.ankleB.x, j.ankleB.y);
      ctx.stroke();

      if (!edgeOnly) {
        ctx.fillStyle = '#111827';
        ctx.fillRect(j.ankleB.x - 4 * s, j.ankleB.y - 2 * s, 9 * s, 4 * s);
      }

      // Back arm
      ctx.lineWidth = edgeOnly ? 1.4 : 6.5 * s;
      ctx.strokeStyle = edgeOnly ? '#94a3b8' : ent.coatColor;
      ctx.beginPath();
      ctx.moveTo(j.shoulder.x, j.shoulder.y);
      ctx.lineTo(j.elbowB.x, j.elbowB.y);
      ctx.lineTo(j.wristB.x, j.wristB.y);
      ctx.stroke();

      // Torso / Jacket silhouette
      if (edgeOnly) {
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(j.hip.x - 7 * s, j.neck.y + 1, 14 * s, 34 * s);
      } else {
        ctx.fillStyle = ent.coatColor;
        roundedRectPath(j.hip.x - 8 * s, j.neck.y + 1, 16 * s, 35 * s, 5 * s);
        ctx.fill();
      }

      // Front leg + shoe
      ctx.strokeStyle = edgeOnly ? '#f8fafc' : ent.pantsColor;
      ctx.lineWidth = edgeOnly ? 1.5 : 8.5 * s;
      ctx.beginPath();
      ctx.moveTo(j.hip.x, j.hip.y);
      ctx.lineTo(j.kneeA.x, j.kneeA.y);
      ctx.lineTo(j.ankleA.x, j.ankleA.y);
      ctx.stroke();

      if (!edgeOnly) {
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(j.ankleA.x - 4 * s, j.ankleA.y - 2 * s, 9 * s, 4 * s);
      }

      // Front arm + hand
      ctx.strokeStyle = edgeOnly ? '#e2e8f0' : ent.coatColor;
      ctx.lineWidth = edgeOnly ? 1.4 : 6.5 * s;
      ctx.beginPath();
      ctx.moveTo(j.shoulder.x, j.shoulder.y);
      ctx.lineTo(j.elbowA.x, j.elbowA.y);
      ctx.lineTo(j.wristA.x, j.wristA.y);
      ctx.stroke();

      if (!edgeOnly) {
        ctx.fillStyle = ent.skinColor;
        ctx.beginPath();
        ctx.arc(j.wristA.x, j.wristA.y, 2.8 * s, 0, Math.PI * 2);
        ctx.fill();
      }

      // Head & hair
      ctx.beginPath();
      ctx.arc(j.head.x, j.head.y, 8.5 * s, 0, Math.PI * 2);
      if (edgeOnly) {
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      } else {
        ctx.fillStyle = ent.skinColor;
        ctx.fill();
        ctx.fillStyle = ent.hairColor;
        ctx.beginPath();
        ctx.arc(j.head.x - ent.dir * 1.5 * s, j.head.y - 2 * s, 8.2 * s, Math.PI * 0.95, Math.PI * 2.05);
        ctx.fill();
      }

      ctx.restore();
    }

    function drawCar(ent, edgeOnly, dimmed) {
      const { box, wheels } = computeCarGeometry(ent);
      ctx.save();
      if (dimmed) ctx.globalAlpha = 0.52;

      ctx.drawImage(edgeOnly ? carEdgeSprite : carNormalSprite, box.x - 10, box.y - 10);

      // Rotating wheel spokes only
      const rot = ent.phase * 1.4;
      ctx.strokeStyle = edgeOnly ? '#94a3b8' : '#1e293b';
      ctx.lineWidth = 1.4;
      wheels.forEach(w => {
        for (let i = 0; i < 4; i++) {
          const a = rot + (i * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(w.x - Math.cos(a) * 6, w.y - Math.sin(a) * 6);
          ctx.lineTo(w.x + Math.cos(a) * 6, w.y + Math.sin(a) * 6);
          ctx.stroke();
        }
      });

      ctx.restore();
    }

    function drawDog(ent, edgeOnly, dimmed) {
      const d = computeDogGeometry(ent);
      ctx.save();
      if (dimmed) ctx.globalAlpha = 0.52;

      if (!edgeOnly) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(d.cx, ent.y + 2, 22, 4, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      const bodyCol = edgeOnly ? '#e2e8f0' : '#9a6b3e';
      const darkCol = edgeOnly ? '#cbd5e1' : '#6b4726';

      // Legs
      ctx.lineWidth = edgeOnly ? 1.5 : 3.8;
      ctx.lineCap = 'round';
      ctx.strokeStyle = darkCol;
      [
        [d.cx - 14, d.cy + 4, d.cx - 14 + d.legs.bLeg1, d.cy + 19],
        [d.cx - 9, d.cy + 4, d.cx - 9 + d.legs.bLeg2, d.cy + 19],
        [d.cx + 11, d.cy + 4, d.cx + 11 + d.legs.fLeg1, d.cy + 19],
        [d.cx + 16, d.cy + 4, d.cx + 16 + d.legs.fLeg2, d.cy + 19]
      ].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });

      // Tail
      ctx.strokeStyle = bodyCol;
      ctx.lineWidth = edgeOnly ? 1.5 : 3.2;
      ctx.beginPath();
      ctx.moveTo(d.cx - 18, d.cy - 2);
      ctx.quadraticCurveTo(d.cx - 26, d.cy - 9 + d.tailWag, d.cx - 28, d.cy - 13 + d.tailWag);
      ctx.stroke();

      // Body
      roundedRectPath(d.cx - 19, d.cy - 8, 37, 15, 7);
      if (edgeOnly) {
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      } else {
        ctx.fillStyle = '#b07b47';
        ctx.fill();
      }

      // Head + snout + ear
      ctx.beginPath();
      ctx.arc(d.cx + 21, d.cy - 10, 7.5, 0, Math.PI * 2);
      if (edgeOnly) {
        ctx.stroke();
      } else {
        ctx.fillStyle = '#bd8750';
        ctx.fill();
      }

      if (!edgeOnly) {
        ctx.fillStyle = '#a87442';
        ctx.fillRect(d.cx + 25, d.cy - 11, 8, 5);
        ctx.fillStyle = '#6b4726';
        ctx.beginPath();
        ctx.ellipse(d.cx + 18, d.cy - 10, 3, 5.5, 0.25, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function roundedRectPath(x, y, w, h, r) {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + w - radius, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
      ctx.lineTo(x + w, y + h - radius);
      ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      ctx.lineTo(x + radius, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
    }

    function drawBoundingBox(box, label, color, dashed) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      if (dashed) ctx.setLineDash([6, 4]);
      ctx.strokeRect(box.x, box.y, box.w, box.h);
      ctx.setLineDash([]);

      // Clean OpenCV / YOLO label tab
      ctx.font = '600 11px "Fira Code", monospace';
      const textW = ctx.measureText(label).width;
      const tagW = textW + 10;
      const tagH = 18;
      const tagY = Math.max(4, box.y - tagH);

      ctx.fillStyle = color;
      ctx.fillRect(box.x - 1, tagY, tagW, tagH);

      ctx.fillStyle = '#ffffff';
      ctx.fillText(label, box.x + 4, tagY + 13);
      ctx.restore();
    }

    function drawDetectionOverlays() {
      if (inferWarmupFrames > 8) {
        if (hudCounts) hudCounts.textContent = 'Running DNN forward pass...';
        return;
      }

      let visibleCount = 0;

      // Road ROI detection
      if (0.99 >= confThreshold) {
        drawBoundingBox(
          { x: 16, y: ROAD_TOP + 4, w: W - 32, h: ROAD_BOTTOM - ROAD_TOP - 6 },
          'road 0.99',
          '#8b5cf6',
          true
        );
        visibleCount++;
      }

      entities.forEach(ent => {
        const box = getEntityBox(ent);
        const jitter = Math.sin(frameCount * 0.04 + ent.phase) * 0.01;
        const conf = Math.min(0.99, Math.max(0.5, ent.baseConf + jitter));

        if (conf < confThreshold) return;

        drawBoundingBox(box, `${ent.cls} ${conf.toFixed(2)}`, ent.color, false);
        visibleCount++;
      });

      if (hudCounts) hudCounts.textContent = `Detections: ${visibleCount}`;
    }

    function drawTrackingOverlays() {
      let trackedCount = 0;

      entities.forEach(ent => {
        if (ent.baseConf < confThreshold) return;
        trackedCount++;
        const box = getEntityBox(ent);
        const cx = box.x + box.w / 2;
        const cy = box.y + box.h / 2;

        // Motion trajectory trail
        if (ent.trail.length > 1) {
          ctx.save();
          for (let i = 1; i < ent.trail.length; i++) {
            const alpha = (i / ent.trail.length) * 0.7;
            ctx.strokeStyle = ent.color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(ent.trail[i - 1].x, ent.trail[i - 1].y);
            ctx.lineTo(ent.trail[i].x, ent.trail[i].y);
            ctx.stroke();
          }
          ctx.restore();
        }

        // Subtle Kalman velocity vector & centroid
        const predX = cx + ent.vx * 18;
        ctx.save();
        ctx.strokeStyle = ent.color;
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(predX, cy);
        ctx.stroke();

        ctx.fillStyle = ent.color;
        ctx.beginPath();
        ctx.arc(cx, cy, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const idStr = String(ent.trackId).padStart(2, '0');
        drawBoundingBox(box, `ID #${idStr} | ${ent.cls}`, ent.color, false);
      });

      if (hudCounts) hudCounts.textContent = `Active Track IDs: ${trackedCount}`;
    }

    function drawEdgeLaneOverlays() {
      ctx.save();
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2.5;

      // Hough road boundary lines
      ctx.beginPath();
      ctx.moveTo(16, ROAD_TOP + 4);
      ctx.lineTo(W - 16, ROAD_TOP + 4);
      ctx.moveTo(16, ROAD_BOTTOM - 2);
      ctx.lineTo(W - 16, ROAD_BOTTOM - 2);
      ctx.stroke();

      ctx.strokeStyle = '#eab308';
      ctx.beginPath();
      ctx.moveTo(16, 325);
      ctx.lineTo(W - 16, 325);
      ctx.stroke();

      ctx.font = '600 11px "Fira Code", monospace';
      ctx.fillStyle = '#22c55e';
      ctx.fillText('HOUGH_LANE_TOP', 24, ROAD_TOP + 20);
      ctx.fillStyle = '#eab308';
      ctx.fillText('LANE_DIVIDER', 24, 318);
      ctx.fillStyle = '#22c55e';
      ctx.fillText('HOUGH_LANE_BOTTOM', 24, ROAD_BOTTOM - 10);
      ctx.restore();

      if (hudCounts) hudCounts.textContent = 'Edges: Canny + 3 Hough Lanes';
    }

    function drawPoseOverlays() {
      let skeletons = 0;
      entities.forEach(ent => {
        if (ent.cls === 'person') {
          skeletons++;
          const { joints: j } = computePersonGeometry(ent);
          const pairs = [
            [j.head, j.neck],
            [j.neck, j.hip],
            [j.shoulder, j.elbowA], [j.elbowA, j.wristA],
            [j.shoulder, j.elbowB], [j.elbowB, j.wristB],
            [j.hip, j.kneeA], [j.kneeA, j.ankleA],
            [j.hip, j.kneeB], [j.kneeB, j.ankleB]
          ];

          ctx.save();
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2;
          pairs.forEach(([a, b]) => {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          });

          Object.values(j).forEach(pt => {
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 2.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 0.8;
            ctx.stroke();
          });

          const angleDeg = Math.round(152 + Math.sin(ent.phase) * 18);
          ctx.font = '600 10px "Fira Code", monospace';
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(`${ent.key} | knee ${angleDeg}\u00b0`, j.head.x - 40, j.head.y - 16);
          ctx.restore();
        } else if (ent.cls === 'dog') {
          skeletons++;
          const d = computeDogGeometry(ent);
          const pts = [
            { x: d.cx - 18, y: d.cy - 2 },
            { x: d.cx, y: d.cy - 2 },
            { x: d.cx + 15, y: d.cy - 2 },
            { x: d.cx + 21, y: d.cy - 10 },
            { x: d.cx - 14 + d.legs.bLeg1, y: d.cy + 18 },
            { x: d.cx + 16 + d.legs.fLeg2, y: d.cy + 18 }
          ];
          ctx.save();
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          ctx.lineTo(pts[1].x, pts[1].y);
          ctx.lineTo(pts[2].x, pts[2].y);
          ctx.lineTo(pts[3].x, pts[3].y);
          ctx.moveTo(pts[0].x, pts[0].y);
          ctx.lineTo(pts[4].x, pts[4].y);
          ctx.moveTo(pts[2].x, pts[2].y);
          ctx.lineTo(pts[5].x, pts[5].y);
          ctx.stroke();
          pts.forEach(p => {
            ctx.fillStyle = '#fef3c7';
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
        }
      });

      if (hudCounts) hudCounts.textContent = `Skeletons Tracked: ${skeletons}`;
    }

    function drawSegmentationOverlays() {
      ctx.save();
      ctx.fillStyle = 'rgba(139, 92, 246, 0.24)';
      ctx.strokeStyle = '#8b5cf6';
      ctx.lineWidth = 1.8;
      ctx.fillRect(0, ROAD_TOP + 1, W, ROAD_BOTTOM - ROAD_TOP);
      ctx.strokeRect(1, ROAD_TOP + 1, W - 2, ROAD_BOTTOM - ROAD_TOP);

      ctx.font = '600 11px "Fira Code", monospace';
      ctx.fillStyle = '#ddd6fe';
      ctx.fillText('[mask: road | 42.1% px]', 18, ROAD_BOTTOM - 12);

      entities.forEach(ent => {
        const box = getEntityBox(ent);
        ctx.fillStyle = ent.cls === 'car'
          ? 'rgba(34, 197, 94, 0.30)'
          : ent.cls === 'dog'
            ? 'rgba(245, 158, 11, 0.34)'
            : 'rgba(14, 165, 233, 0.32)';
        ctx.strokeStyle = ent.color;
        ctx.lineWidth = 1.8;
        roundedRectPath(box.x + 2, box.y + 2, box.w - 4, box.h - 4, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.fillText(`[mask: ${ent.cls}]`, box.x, Math.max(14, box.y - 6));
      });
      ctx.restore();

      if (hudCounts) hudCounts.textContent = 'Masks: road, person, car, dog';
    }

    function drawFeatureOverlays() {
      let kpCount = 0;
      entities.forEach(ent => {
        const box = getEntityBox(ent);
        if (ent.cls === 'person') {
          const { joints: j } = computePersonGeometry(ent);
          const s = ent.scale;
          const faceBox = {
            x: j.head.x - 11 * s,
            y: j.head.y - 11 * s,
            w: 22 * s,
            h: 22 * s
          };
          drawBoundingBox(faceBox, 'face 0.94', '#0ea5e9', false);

          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(j.head.x + ent.dir * 3 * s, j.head.y - 3 * s, 2, 2);
          ctx.fillRect(j.head.x - ent.dir * 2 * s, j.head.y - 3 * s, 2, 2);
          kpCount += 4;
        }

        // Authentic OpenCV ORB green keypoints
        const offsets = [
          [0.18, 0.22], [0.82, 0.25], [0.25, 0.78], [0.76, 0.80], [0.5, 0.46]
        ];
        offsets.forEach(([ox, oy]) => {
          const px = box.x + box.w * ox;
          const py = box.y + box.h * oy;
          ctx.save();
          ctx.strokeStyle = '#22c55e';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          kpCount++;
        });
      });

      if (hudCounts) hudCounts.textContent = `ORB Keypoints: ${kpCount} | Face ROIs: 2`;
    }

    function renderFrame() {
      const edgeOnly = activeMode === 'edges';
      const dimmed = activeMode === 'pose';

      drawBackground(edgeOnly);

      // Draw entities sorted back-to-front
      entities
        .slice()
        .sort((a, b) => a.y - b.y)
        .forEach(ent => {
          if (ent.cls === 'person') drawPerson(ent, edgeOnly, dimmed);
          else if (ent.cls === 'car') drawCar(ent, edgeOnly, dimmed);
          else drawDog(ent, edgeOnly, dimmed);
        });

      // Mode-specific vision overlay
      if (activeMode === 'detection') drawDetectionOverlays();
      else if (activeMode === 'tracking') drawTrackingOverlays();
      else if (activeMode === 'edges') drawEdgeLaneOverlays();
      else if (activeMode === 'pose') drawPoseOverlays();
      else if (activeMode === 'segmentation') drawSegmentationOverlays();
      else if (activeMode === 'features') drawFeatureOverlays();

      drawCameraHud();
    }

    function loop(ts) {
      if (!isOpen || !isPlaying) return;
      const dt = lastTs ? Math.min((ts - lastTs) / 16.6667, 2.5) : 1;
      lastTs = ts;
      updateEntities(dt);
      renderFrame();
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (rafId) cancelAnimationFrame(rafId);
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  })();

  // --- 15. Interactive Data Annotation & Segmentation Studio ---
  (function initDataAnnotationLab() {
    const openBtn = document.getElementById('open-annotation-lab-btn');
    const closeBtn = document.getElementById('close-anno-lab-btn');
    const modal = document.getElementById('annotation-lab-modal');
    const panel = document.getElementById('annotation-lab-panel');
    const canvas = document.getElementById('anno-demo-canvas');
    if (!openBtn || !modal || !panel || !canvas) return;

    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const ROAD_TOP = 246;
    const ROAD_BOTTOM = 366;

    const modeBtns = document.querySelectorAll('.anno-mode-btn');
    const classBtns = document.querySelectorAll('.anno-class-btn');
    const fmtBtns = document.querySelectorAll('.anno-fmt-btn');
    const hudStatus = document.getElementById('anno-hud-status');
    const autoTraceBtn = document.getElementById('anno-autotrace-btn');
    const clearBtn = document.getElementById('anno-clear-btn');
    const copyBtn = document.getElementById('anno-copy-btn');
    const infoTitle = document.getElementById('anno-info-title');
    const infoDesc = document.getElementById('anno-info-desc');
    const metricsRow = document.getElementById('anno-metrics-row');
    const exportCode = document.getElementById('anno-export-code');

    const CLASS_META = {
      person: { id: 0, color: '#38bdf8', fill: 'rgba(56, 189, 248, 0.34)' },
      car:    { id: 1, color: '#22c55e', fill: 'rgba(34, 197, 94, 0.34)' },
      dog:    { id: 2, color: '#f59e0b', fill: 'rgba(245, 158, 11, 0.36)' },
      road:   { id: 3, color: '#a855f7', fill: 'rgba(168, 85, 247, 0.24)' }
    };

    // Ground-truth labeled objects on the static street frame
    const GT_OBJECTS = [
      {
        id: 1,
        label: 'person #1',
        cls: 'person',
        instanceColor: '#0ea5e9',
        instanceFill: 'rgba(14, 165, 233, 0.36)',
        bbox: { x: 162, y: 152, w: 46, h: 98 },
        poly: [
          [185, 152], [194, 156], [195, 168], [202, 184], [206, 206],
          [198, 214], [200, 248], [189, 248], [185, 218], [178, 248],
          [167, 248], [172, 208], [164, 196], [171, 174], [176, 156]
        ],
        keypoints: [
          [185, 162, 'head'], [185, 174, 'neck'], [176, 179, 'l_shldr'], [195, 179, 'r_shldr'],
          [169, 196, 'l_hand'], [202, 198, 'r_hand'], [185, 205, 'hip'],
          [179, 226, 'l_knee'], [193, 226, 'r_knee'], [174, 246, 'l_ankle'], [195, 246, 'r_ankle']
        ]
      },
      {
        id: 2,
        label: 'dog #1',
        cls: 'dog',
        instanceColor: '#f59e0b',
        instanceFill: 'rgba(245, 158, 11, 0.38)',
        bbox: { x: 228, y: 214, w: 66, h: 42 },
        poly: [
          [232, 232], [242, 227], [268, 227], [278, 215], [292, 219],
          [293, 227], [283, 234], [282, 254], [274, 254], [273, 241],
          [249, 241], [246, 254], [238, 254], [239, 240], [229, 237]
        ],
        keypoints: [
          [288, 222, 'nose'], [279, 219, 'ear'], [268, 231, 'chest'],
          [245, 232, 'hip'], [278, 252, 'f_paw'], [242, 252, 'b_paw']
        ]
      },
      {
        id: 3,
        label: 'car #1',
        cls: 'car',
        instanceColor: '#22c55e',
        instanceFill: 'rgba(34, 197, 94, 0.34)',
        bbox: { x: 386, y: 254, w: 196, h: 72 },
        poly: [
          [390, 314], [388, 294], [398, 283], [428, 280], [452, 257],
          [518, 257], [549, 280], [576, 286], [582, 299], [579, 314],
          [562, 314], [552, 325], [536, 325], [527, 314], [443, 314],
          [434, 325], [418, 325], [409, 314]
        ],
        keypoints: [
          [452, 257, 'roof_rear'], [518, 257, 'roof_front'], [579, 296, 'headlight'],
          [390, 296, 'taillight'], [426, 316, 'wheel_rear'], [544, 316, 'wheel_front']
        ]
      },
      {
        id: 4,
        label: 'person #2',
        cls: 'person',
        instanceColor: '#ec4899',
        instanceFill: 'rgba(236, 72, 153, 0.36)',
        bbox: { x: 716, y: 158, w: 46, h: 96 },
        poly: [
          [738, 158], [748, 162], [749, 174], [757, 190], [760, 212],
          [750, 218], [753, 252], [742, 252], [738, 222], [730, 252],
          [719, 252], [724, 212], [718, 198], [726, 178], [731, 162]
        ],
        keypoints: [
          [738, 168, 'head'], [738, 180, 'neck'], [729, 184, 'l_shldr'], [748, 184, 'r_shldr'],
          [721, 201, 'l_hand'], [756, 202, 'r_hand'], [738, 210, 'hip'],
          [732, 231, 'l_knee'], [745, 231, 'r_knee'], [726, 250, 'l_ankle'], [747, 250, 'r_ankle']
        ]
      }
    ];

    const ANNO_MODES = {
      bbox: {
        title: '2D Bounding Box Annotation (Axis-Aligned Rectangles)',
        desc: 'Encloses each object inside a tight rectangle [x_min, y_min, width, height]. Fast to label at scale for YOLO & Faster R-CNN detectors, though rectangular corners include surrounding background pixels.',
        hint: 'Drag on canvas to draw a Bounding Box & score IoU',
        metrics: [
          ['Fit', 'Coarse Rectangle', 'text-amber-300'],
          ['Bg Pixels Inside', '~31%', 'text-rose-300'],
          ['Try', 'Click & drag on scene', 'text-cyan-300']
        ]
      },
      polygon: {
        title: 'Polygon Segmentation (Contour-Exact Masks)',
        desc: 'Traces multi-vertex polygons tightly around object silhouettes so models learn exact boundaries with near-zero background noise. Essential for Mask R-CNN, robotics, and medical/autonomous perception.',
        hint: 'Click vertices to trace a polygon (double-click to close)',
        metrics: [
          ['Fit', 'Pixel-Exact Contour', 'text-emerald-300'],
          ['Bg Pixels Inside', '< 2%', 'text-emerald-300'],
          ['Try', 'Click points or Auto-Demo', 'text-cyan-300']
        ]
      },
      compare: {
        title: 'Bounding Box vs. Segmentation (Side-by-Side Comparison)',
        desc: 'Drag the split curtain left and right to compare both approaches directly: Bounding Boxes (left) capture empty background in corners, whereas Segmentation Masks (right) isolate only true object pixels.',
        hint: 'Drag the split divider left/right to compare Box vs Mask',
        metrics: [
          ['Left (BBox)', '~69% Object / ~31% Bg', 'text-amber-300'],
          ['Right (Mask)', '~98.5% Object Pixels', 'text-emerald-300'],
          ['Try', 'Slide divider across object', 'text-cyan-300']
        ]
      },
      instance: {
        title: 'Instance Segmentation (Per-Object Pixel Masks & IDs)',
        desc: 'Separates every individual object with its own pixel-accurate mask and unique instance ID (person #1, person #2, car #1, dog #1) rather than merging same-class objects together.',
        hint: 'Click a class above (all, person, car, dog) to filter masks',
        metrics: [
          ['Granularity', 'Unique ID per object', 'text-purple-300'],
          ['Fit', 'Pixel-Exact Silhouette', 'text-emerald-300'],
          ['Model', 'Mask R-CNN / YOLOv8-Seg', 'text-cyan-300']
        ]
      }
    };

    let isOpen = false;
    let activeMode = 'bbox';
    let activeClass = 'all';
    let activeFmt = 'yolo';
    let splitX = W * 0.52;
    let isDraggingSplit = false;

    let customBoxes = [];
    let customPolys = [];
    let draftBox = null;
    let draftPoly = [];
    let hoverPos = null;
    let hoveredGt = null;
    let autoAnimTimer = null;
    let autoTraceTargetIdx = -1;
    let autoTraceCount = 0;

    function getDrawClass() {
      return activeClass === 'all' ? 'person' : activeClass;
    }

    function getVisibleGtObjects() {
      return activeClass === 'all'
        ? GT_OBJECTS
        : GT_OBJECTS.filter(o => o.cls === activeClass);
    }

    // Pre-render high-detail static street scene once onto offscreen canvas
    function createAnnoSceneCache() {
      const off = document.createElement('canvas');
      off.width = W;
      off.height = H;
      const b = off.getContext('2d');

      const sky = b.createLinearGradient(0, 0, 0, ROAD_TOP);
      sky.addColorStop(0, '#141c2b');
      sky.addColorStop(0.7, '#222f43');
      sky.addColorStop(1, '#2f3d52');
      b.fillStyle = sky;
      b.fillRect(0, 0, W, ROAD_TOP);

      // Urban skyline
      const buildings = [
        [15, 102, 82], [104, 74, 70], [182, 118, 92], [282, 82, 74],
        [364, 108, 94], [466, 70, 78], [552, 104, 88], [648, 80, 74],
        [730, 114, 86], [824, 74, 80], [910, 98, 50]
      ];
      buildings.forEach(([bx, by, bw]) => {
        b.fillStyle = '#182131';
        b.fillRect(bx, by, bw, ROAD_TOP - 24 - by);
        b.strokeStyle = 'rgba(15, 23, 42, 0.6)';
        b.strokeRect(bx, by, bw, ROAD_TOP - 24 - by);
        for (let wy = by + 12; wy < ROAD_TOP - 36; wy += 18) {
          for (let wx = bx + 10; wx < bx + bw - 12; wx += 16) {
            if ((wx + wy) % 32 === 0) {
              b.fillStyle = 'rgba(253, 230, 138, 0.14)';
              b.fillRect(wx, wy, 6, 8);
            }
          }
        }
      });

      // Trees
      [75, 336, 675, 862].forEach(tx => {
        b.fillStyle = '#2a221b';
        b.fillRect(tx - 3, ROAD_TOP - 46, 6, 24);
        b.fillStyle = '#1f3329';
        b.beginPath();
        b.arc(tx, ROAD_TOP - 52, 20, 0, Math.PI * 2);
        b.arc(tx - 11, ROAD_TOP - 44, 13, 0, Math.PI * 2);
        b.arc(tx + 11, ROAD_TOP - 44, 13, 0, Math.PI * 2);
        b.fill();
      });

      // Sidewalk & curb
      b.fillStyle = '#384152';
      b.fillRect(0, ROAD_TOP - 24, W, 24);
      b.fillStyle = '#4b5563';
      b.fillRect(0, ROAD_TOP - 4, W, 5);

      // Road
      const roadGrad = b.createLinearGradient(0, ROAD_TOP, 0, H);
      roadGrad.addColorStop(0, '#1e2430');
      roadGrad.addColorStop(1, '#131720');
      b.fillStyle = roadGrad;
      b.fillRect(0, ROAD_TOP + 1, W, H - ROAD_TOP);

      // Crosswalk & lane divider
      for (let i = 0; i < 4; i++) {
        b.fillStyle = 'rgba(226, 232, 240, 0.34)';
        b.fillRect(670, ROAD_TOP + 16 + i * 24, 92, 12);
      }
      b.save();
      b.setLineDash([30, 22]);
      b.lineWidth = 3;
      b.strokeStyle = 'rgba(234, 179, 8, 0.55)';
      b.beginPath();
      b.moveTo(0, 308);
      b.lineTo(W, 308);
      b.stroke();
      b.restore();

      // Draw static pedestrians
      const drawStaticPerson = (cx, footY, coat, pants, dir) => {
        b.fillStyle = 'rgba(0,0,0,0.35)';
        b.beginPath();
        b.ellipse(cx, footY + 2, 16, 4, 0, 0, Math.PI * 2);
        b.fill();

        b.lineCap = 'round';
        b.lineWidth = 8.5;
        b.strokeStyle = pants;
        b.beginPath();
        b.moveTo(cx - 2, footY - 40); b.lineTo(cx - 8 * dir, footY - 19); b.lineTo(cx - 11 * dir, footY);
        b.moveTo(cx + 2, footY - 40); b.lineTo(cx + 7 * dir, footY - 19); b.lineTo(cx + 10 * dir, footY);
        b.stroke();

        b.fillStyle = coat;
        b.beginPath();
        b.roundRect ? b.roundRect(cx - 9, footY - 73, 18, 36, 5) : b.rect(cx - 9, footY - 73, 18, 36);
        b.fill();

        b.lineWidth = 6.5;
        b.strokeStyle = coat;
        b.beginPath();
        b.moveTo(cx - 7, footY - 68); b.lineTo(cx - 14, footY - 48);
        b.moveTo(cx + 7, footY - 68); b.lineTo(cx + 15, footY - 48);
        b.stroke();

        b.fillStyle = '#d6a887';
        b.beginPath();
        b.arc(cx, footY - 82, 8.5, 0, Math.PI * 2);
        b.fill();
        b.fillStyle = '#1e1b18';
        b.beginPath();
        b.arc(cx - dir, footY - 84, 8.2, Math.PI * 0.95, Math.PI * 2.05);
        b.fill();
      };

      drawStaticPerson(185, 248, '#334155', '#1e293b', 1);
      drawStaticPerson(738, 252, '#475569', '#0f172a', -1);

      // Draw static dog
      b.fillStyle = 'rgba(0,0,0,0.3)';
      b.beginPath();
      b.ellipse(260, 255, 24, 4, 0, 0, Math.PI * 2);
      b.fill();
      b.strokeStyle = '#6b4726';
      b.lineWidth = 4;
      b.lineCap = 'round';
      b.beginPath();
      b.moveTo(243, 238); b.lineTo(241, 254);
      b.moveTo(248, 238); b.lineTo(247, 254);
      b.moveTo(274, 238); b.lineTo(276, 254);
      b.moveTo(279, 238); b.lineTo(281, 254);
      b.stroke();
      b.fillStyle = '#b07b47';
      b.fillRect(239, 226, 38, 15);
      b.beginPath();
      b.arc(282, 224, 8, 0, Math.PI * 2);
      b.fill();
      b.fillRect(286, 223, 8, 5);
      b.fillStyle = '#6b4726';
      b.beginPath();
      b.ellipse(279, 224, 3, 5.5, 0.2, 0, Math.PI * 2);
      b.fill();

      // Draw static sedan car
      const cx = 386;
      const cy = 250;
      b.fillStyle = 'rgba(0,0,0,0.45)';
      b.beginPath();
      b.ellipse(cx + 98, cy + 72, 92, 9, 0, 0, Math.PI * 2);
      b.fill();

      b.beginPath();
      b.moveTo(cx + 4, cy + 64); b.lineTo(cx + 2, cy + 44); b.lineTo(cx + 12, cy + 33);
      b.lineTo(cx + 42, cy + 30); b.lineTo(cx + 66, cy + 7); b.lineTo(cx + 132, cy + 7);
      b.lineTo(cx + 163, cy + 30); b.lineTo(cx + 190, cy + 36); b.lineTo(cx + 196, cy + 49);
      b.lineTo(cx + 193, cy + 64);
      b.closePath();
      const cg = b.createLinearGradient(cx, cy, cx, cy + 64);
      cg.addColorStop(0, '#78879b');
      cg.addColorStop(0.5, '#475569');
      cg.addColorStop(1, '#1e293b');
      b.fillStyle = cg;
      b.fill();
      b.strokeStyle = '#334155';
      b.stroke();

      // Car windows
      b.beginPath();
      b.moveTo(cx + 49, cy + 30); b.lineTo(cx + 70, cy + 12); b.lineTo(cx + 128, cy + 12); b.lineTo(cx + 154, cy + 30);
      b.closePath();
      b.fillStyle = '#0f172a';
      b.fill();
      b.fillStyle = '#334155';
      b.fillRect(cx + 100, cy + 12, 4, 18);

      // Car wheels
      [cx + 40, cx + 158].forEach(wx => {
        b.fillStyle = '#090d16';
        b.beginPath();
        b.arc(wx, cy + 65, 16, 0, Math.PI * 2);
        b.fill();
        b.fillStyle = '#94a3b8';
        b.beginPath();
        b.arc(wx, cy + 65, 8, 0, Math.PI * 2);
        b.fill();
      });

      return off;
    }

    const annoSceneCache = createAnnoSceneCache();

    function computeIoU(a, b) {
      const x1 = Math.max(a.x, b.x);
      const y1 = Math.max(a.y, b.y);
      const x2 = Math.min(a.x + a.w, b.x + b.w);
      const y2 = Math.min(a.y + a.h, b.y + b.h);
      const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
      const union = a.w * a.h + b.w * b.h - inter;
      return union > 0 ? inter / union : 0;
    }

    function drawBox(box, label, color, dashed, fillAlpha) {
      ctx.save();
      if (fillAlpha) {
        ctx.fillStyle = fillAlpha;
        ctx.fillRect(box.x, box.y, box.w, box.h);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      if (dashed) ctx.setLineDash([6, 4]);
      ctx.strokeRect(box.x, box.y, box.w, box.h);
      ctx.setLineDash([]);

      // Corner resize handles
      const corners = [
        [box.x, box.y], [box.x + box.w, box.y],
        [box.x, box.y + box.h], [box.x + box.w, box.y + box.h]
      ];
      ctx.fillStyle = '#ffffff';
      corners.forEach(([cx, cy]) => {
        ctx.fillRect(cx - 2.5, cy - 2.5, 5, 5);
        ctx.strokeRect(cx - 2.5, cy - 2.5, 5, 5);
      });

      if (label) {
        ctx.font = '600 11px "Fira Code", monospace';
        const tw = ctx.measureText(label).width;
        const ty = Math.max(4, box.y - 19);
        ctx.fillStyle = color;
        ctx.fillRect(box.x - 1, ty, tw + 10, 18);
        ctx.fillStyle = '#030712';
        ctx.fillText(label, box.x + 4, ty + 13);
      }
      ctx.restore();
    }

    function drawPolygon(pts, label, strokeColor, fillColor, showVertices) {
      if (pts.length < 2) return;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      if (fillColor) {
        ctx.fillStyle = fillColor;
        ctx.fill();
      }
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2;
      ctx.stroke();

      if (showVertices) {
        pts.forEach(([vx, vy], idx) => {
          ctx.fillStyle = idx === 0 ? '#ffffff' : strokeColor;
          ctx.beginPath();
          ctx.arc(vx, vy, 3.2, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (label) {
        ctx.font = '600 11px "Fira Code", monospace';
        const lx = pts[0][0];
        const ly = Math.max(16, pts[0][1] - 8);
        const tw = ctx.measureText(label).width;
        ctx.fillStyle = strokeColor;
        ctx.fillRect(lx - 2, ly - 13, tw + 8, 16);
        ctx.fillStyle = '#030712';
        ctx.fillText(label, lx + 2, ly - 1);
      }
      ctx.restore();
    }

    function renderAnnoCanvas() {
      ctx.drawImage(annoSceneCache, 0, 0);
      const visibleGt = getVisibleGtObjects();
      const visibleCustomBoxes = activeClass === 'all' ? customBoxes : customBoxes.filter(c => c.cls === activeClass);
      const visibleCustomPolys = activeClass === 'all' ? customPolys : customPolys.filter(c => c.cls === activeClass);
      const drawCls = getDrawClass();

      if (activeMode === 'bbox') {
        visibleGt.forEach(obj => {
          const meta = CLASS_META[obj.cls];
          const isHover = hoveredGt && hoveredGt.id === obj.id;
          drawBox(
            obj.bbox,
            isHover ? `${obj.cls} [${obj.bbox.x},${obj.bbox.y},${obj.bbox.w},${obj.bbox.h}]` : obj.cls,
            meta.color,
            false,
            isHover ? 'rgba(255,255,255,0.08)' : null
          );
        });
        visibleCustomBoxes.forEach(cb => {
          const meta = CLASS_META[cb.cls];
          drawBox(cb.box, `${cb.cls} (IoU ${cb.iou.toFixed(2)})`, meta.color, false, meta.fill);
        });
        if (draftBox) {
          const meta = CLASS_META[drawCls];
          drawBox(draftBox, `${drawCls} ${Math.round(draftBox.w)}x${Math.round(draftBox.h)}`, meta.color, true, 'rgba(255,255,255,0.08)');
        }
      } else if (activeMode === 'polygon') {
        visibleGt.forEach(obj => {
          const meta = CLASS_META[obj.cls];
          if (autoTraceCount > 0 && obj.id === autoTraceTargetIdx) {
            const partial = obj.poly.slice(0, autoTraceCount);
            ctx.save();
            ctx.strokeStyle = meta.color;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            partial.forEach(([vx, vy], i) => (i === 0 ? ctx.moveTo(vx, vy) : ctx.lineTo(vx, vy)));
            ctx.stroke();
            partial.forEach(([vx, vy], i) => {
              ctx.fillStyle = '#ffffff';
              ctx.beginPath();
              ctx.arc(vx, vy, 3.5, 0, Math.PI * 2);
              ctx.fill();
              if (i === partial.length - 1) {
                ctx.font = '600 10px "Fira Code", monospace';
                ctx.fillStyle = meta.color;
                ctx.fillText(`v${i} (${vx},${vy})`, vx + 6, vy - 6);
              }
            });
            ctx.restore();
          } else {
            drawPolygon(obj.poly, `${obj.cls} (${obj.poly.length} pts)`, meta.color, meta.fill, true);
          }
        });

        visibleCustomPolys.forEach(cp => {
          const meta = CLASS_META[cp.cls];
          drawPolygon(cp.pts, `${cp.cls} (custom)`, meta.color, meta.fill, true);
        });

        if (draftPoly.length > 0) {
          const meta = CLASS_META[drawCls];
          ctx.save();
          ctx.strokeStyle = meta.color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          draftPoly.forEach(([vx, vy], i) => (i === 0 ? ctx.moveTo(vx, vy) : ctx.lineTo(vx, vy)));
          if (hoverPos) ctx.lineTo(hoverPos.x, hoverPos.y);
          ctx.stroke();
          draftPoly.forEach(([vx, vy], i) => {
            ctx.fillStyle = i === 0 ? '#ffffff' : meta.color;
            ctx.beginPath();
            ctx.arc(vx, vy, i === 0 ? 5 : 3.5, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
        }
      } else if (activeMode === 'compare') {
        // Left side: Bounding Box (with shaded background waste)
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, splitX, H);
        ctx.clip();
        visibleGt.forEach(obj => {
          const meta = CLASS_META[obj.cls];
          drawBox(obj.bbox, `${obj.cls} [BBox]`, meta.color, false, 'rgba(244, 63, 94, 0.14)');
        });
        ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
        ctx.fillRect(14, 12, 235, 24);
        ctx.font = '600 11px "Fira Code", monospace';
        ctx.fillStyle = '#fbbf24';
        ctx.fillText('BOUNDING BOX (~31% bg noise)', 22, 28);
        ctx.restore();

        // Right side: Tight Pixel Segmentation
        ctx.save();
        ctx.beginPath();
        ctx.rect(splitX, 0, W - splitX, H);
        ctx.clip();
        if (activeClass === 'all') {
          ctx.fillStyle = CLASS_META.road.fill;
          ctx.fillRect(0, ROAD_TOP, W, ROAD_BOTTOM - ROAD_TOP);
        }
        visibleGt.forEach(obj => {
          const meta = CLASS_META[obj.cls];
          drawPolygon(obj.poly, `${obj.cls} [Mask]`, meta.color, meta.fill, false);
        });
        ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
        ctx.fillRect(W - 265, 12, 250, 24);
        ctx.font = '600 11px "Fira Code", monospace';
        ctx.fillStyle = '#34d399';
        ctx.fillText('SEGMENTATION (~98.5% tight)', W - 255, 28);
        ctx.restore();

        // Split Divider Handle
        ctx.save();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(splitX, 0);
        ctx.lineTo(splitX, H);
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(splitX, H / 2, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#38bdf8';
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 11px "Fira Code", monospace';
        ctx.fillText('◀▶', splitX - 10, H / 2 + 4);
        ctx.restore();
      } else if (activeMode === 'instance') {
        if (activeClass === 'all') {
          ctx.save();
          ctx.fillStyle = CLASS_META.road.fill;
          ctx.fillRect(0, ROAD_TOP, W, ROAD_BOTTOM - ROAD_TOP);
          ctx.font = '600 11px "Fira Code", monospace';
          ctx.fillStyle = '#d8b4fe';
          ctx.fillText('background: road', 18, ROAD_BOTTOM - 10);
          ctx.restore();
        }

        visibleGt.forEach(obj => {
          drawPolygon(obj.poly, obj.label, obj.instanceColor, obj.instanceFill, false);
        });
      }
    }

    function updateAnnoInfoAndExport() {
      const cfg = ANNO_MODES[activeMode];
      if (cfg) {
        if (infoTitle) infoTitle.textContent = cfg.title;
        if (infoDesc) infoDesc.textContent = cfg.desc;
        if (hudStatus) hudStatus.textContent = cfg.hint;
        if (metricsRow) {
          metricsRow.innerHTML = cfg.metrics.map(([k, v, cls]) =>
            `<span class="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300">${k}: <span class="${cls}">${v}</span></span>`
          ).join('');
        }
      }

      // Live Dataset Export Code filtered by selected class
      const visibleGt = getVisibleGtObjects();
      const visibleCustom = activeClass === 'all' ? customBoxes : customBoxes.filter(c => c.cls === activeClass);
      const allBoxes = [
        ...visibleGt.map(o => ({ cls: o.cls, box: o.bbox, poly: o.poly })),
        ...visibleCustom.map(c => ({ cls: c.cls, box: c.box, poly: [[c.box.x, c.box.y], [c.box.x + c.box.w, c.box.y], [c.box.x + c.box.w, c.box.y + c.box.h], [c.box.x, c.box.y + c.box.h]] }))
      ];

      if (!exportCode || allBoxes.length === 0) return;
      if (activeFmt === 'yolo') {
        const lines = allBoxes.map(item => {
          const cid = CLASS_META[item.cls].id;
          if (activeMode === 'polygon' || activeMode === 'instance' || activeMode === 'compare') {
            const normPts = item.poly.slice(0, 5).map(([x, y]) => `${(x / W).toFixed(3)} ${(y / H).toFixed(3)}`).join(' ');
            return `${cid} ${normPts} ... # ${item.cls}`;
          }
          const cx = ((item.box.x + item.box.w / 2) / W).toFixed(4);
          const cy = ((item.box.y + item.box.h / 2) / H).toFixed(4);
          const nw = (item.box.w / W).toFixed(4);
          const nh = (item.box.h / H).toFixed(4);
          return `${cid} ${cx} ${cy} ${nw} ${nh}  # ${item.cls}`;
        });
        exportCode.textContent = lines.join('\n');
      } else if (activeFmt === 'coco') {
        const sample = allBoxes.find(b => b.cls === 'car') || allBoxes[0];
        const obj = {
          image_id: 104,
          category: sample.cls,
          bbox: [Math.round(sample.box.x), Math.round(sample.box.y), Math.round(sample.box.w), Math.round(sample.box.h)],
          segmentation: [sample.poly.slice(0, 6).flat().map(Math.round)],
          iscrowd: 0
        };
        exportCode.textContent = JSON.stringify(obj, null, 2);
      } else {
        const sample = allBoxes.find(b => b.cls === 'car') || allBoxes[0];
        exportCode.textContent = `<object>\n  <name>${sample.cls}</name>\n  <bndbox>\n    <xmin>${Math.round(sample.box.x)}</xmin><ymin>${Math.round(sample.box.y)}</ymin>\n    <xmax>${Math.round(sample.box.x + sample.box.w)}</xmax><ymax>${Math.round(sample.box.y + sample.box.h)}</ymax>\n  </bndbox>\n</object>`;
      }
    }

    function getCanvasCoords(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: Math.max(0, Math.min(W, (clientX - rect.left) * (W / rect.width))),
        y: Math.max(0, Math.min(H, (clientY - rect.top) * (H / rect.height)))
      };
    }

    function stopAutoDemo() {
      if (autoAnimTimer) {
        clearInterval(autoAnimTimer);
        autoAnimTimer = null;
      }
      autoTraceTargetIdx = -1;
      autoTraceCount = 0;
    }

    function openAnnoLab() {
      isOpen = true;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      panel.classList.add('cv-lab-open');
      document.body.classList.add('modal-open');
      openBtn.setAttribute('aria-expanded', 'true');
      updateAnnoInfoAndExport();
      renderAnnoCanvas();
    }

    function closeAnnoLab() {
      isOpen = false;
      stopAutoDemo();
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      panel.classList.remove('cv-lab-open');
      document.body.classList.remove('modal-open');
      openBtn.setAttribute('aria-expanded', 'false');
    }

    openBtn.addEventListener('click', openAnnoLab);
    closeBtn?.addEventListener('click', closeAnnoLab);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAnnoLab();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) closeAnnoLab();
    });

    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        stopAutoDemo();
        modeBtns.forEach(b => {
          b.classList.remove('active', 'border-purple-400', 'bg-purple-950/30', 'text-white');
          b.classList.add('border-slate-800', 'bg-slate-900/60', 'text-slate-300');
        });
        btn.classList.remove('border-slate-800', 'bg-slate-900/60', 'text-slate-300');
        btn.classList.add('active', 'text-white');
        activeMode = btn.getAttribute('data-anno-mode') || 'bbox';
        draftBox = null;
        draftPoly = [];
        updateAnnoInfoAndExport();
        renderAnnoCanvas();
      });
    });

    classBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        stopAutoDemo();
        classBtns.forEach(b => {
          b.classList.remove('active', 'border-purple-400', 'bg-purple-500/20', 'text-purple-300', 'border-sky-400', 'bg-sky-500/20', 'text-sky-300');
          b.classList.add('border-slate-700', 'bg-slate-800/80', 'text-slate-300');
        });
        const chosen = btn.getAttribute('data-anno-class') || 'all';
        btn.classList.remove('border-slate-700', 'bg-slate-800/80', 'text-slate-300');
        if (chosen === 'all') {
          btn.classList.add('active', 'border-purple-400', 'bg-purple-500/20', 'text-purple-300');
        } else {
          btn.classList.add('active', 'border-sky-400', 'bg-sky-500/20', 'text-sky-300');
        }
        activeClass = chosen;
        draftBox = null;
        draftPoly = [];
        updateAnnoInfoAndExport();
        renderAnnoCanvas();
      });
    });

    fmtBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        fmtBtns.forEach(b => {
          b.classList.remove('active', 'bg-purple-500/20', 'text-purple-300', 'border-purple-500/40');
          b.classList.add('bg-slate-900', 'text-slate-400', 'border-slate-800');
        });
        btn.classList.remove('bg-slate-900', 'text-slate-400', 'border-slate-800');
        btn.classList.add('active', 'bg-purple-500/20', 'text-purple-300', 'border-purple-500/40');
        activeFmt = btn.getAttribute('data-anno-fmt') || 'yolo';
        updateAnnoInfoAndExport();
      });
    });

    clearBtn?.addEventListener('click', () => {
      stopAutoDemo();
      customBoxes = [];
      customPolys = [];
      draftBox = null;
      draftPoly = [];
      updateAnnoInfoAndExport();
      renderAnnoCanvas();
    });

    autoTraceBtn?.addEventListener('click', () => {
      stopAutoDemo();
      const targetObj = activeClass === 'all'
        ? GT_OBJECTS[2]
        : (getVisibleGtObjects()[0] || GT_OBJECTS[2]);

      if (activeMode === 'compare') {
        let dir = 1;
        splitX = 120;
        autoAnimTimer = setInterval(() => {
          splitX += dir * 10;
          if (splitX >= W - 100) dir = -1;
          if (splitX <= 120 && dir === -1) stopAutoDemo();
          renderAnnoCanvas();
        }, 20);
      } else if (activeMode === 'polygon') {
        autoTraceTargetIdx = targetObj.id;
        autoTraceCount = 1;
        autoAnimTimer = setInterval(() => {
          autoTraceCount++;
          if (autoTraceCount > targetObj.poly.length) {
            stopAutoDemo();
            if (hudStatus) hudStatus.textContent = `Polygon mask closed around ${targetObj.label} (${targetObj.poly.length} vertices)`;
          }
          renderAnnoCanvas();
        }, 90);
      } else {
        const target = targetObj.bbox;
        let step = 0;
        autoAnimTimer = setInterval(() => {
          step += 0.1;
          if (step >= 1) {
            draftBox = null;
            customBoxes.push({ cls: targetObj.cls, box: { ...target }, iou: 1.0 });
            stopAutoDemo();
            updateAnnoInfoAndExport();
            if (hudStatus) hudStatus.textContent = `Auto-labeled ${targetObj.label} | IoU: 1.00`;
          } else {
            draftBox = { x: target.x, y: target.y, w: target.w * step, h: target.h * step };
          }
          renderAnnoCanvas();
        }, 25);
      }
    });

    copyBtn?.addEventListener('click', () => {
      if (!exportCode) return;
      navigator.clipboard?.writeText(exportCode.textContent || '').then(() => {
        showToast('Annotation snippet copied!');
      }).catch(() => {});
    });

    // Interactive Mouse Drawing & Split Curtain
    let dragStart = null;
    canvas.addEventListener('mousedown', (e) => {
      stopAutoDemo();
      const pt = getCanvasCoords(e);
      if (activeMode === 'compare') {
        isDraggingSplit = true;
        splitX = Math.max(40, Math.min(W - 40, pt.x));
        renderAnnoCanvas();
      } else if (activeMode === 'bbox') {
        dragStart = pt;
        draftBox = { x: pt.x, y: pt.y, w: 0, h: 0 };
      } else if (activeMode === 'polygon') {
        const drawCls = getDrawClass();
        if (draftPoly.length >= 3) {
          const [fx, fy] = draftPoly[0];
          if (Math.hypot(pt.x - fx, pt.y - fy) < 14) {
            customPolys.push({ cls: drawCls, pts: [...draftPoly] });
            draftPoly = [];
            if (hudStatus) hudStatus.textContent = `Closed custom ${drawCls} polygon mask!`;
            updateAnnoInfoAndExport();
            renderAnnoCanvas();
            return;
          }
        }
        draftPoly.push([Math.round(pt.x), Math.round(pt.y)]);
        renderAnnoCanvas();
      }
    });

    canvas.addEventListener('dblclick', () => {
      if (activeMode === 'polygon' && draftPoly.length >= 3) {
        const drawCls = getDrawClass();
        customPolys.push({ cls: drawCls, pts: [...draftPoly] });
        draftPoly = [];
        if (hudStatus) hudStatus.textContent = `Closed custom ${drawCls} polygon mask!`;
        updateAnnoInfoAndExport();
        renderAnnoCanvas();
      }
    });

    canvas.addEventListener('mousemove', (e) => {
      const pt = getCanvasCoords(e);
      hoverPos = pt;

      if (activeMode === 'compare' && isDraggingSplit) {
        splitX = Math.max(40, Math.min(W - 40, pt.x));
        renderAnnoCanvas();
        return;
      }

      if (activeMode === 'bbox' && dragStart) {
        draftBox = {
          x: Math.min(dragStart.x, pt.x),
          y: Math.min(dragStart.y, pt.y),
          w: Math.abs(pt.x - dragStart.x),
          h: Math.abs(pt.y - dragStart.y)
        };
        renderAnnoCanvas();
        return;
      }

      if (activeMode === 'polygon' && draftPoly.length > 0) {
        renderAnnoCanvas();
        return;
      }

      if (activeMode === 'bbox') {
        hoveredGt = getVisibleGtObjects().find(o =>
          pt.x >= o.bbox.x && pt.x <= o.bbox.x + o.bbox.w &&
          pt.y >= o.bbox.y && pt.y <= o.bbox.y + o.bbox.h
        ) || null;
        renderAnnoCanvas();
      }
    });

    window.addEventListener('mouseup', () => {
      if (isDraggingSplit) isDraggingSplit = false;
      if (activeMode === 'bbox' && dragStart && draftBox) {
        if (draftBox.w > 12 && draftBox.h > 12) {
          const drawCls = getDrawClass();
          let bestIoU = 0;
          let bestLabel = drawCls;
          getVisibleGtObjects().forEach(gt => {
            const iou = computeIoU(draftBox, gt.bbox);
            if (iou > bestIoU) {
              bestIoU = iou;
              bestLabel = gt.label;
            }
          });
          customBoxes.push({ cls: drawCls, box: { ...draftBox }, iou: bestIoU });
          if (hudStatus) {
            hudStatus.textContent = bestIoU > 0.1
              ? `Labeled ${drawCls} | IoU vs ${bestLabel}: ${bestIoU.toFixed(2)}`
              : `Added custom ${drawCls} bounding box`;
          }
          updateAnnoInfoAndExport();
        }
        draftBox = null;
        dragStart = null;
        renderAnnoCanvas();
      }
    });
  })();
});
