"use strict";
/* candidate / routes module. */
function renderCandidate(tab="overview",params=new URLSearchParams()){
 if(!CareersService.isSignedIn())return renderAuth("signin",new URLSearchParams({next:candidateLink(tab)}));
 const pages={overview:candidateOverview,profile:candidateProfile,applications:()=>candidateApplications(params),saved:()=>candidateSaved(params),documents:candidateDocuments,notifications:()=>candidateNotifications(params),settings:candidateSettings};
 const selected=pages[tab]?tab:"overview";
 return workspaceShell("candidate",selected,candidateNav.find(x=>x[0]===selected)[1],pages[selected]());
}
