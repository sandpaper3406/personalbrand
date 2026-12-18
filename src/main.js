const app = document.querySelector("#app");

function footer() {
  return `
    <footer class="site-footer">
      <p>© ${new Date().getFullYear()} James Markley. Built for jamesmarkley.com.</p>
      <a href="#home">Back to top</a>
    </footer>
  `;
}

app.insertAdjacentHTML("beforeend", footer());

function initializeLunacal() {
  const calendar = document.querySelector("#my-lunacal-inline-quick-connect");
  if (!calendar) return;

  const labelFrame = new MutationObserver(() => {
    const frame = calendar.querySelector("iframe");
    if (frame) {
      frame.title = "Schedule a 15-minute Quick Connect with James Markley";
      labelFrame.disconnect();
    }
  });
  labelFrame.observe(calendar, { childList: true, subtree: true });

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

let calendarInitialized = false;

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

  const contactAnchor = ["#schedule", "#inquiry"].includes(hash) ? document.getElementById(hash.slice(1)) : null;
  const route = contactAnchor ? "#contact" : hash === "#ventures" ? "#companies" : hash;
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

  if (target.id === "contact" && !calendarInitialized) {
    initializeLunacal();
    calendarInitialized = true;
  }

  if (contactAnchor) {
    contactAnchor.scrollIntoView({ behavior: "instant", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  if (updateHistory) {
    history.pushState(null, "", contactAnchor ? hash : "#" + target.id);
    const title = (contactAnchor || target).querySelector("h1, h2, h3");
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
      if (link.hasAttribute("data-speaking-inquiry")) {
        document.querySelector('.contact-form select[name="reason"]').value = "Speaking inquiry";
      }
      setActiveSection(hash);
    }
  });
});

setActiveSection(window.location.hash || "#home", false);

window.addEventListener("popstate", () => {
  setActiveSection(window.location.hash || "#home", false);
});

document.querySelector("[data-contact-form]").addEventListener("submit", async (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const button = form.querySelector("button");
  const status = form.querySelector("[data-form-status]");
  if (button.disabled) return;
  const email = form.querySelector('input[name="email"]');
  const replyTo = form.querySelector("[data-reply-to]");

  if (replyTo && email) {
    replyTo.value = email.value;
  }

  const formData = new FormData(form);

  button.disabled = true;
  button.textContent = "Sending…";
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
    status.classList.add("is-error");
    status.textContent = "Your inquiry could not be sent. " + error.message + " You can also email hello@jamesmarkley.com.";
  } finally {
    button.disabled = false;
    button.textContent = "Send inquiry";
  }
});
