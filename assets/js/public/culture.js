"use strict";
/* public / culture module. */
function renderLife() {
      return pageHero("Work with us", "A culture we aim to build around curiosity, ownership, collaboration and making technology more accessible.") +
        `<section class="container section">
          <div class="split-panel"><div class="culture-visual">${photo(CONFIG.cultureImage, "Illustrative technology team collaborating against a white studio backdrop.")}</div><div class="split-copy"><div class="eyebrow">Our purpose</div><h2>Make complex things simpler.</h2><p>Dashmize is building AI-powered business and finance solutions. We believe useful technology should be accessible and that great products start by understanding people.</p><p>Our proposed people philosophy is to create an environment where everyone can contribute, grow and take ownership of their work.</p><a class="btn btn-primary" href="#jobs">Explore opportunities ${icon("arrow")}</a></div></div>
        </section>
        <section class="section section-soft section-divider"><div class="container">
          ${sectionHead("What we want to stand for", "Principles that guide the careers experience and the kind of workplace we aim to create.")}
          <div class="grid-3">${[["Customer first","Understand the problem before building the solution."],["Learn continuously","Make room for questions, experiments and feedback."],["Act with ownership","Follow through, communicate clearly and improve the work."],["Build responsibly","Consider accuracy, privacy, reliability and real-world impact."],["Collaborate openly","Respect ideas and perspectives from all disciplines."],["Think long-term","Create systems and relationships that last."]].map(([title,desc]) => '<article class="card"><h3>' + title + '</h3><p class="muted">' + desc + '</p></article>').join("")}</div>
        </div></section>
        <section class="container section"><h2>Growth, learning and inclusion</h2><p class="lead">We aim for a workplace where opportunities are considered on relevant skills and potential, and where people can build their capabilities through meaningful work.</p><div class="notice">${icon("info")}<p>Employee benefits, flexibility arrangements and formal workplace policies will be published after they are finalized. Role-specific employment information will be provided during recruitment.</p></div><a class="btn btn-primary" href="#jobs">Find a role</a></section>`;
    }
