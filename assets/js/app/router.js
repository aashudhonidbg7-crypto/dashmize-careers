"use strict";
/* app / router module. */
function renderRoute({preserveScroll=false}={}){
 const full=currentPath(),[path,query=""]=full.split("?"),[route,rawArg]=path.split("/");
 let arg=rawArg||"";try{arg=decodeURIComponent(arg);}catch{}
 const params=new URLSearchParams(query);
 let html,title="Careers & opportunities",workspace=false,auth=false;
 switch(route){
  case "home":html=renderHome();break;
  case "jobs":html=renderJobs(params);title="Explore opportunities";break;
  case "job":html=renderJob(arg);title=JOBS.find(j=>j.id===arg)?.title||"Job details";break;
  case "about":html=renderAbout();title="About Dashmize";break;
  case "teams":html=renderTeams();title="Our teams";break;
  case "programs":html=renderPrograms();title="Career programs";break;
  case "life":html=renderLife();title="Work with us";break;
  case "students":html=renderStudents();title="Students & graduates";break;
  case "hiring":html=renderHiring();title="How we hire";break;
  case "help":html=renderHelp();title="Candidate help";break;
  case "privacy":html=renderPrivacy();title="Candidate information & privacy";break;
  case "signin":case "register":case "reset":html=renderAuth(route,params);title=route==="reset"?"Reset password":"Candidate sign in";auth=true;break;
  case "candidate":workspace=CareersService.isSignedIn();auth=!workspace;html=renderCandidate(arg||"overview",params);title=workspace?"Candidate workspace":"Candidate sign in";break;
  case "apply":workspace=CareersService.isSignedIn();auth=!workspace;html=renderApplication(arg);title=workspace?"Apply for role":"Candidate sign in";break;
  case "admin":workspace=CareersService.isAdmin()&&arg!=="signin";auth=!workspace;html=renderAdmin(arg||"overview",params);title=workspace?"Recruitment workspace":"Recruiter sign in";break;
  default:html=renderNotFound();title="Page not found";
 }
 document.body.classList.toggle("workspace-page",workspace);document.body.classList.toggle("auth-page",auth);
 main.innerHTML=rewritePageLinks(html);
 document.title=title+" | Dashmize Careers";
 const active=["job","apply"].includes(route)?"jobs":route;
 document.querySelectorAll("[data-nav]").forEach(link=>{const yes=link.dataset.nav===active;link.classList.toggle("active",yes);if(yes)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");});
 updateHeader();
 if(!preserveScroll&&currentRoute!==full){window.scrollTo({top:0,behavior:"instant"});if(currentRoute)main.focus({preventScroll:true});}
 currentRoute=full;
 document.getElementById("navigation").classList.remove("open");
 document.getElementById("menu-toggle").setAttribute("aria-expanded","false");
}
