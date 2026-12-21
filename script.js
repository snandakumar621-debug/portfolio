/* ==========================================================================
   Nanda Kumar S — Interactive Portfolio Logic
   ========================================================================== */

(() => {
  "use strict";

  const root = document.documentElement;
  const header = document.getElementById("siteHeader");
  const scrollBar = document.getElementById("scrollProgressBar");
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const toastEl = document.getElementById("toast");
  const modal = document.getElementById("projectModal");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalContent = document.getElementById("modalContent");

  // Year stamp
  const yearNow = document.getElementById("yearNow");
  if (yearNow) yearNow.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------------
     Theme Persistence
     ------------------------------------------------------------------------ */
  const savedTheme = localStorage.getItem("nk_theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("nk_theme", next);
    showToast(next === "dark" ? "Midnight Ink theme enabled" : "Alabaster Paper theme enabled");
  });

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  /* ------------------------------------------------------------------------
     Scroll Progress & Header Border & Active Nav
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollBar) scrollBar.style.width = `${Math.min(100, (y / maxScroll) * 100)}%`;
    header?.classList.toggle("is-scrolled", y > 10);

    let currentId = "";
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 160) currentId = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     Mobile Drawer
     ------------------------------------------------------------------------ */
  function setDrawer(open) {
    mobileDrawer?.classList.toggle("is-open", open);
    mobileDrawer?.setAttribute("aria-hidden", String(!open));
    menuToggle?.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuToggle?.addEventListener("click", () => setDrawer(true));
  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawer(false));
  });

  /* ------------------------------------------------------------------------
     Hero Dual-Photo Switcher
     ------------------------------------------------------------------------ */
  const heroPortraitImg = document.getElementById("heroPortraitImg");
  const heroPortraitTag = document.getElementById("heroPortraitTag");
  const photoBtns = document.querySelectorAll(".photo-switch-btn");
  const heroPhotos = {
    studio: {
      src: "./assets/nanda-studio.jpg",
      alt: "Studio portrait of Nanda Kumar S in a black shirt",
      tag: "Studio · Portrait",
    },
    outdoor: {
      src: "./assets/nanda-outdoor.jpg",
      alt: "Outdoor portrait of Nanda Kumar S in a white polo shirt",
      tag: "Outdoor · Candid",
    },
  };

  photoBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.photo;
      const next = heroPhotos[key];
      if (!next || !heroPortraitImg) return;

      photoBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });

      heroPortraitImg.classList.add("is-swapping");
      setTimeout(() => {
        heroPortraitImg.src = next.src;
        heroPortraitImg.alt = next.alt;
        if (heroPortraitTag) heroPortraitTag.textContent = next.tag;
        heroPortraitImg.classList.remove("is-swapping");
      }, 150);
    });
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min((idx % 4) * 55, 180)}ms`;
      observer.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     Hero Ambient Data Constellation Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("heroCanvas");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let points = [];
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      const count = Math.min(48, Math.max(22, Math.floor((w * h) / 24000)));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 1.5,
      }));
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      const isDark = root.getAttribute("data-theme") === "dark";
      const dotColor = isDark ? "rgba(130, 170, 255, 0.5)" : "rgba(31, 94, 255, 0.34)";
      const lineRGB = isDark ? "130, 170, 255" : "31, 94, 255";

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < points.length; j++) {
          const q = points[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 130) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 145) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(232, 93, 63, ${(1 - md / 145) * 0.32})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      requestAnimationFrame(draw);
    }

    canvas.parentElement?.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement?.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    window.addEventListener("resize", resize);
    resize();
    draw();
  }

  /* ------------------------------------------------------------------------
     Skills Filter Tabs
     ------------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll(".filter-tab");
  const skillCards = document.querySelectorAll(".skill-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      skillCards.forEach((card) => {
        const show = filter === "all" || card.dataset.cat === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Interactive EDA Workflow Stepper
     ------------------------------------------------------------------------ */
  const workflowData = [
    {
      title: "01. Data Collection & Cleaning",
      text: "Audit raw CSV/SQL datasets for duplicates, missing fields, inconsistent timestamps, and outliers so every downstream insight starts from reliable data.",
      code: `df = pd.read_csv("dataset.csv")\ndf = df.drop_duplicates()\ndf["amount"] = df["amount"].fillna(0)\ndf["date"] = pd.to_datetime(df["date"])`,
    },
    {
      title: "02. Exploratory Data Analysis (EDA)",
      text: "Inspect distributions, group-level trends, correlations, and peak windows using Pandas, NumPy, and summary statistics to uncover actionable signals.",
      code: `peak_hours = (\n    df.groupby("hour")["ride_id"]\n      .count()\n      .sort_values(ascending=False)\n)`,
    },
    {
      title: "03. Feature Engineering & Modeling",
      text: "Transform domain signals into predictive features and train interpretable baselines like Random Forest models using Scikit-learn.",
      code: `model = RandomForestClassifier(\n    n_estimators=200, random_state=42\n)\nmodel.fit(X_train, y_train)\npreds = model.predict(X_test)`,
    },
    {
      title: "04. Visualization & Storytelling",
      text: "Translate analytical findings into crisp Matplotlib, Seaborn, Excel, and Power BI visuals tailored for quick decision-making.",
      code: `sns.barplot(data=summary, x="hour", y="rides")\nplt.title("Peak Demand Hours")\nplt.tight_layout()`,
    },
  ];

  const wfBtns = document.querySelectorAll(".wf-btn");
  const wfBody = document.getElementById("workflowBody");

  function renderWorkflow(index) {
    const item = workflowData[index];
    if (!wfBody || !item) return;
    wfBody.innerHTML = `
      <div>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
      <pre class="wf-code"><code>${item.code}</code></pre>
    `;
  }

  wfBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      wfBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderWorkflow(Number(btn.dataset.step));
    });
  });
  renderWorkflow(0);

  /* ------------------------------------------------------------------------
     Copy-to-Clipboard Pills
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".copy-trigger").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy || "";
      const label = btn.dataset.copyLabel || "Value";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label} copied: ${value}`);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
        showToast(`${label} copied: ${value}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Contact Form -> Pre-filled Mailto Composer
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    if (!name || !email || !message) {
      showToast("Please fill in your name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\nReply to: ${email}`);
    window.location.href = `mailto:snandakumar621@gmail.com?subject=${subject}&body=${body}`;
    showToast("Opening your email client...");
    contactForm.reset();
  });

  /* ------------------------------------------------------------------------
     Interactive Project Modals & Simulators
     ------------------------------------------------------------------------ */
  function computeSettlements(balances) {
    const debtors = [];
    const creditors = [];
    balances.forEach((b) => {
      if (b.net < -0.5) debtors.push({ name: b.name, amt: -b.net });
      else if (b.net > 0.5) creditors.push({ name: b.name, amt: b.net });
    });
    debtors.sort((a, b) => b.amt - a.amt);
    creditors.sort((a, b) => b.amt - a.amt);

    const txns = [];
    let i = 0;
    let j = 0;
    while (i < debtors.length && j < creditors.length) {
      const amount = Math.min(debtors[i].amt, creditors[j].amt);
      txns.push({ from: debtors[i].name, to: creditors[j].name, amount: Math.round(amount) });
      debtors[i].amt -= amount;
      creditors[j].amt -= amount;
      if (debtors[i].amt < 0.5) i++;
      if (creditors[j].amt < 0.5) j++;
    }
    return txns;
  }

  function renderGpayModal() {
    modalEyebrow.textContent = "01 / ANALYTICS SYSTEM · PYTHON & PANDAS";
    modalTitle.textContent = "Google Pay Expense Sharing Analysis System";
    modalContent.innerHTML = `
      <p class="modal-desc">
        Developed a Google Pay–inspired Expense Sharing System using Python and data analytics techniques
        to calculate fair balances, minimize settlement transfers, and visualize spending trends.
      </p>
      <ul class="modal-bullets">
        <li>Implemented equal and weighted expense splitting logic for shared group bills.</li>
        <li>Optimized settlement transactions to reduce total peer-to-peer transfers.</li>
        <li>Handled uneven contributions, refunds, and partial payments accurately.</li>
        <li>Visualized category and member spending trends using Pandas and Matplotlib.</li>
      </ul>

      <div class="sim-box">
        <div class="sim-box__head">
          <strong>Try the Split &amp; Settle Optimizer</strong>
          <span class="sim-tag">Illustrative Sample Data</span>
        </div>
        <div class="sim-controls" id="gpayModeBtns">
          <button type="button" class="sim-pill is-active" data-mode="equal">Equal Split</button>
          <button type="button" class="sim-pill" data-mode="weighted">Weighted Split (40/25/20/15%)</button>
        </div>
        <div class="sim-grid">
          <div>
            <table class="sim-table" id="gpayTable">
              <thead><tr><th>Member</th><th>Paid</th><th>Share</th><th>Net</th></tr></thead>
              <tbody></tbody>
            </table>
          </div>
          <div>
            <div class="mono-label" style="margin-bottom:0.45rem;">OPTIMIZED SETTLEMENTS</div>
            <ul class="settle-list" id="gpaySettleList"></ul>
          </div>
        </div>
      </div>
    `;

    const sample = [
      { name: "Arun", paid: 2400, weight: 0.4 },
      { name: "Karthik", paid: 600, weight: 0.25 },
      { name: "Divya", paid: 1000, weight: 0.2 },
      { name: "Meena", paid: 0, weight: 0.15 },
    ];
    const total = sample.reduce((s, x) => s + x.paid, 0);

    function updateGpay(mode) {
      const balances = sample.map((p) => {
        const share = mode === "equal" ? total / sample.length : total * p.weight;
        return { name: p.name, paid: p.paid, share, net: p.paid - share };
      });
      const tbody = modalContent.querySelector("#gpayTable tbody");
      tbody.innerHTML = balances
        .map(
          (b) => `
          <tr>
            <td><strong>${b.name}</strong></td>
            <td>₹${b.paid}</td>
            <td>₹${Math.round(b.share)}</td>
            <td class="${b.net >= 0 ? "pos" : "neg"}">${b.net >= 0 ? "+" : ""}₹${Math.round(b.net)}</td>
          </tr>`
        )
        .join("");

      const txns = computeSettlements(balances);
      const list = modalContent.querySelector("#gpaySettleList");
      list.innerHTML = txns
        .map((t) => `<li><span>${t.from} → ${t.to}</span><strong>₹${t.amount}</strong></li>`)
        .join("");
    }

    modalContent.querySelectorAll("#gpayModeBtns .sim-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        modalContent.querySelectorAll("#gpayModeBtns .sim-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
        updateGpay(btn.dataset.mode);
      });
    });
    updateGpay("equal");
  }

  function renderUberModal() {
    modalEyebrow.textContent = "02 / EXPLORATORY DATA ANALYSIS · PYTHON & SEABORN";
    modalTitle.textContent = "Uber Ride Data Analysis";
    modalContent.innerHTML = `
      <p class="modal-desc">
        Cleaned and processed ride datasets using Python, performing exploratory data analysis (EDA)
        to uncover peak hours and rider demand patterns across the day.
      </p>
      <ul class="modal-bullets">
        <li>Cleaned raw ride records and prepared timestamps for temporal demand aggregation.</li>
        <li>Identified morning and evening peak demand surges through EDA.</li>
        <li>Built clear statistical visualizations using Matplotlib and Seaborn.</li>
      </ul>

      <div class="sim-box">
        <div class="sim-box__head">
          <strong>Interactive Demand Pattern Explorer</strong>
          <span class="sim-tag">Illustrative Visualization Preview</span>
        </div>
        <div class="sim-controls" id="uberModeBtns">
          <button type="button" class="sim-pill is-active" data-day="weekday">Weekday Pattern</button>
          <button type="button" class="sim-pill" data-day="weekend">Weekend Pattern</button>
        </div>
        <div class="hour-chart" id="uberChart"></div>
        <p id="uberInsight" style="margin:0.85rem 0 0; font-size:0.86rem; color:var(--ink-soft);"></p>
      </div>
    `;

    const hours = ["2a", "4a", "6a", "8a", "10a", "12p", "2p", "4p", "6p", "8p", "10p", "12a"];
    const patterns = {
      weekday: {
        values: [14, 10, 32, 88, 54, 48, 44, 62, 96, 82, 46, 24],
        insight: "Weekday peaks align with commute windows around 8 AM and 6–8 PM (highlighted in coral).",
      },
      weekend: {
        values: [28, 16, 18, 34, 58, 72, 68, 76, 88, 95, 84, 52],
        insight: "Weekend demand builds gradually after midday and peaks later during evening leisure hours (6–10 PM).",
      },
    };

    function updateUber(day) {
      const { values, insight } = patterns[day];
      const maxVal = Math.max(...values);
      const chart = modalContent.querySelector("#uberChart");
      chart.innerHTML = values
        .map((v, i) => {
          const isPeak = v >= maxVal * 0.82;
          return `
            <div class="hour-col" title="${hours[i]} — Relative index: ${v}">
              <div class="hour-bar ${isPeak ? "is-peak" : ""}" style="height:${Math.round((v / maxVal) * 100)}%"></div>
              <span class="hour-lbl">${hours[i]}</span>
            </div>`;
        })
        .join("");
      modalContent.querySelector("#uberInsight").textContent = insight;
    }

    modalContent.querySelectorAll("#uberModeBtns .sim-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        modalContent.querySelectorAll("#uberModeBtns .sim-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
        updateUber(btn.dataset.day);
      });
    });
    updateUber("weekday");
  }

  function renderIplModal() {
    modalEyebrow.textContent = "03 / MACHINE LEARNING & EDA · SCIKIT-LEARN";
    modalTitle.textContent = "IPL Cricket Analysis & Match Prediction";
    modalContent.innerHTML = `
      <p class="modal-desc">
        End-to-end IPL Cricket Analysis &amp; Match Prediction system built with Python, Pandas,
        and Scikit-learn, combining feature engineering with Random Forest modeling and interactive visuals.
      </p>
      <ul class="modal-bullets">
        <li>Performed advanced EDA on team and player performance across match contexts.</li>
        <li>Engineered predictive features and trained Random Forest classifiers for match outcome prediction.</li>
        <li>Delivered interpretable team and player insights through interactive visualizations.</li>
      </ul>

      <div class="sim-box">
        <div class="sim-box__head">
          <strong>Interactive Match-Factor Probability Explorer</strong>
          <span class="sim-tag">Illustrative Model Demo</span>
        </div>
        <div class="slider-row">
          <label for="iplForm"><span>Team A Recent Form Advantage</span><span id="iplFormVal">+1</span></label>
          <input type="range" id="iplForm" min="-3" max="3" step="1" value="1" />
        </div>
        <div class="slider-row">
          <label for="iplPp"><span>Powerplay Runs Edge (overs 1–6)</span><span id="iplPpVal">+10 runs</span></label>
          <input type="range" id="iplPp" min="-25" max="25" step="5" value="10" />
        </div>
        <div class="slider-row">
          <label for="iplToss"><span>Toss &amp; Venue Fit</span><span id="iplTossVal">Neutral (0)</span></label>
          <input type="range" id="iplToss" min="-2" max="2" step="1" value="0" />
        </div>

        <div class="prob-bar-wrap">
          <div class="prob-bar-head">
            <strong id="probALabel">Team A: 62%</strong>
            <strong id="probBLabel">Team B: 38%</strong>
          </div>
          <div class="prob-bar">
            <div class="prob-bar__a" id="probABar" style="width:62%"></div>
            <div class="prob-bar__b" id="probBBar" style="width:38%"></div>
          </div>
        </div>
      </div>
    `;

    const formEl = modalContent.querySelector("#iplForm");
    const ppEl = modalContent.querySelector("#iplPp");
    const tossEl = modalContent.querySelector("#iplToss");

    function updateIpl() {
      const f = Number(formEl.value);
      const p = Number(ppEl.value);
      const t = Number(tossEl.value);

      modalContent.querySelector("#iplFormVal").textContent = f > 0 ? `+${f}` : `${f}`;
      modalContent.querySelector("#iplPpVal").textContent = `${p > 0 ? "+" : ""}${p} runs`;
      const tossText = t === 0 ? "Neutral (0)" : t > 0 ? `Favors A (+${t})` : `Favors B (${t})`;
      modalContent.querySelector("#iplTossVal").textContent = tossText;

      const score = f * 0.34 + (p / 25) * 0.95 + t * 0.25;
      const probA = Math.round(100 / (1 + Math.exp(-score)));
      const probB = 100 - probA;

      modalContent.querySelector("#probALabel").textContent = `Team A: ${probA}%`;
      modalContent.querySelector("#probBLabel").textContent = `Team B: ${probB}%`;
      modalContent.querySelector("#probABar").style.width = `${probA}%`;
      modalContent.querySelector("#probBBar").style.width = `${probB}%`;
    }

    [formEl, ppEl, tossEl].forEach((el) => el.addEventListener("input", updateIpl));
    updateIpl();
  }

  function openProject(key) {
    if (key === "gpay") renderGpayModal();
    else if (key === "uber") renderUberModal();
    else if (key === "ipl") renderIplModal();
    else return;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".open-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProject(btn.dataset.project));
  });
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal.classList.contains("is-open")) closeModal();
      if (mobileDrawer.classList.contains("is-open")) setDrawer(false);
    }
  });
})();
