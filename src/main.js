const journey = [
  {
    year: "Operator",
    title: "Built around execution and transferability",
    body: "James structures companies to scale cleanly: standardized offerings, disciplined pricing, focused technology stacks, and teams that can execute without dependency on ownership."
  },
  {
    year: "Growth",
    title: "Commercial and government environments",
    body: "His work spans managed services, federal programs, compliance-driven delivery, communications, and advisory roles where risk, revenue quality, and operational maturity matter."
  },
  {
    year: "Service",
    title: "Leadership beyond the company",
    body: "James has served as a two-term City Commissioner and held Rotary leadership roles including Rotary District 6950 Public Image Chair, club president, S4TL board member, and Rotarian of the Year."
  }
];

const topics = [
  "Technology Operations",
  "Leadership",
  "Entrepreneurship",
  "Cybersecurity",
  "Managed Services",
  "Government Technology",
  "Team Building",
  "Acquisition Readiness",
  "Service Leadership"
];

const leadershipProof = [
  "Two-term City Commissioner, City of San Antonio, FL",
  "Rotary District 6950 Public Image Chair",
  "Seminar for Tomorrow's Leaders Board Member",
  "Past President, Rotary Club of San Antonio (FL)",
  "President, Rotary Club of San Antonio (FL) Fund"
];

const insights = [
  {
    label: "Operating Note",
    title: "Clean companies are easier to scale, operate, and transfer.",
    body: "A short-form essay series for leaders thinking about service maturity, EBITDA growth, buyer readiness, and the operating habits that create durable enterprise value."
  },
  {
    label: "Field Briefing",
    title: "Compliance is an operating model, not a checkbox.",
    body: "Practical guidance on NIST, CMMC, SOC 2, federal programs, managed services, and the delivery discipline that separates vendors from serious partners."
  },
  {
    label: "Leadership Lens",
    title: "Service leadership scales when structure supports it.",
    body: "Reflections on Rotary, civic leadership, youth development, and building organizations where people can connect professional capability to meaningful impact."
  }
];

const app = document.querySelector("#app");

function iconArrow() {
  return `
    <svg aria-hidden="true" viewBox="0 0 24 24" class="icon">
      <path d="M5 12h13"></path>
      <path d="m13 6 6 6-6 6"></path>
    </svg>
  `;
}

function sectionHeader(eyebrow, title, body, titleId) {
  return `
    <div class="section-header reveal">
      <span class="eyebrow">${eyebrow}</span>
      <h2 id="${titleId}">${title}</h2>
      <p>${body}</p>
    </div>
  `;
}

