"use strict";
/* public / company content module. */
/* Company content can be maintained independently of role data. */
    const PRODUCT_AREAS = [
      { name: "Dashmize Regulatory", text: "AI-assisted regulatory intelligence that helps finance professionals, businesses and students understand important updates, explore compliance topics and connect regulatory information with practical next steps.", href: "https://reg.dashmize.in" },
      { name: "Hotel management ERP", text: "Connected hotel operations, from reservations and guest management to front-office workflows, billing, reporting and the automation of repetitive everyday tasks.", href: "https://hotel.dashmize.in" },
      { name: "School management ERP", text: "Digital administration and school operations, designed around student information, attendance, fee management and the efficient coordination of institutional work.", href: "https://edu.dashmize.in" },
      { name: "Hospital management ERP", text: "Technology for healthcare administration and operational workflows, with a focus on organizing information and making everyday institutional processes more manageable.", href: "https://hms.dashmize.in" },
      { name: "Business dashboards & automation", text: "Custom dashboards, analytics and integrated business workflows that help organizations understand information, reduce manual effort and make informed decisions.", href: "https://dashmize.in" },
      { name: "AI-powered finance", text: "Our planned direction is to connect financial knowledge, compliance and intelligent automation so people can navigate complex finance processes with greater clarity.", href: "https://dashmize.in" }
    ];
    const CAREER_PATHWAYS = [
      { title: "Explore opportunities", text: "Find a role aligned with your interests and skills.", href:"#jobs" },
      { title: "Students & graduates", text: "Discover internships and early-career pathways.", href:"#students" },
      { title: "Work with us", text: "Learn about our culture, values and purpose.", href:"#life" },
      { title: "How we hire", text: "Understand the steps in your candidate journey.", href:"#hiring" },
      { title: "Programs", text: "Explore learning and professional development pathways.", href:"#programs" }
    ];
    function productGrid() {
      return '<div class="product-grid">' + PRODUCT_AREAS.map(item => `<article class="product-item"><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.text)}</p><a class="text-link" href="${item.href}" target="_blank" rel="noopener noreferrer">Explore product ${icon("arrow")}</a></article>`).join("") + '</div>';
    }
