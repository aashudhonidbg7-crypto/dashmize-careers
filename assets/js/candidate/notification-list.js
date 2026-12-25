"use strict";
/* candidate / notification list module. */
function notificationRows(items,showMark=false){
 if(!items.length)return '<p class="subtle">You are all caught up.</p>';
 return items.map(n=>`<article class="ws-notification ${!n.read?"unread":""}"><div class="note-icon">${icon("bell")}</div><div><h4>${escape(n.title)}</h4><p>${escape(n.message)}</p><time>${fmtDate(n.createdAt)}</time>${n.applicationId?'<a class="text-link" href="'+candidateLink("applications",{focus:n.applicationId})+'">View application '+icon("arrow")+'</a>':""}</div>${!n.read?(showMark?'<button class="mark-read" type="button" data-mark-notification="'+escape(n.id)+'">Mark read</button>':'<i class="note-dot" aria-label="Unread"></i>'):""}</article>`).join("");
}
