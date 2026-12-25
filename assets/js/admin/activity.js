"use strict";
/* admin / activity module. */
function adminActivity(){
 const d=MODEL.admin;
 return wsHead("Activity & delivery","View recruitment changes and notification delivery status.")+
 `<div class="ws-grid"><section class="ws-panel">${panelHead("Recruitment activity")}${d.activity.length?d.activity.map(e=>'<article class="ws-notification"><span class="note-icon">'+icon("operations")+'</span><div><h4>'+escape(e.title)+'</h4><p>'+escape(e.message)+'</p><time>'+fmtDate(e.createdAt)+'</time></div></article>').join(""):'<p class="subtle">No recent activity.</p>'}</section><section class="ws-panel">${panelHead("Email delivery","Backend-managed notification queue")}${d.outbox.length?d.outbox.map(e=>'<div class="ws-recommend-row"><div><strong>'+escape(e.event)+'</strong><small>'+escape(e.applicationId)+' · '+fmtDate(e.createdAt)+'</small></div>'+chip(e.status)+'</div>').join(""):'<p class="subtle">No notification delivery records.</p>'}<p class="small muted" style="margin-top:12px">Delivery is confirmed only when the email service reports a successful send.</p></section></div>`;
}
