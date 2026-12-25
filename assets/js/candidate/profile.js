"use strict";
/* candidate / profile module. */
function candidateProfile(){
 const p=profile();
 return wsHead("My profile","Keep your career information current for your applications.")+`<div class="ws-grid"><section class="ws-panel"><div class="ws-account-banner"><div class="avatar">${escape(initialOf(p.name))}</div><div><h2>${escape(p.name||"Your profile")}</h2><p>${escape(p.headline||"Add a professional headline")}</p></div></div>
 <form method="post" id="profile-form"><div class="ws-form-section"><h3>Personal information</h3><div class="ws-form-grid">
 ${field("profile-name","Full name","name",p.name,{required:true,autocomplete:"name",max:120})}
 ${field("profile-email","Email address","email",p.email||account().email,{type:"email",readonly:true})}
 ${field("profile-phone","Phone number","phone",p.phone,{type:"tel",autocomplete:"tel",max:30})}
 ${field("profile-location","Current location","location",p.location,{required:true,max:120})}
 </div></div><div class="ws-form-section"><h3>Professional information</h3><div class="ws-form-grid">
 ${field("profile-headline","Professional headline","headline",p.headline,{wide:true,max:160})}
 ${selectField("profile-experience","Experience level","experience",["Student / graduate","0–2 years","3–5 years","6–9 years","10+ years"],p.experience,false)}
 ${field("profile-company","Current / previous employer","company",p.company,{max:120})}
 ${textArea("profile-summary","Professional summary","summary",p.summary)}
 </div></div><div class="ws-form-section"><h3>Education & skills</h3><div class="ws-form-grid">
 ${field("profile-education","Highest qualification","education",p.education,{max:120})}
 ${field("profile-institution","Institution","institution",p.institution,{max:150})}
 ${field("profile-skills","Skills (comma separated)","skills",p.skills,{wide:true,max:500})}
 ${field("profile-preferences","Preferred team, location or work mode","preferences",p.preferences,{wide:true,max:250})}
 </div></div>${errRegion()}<div class="ws-bottom-actions"><a class="btn btn-secondary" href="#candidate">Cancel</a><button type="submit" class="btn btn-primary">Save changes</button></div></form></section><div class="ws-stack">${profilePanel()}<section class="ws-panel">${panelHead("Résumé & documents")}<p class="subtle">${p.documents?.length?escape(p.documents[0].name):"Add your résumé before applying."}</p><a href="${candidateLink("documents")}" class="btn btn-secondary btn-block">${icon("file")} Manage documents</a></section></div></div>`;
}
