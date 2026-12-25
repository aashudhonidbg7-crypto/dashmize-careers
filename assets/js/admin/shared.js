"use strict";
/* admin / shared module. */
const pool=()=>MODEL.admin.applications;
const countStage=stage=>pool().filter(a=>a.status===stage).length;
function pipeline(){
 const stages=["Received","In review","Shortlisted","Interview","Offer","Hired","Not selected"];
 const max=Math.max(1,...stages.map(countStage));
 return '<div class="ws-pipeline">'+stages.map(s=>'<div class="ws-pipeline-row"><span>'+s+'</span><div class="ws-bar"><i style="width:'+Math.round(countStage(s)/max*100)+'%"></i></div><strong>'+countStage(s)+'</strong></div>').join("")+'</div>';
}
function adminApplicationsTable(apps){
 if(!apps.length)return emptyWorkspace("No applications found","Change your filters or return to the application list.",adminLink("applications"),"View applications");
 return '<div class="ws-table-wrap"><table class="ws-table"><thead><tr><th>Candidate</th><th>Position</th><th>Submitted</th><th>Stage</th><th></th></tr></thead><tbody>'+apps.map(a=>{const c=getCandidate(a.candidateId)||{};return `<tr><td><a class="table-primary" href="${adminLink("application",{id:a.id})}">${escape(c.name||"Candidate")}</a><small>${escape(a.id)}</small></td><td><span class="table-primary">${escape(a.jobTitle)}</span><small>${escape(a.team)}</small></td><td>${fmtDate(a.submittedAt)}</td><td>${chip(a.status)}</td><td><a class="text-link" href="${adminLink("application",{id:a.id})}">Review ${icon("chevron")}</a></td></tr>`;}).join("")+'</tbody></table></div>';
}
