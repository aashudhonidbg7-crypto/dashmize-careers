"use strict";
/* candidate / documents module. */
function documentRows(docs,allowDelete=false){
 if(!docs?.length)return '<p class="subtle">No résumé has been added.</p>';
 return docs.map(doc=>`<div class="ws-file"><span class="note-icon">${icon("file")}</span><div class="file-info"><strong>${escape(doc.name)}</strong><small>${fileSize(doc.size)} · Added ${fmtDate(doc.uploadedAt)}</small></div><button class="btn btn-secondary" type="button" data-view-document="${escape(doc.id)}">${icon("eye")} View</button>${allowDelete?'<button type="button" class="btn btn-secondary" data-delete-document="'+escape(doc.id)+'">Remove</button>':""}</div>`).join("");
}
function candidateDocuments(){
 return wsHead("My documents","Manage the résumé you attach to job applications.")+`<div class="ws-grid"><section class="ws-panel">${panelHead("Résumés & documents","Choose an up-to-date résumé when submitting an application.")}${documentRows(profile().documents,true)}
  <div class="ws-upload"><h3>Upload résumé</h3><p>PDF, DOC or DOCX · up to 5 MB.</p><form method="post" id="upload-form"><div class="field"><label for="resume-upload">Choose file ${requiredMark}</label><input id="resume-upload" name="file" type="file" accept=".pdf,.doc,.docx" required></div>${errRegion()}<button type="submit" class="btn btn-primary">${icon("plus")} Upload résumé</button></form></div></section>
  <section class="ws-panel">${panelHead("Résumé checklist")}<div class="checklist">${["Keep contact and work experience current","Highlight relevant skills and achievements","Use a clear and readable file","Avoid unnecessary sensitive information"].map(t=>'<div class="checkline"><i>'+icon("check")+'</i>'+t+'</div>').join("")}</div><a class="text-link" href="#jobs">Explore opportunities ${icon("arrow")}</a></section></div>`;
}
