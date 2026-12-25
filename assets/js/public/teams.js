"use strict";
/* public / teams module. */
function renderTeams() {
      return pageHero("Find your team", "Explore the functions and disciplines behind Dashmize's technology and business solutions.") +
        `<section class="container section">${sectionHead("Teams at Dashmize", "Choose an area that aligns with your skills or the kind of impact you want to make.")}
        <div class="grid-3">${TEAMS.map(team => teamCard(team, true)).join("")}</div></section>
        <section class="section section-soft section-divider"><div class="container">
          ${sectionHead("Products we are building", "Technology designed around practical business and finance needs.")}
          <div class="grid-2">
            ${[["Dashmize Regulatory","AI-assisted regulatory intelligence and finance learning.","https://reg.dashmize.in"],["Dashmize Hotel ERP","Technology to simplify hotel operations, guest management and business workflows.","https://hotel.dashmize.in"],["Dashmize School ERP","Digital solutions for educational institutions and administration.","https://edu.dashmize.in"],["Dashmize Hospital ERP","Business workflows for healthcare operations and administration.","https://hms.dashmize.in"]].map(([title,desc,url]) => '<article class="card"><h3>' + title + '</h3><p class="muted">' + desc + '</p><a class="text-link" href="' + url + '" target="_blank" rel="noopener noreferrer">Explore product ↗</a></article>').join("")}
          </div></div></section>`;
    }
