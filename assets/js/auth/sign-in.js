"use strict";
/* Auth page: two compact views in one panel. No credentials are stored here. */
function passwordField(id,label,key,autocomplete,placeholder){
 return `<div class="field"><label for="${id}">${label} ${requiredMark}</label><div class="password-wrap"><input id="${id}" type="password" name="${key}" autocomplete="${autocomplete}" required minlength="8" placeholder="${placeholder}"><button type="button" data-password-toggle="${id}" aria-label="Show password" aria-pressed="false">${icon("eye")}</button></div></div>`;
}
function renderAuth(mode="signin",params=new URLSearchParams(),admin=false){
 const reset=mode==="reset",registration=mode==="register"&&!admin;
 const title=admin?"Recruiter sign in":reset?"Reset your password":"Candidate sign in";
 const next=params.get("next")||"";
 return `<section class="auth-shell"><div class="container">
 ${breadcrumb([{label:admin?"Recruitment":registration?"Create account":title}])}
 <div class="auth-grid">
  <aside class="auth-side">
   <div class="auth-portrait"><img src="${CONFIG.authImage}" alt="Confident professional holding a laptop on a white studio background" fetchpriority="high" decoding="async"></div>
   <div class="auth-visual-copy"><h2>${admin?"Build the team <em>behind the future.</em>":"Your next chapter <em>starts here.</em>"}</h2><p>${admin?"Manage opportunities, applications and recruitment decisions.":"Manage your applications, career profile and recruitment updates in one place."}</p></div>
  </aside>
  <div class="auth-form">
   <div class="auth-kicker"><span></span>${admin?"RECRUITMENT WORKSPACE":"DASHMIZE CAREERS"}</div>
   <h1 id="auth-title">${registration?"Create your account":title}</h1><p class="auth-intro" id="auth-intro">${registration?"Set up your candidate profile and start exploring opportunities.":admin?"Access the recruitment workspace.":reset?"Enter the email associated with your account.":"Welcome back. Sign in to your candidate account."}</p>
   <section id="signin-panel" ${registration?"hidden":""}>
    <form method="post" id="auth-form" data-mode="${reset?"reset":"signin"}" data-role="${admin?"admin":"candidate"}" data-next="${escape(next)}">
      ${field("auth-email","Email address","email","",{type:"email",required:true,placeholder:"name@example.com",autocomplete:"email"})}
      ${reset?"":passwordField("auth-password","Password","password","current-password","Enter your password")}
      ${!reset&&!admin?'<div class="auth-footer"><a href="#reset">Forgot password?</a></div>':""}
      ${errRegion()}<button class="btn btn-primary btn-block" type="submit">${reset?"Request password reset":"Sign in"} ${icon("arrow")}</button>
    </form>
    ${!admin&&!reset?`<div class="create-line">New to Dashmize Careers? <button class="link-button" type="button" data-toggle-register="open" aria-controls="registration-panel" aria-expanded="false">Create account</button></div>`:""}
    ${reset?'<p class="create-line"><a href="#signin">Return to sign in</a></p>':""}
   </section>
   ${!admin&&!reset?`<section id="registration-panel" ${registration?"":"hidden"}>
    <form method="post" id="register-form" data-next="${escape(next)}">
      ${field("reg-name","Full name","name","",{required:true,placeholder:"Enter your full name",autocomplete:"name",max:120})}
      ${field("reg-email","Email address","email","",{type:"email",required:true,placeholder:"name@example.com",autocomplete:"email"})}
      <div class="auth-password-grid">${passwordField("reg-password","Create password","password","new-password","8+ characters")}${passwordField("reg-confirm","Confirm password","confirm","new-password","Repeat password")}</div>
      <label class="field-check"><input type="checkbox" name="consentAccepted" required><span>I agree to the <a href="#privacy">candidate information notice</a>. ${requiredMark}</span></label>
      ${errRegion()}<button class="btn btn-primary btn-block auth-register-submit" type="submit">Create account ${icon("arrow")}</button>
    </form>
    <div class="create-line">Already have an account? <button class="link-button" type="button" data-toggle-register="close" aria-controls="signin-panel">Sign in</button></div>
   </section>`:""}
   <div class="auth-helper"><a href="#help">Need help?</a><a href="#privacy">Candidate privacy</a></div>
  </div>
 </div>
 </div></section>`;
}
