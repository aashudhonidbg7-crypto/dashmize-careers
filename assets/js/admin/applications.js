"use strict";
/* Admin application pipeline. */
function adminApplications(params){
 const q=(params.get("q")||"").toLowerCase(),status=params.get("status")||"",job=params.get("job")||"";
 const apps=pool().filter(a=>{const c=getCandidate(a.candidateId)||{};return (!q||[c.name,c.email,a.id,a.jobTitle].join(" ").toLowerCase().includes(q))&&(!status||a.status===status)&&(!job||a.jobId===job);});
 const stages=["Received","In review","Shortlisted","Interview","Offer","Hired","Not selected","Withdrawn"];
 const relevant=pool().filter(a=>!job||a.jobId===job);
 const stageTabs='<div class="ws-pipeline-tabs">'+stages.map(stage=>'<a href="'+adminLink("applications",{status:stage,...(job?{job}:{}),...(params.get("q")?{q:params.get("q")}:{})})+'" '+(status===stage?'aria-current="page"':'')+'>'+escape(stage)+' <strong>'+relevant.filter(a=>a.status===stage).length+'</strong></a>').join("")+'</div>';
 return wsHead("Applications","Review candidate submissions and progress them through recruitment.")+stageTabs+
 `<section class="ws-panel flush">${panelHead("Applicant pipeline",apps.length+" matching applications")}<form id="admin-apps-filter" class="ws-controls"><input name="q" type="search" placeholder="Search candidate, email or reference" value="${escape(params.get("q")||"")}" aria-label="Search applications"><select name="status" aria-label="Recruitment stage">${options(STAGES,status,"All stages")}</select><select name="job" aria-label="Job posting"><option value="">All jobs</option>${MODEL.admin.jobs.map(j=>'<option value="'+escape(j.id)+'" '+(j.id===job?"selected":"")+'>'+escape(j.title)+'</option>').join("")}</select><button type="submit" class="btn btn-secondary">Filter</button><a class="text-link" href="${adminLink("applications")}">Clear</a></form>${adminApplicationsTable(apps)}</section>`;
}
