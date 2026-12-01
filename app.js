/* ==========================================================================
   Nextara Managements — Interactive Scripts
   ========================================================================== */

(function () {
  "use strict";

  const BUSINESS_PHONE = "918103634782";
  const BUSINESS_EMAIL = "vishaluraiya224@gmail.com";
  const SUPABASE_URL = "https://oonvfzhbnvwyshbizzfp.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_N75nT1RbQLMjlILS2VIx2A_Y6Tnbg9b";

  const supabaseClient =
    window.supabase && typeof window.supabase.createClient === "function"
      ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
      : null;

  // 1. Header Scroll State & Footer Year
  const siteHeader = document.getElementById("siteHeader");
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  window.addEventListener(
    "scroll",
    () => {
      if (!siteHeader) return;
      siteHeader.classList.toggle("scrolled", window.scrollY > 10);
    },
    { passive: true }
  );

  // 2. Mobile / Tablet Navigation Drawer
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const drawerClose = document.getElementById("drawerClose");

  function openDrawer() {
    if (!mobileDrawer || !mobileBackdrop || !mobileMenuBtn) return;
    mobileDrawer.classList.add("open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    mobileBackdrop.hidden = false;
    mobileMenuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!mobileDrawer || !mobileBackdrop || !mobileMenuBtn) return;
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    mobileBackdrop.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", openDrawer);
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (mobileBackdrop) mobileBackdrop.addEventListener("click", closeDrawer);

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  // 3. Hero Video Sound Toggle
  const heroVideo = document.getElementById("heroPreviewVideo");
  const heroSoundToggle = document.getElementById("heroSoundToggle");
  if (heroVideo && heroSoundToggle) {
    heroSoundToggle.addEventListener("click", () => {
      heroVideo.muted = !heroVideo.muted;
      heroSoundToggle.textContent = heroVideo.muted ? "Unmute" : "Mute";
    });
  }

  // 4. Interactive Services Spotlight
  const SERVICES_DATA = {
    smm: {
      tag: "01 / Social Media Marketing",
      title: "Consistent Brand Authority That Turns Followers Into Walk-Ins & Inquiries",
      desc: "We manage your complete Instagram and Facebook presence — from monthly content calendars and graphic carousels to caption copywriting, local hashtag strategy, and active DM/comment management.",
      bullets: [
        "12–20 custom posts & reels planned every month",
        "Profile optimization & highlight architecture",
        "Weekly analytics & competitor tracking in Guna & MP",
        "Consistent brand voice without any robotic templates"
      ],
      ctaText: "Inquire for Social Media",
      ctaService: "Social Media Marketing",
      note: "Monthly retainers starting with 7-day onboarding",
      stats: [
        { label: "Typical Reach Lift", val: "+280%", sub: "Within first 60 days" },
        { label: "Content Cadence", val: "4–5 / wk", sub: "Reels, carousels & stories" },
        { label: "Reporting", val: "Bi-Weekly", sub: "Clear lead & engagement breakdown" }
      ]
    },
    meta: {
      tag: "02 / Meta Ads",
      title: "High-ROAS Facebook & Instagram Campaigns Built for Real Leads",
      desc: "Stop boosting posts blindly. We structure full-funnel Meta Ad campaigns with tested creative hooks, local Guna or pan-India audience targeting, pixel tracking, and daily optimization.",
      bullets: [
        "Lead generation, WhatsApp click & conversion campaigns",
        "Geo-targeted ads for Guna & Madhya Pradesh businesses",
        "A/B testing of hooks, headlines, and audiences",
        "Retargeting funnels to capture warm prospects"
      ],
      ctaText: "Inquire for Meta Ads",
      ctaService: "Meta Ads",
      note: "Campaigns go live within 5 business days",
      stats: [
        { label: "Average ROAS", val: "4.2x", sub: "Across active ad accounts" },
        { label: "Lead Delivery", val: "Instant", sub: "Direct to WhatsApp & CRM" },
        { label: "Optimization", val: "Daily", sub: "Bid & creative monitoring" }
      ]
    },
    web: {
      tag: "03 / Web Development",
      title: "Fast, Mobile-First Websites & Landing Pages That Convert Visitors",
      desc: "Your website is your 24/7 salesperson. We design and code custom responsive websites that load fast on mobile networks, look sharp on tablets and desktops, and turn clicks into WhatsApp or form inquiries.",
      bullets: [
        "Mobile, tablet & desktop responsive architecture",
        "Conversion-focused layout with WhatsApp & call CTAs",
        "Clean on-page SEO & Google Business alignment",
        "Custom landing pages for Meta Ad campaigns"
      ],
      ctaText: "Inquire for a Website",
      ctaService: "Web Development",
      note: "Typical launch timeline: 7 to 14 days",
      stats: [
        { label: "Mobile Score", val: "95+", sub: "Speed & responsiveness focus" },
        { label: "Turnaround", val: "7–14 Days", sub: "Design, build & launch" },
        { label: "Device Support", val: "100%", sub: "Mobile, tablet & desktop" }
      ]
    },
    reels: {
      tag: "04 / Reels & Ad Shoots",
      title: "On-Location Reels & Commercial Ad Shoots in Guna, MP",
      desc: "Great ads start with great visuals. Our team plans the script, shoots on-location at your business, and delivers crisp, color-graded vertical reels built to stop the scroll in the first 3 seconds.",
      bullets: [
        "Pre-shoot scripting, hook planning & shot lists",
        "On-location filming in Guna & nearby cities",
        "Dynamic editing, captions, sound design & color grade",
        "Both organic reels and paid ad variations delivered"
      ],
      ctaText: "Book a Reel Shoot",
      ctaService: "Reels & Ad Shoots",
      note: "Flexible single-day or monthly shoot packages",
      stats: [
        { label: "Hook Window", val: "First 3s", sub: "Engineered for retention" },
        { label: "Deliverables", val: "4–12 Reels", sub: "Per shoot batch" },
        { label: "Format", val: "9:16 + 16:9", sub: "Ready for IG, FB & YT" }
      ]
    }
  };

  const serviceTabs = document.querySelectorAll(".service-tab");
  const serviceSpotlight = document.getElementById("serviceSpotlight");

  function renderServiceSpotlight(key) {
    const data = SERVICES_DATA[key];
    if (!data || !serviceSpotlight) return;

    serviceTabs.forEach((tab) => {
      const isActive = tab.dataset.service === key;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    const bulletsHtml = data.bullets.map((b) => `<li>${b}</li>`).join("");
    const statsHtml = data.stats
      .map(
        (s) => `
      <div class="s-stat">
        <span class="s-stat-label">${s.label}</span>
        <strong class="s-stat-val">${s.val}</strong>
        <span class="s-stat-sub">${s.sub}</span>
      </div>`
      )
      .join("");

    serviceSpotlight.innerHTML = `
      <div class="spotlight-copy">
        <span class="spotlight-tag">${data.tag}</span>
        <h3>${data.title}</h3>
        <p>${data.desc}</p>
        <ul class="check-list">${bulletsHtml}</ul>
        <div class="spotlight-actions">
          <button type="button" class="btn btn-primary inquiry-trigger" data-open-inquiry="${data.ctaService}">
            ${data.ctaText}
          </button>
          <span class="turnaround-note">${data.note}</span>
        </div>
      </div>
      <div class="spotlight-metrics-card">${statsHtml}</div>
    `;
  }

  serviceTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      renderServiceSpotlight(tab.dataset.service);
    });
  });

  document.querySelectorAll(".service-card[data-select-service]").forEach((card) => {
    card.addEventListener("click", () => {
      const key = card.dataset.selectService;
      renderServiceSpotlight(key);
      serviceSpotlight?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  // 5. Reels Inline Play/Pause & Fullscreen Video Lightbox
  document.querySelectorAll(".reel-card").forEach((card) => {
    const video = card.querySelector(".reel-video");
    const playBtn = card.querySelector(".play-toggle");
    if (!video || !playBtn) return;

    playBtn.addEventListener("click", () => {
      if (video.paused) {
        // Pause other inline reels first
        document.querySelectorAll(".reel-video").forEach((v) => {
          if (v !== video && !v.paused) {
            v.pause();
            const otherBtn = v.closest(".reel-card")?.querySelector(".play-toggle");
            if (otherBtn) otherBtn.textContent = "Play";
          }
        });
        video.muted = false;
        video.play();
        playBtn.textContent = "Pause";
      } else {
        video.pause();
        playBtn.textContent = "Play";
      }
    });
  });

  const videoModal = document.getElementById("videoModal");
  const lightboxVideo = document.getElementById("lightboxVideo");
  const videoModalTitle = document.getElementById("videoModalTitle");
  const closeVideoModal = document.getElementById("closeVideoModal");

  function openVideoLightbox(src, title) {
    if (!videoModal || !lightboxVideo) return;
    lightboxVideo.src = src;
    if (videoModalTitle) videoModalTitle.textContent = title || "Reel Preview";
    videoModal.hidden = false;
    videoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxVideo.play().catch(() => {});
  }

  function closeVideoLightbox() {
    if (!videoModal || !lightboxVideo) return;
    lightboxVideo.pause();
    lightboxVideo.removeAttribute("src");
    lightboxVideo.load();
    videoModal.hidden = true;
    videoModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".expand-reel").forEach((btn) => {
    btn.addEventListener("click", () => {
      openVideoLightbox(btn.dataset.video, btn.dataset.title);
    });
  });

  if (closeVideoModal) closeVideoModal.addEventListener("click", closeVideoLightbox);
  if (videoModal) {
    videoModal.addEventListener("click", (e) => {
      if (e.target === videoModal) closeVideoLightbox();
    });
  }

  // 6. Case Studies Filter
  const filterPills = document.querySelectorAll(".filter-pill");
  const caseCards = document.querySelectorAll(".case-card");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      caseCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 7. Interactive Growth Planner / Estimator
  const goalSelect = document.getElementById("goalSelect");
  const serviceChips = document.querySelectorAll("#serviceChips .chip");
  const budgetRange = document.getElementById("budgetRange");
  const budgetValue = document.getElementById("budgetValue");
  const planTitle = document.getElementById("planTitle");
  const planSummary = document.getElementById("planSummary");
  const planDeliverables = document.getElementById("planDeliverables");
  const planTimeline = document.getElementById("planTimeline");
  const sendPlanBtn = document.getElementById("sendPlanBtn");

  function formatINR(num) {
    return "₹" + Number(num).toLocaleString("en-IN");
  }

  function getSelectedServices() {
    return Array.from(serviceChips)
      .filter((c) => c.classList.contains("active"))
      .map((c) => c.dataset.val);
  }

  function updateEstimator() {
    if (!goalSelect || !budgetRange) return;
    const goal = goalSelect.value;
    const budget = Number(budgetRange.value);
    const services = getSelectedServices();

    if (budgetValue) {
      budgetValue.textContent = budget >= 100000 ? "₹1,00,000+" : formatINR(budget);
    }

    const goalMap = {
      leads: {
        title: "Lead & Walk-In Accelerator",
        summary: "Focused on generating daily WhatsApp inquiries and local customer visits in Guna & nearby areas."
      },
      brand: {
        title: "Regional Brand Authority Suite",
        summary: "Built around high-retention reels, consistent visual identity, and strong local recall."
      },
      website: {
        title: "Conversion Website & Funnel Launch",
        summary: "A mobile-first website engineered for speed, trust, and instant WhatsApp/form lead capture."
      },
      full: {
        title: "Nextara 360° Growth Partner",
        summary: "Complete creative production, Meta Ads management, social media, and web conversion under one roof."
      }
    };

    const chosen = goalMap[goal] || goalMap.leads;
    if (planTitle) planTitle.textContent = chosen.title;
    if (planSummary) planSummary.textContent = chosen.summary;

    const deliverables = [];
    if (services.includes("Social Media Marketing")) {
      deliverables.push(budget >= 35000 ? "16–20 monthly posts & reels + full account management" : "12 monthly posts & reels + content calendar");
    }
    if (services.includes("Meta Ads")) {
      deliverables.push("Meta Ads funnel setup, audience testing & weekly ROAS optimization");
    }
    if (services.includes("Web Development")) {
      deliverables.push("Responsive business website / landing page with WhatsApp & lead tracking");
    }
    if (services.includes("Reels & Ad Shoots")) {
      deliverables.push(budget >= 40000 ? "2 on-location shoot days per month + ad variations" : "Monthly on-location reel shoot & editing batch");
    }
    if (deliverables.length === 0) {
      deliverables.push("Custom strategy audit tailored to your Guna business goals");
    }

    if (planDeliverables) {
      planDeliverables.innerHTML = deliverables.map((d) => `<li>${d}</li>`).join("");
    }
    if (planTimeline) {
      planTimeline.textContent = services.includes("Web Development") ? "10–14 Days to Launch" : "5–7 Days to Launch";
    }
  }

  serviceChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("active");
      updateEstimator();
    });
  });

  if (goalSelect) goalSelect.addEventListener("change", updateEstimator);
  if (budgetRange) budgetRange.addEventListener("input", updateEstimator);
  updateEstimator();

  if (sendPlanBtn) {
    sendPlanBtn.addEventListener("click", () => {
      const services = getSelectedServices().join(", ") || "Custom Growth Plan";
      const budget = budgetValue ? budgetValue.textContent : "₹25,000";
      const prefill = `Recommended Plan: ${planTitle?.textContent}\nSelected Services: ${services}\nEstimated Budget: ${budget}/month`;
      openInquiryModal("Full Growth Package", prefill);
    });
  }

  // 8. FAQ Accordion
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-q");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 9. Inquiry Modal & Direct WhatsApp / Email Submission
  const inquiryModal = document.getElementById("inquiryModal");
  const closeInquiryModalBtn = document.getElementById("closeInquiryModal");
  const modalServiceSelect = document.getElementById("modalService");
  const modalMessageInput = document.getElementById("modalMessage");

  function openInquiryModal(serviceName, prefillMessage) {
    if (!inquiryModal) return;
    closeDrawer();
    if (modalServiceSelect && serviceName) {
      const match = Array.from(modalServiceSelect.options).find(
        (opt) => opt.value.toLowerCase() === serviceName.toLowerCase()
      );
      if (match) modalServiceSelect.value = match.value;
    }
    if (modalMessageInput && prefillMessage) {
      modalMessageInput.value = prefillMessage;
    }
    inquiryModal.hidden = false;
    inquiryModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("modalName")?.focus();
  }

  function closeInquiryModal() {
    if (!inquiryModal) return;
    inquiryModal.hidden = true;
    inquiryModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // Event delegation so dynamically rendered spotlight buttons also trigger the modal
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".inquiry-trigger");
    if (trigger) {
      openInquiryModal(trigger.dataset.openInquiry || "General Inquiry");
    }
  });

  if (closeInquiryModalBtn) closeInquiryModalBtn.addEventListener("click", closeInquiryModal);
  if (inquiryModal) {
    inquiryModal.addEventListener("click", (e) => {
      if (e.target === inquiryModal) closeInquiryModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeInquiryModal();
      closeVideoLightbox();
      closeDrawer();
    }
  });

  function buildInquiryText({ name, phone, business, service, message }) {
    return [
      "Hello Nextara Managements,",
      `Name: ${name}`,
      `Phone: ${phone}`,
      business ? `Business: ${business}` : null,
      `Service Needed: ${service}`,
      message ? `Details: ${message}` : null
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function saveInquiryToSupabase({ name, phone, business, service, message, source }) {
    if (!supabaseClient) return { ok: false };
    try {
      const { error } = await supabaseClient.from("inquiries").insert([
        {
          name,
          phone,
          business: business || null,
          service,
          message: message || null,
          source
        }
      ]);
      if (error) return { ok: false, error };
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err };
    }
  }

  async function handleFormAction(formIds, feedbackEl, mode, sourceLabel) {
    const name = document.getElementById(formIds.name)?.value.trim() || "";
    const phone = document.getElementById(formIds.phone)?.value.trim() || "";
    const business = document.getElementById(formIds.business)?.value.trim() || "";
    const service = document.getElementById(formIds.service)?.value || "General Inquiry";
    const message = document.getElementById(formIds.message)?.value.trim() || "";

    if (!name || !phone) {
      if (feedbackEl) feedbackEl.textContent = "Please enter your name and phone/WhatsApp number.";
      return;
    }

    if (feedbackEl) feedbackEl.textContent = "Saving your inquiry...";
    const saved = await saveInquiryToSupabase({
      name,
      phone,
      business,
      service,
      message,
      source: sourceLabel
    });

    const fullText = buildInquiryText({ name, phone, business, service, message });
    const savedNote = saved.ok ? "Inquiry saved! " : "";

    if (mode === "whatsapp") {
      const waUrl = `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(fullText)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      if (feedbackEl) {
        feedbackEl.textContent = `${savedNote}Opening WhatsApp with your inquiry details. Thank you!`;
      }
    } else {
      const subject = `New Inquiry (${service}) — ${name}`;
      const mailUrl = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullText)}`;
      window.location.href = mailUrl;
      if (feedbackEl) {
        feedbackEl.textContent = `${savedNote}Opening your email app addressed to vishaluraiya224@gmail.com.`;
      }
    }
  }

  const modalForm = document.getElementById("modalInquiryForm");
  const modalFeedback = document.getElementById("modalFeedback");
  const modalEmailBtn = document.getElementById("modalEmailBtn");
  const modalIds = {
    name: "modalName",
    phone: "modalPhone",
    business: "modalBusiness",
    service: "modalService",
    message: "modalMessage"
  };

  if (modalForm) {
    modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleFormAction(modalIds, modalFeedback, "whatsapp", "modal_whatsapp");
    });
  }
  if (modalEmailBtn) {
    modalEmailBtn.addEventListener("click", () => {
      handleFormAction(modalIds, modalFeedback, "email", "modal_email");
    });
  }

  const inlineForm = document.getElementById("inlineInquiryForm");
  const inlineFeedback = document.getElementById("inlineFeedback");
  const inlineEmailBtn = document.getElementById("inlineEmailBtn");
  const inlineIds = {
    name: "inlineName",
    phone: "inlinePhone",
    business: "inlineBusiness",
    service: "inlineService",
    message: "inlineMessage"
  };

  if (inlineForm) {
    inlineForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleFormAction(inlineIds, inlineFeedback, "whatsapp", "inline_whatsapp");
    });
  }
  if (inlineEmailBtn) {
    inlineEmailBtn.addEventListener("click", () => {
      handleFormAction(inlineIds, inlineFeedback, "email", "inline_email");
    });
  }
})();
