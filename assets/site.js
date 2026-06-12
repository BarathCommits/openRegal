// ── Configuration (set before production launch) ──────────────────────────
// Interactive demo (GitHub Pages): "https://your-org.github.io/openRegal_Demo/"
const OPENREGAL_DEMO_URL = "https://youtu.be/bABYSNRC0d8";
// Demo request form (Google Forms): "https://forms.gle/..."
const OPENREGAL_FORM_URL = "https://forms.gle/paqSysrspV1AqubY6";
const OPENREGAL_FORM_EMBED_SRC =
  "https://docs.google.com/forms/d/e/1FAIpQLSdJSQuDftNNgUmV7IfOmX63P1rr8bArm4dYmhclluG-TQx9Vw/viewform?embedded=true";
// Public site URL for share previews: "https://your-org.github.io/openRegal"
const OPENREGAL_SITE_URL = "";

function siteBasePath() {
  const onBlog = /\/blog(\/|$)/.test(location.pathname || "");
  return onBlog ? ".." : ".";
}

function contactFormHref() {
  if (OPENREGAL_FORM_URL) return OPENREGAL_FORM_URL;
  return `${siteBasePath()}/contact.html#form`;
}

function applyFormLinks() {
  const onContact = /contact\.html$/i.test((location.pathname || "").split("/").pop() || "");

  document.querySelectorAll("[data-form-external]").forEach((el) => {
    if (!OPENREGAL_FORM_URL) return;
    el.setAttribute("href", OPENREGAL_FORM_URL);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll('a[href*="contact.html#form"]:not([data-form-external])').forEach((el) => {
    if (onContact) {
      el.setAttribute("href", "#form");
      el.removeAttribute("target");
      el.removeAttribute("rel");
      return;
    }
    el.setAttribute("href", contactFormHref());
    if (OPENREGAL_FORM_URL) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });
}

function setupFormEmbed() {
  const mount = document.querySelector("[data-form-embed]");
  if (!mount || !OPENREGAL_FORM_EMBED_SRC) return;

  const iframe = document.createElement("iframe");
  iframe.src = OPENREGAL_FORM_EMBED_SRC;
  iframe.title = "Request a demo — openRegal";
  iframe.loading = "lazy";
  iframe.setAttribute("frameborder", "0");
  iframe.setAttribute("marginheight", "0");
  iframe.setAttribute("marginwidth", "0");
  mount.appendChild(iframe);
}

function applyDemoLinks() {
  document.querySelectorAll("[data-demo-link]").forEach((el) => {
    if (OPENREGAL_DEMO_URL) {
      el.setAttribute("href", OPENREGAL_DEMO_URL);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      el.removeAttribute("title");
    } else {
      el.setAttribute("href", contactFormHref());
      el.setAttribute("title", "Request access to the interactive demo");
      const label = (el.textContent || "").trim();
      if (/interactive demo/i.test(label)) {
        el.textContent = label
          .replace(/Try the interactive demo/i, "Request demo access")
          .replace(/Try interactive demo/i, "Request demo access")
          .replace(/Walk through in the interactive demo/i, "Request a guided walkthrough");
      }
    }
  });
}

const BLOG_NAV = [
  {
    id: "europe",
    label: "Europe",
    articles: [
      { title: "The EU AI Act: what enterprises need to know in 2026", slug: "eu-ai-act-enterprise-guide.html" },
      { title: "EU AI Act high-risk systems checklist", slug: "eu-ai-act-high-risk-checklist.html" },
    ],
  },
  {
    id: "americas",
    label: "Americas",
    articles: [
      { title: "US AI regulation in 2026", slug: "us-ai-regulation-federal-state-2026.html" },
      { title: "California and Colorado AI laws", slug: "california-colorado-ai-act-compliance.html" },
      { title: "Cross-border AI governance in the Americas", slug: "americas-cross-border-ai-governance.html" },
    ],
  },
  {
    id: "asia",
    label: "Asia-Pacific",
    articles: [
      { title: "Singapore's AI governance framework", slug: "singapore-ai-governance-framework.html" },
      { title: "China's AI rules for enterprises", slug: "china-ai-regulations-enterprise-guide.html" },
      { title: "APAC: India, Japan, and South Korea", slug: "apac-ai-governance-india-japan-korea.html" },
    ],
  },
  {
    id: "issues",
    label: "Enterprise issues",
    articles: [
      { title: "Air Canada chatbot liability", slug: "air-canada-chatbot-liability.html" },
      { title: "Shadow AI and the Samsung lesson", slug: "shadow-ai-enterprise-data-leaks.html" },
      { title: "Deepfake CFO fraud", slug: "deepfake-ceo-fraud-enterprise.html" },
      { title: "Fake legal citations in court", slug: "ai-hallucinations-courtroom-liability.html" },
      { title: "Employment AI bias enforcement", slug: "employment-ai-bias-enforcement.html" },
      { title: "GDPR meets AI fines", slug: "gdpr-ai-enforcement-fines.html" },
      { title: "Italy's ChatGPT suspension", slug: "italy-chatgpt-ban-privacy-lesson.html" },
      { title: "Public-sector AI failures", slug: "public-sector-ai-failures-accountability.html" },
    ],
  },
  {
    id: "platform",
    label: "Platform & practice",
    articles: [
      { title: "NIST AI RMF in practice", slug: "nist-ai-rmf-practical-guide.html" },
      { title: "Governing multi-agent AI", slug: "governing-multi-agent-ai.html" },
      { title: "Deploy gates: stopping ungoverned AI", slug: "deploy-gates-ungoverned-ai.html" },
      { title: "Runtime policy enforcement", slug: "runtime-policy-enforcement.html" },
      { title: "AI compliance evidence & audits", slug: "ai-compliance-evidence-audits.html" },
      { title: "Dual-portal engineering & GRC", slug: "dual-portal-engineering-grc.html" },
      { title: "Tool allowlists & agent security", slug: "tool-allowlists-agent-security.html" },
      { title: "Regal AI automated assessment", slug: "regal-ai-automated-risk-assessment.html" },
    ],
  },
];

const PRODUCT_NAV = [
  {
    id: "assessment",
    label: "Assessment",
    items: [{ title: "Regal AI", anchor: "regal-ai-detail" }],
  },
  {
    id: "portals",
    label: "Portals",
    items: [
      { title: "Engineering Portal", anchor: "engineering-detail" },
      { title: "AI Governance Console", anchor: "governance-detail" },
    ],
  },
  {
    id: "controls",
    label: "Controls",
    items: [
      { title: "Deploy Gate", anchor: "deploy-gate-detail" },
      { title: "Compliance Evidence", anchor: "compliance-evidence-detail" },
      { title: "Runtime Enforcer", anchor: "runtime-enforcer-detail" },
    ],
  },
];

function isOnBlog() {
  const path = location.pathname || "";
  return /\/blog(\/|$)/.test(path) || path.endsWith("blog.html");
}

function isOnProduct() {
  const path = location.pathname || "";
  return path.endsWith("product.html");
}

function productIndexHref() {
  return `${siteBasePath()}/product.html`;
}

function productAnchorHref(anchor) {
  return isOnProduct() ? `#${anchor}` : `${productIndexHref()}#${anchor}`;
}

function blogIndexHref() {
  return `${siteBasePath()}/blog.html`;
}

function blogCategoryHref(id) {
  return `${blogIndexHref()}?category=${encodeURIComponent(id)}`;
}

function blogArticleHref(slug) {
  const onArticle = /\/blog\/[^/]+\.html$/.test(location.pathname || "");
  return onArticle ? `./${slug}` : `${siteBasePath()}/blog/${slug}`;
}

function renderBlogNav() {
  const desktop = document.querySelector("[data-blog-nav-desktop]");
  const mobile = document.querySelector("[data-blog-nav-mobile]");
  if (!desktop && !mobile) return;

  const cols = BLOG_NAV.map((section) => {
    const links = section.articles
      .map(
        (a) =>
          `<a role="menuitem" href="${blogArticleHref(a.slug)}">${a.title}</a>`
      )
      .join("");
    return `<div class="nav-dropdown-col">
      <a class="nav-dropdown-heading-link" href="${blogCategoryHref(section.id)}">${section.label}</a>
      ${links}
    </div>`;
  }).join("");

  if (desktop) {
    desktop.className = "nav-dropdown";
    desktop.dataset.navDropdown = "";
    desktop.innerHTML = `<button type="button" class="nav-dropdown-trigger" data-blog-nav-trigger aria-expanded="false" aria-haspopup="true" aria-controls="blog-nav-panel">
      Blog <span class="nav-dropdown-caret" aria-hidden="true">▾</span>
    </button>
    <div id="blog-nav-panel" class="nav-dropdown-panel" role="menu" hidden>
      <a class="nav-dropdown-all" role="menuitem" href="${blogIndexHref()}">All articles</a>
      <div class="nav-dropdown-grid">${cols}</div>
    </div>`;
  }

  if (mobile) {
    const nested = BLOG_NAV.map((section) => {
      const links = section.articles
        .map((a) => `<a href="${blogArticleHref(a.slug)}">${a.title}</a>`)
        .join("");
      return `<details class="mobile-nav-dropdown-nested">
        <summary>${section.label}</summary>
        ${links}
      </details>`;
    }).join("");

    mobile.innerHTML = `<details class="mobile-nav-dropdown">
      <summary>Blog</summary>
      <div class="mobile-nav-dropdown-body">
        <a href="${blogIndexHref()}">All articles</a>
        ${nested}
      </div>
    </details>`;
  }
}

function renderProductNav() {
  const desktop = document.querySelector("[data-product-nav-desktop]");
  const mobile = document.querySelector("[data-product-nav-mobile]");
  if (!desktop && !mobile) return;

  const cols = PRODUCT_NAV.map((section) => {
    const links = section.items
      .map((p) => `<a role="menuitem" href="${productAnchorHref(p.anchor)}">${p.title}</a>`)
      .join("");
    return `<div class="nav-dropdown-col">
      <p class="nav-dropdown-heading">${section.label}</p>
      ${links}
    </div>`;
  }).join("");

  if (desktop) {
    desktop.className = "nav-dropdown";
    desktop.dataset.navDropdown = "";
    desktop.innerHTML = `<button type="button" class="nav-dropdown-trigger" data-product-nav-trigger aria-expanded="false" aria-haspopup="true" aria-controls="product-nav-panel">
      Product <span class="nav-dropdown-caret" aria-hidden="true">▾</span>
    </button>
    <div id="product-nav-panel" class="nav-dropdown-panel nav-dropdown-panel--product" role="menu" hidden>
      <a class="nav-dropdown-all" role="menuitem" href="${productIndexHref()}">All products</a>
      <div class="nav-dropdown-grid">${cols}</div>
    </div>`;
  }

  if (mobile) {
    const nested = PRODUCT_NAV.map((section) => {
      const links = section.items
        .map((p) => `<a href="${productAnchorHref(p.anchor)}">${p.title}</a>`)
        .join("");
      return `<details class="mobile-nav-dropdown-nested">
        <summary>${section.label}</summary>
        ${links}
      </details>`;
    }).join("");

    mobile.innerHTML = `<details class="mobile-nav-dropdown">
      <summary>Product</summary>
      <div class="mobile-nav-dropdown-body">
        <a href="${productIndexHref()}">All products</a>
        ${nested}
      </div>
    </details>`;
  }
}

function setCurrentNav() {
  const path = (location.pathname || "").split("/").pop() || "index.html";
  const onBlog = isOnBlog();
  const onProduct = isOnProduct();
  document.querySelectorAll("[data-nav-link]").forEach((a) => {
    const href = a.getAttribute("href");
    if (!href) return;
    const hrefFile = href.split("#")[0].split("/").pop();
    const isCurrent = hrefFile === path || (onBlog && hrefFile === "blog.html");
    if (isCurrent) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  const blogTrigger = document.querySelector("[data-blog-nav-trigger]");
  if (blogTrigger) {
    if (onBlog) blogTrigger.setAttribute("aria-current", "page");
    else blogTrigger.removeAttribute("aria-current");
  }
  const productTrigger = document.querySelector("[data-product-nav-trigger]");
  if (productTrigger) {
    if (onProduct) productTrigger.setAttribute("aria-current", "page");
    else productTrigger.removeAttribute("aria-current");
  }
}

function setupNavDropdowns() {
  document.querySelectorAll("[data-nav-dropdown]").forEach((dropdown) => {
    const trigger = dropdown.querySelector(".nav-dropdown-trigger");
    const panel = dropdown.querySelector(".nav-dropdown-panel");
    if (!trigger || !panel) return;

    const close = () => {
      dropdown.dataset.open = "false";
      trigger.setAttribute("aria-expanded", "false");
      panel.hidden = true;
    };
    const open = () => {
      document.querySelectorAll("[data-nav-dropdown][data-open='true']").forEach((d) => {
        if (d === dropdown) return;
        d.dataset.open = "false";
        const t = d.querySelector(".nav-dropdown-trigger");
        const p = d.querySelector(".nav-dropdown-panel");
        if (t) t.setAttribute("aria-expanded", "false");
        if (p) p.hidden = true;
      });
      dropdown.dataset.open = "true";
      trigger.setAttribute("aria-expanded", "true");
      panel.hidden = false;
    };

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dropdown.dataset.open === "true";
      if (isOpen) close();
      else open();
    });

    panel.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));

    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  });
}

