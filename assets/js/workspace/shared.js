"use strict";
/* workspace / shared module. */
const escape = escapeHTML;
const fieldValue = (obj,key)=>escape(obj?.[key]||"");
const fmtDate = value => {const d=new Date(value);return isNaN(d)?"—":new Intl.DateTimeFormat("en-IN",{day:"2-digit",month:"short",year:"numeric"}).format(d);};
const fileSize = n => Number(n)>0 ? Math.max(1,Math.round(n/1024))+" KB" : "—";
const initialOf = name => String(name||"Account").trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase();
const unreadCount = () => MODEL.notifications.filter(n=>!n.read).length;
const jobLink = id => "#job/"+encodeURIComponent(id);
const candidateLink = (tab="overview",params={}) => "#candidate"+(tab==="overview"?"":"/"+tab)+(Object.keys(params).length?"?"+new URLSearchParams(params):"");
const adminLink = (tab="overview",params={}) => "#admin"+(tab==="overview"?"":"/"+tab)+(Object.keys(params).length?"?"+new URLSearchParams(params):"");
const getCandidate = id => MODEL.admin.candidates.find(c=>c.id===id);
const statusClass = status => ["Hired","Published","Shortlisted","Delivered"].includes(status)?"good":["In review","Interview","Offer","Awaiting backend","Queued","Pending"].includes(status)?"progress":["Closed","Draft","Withdrawn"].includes(status)?"neutral":["Not selected","Failed"].includes(status)?"bad":"";
const chip = status => '<span class="status-chip '+statusClass(status)+'">'+escape(status||"Unknown")+'</span>';
const account = () => MODEL.account||{};
const profile = () => MODEL.profile||{};
const errRegion = () => '<div class="form-error" role="alert" data-form-error hidden></div>';
const requiredMark = '<span class="required-mark" aria-hidden="true">*</span>';
const field = (id,label,key,value="",opts={}) => '<div class="field'+(opts.wide?' wide':'')+'"><label for="'+id+'">'+escape(label)+(opts.required?' '+requiredMark:'')+'</label><input id="'+id+'" name="'+key+'" type="'+(opts.type||"text")+'" value="'+escape(value)+'" placeholder="'+escape(opts.placeholder||"")+'" '+(opts.required?'required ':'')+(opts.readonly?'readonly ':'')+(opts.max?'maxlength="'+opts.max+'" ':'')+'autocomplete="'+(opts.autocomplete||"off")+'"></div>';
const textArea = (id,label,key,value="",required=false) => '<div class="field wide"><label for="'+id+'">'+escape(label)+(required?' '+requiredMark:'')+'</label><textarea id="'+id+'" name="'+key+'" rows="4" maxlength="3000" '+(required?'required':'')+'>'+escape(value)+'</textarea></div>';
const selectField = (id,label,key,values,value,required=true,wide=false) => '<div class="field'+(wide?' wide':'')+'"><label for="'+id+'">'+escape(label)+(required?' '+requiredMark:'')+'</label><select id="'+id+'" name="'+key+'" '+(required?'required':'')+'>'+options(values,value,"Select "+label.toLowerCase())+'</select></div>';
const emptyWorkspace = (title,description,href,label) => '<div class="ws-empty"><h3>'+escape(title)+'</h3><p>'+escape(description)+'</p>'+(href?'<a class="btn btn-primary" href="'+href+'">'+escape(label)+'</a>':'')+'</div>';
const panelHead = (title,desc="",link="",label="View all") => '<div class="ws-panel-header"><div><h2>'+escape(title)+'</h2>'+(desc?'<p>'+escape(desc)+'</p>':'')+'</div>'+(link?'<a class="text-link" href="'+link+'">'+escape(label)+' '+icon("arrow")+'</a>':'')+'</div>';
const wsHead = (title,description,action="",label="") => '<div class="ws-page-head"><div><h1>'+escape(title)+'</h1><p>'+escape(description)+'</p></div>'+(action?'<a class="btn btn-primary" href="'+action+'">'+icon("arrow")+' '+escape(label)+'</a>':'')+'</div>';
const stat = (label,value,key,caption="",url="",yellow=false) => '<'+(url?'a href="'+url+'"':'div')+' class="ws-stat"><div class="ws-stat-top"><span>'+escape(label)+'</span><span class="ws-stat-icon'+(yellow?' yellow':'')+'">'+icon(key)+'</span></div><strong>'+escape(value)+'</strong><span class="ws-stat-caption">'+escape(caption)+'</span></'+(url?'a':'div')+'>';
const textList = (items) => Array.isArray(items)?items.join("\n"):String(items||"");

