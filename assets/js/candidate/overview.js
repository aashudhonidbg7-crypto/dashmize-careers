"use strict";
/* candidate / overview module. */
function candidateOverview(){
 const p=profile(),apps=MODEL.applications,active=apps.filter(a=>!["Hired","Not selected","Withdrawn"].includes(a.status));
 const first=(p.name||account().name||"").split(" ")[0];
 const relevant=JOBS.filter(j=>!apps.some(a=>a.jobId===j.id)).slice(0,3);
 return wsHead("Welcome, "+first,"Manage your career journey and stay up to date with your applications.","#jobs","Explore opportunities")+
 `<div class="ws-kpi-grid">${stat("Applications",apps.length,"briefcase","All submitted applications",candidateLink("applications"))}${stat("In progress",active.length,"clock","Active recruitment stages",candidateLink("applications"))}${stat("Saved roles",MODEL.saved.length,"bookmark","Opportunities to revisit",candidateLink("saved"))}${stat("Unread updates",unreadCount(),"bell","Your recruitment updates",candidateLink("notifications"),true)}</div>
 <div class="ws-grid"><div class="ws-stack">
   <section class="ws-panel flush">${panelHead("My applications","Track your latest application status.",candidateLink("applications"),"View applications")}${candidateApplicationsTable(apps.slice(0,4))}</section>
   <section class="ws-panel">${panelHead("Recommended opportunities","Explore other roles at Dashmize.","#jobs","View all roles")}
    <div class="ws-recommend">${relevant.length?relevant.map(j=>'<div class="ws-recommend-row"><div><strong><a href="'+jobLink(j.id)+'">'+escape(j.title)+'</a></strong><small>'+escape(j.team)+' · '+escape(j.location)+'</small></div><a class="text-link" href="'+jobLink(j.id)+'">View role '+icon("chevron")+'</a></div>').join(""):'<p class="subtle">New opportunities will appear as roles become available.</p>'}</div></section>
   </div><div class="ws-stack">${profilePanel()}
   <section class="ws-panel">${panelHead("Recent notifications","",candidateLink("notifications"),"View all")}${notificationRows(MODEL.notifications.slice(0,3))}</section>
   <section class="ws-panel">${panelHead("Quick actions")}<div class="ws-action-list"><a class="ws-action" href="${candidateLink("documents")}">${icon("file")}<span>Manage résumé</span>${icon("chevron")}</a><a class="ws-action" href="${candidateLink("saved")}">${icon("bookmark")}<span>View saved roles</span>${icon("chevron")}</a><a class="ws-action" href="#help">${icon("info")}<span>Candidate support</span>${icon("chevron")}</a></div></section></div></div>`;
}
