"use strict";
/* admin / reports module. */
function adminReports(){
 const d=MODEL.admin,live=d.jobs.filter(j=>j.status==="Published");
 return wsHead("Recruitment reports","Review recruitment activity and application-stage distribution.")+'<div class="ws-export-actions"><button type="button" class="btn btn-secondary" data-export-report>'+icon("download")+' Export recruiting summary (CSV)</button></div>'+
 `<div class="ws-kpi-grid">${stat("Candidate profiles",d.candidates.length,"people","All applicant profiles")}${stat("Applications",pool().length,"operations","Total submissions")}${stat("Published jobs",live.length,"briefcase","Active opportunities")}${stat("Hired",countStage("Hired"),"check","Completed hires")}</div><div class="ws-report-grid"><section class="ws-panel">${panelHead("Application pipeline")}${pipeline()}</section><section class="ws-panel">${panelHead("Applications by business area")}${TEAMS.map(t=>{const n=pool().filter(a=>a.team===t.name).length;return '<div class="ws-recommend-row"><div><strong>'+escape(t.name)+'</strong></div><strong>'+n+'</strong></div>';}).join("")}</section></div>`;
}

/* Export aggregated job metrics only. Escape CSV and neutralize formula prefixes. */
function downloadHiringReport(){
 if(!CareersService.isAdmin())return;
 const cell=value=>{let s=String(value??"");if(/^[=+@\-\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 const headers=["Job reference","Title","Team","Posting status","Openings",...STAGES,"Total applications"];
 const rows=MODEL.admin.jobs.map(j=>{const apps=pool().filter(a=>a.jobId===j.id);return [j.id,j.title,j.team,j.status,j.openings,...STAGES.map(s=>apps.filter(a=>a.status===s).length),apps.length];});
 const csv=[headers,...rows].map(row=>row.map(cell).join(",")).join("\r\n");
 const url=URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download="dashmize-recruitment-summary.csv";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
