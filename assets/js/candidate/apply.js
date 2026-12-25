"use strict";
/* candidate / apply module. */
function renderApplication(id){
 if(!CareersService.isSignedIn())return renderAuth("signin",new URLSearchParams({next:"#apply/"+id}));
 const job=JOBS.find(j=>j.id===id);if(!job)return workspaceShell("candidate","applications","Apply",emptyWorkspace("Position not available","Explore currently published positions.","#jobs","View opportunities"));
 const existing=MODEL.applications.find(a=>a.jobId===id&&a.status!=="Withdrawn");
 if(existing)return workspaceShell("candidate","applications","Apply",emptyWorkspace("You have already applied","Track this application in your candidate workspace.",candidateLink("applications",{focus:existing.id}),"View application"));
 const p=profile();
 return workspaceShell("candidate","applications","Apply",wsHead("Apply for this role",job.title+" · "+job.location,jobLink(job.id),"View job")+
 `<div class="ws-grid"><section class="ws-panel">${panelHead("Review application","Confirm your profile and attach a current résumé.")}
   <dl class="ws-info-grid"><div><dt>Name</dt><dd>${escape(p.name||account().name)}</dd></div><div><dt>Email</dt><dd>${escape(p.email||account().email)}</dd></div><div><dt>Location</dt><dd>${escape(p.location||"Not provided")}</dd></div><div><dt>Experience level</dt><dd>${escape(p.experience||"Not provided")}</dd></div></dl>
   <a class="text-link" href="${candidateLink("profile")}">Update profile ${icon("chevron")}</a><hr class="separator">
   <form method="post" id="apply-form" data-job-id="${escape(job.id)}"><div class="field"><label for="apply-document">Select résumé ${requiredMark}</label><select id="apply-document" name="documentId" required><option value="">Choose a résumé</option>${(p.documents||[]).map(d=>'<option value="'+escape(d.id)+'">'+escape(d.name)+'</option>').join("")}</select><a href="${candidateLink("documents")}" class="text-link">Manage résumés ${icon("arrow")}</a></div>
   ${textArea("apply-cover","Why are you interested in this role?","cover","")}
   <label class="field-check"><input type="checkbox" name="consentAccepted" required><span>I confirm my application information is accurate and relevant for this role. ${requiredMark}</span></label>
   ${errRegion()}<div class="ws-bottom-actions"><a href="${jobLink(job.id)}" class="btn btn-secondary">Cancel</a><button class="btn btn-primary" type="submit" ${!p.documents?.length?"disabled":""}>Submit application ${icon("arrow")}</button></div></form></section>
   <div class="ws-stack"><section class="ws-panel">${panelHead("Role overview")}<h3>${escape(job.title)}</h3><p class="subtle">${escape(job.summary)}</p><dl class="ws-info-grid"><div><dt>Reference</dt><dd>${escape(job.id)}</dd></div><div><dt>Team</dt><dd>${escape(job.team)}</dd></div><div><dt>Employment</dt><dd>${escape(job.type)}</dd></div><div><dt>Work mode</dt><dd>${escape(job.work)}</dd></div></dl></section><section class="ws-panel">${panelHead("What happens next?")}<p class="subtle">After submitting, your application and its status will appear in your workspace. The recruitment team can review your profile and résumé.</p></section></div>
   </div>`);
}
