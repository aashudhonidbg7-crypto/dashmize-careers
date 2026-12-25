"use strict";
/* core / ui module. */
const ICON_PATHS = {
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
      arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
      pin: '<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
      briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2M3 12h18"/>',
      bookmark: '<path d="M6 4h12v17l-6-4-6 4Z"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
      code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',
      chart: '<path d="M4 20V5m0 15h17M8 15l4-4 4 2 4-7"/>',
      people: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-3c0-3 3-5 6-5s6 2 6 5v3m1-15a3 3 0 0 1 0 6m2 2c2 1 3 3 3 5v2"/>',
      design: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 10h16M10 10v10"/>',
      growth: '<path d="M4 20h16M6 17v-5m6 5V8m6 9V4"/>',
      operations: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
      check: '<path d="m5 12 4 4 10-10"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
      home: '<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3Z"/>',
      bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M10 21h4"/>',
      file: '<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v5h4M9 12h6m-6 4h6"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      edit: '<path d="m15 4 5 5-11 11H4v-5Z"/>',
      logout: '<path d="M10 4H4v16h6m4-12 4 4-4 4m-5-4h12"/>',
      chevron: '<path d="m9 6 6 6-6 6"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="M9 3h6l1 3 3 1 2 4-2 3v4l-4 3-3-2-3 2-4-3v-4l-2-3 2-4 3-1Z"/>',
      menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
      download: '<path d="M12 3v12m-5-5 5 5 5-5M4 18v3h16v-3"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>'
    };
    function icon(name, large = false) {
      return '<svg class="icon' + (large ? ' icon-large' : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICON_PATHS[name] || '') + '</svg>';
    }


    const TEAMS = [
      { name: "Engineering & AI", icon: "code", description: "Create intelligent, secure and scalable products that solve real problems.", detail: "Build the technology behind our AI-powered finance tools, ERP platforms and integrated business workflows." },
      { name: "Finance & Regulatory", icon: "chart", description: "Simplify the world of finance, compliance and regulatory information.", detail: "Combine domain expertise with research and product thinking to make complex regulations easier to understand." },
      { name: "Product & Design", icon: "design", description: "Turn customer needs into meaningful, intuitive product experiences.", detail: "Partner with engineers and researchers to design useful, accessible digital products from discovery through delivery." },
      { name: "Customer Experience", icon: "people", description: "Build relationships and help customers succeed with our products.", detail: "Support onboarding, customer education and adoption, then turn customer feedback into opportunities for improvement." },
      { name: "Sales & Growth", icon: "growth", description: "Connect more organizations with technology that helps them grow.", detail: "Work with customers and partners to understand their goals and identify solutions that make a genuine difference." },
      { name: "People & Operations", icon: "operations", description: "Help build the processes and environment in which our teams thrive.", detail: "Shape everyday operations, internal processes and the employee experience as the business grows." }
    ];

    const HIRING_STEPS = [
      { title: "Find your role", short: "Explore opportunities and choose the role that fits your interests.", detail: "Read the role description carefully, prepare a relevant CV and apply through the careers portal when applications are live." },
      { title: "Application review", short: "Your experience and skills are reviewed against the role.", detail: "The hiring team reviews your application and, where appropriate, contacts you for an introductory conversation." },
      { title: "Meet the team", short: "Connect with the team and discuss your work, skills and ideas.", detail: "Depending on the role, the process may include a practical discussion, work sample or technical interview. The team can explain the next steps." },
      { title: "Decision & onboarding", short: "Get clarity on the outcome and prepare for your next chapter.", detail: "If selected, you would receive formal offer details and onboarding information from the authorized hiring team." }
    ];

    const FAQS = [
      ["How do I find open roles?","Use Explore opportunities to search by keyword, department, work mode or location. Current openings are maintained by our recruitment team."],
      ["How do I apply?","Create a candidate account, complete your profile and attach your résumé. Select an open role and submit your application."],
      ["Can I save roles and apply later?","Yes. Sign in and bookmark any published vacancy to find it under Saved opportunities."],
      ["How can I track my application?","Open My applications in your candidate workspace to view the latest status and recruitment updates."],
      ["Can I apply to more than one role?","Yes, where your skills and experience match the requirements. Review each job description first."],
      ["What happens after an application?","The hiring team reviews your application. Check your candidate notification centre and application history for updates."],
      ["Will I be asked to pay to get a job?","Never send recruitment fees, deposits or sensitive financial information. Verify communications through official company channels."]
    ];

    /* 05. UTILITY FUNCTIONS ------------------------------------------------ */
    const main = document.getElementById("main-content");
    let toastTimeout;
    let currentRoute = "";

    // Always escape data interpolated into HTML, including URL search terms.
    function escapeHTML(value = "") {
      return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
    }
    // Stable routes for the deployable static website; hash routes for the portable review.
    const PUBLIC_ROUTES = {
      home:"/", jobs:"/explore-opportunities/", students:"/students-and-graduates/", life:"/work-with-us/",
      teams:"/our-teams/", hiring:"/how-we-hire/", programs:"/programs/", about:"/about-dashmize/", help:"/candidate-help/",
      privacy:"/privacy/", signin:"/candidate/sign-in/", register:"/candidate/sign-in/", reset:"/candidate/sign-in/",
      candidate:"/candidate/dashboard/", apply:"/candidate/apply/", admin:"/recruitment/"
    };
    const CANDIDATE_TABS=["overview","profile","applications","saved","documents","notifications","settings"];
    const ADMIN_TABS=["overview","jobs","job-editor","applications","application","candidates","candidate","activity","reports","signin"];
    function routeHref(hash) {
      if(!STATIC_MODE || !hash.startsWith("#") || hash==="#main-content") return hash;
      const [path,query=""] = hash.slice(1).split("?");
      const [route,arg] = path.split("/");
      const params=new URLSearchParams(query);
      let url=PUBLIC_ROUTES[route]||"/";
      if(route==="job"){url=PUBLIC_ROUTES.jobs;params.set("job",arg||"");}
      if(route==="apply"){params.set("job",arg||"");}
      if(route==="candidate"&&arg&&arg!=="overview")url+=encodeURIComponent(arg)+"/";
      if(route==="admin"&&arg&&arg!=="overview")url+=encodeURIComponent(arg)+"/";
      if(route==="register")params.set("mode","register");
      if(route==="reset")params.set("mode","reset");
      return url+(params.size?"?"+params.toString():"");
    }
    function rewritePageLinks(html) {return STATIC_MODE?html.replace(/href="(#[^"]+)"/g,(m,h)=>'href="'+routeHref(h)+'"'):html;}
    function navigate(hash) {if(STATIC_MODE)location.assign(routeHref(hash));else if(location.hash===hash)renderRoute({preserveScroll:true});else location.hash=hash;}
    function currentPath() {
      if(!STATIC_MODE)return location.hash.slice(1)||"home";
      let route=document.body.dataset.staticRoute;
      const params=new URLSearchParams(location.search||"");
      if(route==="jobs"&&params.has("job")){route="job/"+params.get("job");params.delete("job");}
      if(route==="apply"&&params.has("job")){route="apply/"+params.get("job");params.delete("job");}
      if(route==="signin"&&["register","reset"].includes(params.get("mode"))){route=params.get("mode");params.delete("mode");}
      return route+(params.size?"?"+params.toString():"");
    }
    function jobsURL(filters = {}) {
      const params = new URLSearchParams(Object.entries(filters).filter(([, value]) => Boolean(value)));
      return "#jobs" + (params.size ? "?" + params.toString() : "");
    }
    function options(values, selected, allLabel) {
      return '<option value="">' + escapeHTML(allLabel) + '</option>' + values.map(value =>
        '<option value="' + escapeHTML(value) + '"' + (value === selected ? ' selected' : '') + '>' + escapeHTML(value) + '</option>'
      ).join("");
    }
    const unique = key => [...new Set(JOBS.map(job => job[key]).filter(Boolean))].sort();
    function notice(message) {
      return '<div class="notice">' + icon("info") + '<p>' + message + '</p></div>';
    }
    function showToast(message) {
      const toast = document.getElementById("toast");
      toast.textContent = message;
      toast.classList.add("open");
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => toast.classList.remove("open"), 3200);
    }
    function updateHeader() {
      const signedIn = CareersService.isSignedIn();
      const candidateLink = document.getElementById("candidate-link");
      candidateLink.textContent = signedIn ? "My workspace" : "Candidate sign in";
      candidateLink.href = routeHref(signedIn ? "#candidate" : "#signin");
      document.getElementById("saved-count").textContent = CareersService.getSaved().length;
    }
    function breadcrumb(items) {
      return '<div class="breadcrumb" aria-label="Breadcrumb"><a href="#home">Careers home</a>' + items.map(item =>
        '<span aria-hidden="true">/</span>' + (item.href ? '<a href="' + item.href + '">' + escapeHTML(item.label) + '</a>' : '<span aria-current="page">' + escapeHTML(item.label) + '</span>')
      ).join("") + '</div>';
    }
    function pageHero(title, description, crumbs = []) {
      return '<section class="page-hero"><div class="container">' + breadcrumb(crumbs.length ? crumbs : [{ label: title }]) +
        '<h1>' + escapeHTML(title) + '</h1><p class="lead">' + escapeHTML(description) + '</p></div></section>';
    }
    function sectionHead(title, description, link = "", label = "") {
      return '<div class="section-head"><div><h2>' + escapeHTML(title) + '</h2><p>' + escapeHTML(description) + '</p></div>' +
        (link ? '<a class="text-link" href="' + link + '">' + escapeHTML(label) + icon("arrow") + '</a>' : '') + '</div>';
    }
    function photo(image, alt, className = "") {
      return image && (image.startsWith("data:") || image.startsWith("/assets/images/")) ? '<img src="' + image + '" alt="' + escapeHTML(alt) + '" class="' + className + '">' : '';
    }

    /* ======================================================================
       06. REUSABLE VIEW COMPONENTS
       ====================================================================== */
    function jobCard(job, showDescription = true) {
      const saved = CareersService.getSaved().includes(job.id);
      return `<article class="job-card">
        <div class="job-top">
          <div><div class="job-team">${escapeHTML(job.team)}</div>
            <h3><a href="#job/${escapeHTML(job.id)}">${escapeHTML(job.title)}</a></h3>
          </div>
          <button class="icon-button" type="button" data-save="${escapeHTML(job.id)}" aria-label="${saved ? "Remove saved" : "Save"} ${escapeHTML(job.title)}" aria-pressed="${saved}">${icon("bookmark")}</button>
        </div>
        <div class="job-meta">
          <span>${icon("pin")}${escapeHTML(job.location)}</span>
          <span>${icon("briefcase")}${escapeHTML(job.type)}</span>
        </div>
        ${showDescription ? '<p class="job-description">' + escapeHTML(job.summary) + '</p>' : ''}
        <div class="job-footer"><span class="tag">${escapeHTML(job.work)}</span><a class="text-link" href="#job/${escapeHTML(job.id)}">View role ${icon("arrow")}</a></div>
      </article>`;
    }
    function teamCard(team, detailed = false) {
      return `<article class="card team-card">
        <div class="team-icon">${icon(team.icon, true)}</div>
        <div><h3>${escapeHTML(team.name)}</h3><p>${escapeHTML(detailed ? team.detail : team.description)}</p></div>
        <a class="text-link" href="${jobsURL({ team: team.name })}">Explore roles ${icon("arrow")}</a>
      </article>`;
    }
    function journey() {
      return '<div class="journey">' + HIRING_STEPS.map((step, index) =>
        `<article class="journey-step"><div class="step-num">${index + 1}</div><h3>${escapeHTML(step.title)}</h3><p>${escapeHTML(step.short)}</p></article>`
      ).join("") + '</div>';
    }
    function faqList(items = FAQS) {
      return '<div class="faq-list">' + items.map(([question, answer]) =>
        '<details><summary>' + escapeHTML(question) + '</summary><p>' + escapeHTML(answer) + '</p></details>'
      ).join("") + '</div>';
    }
