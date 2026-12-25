"use strict";
/* public / students module. */
function renderStudents() {
      return pageHero("Students & graduates", "Start building your career through practical projects, learning and real-world business problems.") +
        `<section class="container section">
          <div class="split-panel"><div class="split-copy"><div class="eyebrow">Early careers</div><h2>From classroom to real-world impact.</h2><p>Bring fresh ideas and curiosity to the intersection of AI, software, finance and business operations.</p><p>Explore how internships and entry-level positions could help students and graduates develop practical skills while contributing to technology products.</p><a class="btn btn-primary" href="${jobsURL({ type: "Internship" })}">Explore internships ${icon("arrow")}</a></div><div class="culture-visual">${photo(CONFIG.heroImage, "Illustrative editorial portrait of young technology professionals on a white studio background.")}</div></div>
        </section>
        <section class="section section-soft section-divider"><div class="container">
          ${sectionHead("Early-career pathways", "Find a pathway based on your interests and learning goals.")}
          <div class="grid-3">
            <article class="card team-card"><div class="team-icon">${icon("code", true)}</div><h3>Technology internships</h3><p>Learn software development, testing and collaborative engineering practices.</p><a class="text-link" href="${jobsURL({ team: "Engineering & AI", type: "Internship" })}">Explore technology ${icon("arrow")}</a></article>
            <article class="card team-card"><div class="team-icon">${icon("chart", true)}</div><h3>Finance & regulatory</h3><p>Explore accounting, finance, tax research and AI-assisted knowledge workflows.</p><a class="text-link" href="${jobsURL({ team: "Finance & Regulatory", type: "Internship" })}">Explore finance ${icon("arrow")}</a></article>
            <article class="card team-card"><div class="team-icon">${icon("people", true)}</div><h3>Graduate opportunities</h3><p>Develop foundational skills through roles designed for early-career professionals.</p><a class="text-link" href="${jobsURL({ level: "Early career" })}">Explore graduate roles ${icon("arrow")}</a></article>
          </div></div></section>
        <section class="container section">${sectionHead("Internship opportunities", "Explore current internship opportunities.", jobsURL({ type: "Internship" }), "All internships")}<div class="grid-2">${JOBS.filter(job => job.type === "Internship").map(job => jobCard(job)).join("")}</div></section>`;
    }
