"use strict";
/* Admin job editor. */
function adminJobEditor(params){
 const id=params.get("id"),j=id?MODEL.admin.jobs.find(x=>x.id===id):{};
 if(id&&!j)return emptyWorkspace("Job not found","Return to job management.",adminLink("jobs"),"View jobs");
 return wsHead(id?"Edit job posting":"Create a job posting",id?j.id:"Complete the information below and save or publish the job.",adminLink("jobs"),"Job management")+
 `<div class="ws-grid"><section class="ws-panel"><form method="post" id="admin-job-form" data-id="${escape(id||"")}"><div class="ws-form-section"><h3>Job information</h3><div class="ws-form-grid">
 ${field("job-title","Job title","title",j.title,{wide:true,required:true,max:160})}
 ${selectField("job-team","Business area","team",TEAMS.map(t=>t.name),j.team)}
 ${field("job-product","Product / business","product",j.product,{required:true,max:120})}
 ${field("job-location","Location","location",j.location,{required:true,max:120})}
 ${selectField("job-work","Work mode","work",["Hybrid","Remote","On-site"],j.work)}
 ${selectField("job-type","Employment type","type",["Full-time","Part-time","Internship","Contract"],j.type)}
 ${selectField("job-level","Career level","level",["Student / graduate","Early career","Experienced","Leadership"],j.level)}
 ${field("job-openings","Number of openings","openings",j.openings||1,{type:"number",required:true})}
 </div></div><div class="ws-form-section"><h3>Role description</h3><div class="ws-form-grid">
 ${textArea("job-summary","Role summary","summary",j.summary,true)}
 ${textArea("job-responsibilities","Responsibilities (one per line)","responsibilities",textList(j.responsibilities),true)}
 ${textArea("job-qualifications","Qualifications (one per line)","qualifications",textList(j.qualifications),true)}
 ${textArea("job-nice","Good to have (one per line)","nice",textList(j.nice))}
 </div></div>${errRegion()}<div class="ws-bottom-actions"><a class="btn btn-secondary" href="${adminLink("jobs")}">Cancel</a><button type="submit" class="btn btn-secondary" name="intent" value="Draft">Save as draft</button><button type="submit" class="btn btn-primary" name="intent" value="Published">${id&&j.status==="Published"?"Save & publish":"Publish job"}</button></div></form></section>
 <div class="ws-stack"><section class="ws-panel">${panelHead("Publishing checklist")}<div class="checklist">${["Use a clear job title","Specify location and work mode","Describe role responsibilities","Include relevant qualifications","Review openings before publishing"].map(t=>'<div class="checkline"><i>'+icon("check")+'</i>'+t+'</div>').join("")}</div></section><section class="ws-panel">${panelHead("Visibility")}<p class="subtle">Published jobs are shown on the careers website. Draft and closed postings remain accessible to authorized recruiters.</p></section></div></div>`;
}
