"use strict";
/* admin / routes module. */
function renderAdmin(tab="overview",params=new URLSearchParams()){
 if(tab==="signin"||!CareersService.isAdmin())return renderAuth("signin",params,true);
 const pages={overview:adminOverview,jobs:()=>adminJobs(params),"job-editor":()=>adminJobEditor(params),applications:()=>adminApplications(params),application:()=>adminApplication(params),candidates:()=>adminCandidates(params),candidate:()=>adminCandidate(params),reports:adminReports,activity:adminActivity};
 const selected=pages[tab]?tab:"overview";
 const title=({"job-editor":"Job editor",application:"Review application",candidate:"Candidate profile"})[selected]||adminNav.find(n=>n[0]===selected)[1];
 return workspaceShell("admin",selected,title,pages[selected]());
}
