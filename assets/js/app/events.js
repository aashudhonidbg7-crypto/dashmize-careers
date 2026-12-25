"use strict";
/* app / events module. */
document.addEventListener("click",event=>{
 const target=event.target.closest("button,a");if(!target)return;
 if(target.id==="skip-link"){event.preventDefault();main.focus();main.scrollIntoView();return;}
 if(target.id==="menu-toggle"){const open=document.getElementById("navigation").classList.toggle("open");target.setAttribute("aria-expanded",String(open));return;}
 if(target.hasAttribute("data-ws-menu")||target.hasAttribute("data-ws-close")){const ws=document.getElementById("workspace");const open=target.hasAttribute("data-ws-menu")?ws?.classList.toggle("sidebar-open"):false;if(!open)ws?.classList.remove("sidebar-open");document.querySelector("[data-ws-menu]")?.setAttribute("aria-expanded",String(!!open));return;}
 if(target.hasAttribute("data-toggle-register")){const open=target.dataset.toggleRegister==="open";document.getElementById("registration-panel").hidden=!open;document.getElementById("signin-panel").hidden=open;document.getElementById("auth-title").textContent=open?"Create your account":"Candidate sign in";document.getElementById("auth-intro").textContent=open?"Set up your candidate profile and start exploring opportunities.":"Welcome back. Sign in to your candidate account.";document.title=(open?"Create your account":"Candidate sign in")+" | Dashmize Careers";const crumb=document.querySelector(".auth-shell .breadcrumb [aria-current=page]");if(crumb)crumb.textContent=open?"Create account":"Candidate sign in";document.querySelector('[data-toggle-register="open"]')?.setAttribute("aria-expanded",String(open));document.getElementById(open?"reg-name":"auth-email")?.focus();return;}
 if(target.hasAttribute("data-password-toggle")){const input=document.getElementById(target.dataset.passwordToggle);if(!input)return;const show=input.type==="password";input.type=show?"text":"password";target.setAttribute("aria-pressed",String(show));target.setAttribute("aria-label",show?"Hide password":"Show password");return;}
 if(target.hasAttribute("data-signout")){actionTask(async()=>{const role=MODEL.account?.role;await CareersService.action("logout");navigate(role==="admin"?"#admin/signin":"#signin");});return;}
 if(target.dataset.save){const id=target.dataset.save;if(!CareersService.isSignedIn()){navigate("#signin?"+new URLSearchParams({next:"#candidate/saved"}));return;}actionTask(async()=>{const saved=!MODEL.saved.includes(id);await CareersService.action("saveJob",id,saved);rerender(saved?"Opportunity saved.":"Opportunity removed from saved roles.");});return;}
 if(target.hasAttribute("data-export-report")){if(CareersService.isAdmin())downloadHiringReport();return;}
 if(target.hasAttribute("data-refresh-workspace")){actionTask(async()=>{await CareersService.refresh();rerender("Workspace refreshed.");});return;}
 if(target.hasAttribute("data-read-all")){actionTask(async()=>{await CareersService.action("markNotifications");rerender("Notifications marked as read.");});return;}
 if(target.dataset.markNotification){actionTask(async()=>{await CareersService.action("markNotifications",target.dataset.markNotification);rerender();});return;}
 if(target.dataset.viewDocument){actionTask(()=>openDocument(target.dataset.viewDocument));return;}
 if(target.hasAttribute("data-close-document")){closeDocument();return;}
 if(target.dataset.deleteDocument){if(window.confirm("Remove this document from your profile?"))actionTask(async()=>{await CareersService.action("deleteDocument",target.dataset.deleteDocument);rerender("Document removed.");});return;}
 if(target.dataset.withdraw){if(window.confirm("Withdraw this application? The recruitment team will receive an update."))actionTask(async()=>{await CareersService.action("withdraw",target.dataset.withdraw);rerender("Application withdrawn.");});return;}
 if(target.dataset.jobState){const status=target.dataset.state;if(status==="Closed"&&!window.confirm("Close this posting? It will stop accepting new applications."))return;actionTask(async()=>{await CareersService.action("changeJob",target.dataset.jobState,status);rerender("Job status updated.");});return;}
});
document.addEventListener("keydown",event=>{if(event.key==="Escape"){closeDocument();const ws=document.getElementById("workspace");if(ws?.classList.contains("sidebar-open")){ws.classList.remove("sidebar-open");document.querySelector("[data-ws-menu]")?.setAttribute("aria-expanded","false");document.querySelector("[data-ws-menu]")?.focus();}}});
document.addEventListener("submit",event=>{
 const form=event.target;const id=form.id;
 if(!["home-search","job-filters","auth-form","register-form","profile-form","upload-form","apply-form","admin-job-form","admin-stage-form","admin-note-form","candidate-filter","saved-filter","admin-jobs-filter","admin-apps-filter","admin-candidates-filter"].includes(id))return;
 event.preventDefault();
 if(["home-search","job-filters"].includes(id)){navigate(jobsURL(formValues(form)));return;}
 if(id==="saved-filter"){navigate(queryRoute(candidateLink("saved"),formValues(form)));return;}
 if(id==="candidate-filter"){navigate(queryRoute(candidateLink("applications"),formValues(form)));return;}
 if(id==="admin-jobs-filter"){navigate(queryRoute(adminLink("jobs"),formValues(form)));return;}
 if(id==="admin-apps-filter"){navigate(queryRoute(adminLink("applications"),formValues(form)));return;}
 if(id==="admin-candidates-filter"){navigate(queryRoute(adminLink("candidates"),formValues(form)));return;}
 const intent=event.submitter?.value;
 formTask(form,async()=>{
   const v=formValues(form);
   if(id==="auth-form"){
     if(form.dataset.mode==="reset"){const result=await Transport.reset({email:v.email});form.reset();showToast(result.localOnly?"Password recovery requires the connected email service.":"If the account exists, password reset instructions will be sent.");return;}
     const role=form.dataset.role;await CareersService.action("login",{email:v.email,password:v.password},role);form.reset();
     if(MODEL.account?.role!==role)throw Error("Sign-in could not be completed.");
     navigate(role==="admin"?"#admin":safeNext(form.dataset.next));return;
   }
   if(id==="register-form"){if(v.password!==v.confirm)throw Error("Passwords do not match.");const result=await CareersService.action("register",{name:v.name,email:v.email,password:v.password,consentAccepted:v.consentAccepted==="on"});form.reset();if(MODEL.account?.role==="candidate")navigate(safeNext(form.dataset.next));else showToast(result.message||"Check your email to complete registration.");return;}
   if(id==="profile-form"){delete v.email;await CareersService.action("profile",v);rerender("Profile updated.");return;}
   if(id==="upload-form"){const file=form.querySelector('input[type="file"]').files[0];if(!file)throw Error("Choose a document.");if(file.size>5*1024*1024||!/\.(pdf|docx?)$/i.test(file.name))throw Error("Choose a PDF or Word document up to 5 MB.");await CareersService.action("upload",file);rerender("Résumé added.");return;}
   if(id==="apply-form"){const result=await CareersService.action("apply",{jobId:form.dataset.jobId,documentId:v.documentId,cover:v.cover,consentAccepted:v.consentAccepted==="on"});if(!result.id)throw Error("Application reference missing. Check My applications before submitting again.");navigate(candidateLink("applications",{focus:result.id,submitted:"1"}));return;}
   if(id==="admin-job-form"){const openings=Number(v.openings);if(!Number.isInteger(openings)||openings<1||openings>1000)throw Error("Enter a valid number of openings (1–1000).");const data={...v,openings,status:intent==="Published"?"Published":"Draft"};delete data.intent;for(const k of ["responsibilities","qualifications","nice"])data[k]=String(data[k]||"").split("\n").map(s=>s.trim()).filter(Boolean);await CareersService.action("saveAdminJob",data,form.dataset.id||null);navigate(adminLink("jobs"));showToast(data.status==="Published"?"Job published.":"Job saved as draft.");return;}
   if(id==="admin-stage-form"){await CareersService.action("reviewApplication",form.dataset.id,{status:v.status,message:v.message});rerender("Recruitment status updated.");return;}
   if(id==="admin-note-form"){await CareersService.action("addNote",form.dataset.id,v.note);rerender("Internal note saved.");return;}
 });
});
document.addEventListener("change",event=>{if(event.target.id==="job-sort"){const form=document.getElementById("job-filters");if(form){const data=formValues(form);data.sort=event.target.value;navigate(jobsURL(data));}}});
if(!STATIC_MODE)window.addEventListener("hashchange",()=>renderRoute());
async function initialize(){
 document.querySelectorAll("[data-brand-logo]").forEach(img=>img.src=CONFIG.logo);
 const favicon=document.getElementById("site-favicon");if(favicon)favicon.href=CONFIG.logo;
 const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
 await CareersService.refresh({initial:true});renderRoute();
}
if(!window.__CAREERS_BUILD__)initialize();

/* Refresh read-only candidate views on window return. No polling while editing forms. */
let lastWorkspaceRefresh=0,workspaceRefreshPending=false;
if(!window.__CAREERS_BUILD__)window.addEventListener("focus",async()=>{
 const route=currentPath().split("?")[0];
 if(!CareersService.isSignedIn()||!["candidate","candidate/notifications","candidate/applications"].includes(route)||document.getElementById("document-modal")||workspaceRefreshPending||Date.now()-lastWorkspaceRefresh<15000)return;
 workspaceRefreshPending=true;lastWorkspaceRefresh=Date.now();
 const before=currentPath();
 try{await CareersService.refresh();if(before===currentPath())renderRoute({preserveScroll:true});}
 finally{workspaceRefreshPending=false;}
});