function about() {
  return `
    <section class="section about" id="about" aria-labelledby="about-title">
      ${sectionHeader(
        "About",
        "Executive leadership with real operational depth.",
        "James works across technology strategy, managed services, federal programs, compliance, operations, business development, and entrepreneurship.",
        "about-title"
      )}
      <div class="about-layout">
        <div class="bio-panel reveal">
          <p>
            James Markley is a technology and business operator based in the Greater Tampa Bay Area.
            He builds, scales, and positions technology companies for long-term enterprise value,
            acquisition readiness, and durable operating performance.
          </p>
          <p>
            His work combines executive strategy with a hands-on understanding of service delivery,
            infrastructure, cybersecurity, compliance frameworks, customer relationships, financial
            performance, and the operating systems that help companies scale without losing trust.
          </p>
          <p>
            As founder of Castilix, James draws on experience in secure communications and federal IT.
            In 2021, at Data-Tech, he led IT integration and compliance management during a federal
            assessment that found 108 of 110 NIST SP 800-171 requirements met.
            <a class="text-link" href="https://castilix.com/about/james-markley/">Read his Castilix founder profile</a>.
          </p>
        </div>
        <div class="journey reveal">
          ${journey
            .map(
              (item) => `
                <article class="journey-item">
                  <span>${item.year}</span>
                  <div>
                    <h3>${item.title}</h3>
                    <p>${item.body}</p>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function speaking() {
  return `
    <section class="section speaking" id="speaking" aria-labelledby="speaking-title">
      <div class="speaking-layout">
        <div class="speaking-header reveal">
          <span class="eyebrow">Speaking & Leadership</span>
          <h2 id="speaking-title">Technology leadership for rooms where execution matters.</h2>
        </div>
        <div class="speaking-content">
          <div class="speaking-copy reveal">
          <p>
            James is positioned for executive briefings, association events, leadership forums, Rotary
            programs, business groups, and community conversations where audiences need practical
            perspective instead of recycled talking points.
          </p>
          <p>
            His leadership spans company building, government technology, civic office, district-level
            Rotary communications, youth leadership programming, and community service. The throughline
            is structure: helping teams, clubs, and organizations become healthier, clearer, and more
            capable of sustained impact.
          </p>
          <a class="button primary" href="#contact">Speaking Inquiry ${iconArrow()}</a>
          </div>
          <div class="leadership-stack reveal">
            <div class="topic-cloud" aria-label="Speaking topics">
              ${topics.map((topic) => `<span>${topic}</span>`).join("")}
            </div>
            <div class="leadership-proof" aria-label="Leadership credentials">
              ${leadershipProof.map((item) => `<p>${item}</p>`).join("")}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function insightsSection() {
  return `
    <section class="section insights" id="insights" aria-labelledby="insights-title">
      <div class="insights-layout">
        <div class="insights-intro reveal">
          <span class="eyebrow">Insights</span>
          <h2 id="insights-title">Signals for leaders building durable technology operations.</h2>
          <p>
            A future home for essays, field notes, interviews, and practical guidance drawn from
            company building and advisory work.
          </p>
        </div>
        <div class="insight-stack">
          ${insights
            .map(
              (item) => `
                <article class="insight-card reveal">
                  <div class="insight-card-topline">
                    <span>${item.label}</span>
                    <small>Coming Soon</small>
                  </div>
                  <h3>${item.title}</h3>
                  <p>${item.body}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function contact() {
  return `
    <section class="section contact" id="contact" aria-labelledby="contact-title">
      ${sectionHeader(
        "Contact / Schedule",
        "Start with a clear next conversation.",
        "For advisory work, speaking, partnerships, venture conversations, or professional introductions.",
        "contact-title"
      )}
      <div class="contact-layout">
        <div class="schedule-panel reveal">
          <span class="card-kicker">Scheduling</span>
          <h3>Schedule a Meeting</h3>
          <p>
            Choose a quick connect time that works for advisory, speaking, partnership, or venture
            conversations.
          </p>
          <div class="lunacal-inline" aria-label="Lunacal scheduling calendar">
            <div id="my-lunacal-inline-quick-connect"></div>
          </div>
        </div>
        <form
          class="contact-form reveal"
          name="contact"
          method="post"
          action="https://formspree.io/f/mjgzyebd"
          data-contact-form
        >
          <div class="contact-card-intro">
            <span class="card-kicker">Information</span>
            <h3>Reach Out</h3>
            <p>
              Send a note for speaking, advisory, partnership, media, or professional introduction
              requests.
            </p>
          </div>
          <input type="hidden" name="_subject" value="New jamesmarkley.com inquiry" />
          <input type="hidden" name="_replyto" data-reply-to />
          <label>
            Name
            <input type="text" name="name" autocomplete="name" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" autocomplete="email" placeholder="you@example.com" required />
          </label>
          <label>
            Reason for reaching out
            <select name="reason">
              <option>Advisory conversation</option>
              <option>Speaking inquiry</option>
              <option>Partnership or venture discussion</option>
              <option>Professional introduction</option>
            </select>
          </label>
          <label>
            Message
            <textarea name="message" rows="5" placeholder="A few details about the opportunity" required></textarea>
          </label>
          <button class="button primary" type="submit">Send Inquiry ${iconArrow()}</button>
          <p class="form-status" data-form-status role="status" aria-live="polite"></p>
          <div class="social-links" aria-label="Social links">
            <a href="https://www.linkedin.com/in/jamesmarkley" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://www.facebook.com/jamesmarkleyofficial" target="_blank" rel="noreferrer">Facebook</a>
            <a href="mailto:hello@jamesmarkley.com">Email</a>
          </div>
        </form>
      </div>
    </section>
  `;
}

function footer() {
  return `
    <footer class="site-footer">
      <p>© ${new Date().getFullYear()} James Markley. Built for jamesmarkley.com.</p>
      <a href="#home">Back to top</a>
    </footer>
  `;
}

app.insertAdjacentHTML("beforeend", [about(), speaking(), insightsSection(), contact(), footer()].join(""));

function initializeLunacal() {
  const calendar = document.querySelector("#my-lunacal-inline-quick-connect");
  if (!calendar) return;

  (function (L, U, N) {
    const push = (api, args) => api.q.push(args);
    const doc = L.document;

    L.Lunacal =
      L.Lunacal ||
      function () {
        const lunacal = L.Lunacal;
        const args = arguments;

        if (!lunacal.loaded) {
          lunacal.ns = {};
          lunacal.q = lunacal.q || [];
          doc.head.appendChild(doc.createElement("script")).src = U;
          lunacal.loaded = true;
        }

        if (args[0] === N) {
          const api = function () {
            push(api, arguments);
          };
          const namespace = args[1];

          api.q = api.q || [];

          if (typeof namespace === "string") {
            lunacal.ns[namespace] = lunacal.ns[namespace] || api;
            push(lunacal.ns[namespace], args);
            push(lunacal, ["initNamespace", namespace]);
          } else {
            push(lunacal, args);
          }

          return;
        }

        push(lunacal, args);
      };

    if (!L.Cal) L.Cal = L.Lunacal;
  })(window, "https://app.lunacal.ai/embed/embed.js", "init");

  Lunacal("init", "quick-connect", { origin: "https://app.lunacal.ai" });
  Lunacal.config = Lunacal.config || {};
  Lunacal.config.forwardQueryParams = true;

  Lunacal.ns["quick-connect"]("inline", {
    elementOrSelector: "#my-lunacal-inline-quick-connect",
    config: { layout: "" },
    calLink: "jamesmarkley/quick-connect"
  });
  Lunacal.ns["quick-connect"]("preload", {
    calLink: "jamesmarkley/quick-connect",
    type: "inline",
    options: { prerenderIframe: true }
  });
  Lunacal.ns["quick-connect"]("ui", {
    theme: "dark",
    styles: { branding: {} },
    hideEventTypeDetails: false,
    layout: "",
    cssVarsPerTheme: {
      light: {
        "theme-border": "#2f403b",
        "theme-background-primary": "#d6b675",
        "theme-background-secondary": "#0d1816",
        "theme-background-card": "#101b19",
        "theme-background-base": "#FFFFFF",
        "theme-text-primary": "#07100e",
        "theme-text-secondary": "#f4f2ec",
        "theme-text-card": "#b6c5bd",
        "theme-text-base": "#f4f2ec",
        "theme-rounded-base": "20px",
        "theme-rounded-calendar": "24px",
        "theme-rounded-timeslot": "12px",
        "theme-rounded-day": "6px",
        "theme-rounded-button": "6px",
        "theme-shadow-calendar": "2px 2px 4px 0px #0000001A",
        "theme-shadow-button": "2px 2px 2px 0px #0000001A",
        "theme-shadow-timeslot": "0px 0px 0px 0px #000000",
        "theme-font-family": "Outfit"
      },
      dark: {
        "theme-border": "#2f403b",
        "theme-background-primary": "#d6b675",
        "theme-background-secondary": "#0d1816",
        "theme-background-card": "#101b19",
        "theme-background-base": "#000000",
        "theme-text-primary": "#07100e",
        "theme-text-secondary": "#f4f2ec",
        "theme-text-card": "#b6c5bd",
        "theme-text-base": "#f4f2ec",
        "theme-rounded-base": "20px",
        "theme-rounded-calendar": "24px",
        "theme-rounded-timeslot": "12px",
        "theme-rounded-day": "6px",
        "theme-rounded-button": "6px",
        "theme-shadow-calendar": "2px 2px 4px 0px #0000001A",
        "theme-shadow-button": "2px 2px 2px 0px #0000001A",
        "theme-shadow-timeslot": "0px 0px 0px 0px #000000",
        "theme-font-family": "Outfit"
      }
    },
    displayedContent: {
      image: false,
      name: false,
      designation: false,
      description: false,
      eventName: false,
      highlightBar: false
    },
    background: { type: "solid", color: "#07100e" },
    stylePreset: null
  });
}

initializeLunacal();

const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const sections = [...document.querySelectorAll("#app > .section")];

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  nav.classList.toggle("is-open", !isOpen);
});

nav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  }
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
});

function setActiveSection(hash, updateHistory = true) {
  if (!hash || hash === "#") return;

  const route = hash === "#ventures" ? "#companies" : hash;
  const target = sections.find((section) => "#" + section.id === route) || sections[0];

  document.body.classList.add("section-deck");
  sections.forEach((section) => {
    const isActive = section === target;
    section.classList.toggle("is-active", isActive);
    section.toggleAttribute("hidden", !isActive);
  });

  header.querySelectorAll('a[href^="#"]').forEach((link) => {
    const isCurrent = link.getAttribute("href") === "#" + target.id;
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });

  if (updateHistory) {
    history.pushState(null, "", "#" + target.id);
    const title = target.querySelector("h1, h2");
    title.setAttribute("tabindex", "-1");
    title.focus({ preventScroll: true });
  }
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const hash = link.getAttribute("href");

    if (hash === "#") {
      event.preventDefault();
      return;
    }

    if (hash && document.querySelector(hash)) {
      event.preventDefault();
      setActiveSection(hash);
    }
  });
});

setActiveSection(window.location.hash || "#home", false);

window.addEventListener("popstate", () => {
  setActiveSection(window.location.hash || "#home", false);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }
  },
  {
    rootMargin: "0px 0px -6% 0px",
    threshold: 0.04
  }
);

document.querySelectorAll(".reveal").forEach((element) => {
  const rect = element.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.9) {
    element.classList.add("is-visible");
    return;
  }

  revealObserver.observe(element);
});

document.querySelector("[data-contact-form]").addEventListener("submit", async (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const button = form.querySelector("button");
  const status = form.querySelector("[data-form-status]");
  const email = form.querySelector('input[name="email"]');
  const replyTo = form.querySelector("[data-reply-to]");

  if (replyTo && email) {
    replyTo.value = email.value;
  }

  const formData = new FormData(form);

  button.disabled = true;
  button.textContent = "Sending...";
  status.className = "form-status";
  status.textContent = "";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      let message = "Form submission failed";

      try {
        const data = await response.json();
        message = data?.errors?.map((error) => error.message).join(" ") || data?.message || message;
      } catch {
        message = response.statusText || message;
      }

      throw new Error(message);
    }

    form.reset();
    status.classList.add("is-success");
    status.textContent = "Thanks. Your inquiry has been sent.";
  } catch (error) {
    console.error("Contact form submission failed:", error);
    status.classList.add("is-error");
    status.textContent = error.message
      ? `Formspree could not send that message: ${error.message}`
      : "Something went wrong. Please email hello@jamesmarkley.com directly.";
  } finally {
    button.disabled = false;
    button.innerHTML = `Send Inquiry ${iconArrow()}`;
  }
});
