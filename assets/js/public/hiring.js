"use strict";
/* public / hiring module. */
function renderHiring() {
      return pageHero("How we hire", "A transparent hiring journey, focused on your strengths, potential and fit for the role.") +
        `<section class="container section"><div class="detail-grid"><div>
          <h2>What to expect</h2><p class="muted">The following outlines our hiring journey. Interviews and timelines may vary by role depending on the hiring team.</p>
          <div class="expanded-process">${HIRING_STEPS.map((step,i) => '<article class="process-row"><span class="step-num">' + (i+1) + '</span><div><h3>' + escapeHTML(step.title) + '</h3><p>' + escapeHTML(step.detail) + '</p></div></article>').join("")}</div>
          <h2 style="margin-top:35px">Prepare for your application</h2>
          <ul class="muted"><li>Review the role requirements and match your CV to relevant experience.</li><li>Prepare examples that explain how you approach practical challenges.</li><li>Bring questions about the team, responsibilities and expectations.</li><li>Never share confidential information from a previous employer.</li></ul>
        </div><aside class="detail-side"><div class="card"><h3>Ready to explore?</h3><p class="subtle">Explore opportunities and review job requirements.</p><a class="btn btn-primary btn-block" href="#jobs">Search jobs</a><a class="btn btn-secondary btn-block" href="#signin">Candidate sign in</a></div><div class="card"><h3>Recruitment safety</h3><p class="subtle">Be cautious about payment requests, unofficial offers and requests for financial credentials. Always verify communications through official channels.</p><a href="#help" class="text-link">Candidate help ${icon("arrow")}</a></div></aside></div></section>`;
    }