function setupMobileNav() {
  const btn = document.querySelector("[data-menu-btn]");
  const panel = document.querySelector("[data-mobile-nav]");
  if (!btn || !panel) return;

  const close = () => {
    panel.setAttribute("data-open", "false");
    btn.setAttribute("aria-expanded", "false");
  };
  const open = () => {
    panel.setAttribute("data-open", "true");
    btn.setAttribute("aria-expanded", "true");
  };

  btn.addEventListener("click", () => {
    const isOpen = panel.getAttribute("data-open") === "true";
    if (isOpen) close();
    else open();
  });

  panel.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function buildMailtoBody(payload) {
  const lines = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company: ${payload.company}`,
    payload.role ? `Role: ${payload.role}` : "",
    payload.team ? `Team: ${payload.team}` : "",
    payload.interest ? `Interest: ${payload.interest}` : "",
    payload.message ? `\nMessage:\n${payload.message}` : "",
  ].filter(Boolean);
  return lines.join("\n");
}

function setupContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const toast = document.querySelector("[data-form-toast]");
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(form);
    if (data.get("_gotcha")) return;

    const payload = Object.fromEntries(data.entries());
    const required = ["name", "email", "company"];
    const missing = required.filter((k) => !String(payload[k] || "").trim());

    if (missing.length) {
      if (toast) {
        toast.textContent = "Please fill in your name, work email, and company.";
        toast.setAttribute("data-show", "true");
      }
      return;
    }

    if (submitBtn) submitBtn.disabled = true;

    try {
      if (OPENREGAL_FORM_URL) {
        const res = await fetch(OPENREGAL_FORM_URL, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("Form submission failed");
        if (toast) {
          toast.textContent = "Thanks — we received your request and will be in touch within one business day.";
          toast.setAttribute("data-show", "true");
        }
        form.reset();
      } else {
        const subject = encodeURIComponent("openRegal demo request");
        const body = encodeURIComponent(buildMailtoBody(payload));
        window.location.href = `mailto:info@openregal.com?subject=${subject}&body=${body}`;
        if (toast) {
          toast.textContent = "Opening your email client — send the message to complete your request.";
          toast.setAttribute("data-show", "true");
        }
      }
    } catch {
      if (toast) {
        toast.textContent =
          "Something went wrong. Please email info@openregal.com directly and we'll respond shortly.";
        toast.setAttribute("data-show", "true");
      }
    } finally {
      setTimeout(() => {
        if (submitBtn) submitBtn.disabled = false;
      }, 800);
    }
  });
}

function setFooterYear() {
  const y = document.querySelector("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());
}

function setupBlogFilter() {
  const nav = document.querySelector("[data-blog-filter]");
  if (!nav) return;

  const featured = document.querySelector(".blog-featured");
  const sections = [...document.querySelectorAll("[data-blog-category]")];
  const buttons = [...nav.querySelectorAll("[data-filter]")];

  const apply = (filter) => {
    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.filter === filter ? "true" : "false");
    });
    if (featured) featured.hidden = filter !== "all" && filter !== "issues";

    sections.forEach((section) => {
      const show = filter === "all" || section.dataset.blogCategory === filter;
      section.hidden = !show;
    });
  };

  nav.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    apply(btn.dataset.filter || "all");
  });

  const params = new URLSearchParams(location.search);
  const category = params.get("category");
  if (category) apply(category);
}

function setupVideoPrivacy() {
  document.querySelectorAll("[data-youtube-embed]").forEach((wrap) => {
    const id = wrap.dataset.youtubeEmbed;
    if (!id) return;
    const btn = wrap.querySelector("[data-youtube-load]");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
      iframe.title = wrap.dataset.youtubeTitle || "Product demo video";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      wrap.innerHTML = "";
      wrap.appendChild(iframe);
    });
  });
}

function setCanonicalUrl() {
  const link = document.querySelector("[data-canonical]");
  if (!link || !OPENREGAL_SITE_URL) return;
  const path = location.pathname.replace(/\/index\.html$/, "/").replace(/^\//, "");
  link.setAttribute("href", `${OPENREGAL_SITE_URL.replace(/\/$/, "")}/${path}${location.hash}`);
}

function main() {
  renderProductNav();
  renderBlogNav();
  applyFormLinks();
  applyDemoLinks();
  setupFormEmbed();
  setCurrentNav();
  setupNavDropdowns();
  setupMobileNav();
  setupContactForm();
  setupBlogFilter();
  setupVideoPrivacy();
  setCanonicalUrl();
  setFooterYear();
}

main();
