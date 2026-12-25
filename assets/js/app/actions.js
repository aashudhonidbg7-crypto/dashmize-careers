"use strict";
/* app / actions module. */
function safeNext(next){return /^#(?:candidate(?:\/[a-z]+)?(?:\?[^#]*)?|apply\/[A-Za-z0-9_-]+)$/.test(next||"")?next:"#candidate";}
function formValues(form){return Object.fromEntries(new FormData(form).entries());}
function errorMessage(error){return error?.message||"Something went wrong. Please try again.";}
function setFormError(form,message){const el=form.querySelector("[data-form-error]");if(el){el.textContent=message;el.hidden=false;}else showToast(message);}
async function formTask(form,fn){const submitters=[...form.querySelectorAll('button[type="submit"]')],previous=submitters.map(b=>b.disabled);submitters.forEach(b=>b.disabled=true);const err=form.querySelector("[data-form-error]");if(err)err.hidden=true;form.setAttribute("aria-busy","true");try{await fn();}catch(e){setFormError(form,errorMessage(e));}finally{submitters.forEach((b,i)=>b.disabled=previous[i]);form.removeAttribute("aria-busy");}}
async function actionTask(fn){try{await fn();}catch(e){showToast(errorMessage(e));}}
function rerender(message){renderRoute({preserveScroll:true});if(message)showToast(message);}
function queryRoute(base, data){const params=new URLSearchParams(Object.entries(data).filter(([,v])=>String(v||"").trim()));return base+(params.size?"?"+params.toString():"");}
function closeDocument(){document.getElementById("document-modal")?.remove();document.querySelector("[data-view-document]")?.focus();}
async function openDocument(id){
 const doc=await Transport.document(id);
 let body="";
 if(REVIEW_MODE&&doc.fixture&&doc.profile){const p=doc.profile;body='<article class="cv-paper"><h2>'+escape(p.name)+'</h2><p>'+escape(p.headline||"")+'</p><p>'+escape(p.email||"")+' · '+escape(p.location||"")+'</p><hr class="separator"><h3>Professional summary</h3><p>'+escape(p.summary||"—")+'</p><h3>Experience</h3><p>'+escape(p.company||"—")+' · '+escape(p.experience||"—")+'</p><h3>Education</h3><p>'+escape(p.education||"—")+' · '+escape(p.institution||"—")+'</p><h3>Skills</h3><p>'+escape(p.skills||"—")+'</p></article>';}
 else if(doc.url){let url;try{url=new URL(doc.url,location.href);}catch{}if(!url||!(url.protocol==="https:"||url.origin===location.origin&&url.protocol==="http:"||REVIEW_MODE&&url.protocol==="blob:"))throw Error("The document link is unavailable.");body='<p><a href="'+escape(url.href)+'" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">'+icon("eye")+' Open document securely</a></p>';if(REVIEW_MODE&&url.protocol==="blob:")body+='<iframe title="Résumé PDF" src="'+escape(url.href)+'"></iframe>';}
 else body='<p class="subtle">This document is unavailable in the current browser session.</p>';
 const overlay=document.createElement("div");overlay.className="ws-modal";overlay.id="document-modal";overlay.innerHTML='<div class="ws-dialog" role="dialog" aria-modal="true" aria-labelledby="doc-modal-title"><div class="ws-dialog-title"><h2 id="doc-modal-title">'+escape(doc.name||"Résumé")+'</h2><button type="button" data-close-document aria-label="Close document">'+icon("close",true)+'</button></div>'+body+'</div>';document.body.appendChild(overlay);overlay.querySelector("button").focus();
}
