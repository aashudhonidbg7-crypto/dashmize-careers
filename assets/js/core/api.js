"use strict";
/* core / api module. */
/*
 * Production transport — no fixture data, test passwords, service-role key,
 * or privileged operations in this file. Authorization is enforced by the API.
 * Expected JSON interfaces are documented in BACKEND_API.md.
 */
const ApiTransport = {
  async request(path, method="GET", payload) {
    const opts = {method, credentials:"same-origin", headers:{"Accept":"application/json","X-Requested-With":"DashmizeCareers"}};
    if (payload instanceof FormData) opts.body=payload;
    else if (payload !== undefined) { opts.headers["Content-Type"]="application/json"; opts.body=JSON.stringify(payload); }
    let response;
    try { response=await fetch(CONFIG.apiBase+path,opts); }
    catch { throw new Error("Unable to connect. Please try again shortly."); }
    if (!response.ok) {
      const error=new Error(response.status===401?"Please sign in to continue.":response.status===403?"You do not have access to this resource.":response.status===409?"This record already exists or has changed. Refresh and try again.":"The request could not be completed. Please try again.");
      error.status=response.status; throw error;
    }
    if (response.status===204) return {};
    return response.json();
  },
  jobs() { return this.request("/jobs"); },
  async snapshot() {
    let session;
    try { session=await this.request("/session"); }
    catch(e) { if(e.status===401) return {account:null}; throw e; }
    if (!session.account) return {account:null};
    if (session.account.role==="admin") return {account:session.account,admin:await this.request("/admin/workspace")};
    return {account:session.account,...await this.request("/candidate/workspace")};
  },
  login(data, role) { return this.request(role==="admin"?"/admin/sign-in":"/auth/sign-in","POST",data); },
  register(data) { return this.request("/auth/register","POST",data); },
  logout() { return this.request("/auth/sign-out","POST",{}); },
  reset(data) { return this.request("/auth/password-reset","POST",data); },
  profile(data) { return this.request("/candidate/profile","PUT",data); },
  saveJob(id, saved) { return this.request("/candidate/saved-roles/"+encodeURIComponent(id),saved?"PUT":"DELETE"); },
  async upload(file) { const fd=new FormData(); fd.append("file",file); return this.request("/candidate/documents","POST",fd); },
  deleteDocument(id) { return this.request("/candidate/documents/"+encodeURIComponent(id),"DELETE"); },
  apply(data) { return this.request("/candidate/applications","POST",data); },
  withdraw(id) { return this.request("/candidate/applications/"+encodeURIComponent(id)+"/withdraw","POST",{}); },
  markNotifications(id) { return this.request("/candidate/notifications/read","POST",id?{id}:{}); },
  saveAdminJob(data,id) { return this.request(id?"/admin/jobs/"+encodeURIComponent(id):"/admin/jobs",id?"PUT":"POST",data); },
  changeJob(id,status) { return this.request("/admin/jobs/"+encodeURIComponent(id)+"/status","PATCH",{status}); },
  reviewApplication(id,data) { return this.request("/admin/applications/"+encodeURIComponent(id)+"/review","PATCH",data); },
  addNote(id,note) { return this.request("/admin/applications/"+encodeURIComponent(id)+"/notes","POST",{note}); },
  async document(id) { return this.request("/documents/"+encodeURIComponent(id)+"/access"); }
};
const Transport = REVIEW_MODE ? window.DashmizeReviewAdapter : ApiTransport;

const CareersService = {
  getSaved() {return MODEL.saved;},
  getApplications() {return MODEL.applications;},
  isSignedIn() {return MODEL.account?.role==="candidate";},
  isAdmin() {return MODEL.account?.role==="admin";},
  async refresh({initial=false}={}) {
    // Do not retain another account's confidential state after an auth failure.
    const [jobResult, sessionResult] = await Promise.allSettled([Transport.jobs(),Transport.snapshot()]);
    if(jobResult.status==="fulfilled") {
      MODEL.jobs=Array.isArray(jobResult.value.jobs)?jobResult.value.jobs:[];
      JOBS=MODEL.jobs.filter(j=>j.status==="Published");
      MODEL.jobsStatus="ready";
    } else MODEL.jobsStatus="unavailable";
    if(sessionResult.status==="fulfilled") {
      const data=sessionResult.value;
      MODEL.account=data.account||null;
      const candidate=MODEL.account?.role==="candidate";
      const admin=MODEL.account?.role==="admin";
      MODEL.profile=candidate?(data.profile||{}):null;
      MODEL.saved=candidate?(data.saved||[]):[];
      MODEL.applications=candidate?(data.applications||[]):[];
      MODEL.notifications=candidate?(data.notifications||[]):[];
      MODEL.admin=admin?{jobs:[],applications:[],candidates:[],activity:[],outbox:[],...data.admin}:{jobs:[],applications:[],candidates:[],activity:[],outbox:[]};
      MODEL.sessionStatus="ready";
    } else {
      MODEL.account=null; MODEL.profile=null; MODEL.saved=[]; MODEL.applications=[]; MODEL.notifications=[]; MODEL.admin={jobs:[],applications:[],candidates:[],activity:[],outbox:[]};
      MODEL.sessionStatus="unavailable";
    }
  },
  async action(method,...args) {
    const result=await Transport[method](...args);
    await this.refresh();
    return result;
  }
};
