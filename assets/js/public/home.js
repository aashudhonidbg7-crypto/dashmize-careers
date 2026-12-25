"use strict";
/* public / home module. */
function renderHome() {
      return `<section class="home-hero">
        <div class="container hero-layout">
          <div class="hero-copy">
            <div class="eyebrow">Careers at Dashmize</div>
            <h1>Build technology <span>that matters.</span></h1>
            <p class="lead">Join us in building AI-powered solutions that make finance, business and everyday operations simpler. Bring your ideas, your curiosity and your ambition.</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#jobs">Explore opportunities ${icon("arrow")}</a>
              <a class="btn btn-secondary" href="#about">Discover Dashmize</a>
            </div>
          </div>
          <div class="hero-art">${photo(CONFIG.heroImage, "Illustrative editorial studio portrait of three Indian technology professionals against a white background.")}</div>
        </div>
      </section>
      <div class="container search-wrap">
        <div class="search-panel">
          <form class="search-form" id="home-search">
            <div class="field search-field"><label for="home-keyword">Search opportunities</label>${icon("search")}<input id="home-keyword" name="q" type="search" placeholder="Job title, skill or keyword"></div>
            <div class="field"><label for="home-team">Business area</label><select name="team" id="home-team">${options(unique("team"), "", "All teams")}</select></div>
            <div class="field"><label for="home-location">Location</label><select name="location" id="home-location">${options(unique("location"), "", "All locations")}</select></div>
            <button class="btn btn-primary" type="submit">${icon("search")} Search jobs</button>
          </form>
        </div>
        <div class="popular">Explore: <a href="${jobsURL({ team:"Engineering & AI" })}">Technology</a><a href="${jobsURL({ team:"Finance & Regulatory" })}">Finance &amp; regulatory</a><a href="${jobsURL({ type:"Internship" })}">Internships</a><a href="${jobsURL({work:"Remote"})}">Remote roles</a></div>
      </div>

      <section class="container section">
        ${sectionHead("Find your place at Dashmize","Whether you are starting your career or bringing years of experience, explore the opportunities that match your ambitions.")}
        <div class="pathways">${CAREER_PATHWAYS.map(item => `<article class="pathway"><h3><a href="${item.href}">${escapeHTML(item.title)}</a></h3><p>${escapeHTML(item.text)}</p><a class="text-link" href="${item.href}" aria-label="Learn about ${escapeHTML(item.title)}">Discover ${icon("arrow")}</a></article>`).join("")}</div>
      </section>

      <section class="container section section-divider">
        <div class="intro-grid">
          <div><div class="eyebrow">Who we are</div><h2>Useful technology. <em>Real-world impact.</em></h2><a href="#about" class="text-link">Get to know Dashmize ${icon("arrow")}</a></div>
          <div class="intro-copy"><p>Dashmize is an AI-led technology brand focused on simplifying complex business and financial workflows. We are developing digital solutions that bring clarity to information, connect operations and make technology more accessible to the people who use it.</p><p>Our work spans regulatory intelligence, finance, enterprise software and business automation. From helping professionals understand complex tax and compliance updates to designing connected platforms for hotels, schools and hospitals, we start with practical needs and build technology around them.</p><p>Our ambition is to make artificial intelligence useful, reliable and approachable — through thoughtful products, responsible engineering and an understanding of the industries we serve.</p></div>
        </div>
      </section>

      <section class="container section section-divider">
        ${sectionHead("What we do","Explore the products and business areas that define our work.", "#about", "Our business")}
        ${productGrid()}
      </section>

      <section class="container section section-divider home-jobs">
        ${sectionHead("Explore career opportunities", "Find roles across technology, finance and customer experience.", "#jobs", "View all opportunities")}
        ${REVIEW_MODE?'<p class="subtle small">Illustrative openings shown for design review.</p>':""}
        ${JOBS.length?'<div class="grid-3">'+JOBS.slice(0,3).map(job=>jobCard(job)).join("")+'</div>':jobUnavailable()}
      </section>

      <section class="container section section-divider">
        <div class="split-panel">
          <div class="culture-visual">${photo(CONFIG.cultureImage, "Illustrative collaborative team working at a white desk in a white studio.")}</div>
          <div class="split-copy">
            <div class="eyebrow">Work with us</div>
            <h2>Bring your ideas.<br><em>Build something meaningful.</em></h2>
            <p>We aim to create an environment where different perspectives are valued, new ideas are encouraged and people can take responsibility for meaningful work.</p>
            <div class="values">
              <div class="value"><span class="value-check">${icon("check")}</span><div><strong>Make technology accessible</strong><p>Start with the people and problems we serve.</p></div></div>
              <div class="value"><span class="value-check">${icon("check")}</span><div><strong>Keep learning and improving</strong><p>Stay open to challenges, feedback and new ways of thinking.</p></div></div>
              <div class="value"><span class="value-check">${icon("check")}</span><div><strong>Build responsibly</strong><p>Care about quality, reliability and customer trust.</p></div></div>
            </div>
            <a href="#life" class="text-link">Explore life at Dashmize ${icon("arrow")}</a>
          </div>
        </div>
      </section>

      <section class="container section section-divider">
        ${sectionHead("Find your team","Discover the disciplines behind our products and business.", "#teams", "Meet our teams")}
        <div class="grid-3">${TEAMS.map(team=>teamCard(team)).join("")}</div>
      </section>
      <section class="section section-divider"><div class="container">
        ${sectionHead("Your journey to Dashmize","Learn what to expect from your first application to onboarding.", "#hiring", "How we hire")}
        ${journey()}
      </div></section>
      <section class="container section" style="padding-top:0">
        <div class="campus-banner">
          <div><div class="eyebrow">Students &amp; graduates</div><h2>Start with curiosity. <em>Grow with purpose.</em></h2><p>Explore internships, entry-level roles and career programs in technology, finance and business.</p></div>
          <a class="btn btn-primary" href="#students">Explore early careers ${icon("arrow")}</a>
        </div>
      </section>
      <section class="container section section-divider" style="padding-top:35px">
        ${sectionHead("Candidate questions","Find helpful information as you explore our careers experience.", "#help", "Candidate help")}
        ${faqList(FAQS.slice(0,4))}
      </section>`;
    }
