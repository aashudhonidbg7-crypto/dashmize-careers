"use strict";
/* public / programs module. */
function renderPrograms() {
      return pageHero("Career programs","Explore different paths to developing practical skills in technology, finance and business.") +
        `<section class="container section">
          ${sectionHead("Choose your career pathway","Proposed pathways for students, graduates and professionals. Specific program schedules and eligibility will be announced when approved.")}
          <div class="grid-3">
            ${[
              ["Technology internship","Develop software engineering fundamentals through practical tasks, product workflows, testing and documentation.",jobsURL({team:"Engineering & AI",type:"Internship"}),"Explore technology"],
              ["Finance & regulatory internship","Learn to work with financial information and regulatory research, explore tax and compliance workflows, and develop clear research skills.",jobsURL({team:"Finance & Regulatory",type:"Internship"}),"Explore finance"],
              ["Graduate career opportunities","Bring your academic knowledge into practical business contexts, grow your professional skills and contribute to real project work.",jobsURL({level:"Early career"}),"Explore graduate roles"],
              ["Experienced professionals","Explore opportunities to bring domain expertise, leadership, problem-solving and product experience into a growing technology organization.", "#jobs","Explore opportunities"],
              ["Learning & professional development","Learn about Dashmize's finance and regulatory education direction and relevant learning resources.","https://reg.dashmize.in","Explore regulatory learning"],
              ["Customer & business pathways","Explore roles in customer experience, operations and business growth, connecting technology with user needs.",jobsURL({team:"Customer Experience"}),"Explore customer roles"]
            ].map(([title,desc,url,label])=>`<article class="card"><h3>${title}</h3><p class="muted">${desc}</p><a class="text-link" href="${url}" ${url.startsWith("https:")?'target="_blank" rel="noopener noreferrer"':''}>${label} ${icon("arrow")}</a></article>`).join("")}
          </div>
        </section>
        <section class="container section section-divider"><h2>Prepare for your next step</h2><p class="lead">Explore the skills required for a role, build a relevant CV and be prepared to discuss your practical experience and interest in our business.</p><a class="btn btn-primary" href="#hiring">Understand our hiring process ${icon("arrow")}</a></section>`;
    }
