"use strict";
/* Candidate saved jobs: search and team filters use published opportunities only. */
function candidateSaved(params=new URLSearchParams()){
 const saved=JOBS.filter(j=>MODEL.saved.includes(j.id));
 const q=(params.get("q")||"").trim().toLowerCase(),team=params.get("team")||"";
 const jobs=saved.filter(j=>(!q||[j.title,j.team,j.location,j.summary].join(" ").toLowerCase().includes(q))&&(!team||j.team===team));
 return wsHead("Saved opportunities","Review your bookmarked roles and return when you are ready to apply.","#jobs","Explore opportunities")+
 `<section class="ws-panel ws-filter-controls"><div class="ws-panel-header"><div><h2>Your saved roles</h2><p>${saved.length} currently available · ${jobs.length} matching</p></div></div><form id="saved-filter" class="ws-controls"><input name="q" type="search" aria-label="Search saved jobs" placeholder="Search title, team or location" value="${escape(params.get("q")||"")}"><select name="team" aria-label="Business area">${options([...new Set(saved.map(j=>j.team))].sort(),team,"All teams")}</select><button class="btn btn-secondary" type="submit">Filter</button><a class="text-link" href="${candidateLink("saved")}">Clear</a></form></section>`+
 (jobs.length?'<div class="grid-2">'+jobs.map(j=>jobCard(j)).join("")+'</div>':saved.length?emptyWorkspace("No matching opportunities","Try another keyword or business area.",candidateLink("saved"),"Clear filters"):emptyWorkspace("No saved opportunities","Bookmark a published position to find it here.","#jobs","Browse jobs"));
}
