"use strict";
/* Recruitment inbox: read state and messages come from the authenticated API. */
function candidateNotifications(params=new URLSearchParams()){
 const onlyUnread=params.get("view")==="unread";
 const items=MODEL.notifications.filter(n=>!onlyUnread||!n.read).slice().sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
 return wsHead("Notifications","Stay informed about application and recruitment updates.")+
 `<div class="ws-filter-tabs"><a href="${candidateLink("notifications")}" ${!onlyUnread?'aria-current="page"':""}>All updates (${MODEL.notifications.length})</a><a href="${candidateLink("notifications",{view:"unread"})}" ${onlyUnread?'aria-current="page"':""}>Unread (${unreadCount()})</a></div><section class="ws-panel"><div class="ws-panel-header"><div><h2>Inbox</h2><p>${unreadCount()} unread update${unreadCount()===1?"":"s"}</p></div><div class="ws-tools"><button type="button" class="btn btn-secondary" data-refresh-workspace>Refresh</button><button type="button" class="btn btn-secondary" data-read-all ${!unreadCount()?"disabled":""}>Mark all as read</button></div></div>${notificationRows(items,true)}</section>`;
}
