"use strict";
/* public / jobs module. */
function renderJobs(params) {
      const filters = {
        q: params.get("q") || "", team: params.get("team") || "", location: params.get("location") || "",
        type: params.get("type") || "", work: params.get("work") || "", level: params.get("level") || "", sort: params.get("sort") || "recommended"
      };
      const query = filters.q.trim().toLowerCase();
      const matches = JOBS.filter(job =>
        (!query || [job.title, job.team, job.summary, job.product, ...(job.qualifications||[])].join(" ").toLowerCase().includes(query)) &&
        ["team", "location", "type", "work", "level"].every(key => !filters[key] || job[key] === filters[key])
      );
      if (filters.sort === "title") matches.sort((a, b) => a.title.localeCompare(b.title));
      return pageHero("Explore opportunities", "Find a role that matches your interests, experience and career goals.", [{ label: "Explore jobs" }]) +
        `<section class="container section">
          
          <div class="results-layout">
            <aside class="card filter-card">
              <h2>Filter jobs</h2>
              <form id="job-filters">
                <div class="field"><label for="filter-q">Keyword</label><input type="search" name="q" id="filter-q" placeholder="Job title or skill" value="${escapeHTML(filters.q)}"></div>
                ${[["team","Team","All teams"],["location","Location","All locations"],["work","Work mode","Any work mode"],["type","Employment type","All employment types"],["level","Experience level","All experience levels"]].map(([key,label,all]) =>
                  '<div class="field"><label for="filter-' + key + '">' + label + '</label><select name="' + key + '" id="filter-' + key + '">' + options(unique(key), filters[key], all) + '</select></div>'
                ).join("")}
                <input type="hidden" name="sort" value="${filters.sort === 'title' ? 'title' : 'recommended'}">
                <div class="filter-actions"><button class="btn btn-primary btn-block" type="submit">Apply filters</button><a class="btn btn-secondary btn-block" href="#jobs">Clear filters</a></div>
              </form>
            </aside>
            <div>
              <div class="results-head"><h2>${matches.length} ${matches.length === 1 ? "role" : "roles"} found</h2><label class="small">Sort by <select id="job-sort" aria-label="Sort results"><option value="recommended" ${filters.sort !== 'title' ? 'selected' : ''}>Recommended</option><option value="title" ${filters.sort === 'title' ? 'selected' : ''}>Job title (A–Z)</option></select></label></div>
              <div class="results-list">${matches.length ? matches.map(job => jobCard(job)).join("") : jobUnavailable(true)}</div>
            </div>
          </div>
        </section>`;
    }

    function renderJob(id) {
      const job = JOBS.find(item => item.id === id);
      if (!job) return MODEL.jobsStatus==="loading"?pageHero("Explore opportunities","Loading role information…"):renderNotFound();
      const isSaved = CareersService.getSaved().includes(id);
      const applied = CareersService.getApplications().some(item => item.jobId === id && item.status !== "Withdrawn");
      const list = (items=[]) => '<ul>' + items.map(item => '<li>' + escapeHTML(item) + '</li>').join("") + '</ul>';
      return `<section class="page-hero"><div class="container detail-title">
        ${breadcrumb([{ label: "Explore jobs", href: "#jobs" }, { label: job.title }])}
        <div class="eyebrow">${escapeHTML(job.team)}</div><h1>${escapeHTML(job.title)}</h1>
        <div class="job-meta"><span>${icon("pin")}${escapeHTML(job.location)}</span><span>${icon("briefcase")}${escapeHTML(job.type)}</span><span>${icon("clock")}${escapeHTML(job.level)}</span><span class="tag">${escapeHTML(job.work)}</span></div>
      </div></section>
      <section class="container section">
        
        <div class="detail-grid">
          <article class="detail-body">
            <h2>About the role</h2><p>${escapeHTML(job.summary)} You would work with a cross-functional team focused on practical customer outcomes, clear communication and continuous improvement.</p>
            <h2>What you would do</h2>${list(job.responsibilities)}
            <h2>What you bring</h2>${list(job.qualifications)}
            <h2>Good to have</h2>${list(job.nice)}
            <h2>How we think about our work</h2><p>We value learning, reliable execution and thoughtful collaboration. The proposed role design gives candidates room to contribute ideas and solve genuine business problems.</p>
            <h2>Hiring process</h2><p>Application review, an introductory conversation and role-specific evaluation may be included. The final process would be communicated by the hiring team.</p><a class="text-link" href="#hiring">See the hiring process ${icon("arrow")}</a>
          </article>
          <aside class="detail-side">
            <div class="card">
              <h3>Role overview</h3>
              <dl class="info-list">
                ${[["Job reference",job.id],["Team",job.team],["Product area",job.product],["Location",job.location],["Work mode",job.work],["Employment",job.type],["Career level",job.level]].map(([label,value]) => '<div><dt>' + label + '</dt><dd>' + escapeHTML(value) + '</dd></div>').join("")}
              </dl>
              <a href="${applied ? "#candidate/applications" : "#apply/" + id}" class="btn btn-primary btn-block">${applied ? "View my application" : "Apply now"} ${icon("arrow")}</a>
              <button type="button" class="btn btn-secondary btn-block" data-save="${escapeHTML(id)}" aria-pressed="${isSaved}">${icon("bookmark")} <span data-save-label>${isSaved ? "Saved role" : "Save role"}</span></button>
            </div>
            <div class="card"><h3>Need help?</h3><p class="subtle">Review common application questions and the candidate experience.</p><a class="text-link" href="#help">Candidate support ${icon("arrow")}</a></div>
          </aside>
        </div>
        <hr class="separator">
        ${sectionHead("More opportunities", "Explore related roles.", "#jobs", "All roles")}
        <div class="grid-3">${JOBS.filter(item => item.id !== id).sort((a,b) => Number(b.team === job.team) - Number(a.team === job.team)).slice(0,3).map(item => jobCard(item)).join("")}</div>
      </section>`;
    }
