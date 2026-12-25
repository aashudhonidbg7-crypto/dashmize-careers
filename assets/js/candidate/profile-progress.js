"use strict";
/* candidate / profile progress module. */
function profileChecklist(p){
 return [["Personal information",Boolean(p.name&&p.location&&p.phone)],["Professional overview",Boolean(p.headline&&p.summary) ],["Education & experience",Boolean(p.education&&p.institution&&p.experience)],["Skills & preferences",Boolean(p.skills&&p.preferences)],["Résumé",Boolean(p.documents?.length)]];
}
const profilePercent=p=>Math.round(profileChecklist(p).filter(x=>x[1]).length/profileChecklist(p).length*100);
function profilePanel(){
 const p=profile(),pct=profilePercent(p);
 return `<section class="ws-panel">${panelHead("Profile completeness")}
   <div class="profile-progress"><div class="profile-meter" style="--completion:${pct}%"><strong>${pct}%</strong></div><div><strong>${pct===100?"Profile complete":"Complete your profile"}</strong><p>${pct===100?"Keep your information up to date.":"Help recruiters understand your experience."}</p></div></div>
   <div class="checklist">${profileChecklist(p).map(([label,completed])=>'<div class="checkline '+(completed?'done':'')+'"><i>'+(completed?icon("check"):'·')+'</i><a class="ws-checklist-link" href="'+candidateLink(label==="Résumé"?"documents":"profile")+'">'+label+'</a></div>').join("")}</div>
   <a class="btn btn-secondary btn-block" href="${candidateLink("profile")}">${icon("edit")} Edit profile</a></section>`;
}