const candidateNav=[
 ["overview","Overview","home"],["profile","My profile","user"],["applications","My applications","briefcase"],["saved","Saved opportunities","bookmark"],["documents","My documents","file"],["notifications","Notifications","bell"],["settings","Account settings","settings"]
];
const adminNav=[
 ["overview","Recruitment overview","home"],["jobs","Job management","briefcase"],["applications","Applications","operations"],["candidates","Candidate directory","people"],["reports","Recruitment reports","chart"],["activity","Activity & delivery","bell"]
];
function workspaceShell(role,tab,title,content){
 const isAdmin=role==="admin", nav=isAdmin?adminNav:candidateNav, label=isAdmin?"Recruitment workspace":"Candidate workspace";
 const url=isAdmin?adminLink:candidateLink;
 const active=isAdmin?({ "job-editor":"jobs","application":"applications","candidate":"candidates"}[tab]||tab):tab;
 const navHTML=nav.map(([key,name,ic])=>`<a href="${url(key)}" class="${active===key?"active":""}" ${active===key?'aria-current="page"':''}>${icon(ic)}<span>${name}</span>${!isAdmin&&key==="notifications"&&unreadCount()?'<span class="nav-count">'+unreadCount()+'</span>':!isAdmin&&key==="applications"?'<span class="nav-count">'+MODEL.applications.length+'</span>':""}</a>`).join("");
 return `<div class="workspace" id="workspace">
  <aside id="workspace-nav" class="workspace-sidebar" aria-label="${label} navigation">
    <a href="#home" class="brand ws-brand"><span class="brand-mark"><img src="${CONFIG.logo}" alt=""></span><span class="brand-text"><span class="brand-name">Dashmize</span><span class="brand-unit">${isAdmin?"Recruitment":"Careers"}</span></span></a>
    <p class="ws-nav-label">${isAdmin?"Recruitment":"My workspace"}</p>
    <nav class="ws-nav">${navHTML}</nav>
    <div class="ws-sidebar-foot"><div class="ws-person"><span class="avatar">${escape(initialOf(account().name))}</span><div><strong>${escape(account().name||"Account")}</strong><small>${isAdmin?"Recruiter":"Candidate"}</small></div></div><button class="ws-signout" type="button" data-signout>${icon("logout")} Sign out</button></div>
  </aside><button type="button" class="ws-overlay" data-ws-close aria-label="Close navigation"></button>
  <div class="ws-main"><header class="ws-topbar"><div class="ws-breadcrumb"><button type="button" class="ws-icon ws-menu" data-ws-menu aria-label="Toggle workspace navigation" aria-expanded="false" aria-controls="workspace-nav">${icon("menu")}</button><span>${label}</span>${icon("chevron")}<strong>${escape(title)}</strong></div><div class="ws-tools"><a href="#home" class="ws-site-link">Careers website ↗</a><a class="ws-icon" href="${isAdmin?adminLink("activity"):candidateLink("notifications")}" aria-label="${isAdmin?'Recruitment activity':'Notifications'}">${icon("bell")}${!isAdmin&&unreadCount()?'<i class="unread-dot" aria-hidden="true"></i>':""}</a><a class="avatar" href="${isAdmin?adminLink("overview"):candidateLink("profile")}" aria-label="My workspace profile">${escape(initialOf(account().name))}</a></div></header>
  <div class="ws-content">${content}</div></div></div>`;
}
