"use strict";
/* candidate / application table module. */
function candidateApplicationsTable(items){
 if(!items.length)return emptyWorkspace("No applications yet","Explore open opportunities and apply for a role that matches your experience.","#jobs","Explore opportunities");
 return '<div class="ws-table-wrap"><table class="ws-table"><thead><tr><th>Position / reference</th><th>Applied</th><th>Status</th><th> </th></tr></thead><tbody>'+items.map(a=>`<tr><td><a class="table-primary" href="${candidateLink("applications",{focus:a.id})}">${escape(a.jobTitle)}</a><small>${escape(a.team)} · ${escape(a.id)}</small></td><td>${fmtDate(a.submittedAt)}</td><td>${chip(a.status)}</td><td><a class="text-link" href="${candidateLink("applications",{focus:a.id})}">View ${icon("chevron")}</a></td></tr>`).join("")+'</tbody></table></div>';
}
