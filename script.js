/* =========================================================
   RAVI KUMAR GUPTA — INTERACTIVE BIODATA PORTFOLIO SCRIPT
   ========================================================= */

(function () {
  'use strict';

  // ---- Bilingual Dictionary (English & Hindi) ----
  const i18n = {
    en: {
      env_kicker: 'A Personal Dispatch',
      env_sub: 'Department of Posts · Govt. of India',
      env_open: 'OPEN',
      env_tap: 'Tap the wax seal to open the biodata',
      env_skip: 'Skip straight to portfolio →',
      nav_sub: 'Personal Biodata',
      nav_highlights: 'Highlights',
      nav_details: 'Personal',
      nav_journey: 'Journey',
      nav_family: 'Family',
      nav_contact: 'Contact',
      btn_pdf: 'Save PDF',
      hero_kicker: 'Official Personal Biodata · Est. 1998',
      hero_role: "Department of Posts · Group 'C' Central Government Employee",
      hero_summary:
        'A grounded, family-oriented University of Delhi graduate serving the nation with the Department of Posts, rooted in the warmth and values of Manpur, Umaria.',
      badge_edu: 'University of Delhi',
      badge_job: "Central Govt. (Group 'C')",
      badge_loc: 'Manpur, Umaria',
      cta_call: 'Call Ravi',
      cta_postcard: 'Send a Postcard',
      cta_share: 'Share',
      photo_hint: 'Add <code>ravi-photo.jpg</code> in this folder to show portrait',
      photo_preview_btn: 'Preview Photo Now',
      hl_eyebrow: 'At a Glance',
      hl_title: 'Commemorative Highlights',
      hl_dob_sub: 'Place of Birth: Manpur',
      hl_edu_val: 'University of Delhi',
      hl_edu_sub: 'Graduate',
      hl_job_val: 'Department of Posts',
      hl_job_sub: "Group 'C' Central Govt.",
      hl_fam_val: '4 Working Brothers',
      hl_fam_sub: 'Close-knit Family',
      pd_eyebrow: 'Section I',
      pd_title: 'Personal Details',
      lbl_name: 'Name',
      lbl_gender: 'Gender',
      val_gender: 'Male',
      lbl_dob: 'Date of Birth',
      lbl_pob: 'Place of Birth',
      val_pob: 'Manpur',
      lbl_complexion: 'Complexion',
      val_complexion: 'Fair',
      lbl_education: 'Highest Education',
      val_education: 'Graduated from University of Delhi',
      lbl_occupation: 'Job / Occupation',
      val_occupation: "Department of Posts, Group 'C' Central Government Employee",
      jr_eyebrow: 'The Postal Route',
      jr_title: 'Journey So Far',
      jr_1_title: 'Roots in Manpur, Umaria',
      jr_1_desc: 'Born on 16 December 1998 into a warm, supportive family in Chilhari, Manpur, Umaria.',
      jr_2_tag: 'Education',
      jr_2_title: 'Graduated from University of Delhi',
      jr_2_desc: 'Earned graduation from the prestigious University of Delhi, building strong academic foundations.',
      jr_3_tag: 'Career',
      jr_3_title: 'Department of Posts, Govt. of India',
      jr_3_desc: "Proudly serving as a Group 'C' Central Government Employee in the Department of Posts.",
      jr_4_tag: 'Next Chapter',
      jr_4_title: 'A New Journey Together',
      jr_4_desc: 'Looking forward to welcoming a kind, understanding life partner and uniting two loving families.',
      fm_eyebrow: 'Section II',
      fm_title: 'Family Details',
      lbl_father: 'Father',
      val_father_occ: 'Business',
      lbl_mother: 'Mother',
      val_mother_meta: 'Heart of the Family',
      lbl_siblings: 'Siblings',
      val_siblings: '“We are four brothers, and all of us are working.”',
      bro_2: '2 · Working Brother',
      bro_3: '3 · Working Brother',
      bro_4: '4 · Working Brother',
      ct_eyebrow: 'Section III',
      ct_title: 'Contact Details',
      lbl_ravi_contact: 'Contact No. (Ravi)',
      lbl_father_contact: 'Father Contact No. (Manoj Gupta)',
      lbl_address: 'Address',
      btn_call: 'Call',
      btn_copy: 'Copy',
      btn_maps: 'Open in Maps',
      btn_copy_addr: 'Copy Address',
      pc_eyebrow: 'Interactive Dispatch',
      pc_title: 'Send a Postcard',
      pc_heading: 'Leave a warm note',
      pc_chip_1: 'Liked the biodata',
      pc_chip_2: 'Schedule a call',
      pc_chip_3: 'Warm regards',
      pc_to: 'Send To:',
      pc_father: 'Manoj Gupta (Father)',
      pc_ravi: 'Ravi Kumar Gupta',
      pc_send: 'Stamp & Send on WhatsApp',
    },
    hi: {
      env_kicker: 'एक आत्मीय परिचय',
      env_sub: 'डाक विभाग · भारत सरकार',
      env_open: 'खोलें',
      env_tap: 'बायोडाटा खोलने के लिए मुहर पर क्लिक करें',
      env_skip: 'सीधे पोर्टफोलियो देखें →',
      nav_sub: 'व्यक्तिगत बायोडाटा',
      nav_highlights: 'झलकियाँ',
      nav_details: 'व्यक्तिगत',
      nav_journey: 'सफ़र',
      nav_family: 'परिवार',
      nav_contact: 'संपर्क',
      btn_pdf: 'PDF सेव करें',
      hero_kicker: 'व्यक्तिगत परिचय पत्र · जन्म 1998',
      hero_role: "डाक विभाग · ग्रुप 'सी' केंद्रीय सरकारी कर्मचारी",
      hero_summary:
        'दिल्ली विश्वविद्यालय से स्नातक एवं भारतीय डाक विभाग में सेवारत, मानपुर (उमरिया) के संस्कारों और पारिवारिक मूल्यों से जुड़े एक सरल व जिम्मेदार व्यक्तित्व।',
      badge_edu: 'दिल्ली विश्वविद्यालय',
      badge_job: "केंद्रीय सरकारी (ग्रुप 'सी')",
      badge_loc: 'मानपुर, उमरिया',
      cta_call: 'रवि को कॉल करें',
      cta_postcard: 'संदेश भेजें',
      cta_share: 'शेयर करें',
      photo_hint: 'फ़ोटो दिखाने के लिए इस फ़ोल्डर में <code>ravi-photo.jpg</code> रखें',
      photo_preview_btn: 'अभी फ़ोटो देखें',
      hl_eyebrow: 'एक नज़र में',
      hl_title: 'प्रमुख झलकियाँ',
      hl_dob_sub: 'जन्म स्थान: मानपुर',
      hl_edu_val: 'दिल्ली विश्वविद्यालय',
      hl_edu_sub: 'स्नातक',
      hl_job_val: 'डाक विभाग',
      hl_job_sub: "ग्रुप 'सी' केंद्रीय सरकार",
      hl_fam_val: '4 कार्यरत भाई',
      hl_fam_sub: 'संयुक्त एवं संस्कारी परिवार',
      pd_eyebrow: 'भाग I',
      pd_title: 'व्यक्तिगत विवरण',
      lbl_name: 'नाम',
      lbl_gender: 'लिंग',
      val_gender: 'पुरुष',
      lbl_dob: 'जन्म तिथि',
      lbl_pob: 'जन्म स्थान',
      val_pob: 'मानपुर',
      lbl_complexion: 'रंग',
      val_complexion: 'गोरा',
      lbl_education: 'उच्चतम शिक्षा',
      val_education: 'दिल्ली विश्वविद्यालय से स्नातक',
      lbl_occupation: 'नौकरी / व्यवसाय',
      val_occupation: "डाक विभाग, ग्रुप 'सी' केंद्रीय सरकारी कर्मचारी",
      jr_eyebrow: 'जीवन यात्रा',
      jr_title: 'अब तक का सफ़र',
      jr_1_title: 'मानपुर, उमरिया में जड़ें',
      jr_1_desc: '16 दिसंबर 1998 को चिल्हारी, मानपुर, उमरिया के एक स्नेहपूर्ण परिवार में जन्म।',
      jr_2_tag: 'शिक्षा',
      jr_2_title: 'दिल्ली विश्वविद्यालय से स्नातक',
      jr_2_desc: 'प्रतिष्ठित दिल्ली विश्वविद्यालय से स्नातक की उपाधि प्राप्त कर मजबूत शैक्षणिक नींव बनाई।',
      jr_3_tag: 'करियर',
      jr_3_title: 'डाक विभाग, भारत सरकार',
      jr_3_desc: "डाक विभाग में ग्रुप 'सी' केंद्रीय सरकारी कर्मचारी के रूप में गर्व से सेवारत।",
      jr_4_tag: 'नया अध्याय',
      jr_4_title: 'एक नई शुरुआत की ओर',
      jr_4_desc: 'एक समझदार, स्नेही जीवनसाथी और दो परिवारों के मधुर मिलन की प्रतीक्षा।',
      fm_eyebrow: 'भाग II',
      fm_title: 'पारिवारिक विवरण',
      lbl_father: 'पिता',
      val_father_occ: 'व्यवसाय',
      lbl_mother: 'माता',
      val_mother_meta: 'परिवार की आधारशिला',
      lbl_siblings: 'भाई-बहन',
      val_siblings: '“हम चार भाई हैं, और हम सभी कार्यरत हैं।”',
      bro_2: '2 · कार्यरत भाई',
      bro_3: '3 · कार्यरत भाई',
      bro_4: '4 · कार्यरत भाई',
      ct_eyebrow: 'भाग III',
      ct_title: 'संपर्क विवरण',
      lbl_ravi_contact: 'संपर्क नंबर (रवि)',
      lbl_father_contact: 'पिता का संपर्क नंबर (मनोज गुप्ता)',
      lbl_address: 'पता',
      btn_call: 'कॉल',
      btn_copy: 'कॉपी',
      btn_maps: 'मैप में देखें',
      btn_copy_addr: 'पता कॉपी करें',
      pc_eyebrow: 'सीधा संवाद',
      pc_title: 'पोस्टकार्ड भेजें',
      pc_heading: 'अपना संदेश लिखें',
      pc_chip_1: 'बायोडाटा पसंद आया',
      pc_chip_2: 'कॉल का समय तय करें',
      pc_chip_3: 'सादर नमस्कार',
      pc_to: 'किसे भेजें:',
      pc_father: 'मनोज गुप्ता (पिता)',
      pc_ravi: 'रवि कुमार गुप्ता',
      pc_send: 'WhatsApp पर भेजें',
    },
  };

  let currentLang = 'en';

  // ---- Helper: Toast ----
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  // ---- Dynamic Age Calculation (Born 16 Dec 1998) ----
  function computeAge() {
    const birthDate = new Date(1998, 11, 16); // Month is 0-indexed (11 = December)
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age -= 1;
    }
    return age;
  }

  function updateAgeText() {
    const age = computeAge();
    const agePill = document.getElementById('dynamic-age-text');
    const ledgerDob = document.getElementById('ledger-dob');
    if (currentLang === 'hi') {
      if (agePill) agePill.textContent = `${age} वर्ष · जन्म 16 दिसंबर 1998`;
      if (ledgerDob) ledgerDob.textContent = `16 दिसंबर 1998 (${age} वर्ष)`;
    } else {
      if (agePill) agePill.textContent = `${age} Years Old · Born 16 December 1998`;
      if (ledgerDob) ledgerDob.textContent = `16 December 1998 (${age} yrs)`;
    }
  }

  updateAgeText();

  // ---- Wax-Seal Envelope Opening ----
  const overlay = document.getElementById('envelope-overlay');
  const envelopeCard = document.getElementById('envelope-card');
  const openSealBtn = document.getElementById('open-seal-btn');
  const skipIntroBtn = document.getElementById('skip-intro-btn');

  function openEnvelope() {
    if (!overlay) return;
    if (envelopeCard) envelopeCard.classList.add('is-opening');
    setTimeout(() => {
      overlay.classList.add('is-hidden');
      document.body.classList.remove('locked-intro');
    }, 380);
  }

  if (openSealBtn) openSealBtn.addEventListener('click', openEnvelope);
  if (skipIntroBtn) skipIntroBtn.addEventListener('click', openEnvelope);

  // Allow pressing Enter/Space if overlay is open
  document.addEventListener('keydown', (e) => {
    if (overlay && !overlay.classList.contains('is-hidden') && e.key === 'Escape') {
      openEnvelope();
    }
  });

  // ---- Scroll Reveal ----
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ---- 3D Tilt on Postage Stamp Card ----
  const stampCard = document.getElementById('stamp-card');
  if (stampCard && window.matchMedia('(hover: hover)').matches) {
    stampCard.addEventListener('mousemove', (e) => {
      const rect = stampCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      stampCard.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    stampCard.addEventListener('mouseleave', () => {
      stampCard.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg)';
    });
  }

  // ---- Ensure cached portrait image shows immediately ----
  const raviPhoto = document.getElementById('ravi-photo');
  const photoFallback = document.getElementById('photo-fallback');
  if (raviPhoto && photoFallback && raviPhoto.complete && raviPhoto.naturalWidth > 0) {
    raviPhoto.classList.add('loaded');
    photoFallback.classList.add('hidden');
  }

  // ---- Live Photo Preview Upload ----
  const uploadInput = document.getElementById('photo-upload-input');

  if (uploadInput && raviPhoto && photoFallback) {
    uploadInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        raviPhoto.src = ev.target.result;
        raviPhoto.classList.remove('error');
        raviPhoto.classList.add('loaded');
        photoFallback.classList.add('hidden');
        showToast(currentLang === 'hi' ? 'फ़ोटो प्रीव्यू लोड हो गया!' : 'Portrait preview loaded!');
      };
      reader.readAsDataURL(file);
    });
  }

  // ---- Language Toggle ----
  const langToggle = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang] && i18n[lang][key] !== undefined) {
        el.innerHTML = i18n[lang][key];
      }
    });
    if (langLabel) langLabel.textContent = lang === 'en' ? 'हिन्दी' : 'English';
    updateAgeText();
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'hi' : 'en');
      showToast(currentLang === 'hi' ? 'भाषा हिन्दी में बदली गई' : 'Switched to English');
    });
  }

  // ---- Print / Save PDF ----
  const printBtn = document.getElementById('print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // ---- Copy Buttons ----
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy') || '';
      try {
        await navigator.clipboard.writeText(value);
        showToast(currentLang === 'hi' ? `कॉपी किया गया: ${value}` : `Copied: ${value}`);
      } catch {
        // Fallback
        const ta = document.createElement('textarea');
        ta.value = value;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(currentLang === 'hi' ? `कॉपी किया गया: ${value}` : `Copied: ${value}`);
      }
    });
  });

  // ---- Share Button ----
  const shareBtn = document.getElementById('share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Ravi Kumar Gupta — Personal Biodata',
        text: "Ravi Kumar Gupta | Department of Posts (Group 'C', Central Govt.) | University of Delhi | Manpur, Umaria",
        url: window.location.href,
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch {
          // User cancelled or failed
        }
      }
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast(currentLang === 'hi' ? 'लिंक कॉपी किया गया!' : 'Portfolio link copied!');
      } catch {
        showToast(currentLang === 'hi' ? 'शेयर करने के लिए URL कॉपी करें' : 'Copy the page URL to share');
      }
    });
  }

  // ---- Interactive Postcard Chips & WhatsApp Send ----
  const postcardMessage = document.getElementById('postcard-message');
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (postcardMessage) {
        postcardMessage.value = chip.getAttribute('data-note') || '';
        postcardMessage.focus();
      }
    });
  });

  const sendPostcardBtn = document.getElementById('send-postcard-btn');
  if (sendPostcardBtn) {
    sendPostcardBtn.addEventListener('click', () => {
      const selected = document.querySelector('input[name="recipient"]:checked');
      const phone = selected ? selected.value : '919630393324';
      const msg = (postcardMessage && postcardMessage.value.trim()) ||
        "Namaste! We viewed Ravi Kumar Gupta's biodata portfolio and would love to connect.";
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener');
    });
  }
})();
