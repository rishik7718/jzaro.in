const ADMIN_PASSWORD="fvcdsxza@1423"; // Change before deployment. This is a front-end PIN, not secure authentication.
const STORE="jzaro_site_content_v1";
const defaults={
 profile:{
  heroKicker:"INDEPENDENT DIGITAL BUILDER",
  heroTitle:"IDEAS INTO DIGITAL REALITY.",
  heroDescription:"A creative development brand building useful digital products, thoughtful interfaces and experiments that make ideas real.",
  aboutHeading:"CURIOUS BY DEFAULT. BUILDER BY CHOICE.",
  about:"JZARO is the independent digital playground of a developer who likes turning rough ideas into real, usable experiences. From product thinking to frontend details, the goal is always to make the work useful — and make it work.",
  focus:"Currently exploring full-stack development, product design, APIs and better ways to build for real people.",
  contact:"Have a project, an idea or just want to connect? Drop a line. The next good thing could start here.",
  email:"hello@example.com",github:"",linkedin:"",instagram:"",
  skills:["FRONTEND DEVELOPMENT","JAVASCRIPT","REACT + VITE","NODE.JS","API INTEGRATION","PRODUCT THINKING"]
 },
 projects:[
  {id:"nutriaware",name:"NutriAware",category:"HEALTH TECH · WEB APP",status:"Deployed",description:"A nutrition and habit-tracking product designed to make everyday wellness easier to understand and manage.",details:"NutriAware brings food journaling, meal planning, habit tracking, goals and personal progress into one experience. Some features use Supabase while other demo data remains browser-side; describe the current implementation accurately.",stack:["React","Vite","Supabase","JavaScript"],url:"https://nutriaware-xi.vercel.app",repo:"",visual:"nutri",number:"01"},
  {id:"plantcare",name:"PlantCare AI",category:"AI · PLANT IDENTIFICATION",status:"Deployed",description:"An image-based plant identification experience that returns real identification results.",details:"PlantCare AI lets users upload a plant image, preview it and request identification through a backend integration with the PlantNet API.",stack:["HTML","CSS","JavaScript","Node.js","Express","PlantNet API"],url:"https://plantcare-ai-ezdf.onrender.com/",repo:"",visual:"plant",number:"02"},
  {id:"shopvoice",name:"ShopVoice",category:"RETAIL TECH · PRODUCT DISCOVERY",status:"Deployed",description:"A retail discovery concept focused on making product search and stock information easier to access.",details:"ShopVoice explores voice and text product search, aisle or shelf discovery, stock visibility, low-stock signals and a manager-facing view. Add or update the public live URL here whenever you are ready.",stack:["Web Development","Voice Search","Product Discovery"],url:"",repo:"",visual:"shop",number:"03"},
  {id:"showcase",name:"NutriAware Showcase",category:"PRODUCT · SHOWCASE",status:"Deployed",description:"A dedicated product presentation website that introduces NutriAware and directs visitors to the live application.",details:"A separate website built to explain the NutriAware experience, highlight its features and provide a clear route into the main app.",stack:["HTML","CSS","JavaScript","Vite"],url:"https://nutriaware-showcase.vercel.app",repo:"",visual:"showcase",number:"04"}
 ]
};
function clone(x){return JSON.parse(JSON.stringify(x))}
function load(){try{const saved=JSON.parse(localStorage.getItem(STORE));if(saved&&saved.profile&&Array.isArray(saved.projects))return saved}catch(e){}return clone(defaults)}
let data=load(),activeFilter="all",currentTab="projects";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function persist(){localStorage.setItem(STORE,JSON.stringify(data))}
function visual(type){return `<div class="project-visual visual-${esc(type||"nutri")}"><div class="mock-window"><div class="mock-top"><i></i><i></i><i></i></div><div class="mock-content"><div class="mock-side"></div><div class="mock-lines"><b></b><b></b><b></b></div></div></div></div>`}
function renderProjects(){
 const list=data.projects.filter(p=>activeFilter==="all"||(p.status||"").toLowerCase()==="deployed");
 $("#projectGrid").innerHTML=list.map((p,i)=>`<article class="project-card" data-id="${esc(p.id)}" tabindex="0" role="button" aria-label="View ${esc(p.name)}"><div class="project-index">${String(i+1).padStart(2,"0")}</div>${visual(p.visual)}<div class="project-info"><div class="project-meta"><span>${esc(p.category)}</span><span>${esc((p.status||"").toUpperCase())} ↗</span></div><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><div class="project-bottom"><div class="chips">${(p.stack||[]).slice(0,3).map(s=>`<span>${esc(s)}</span>`).join("")}</div><span class="card-arrow">↗</span></div></div></article>`).join("");
 $("#projectCount").textContent=`${String(data.projects.length).padStart(2,"0")} PROJECTS`;
 document.querySelectorAll(".project-card").forEach(el=>{el.addEventListener("click",()=>openProject(el.dataset.id));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openProject(el.dataset.id)}})});
}
function openProject(id){
 const p=data.projects.find(x=>x.id===id);if(!p)return;
 $("#modalContent").innerHTML=`<div class="section-tag">${esc(p.number||"—")} / ${esc(p.category)}</div><h2>${esc(p.name)}</h2><div class="detail-visual">${visual(p.visual)}</div><p>${esc(p.details)}</p><div class="chips">${(p.stack||[]).map(s=>`<span>${esc(s)}</span>`).join("")}</div><div class="detail-links">${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noreferrer">VISIT LIVE PROJECT ↗</a>`:`<span class="tiny">Live link will be added soon.</span>`}${p.repo?`<a class="secondary" href="${esc(p.repo)}" target="_blank" rel="noreferrer">SOURCE CODE ↗</a>`:""}</div>`;
 showModal("projectModal");
}
function showModal(id){$("#"+id).classList.add("open");$("#"+id).setAttribute("aria-hidden","false")}
function closeModal(id){$("#"+id).classList.remove("open");$("#"+id).setAttribute("aria-hidden","true")}
function renderProfile(){
 const p=data.profile;
 $("#heroKicker").textContent=p.heroKicker;
 const words=(p.heroTitle||"IDEAS INTO DIGITAL REALITY.").split(" ");
 const split=Math.max(1,Math.ceil(words.length/3));
 const line1=words.slice(0,split).join(" "),line2=words.slice(split,split*2).join(" "),line3=words.slice(split*2).join(" ");
 $("#heroTitle").innerHTML=`${esc(line1)}<br><span class="outline-word">${esc(line2)}</span><br><span class="red-word">${esc(line3)}</span>`;
 $("#heroDescription").textContent=p.heroDescription;
 $("#aboutHeading").innerHTML=esc(p.aboutHeading).replace(/\.\s/g,".<br>").replace(" BUILDER","<br>BUILDER");
 $("#aboutText").textContent=p.about;$("#focusText").textContent=p.focus;$("#contactText").textContent=p.contact;
 $("#emailLink").href=p.email?`mailto:${p.email}`:"#";
 $("#githubLink").href=p.github||"#";$("#linkedinLink").href=p.linkedin||"#";$("#instagramLink").href=p.instagram||"#";
 $("#skillList").innerHTML=(p.skills||[]).map(s=>`<span>${esc(s)}</span>`).join("");
 $("#year").textContent=new Date().getFullYear();
}
function renderEditors(){
 document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===currentTab));
 $("#projectEditor").hidden=currentTab!=="projects";$("#profileEditor").hidden=currentTab!=="profile";
 $("#projectEditor").innerHTML=data.projects.map((p,i)=>`<div class="editor-card"><h4>${esc(p.name||"NEW PROJECT")} / ${String(i+1).padStart(2,"0")}</h4>
 <label>Project name<input data-p="${i}" data-k="name" value="${esc(p.name)}"></label>
 <label>Category<input data-p="${i}" data-k="category" value="${esc(p.category)}"></label>
 <label>Status<input data-p="${i}" data-k="status" value="${esc(p.status)}"></label>
 <label>Short description<textarea data-p="${i}" data-k="description">${esc(p.description)}</textarea></label>
 <label>Project details<textarea data-p="${i}" data-k="details">${esc(p.details)}</textarea></label>
 <label>Technologies, comma separated<input data-p="${i}" data-k="stack" value="${esc((p.stack||[]).join(", "))}"></label>
 <label>Live project URL<input data-p="${i}" data-k="url" value="${esc(p.url)}" placeholder="https://..."></label>
 <label>Repository URL<input data-p="${i}" data-k="repo" value="${esc(p.repo)}" placeholder="https://github.com/..."></label>
 <label>Visual style<input data-p="${i}" data-k="visual" value="${esc(p.visual)}" placeholder="nutri / plant / shop / showcase"></label>
 <div class="editor-actions"><button class="remove-project" data-remove="${i}">REMOVE PROJECT</button></div></div>`).join("")+`<button class="add-project" id="addProject">+ ADD A NEW PROJECT</button>`;
 const p=data.profile;
 const fields=[["heroKicker","Hero eyebrow"],["heroTitle","Hero headline"],["heroDescription","Hero description"],["aboutHeading","About heading"],["about","About paragraph"],["focus","Current focus"],["contact","Contact message"],["email","Contact email"],["github","GitHub URL"],["linkedin","LinkedIn URL"],["instagram","Instagram URL"]];
 $("#profileEditor").innerHTML=`<div class="editor-card"><h4>BRAND CONTENT & LINKS</h4>${fields.map(([k,label])=>`<label>${label}${["heroDescription","about","focus","contact"].includes(k)?`<textarea data-profile="${k}">${esc(p[k])}</textarea>`:`<input data-profile="${k}" value="${esc(p[k])}">`}</label>`).join("")}
 <label>Skills, comma separated<input data-profile="skills" value="${esc((p.skills||[]).join(", "))}"></label><p class="tiny">Brand wordmark remains JZARO. You can update the content around it at any time.</p></div>`;
 $("#projectEditor").querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{if(confirm("Remove this project from the portfolio?")){data.projects.splice(Number(b.dataset.remove),1);renderEditors()}}));
 $("#addProject")?.addEventListener("click",()=>{data.projects.push({id:"project-"+Date.now(),name:"New project",category:"CATEGORY",status:"In progress",description:"Add a short description.",details:"Add the project details here.",stack:[],url:"",repo:"",visual:"nutri",number:String(data.projects.length+1).padStart(2,"0")});renderEditors()});
}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;renderProjects()}));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModal(m.id)}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".modal-backdrop.open").forEach(m=>closeModal(m.id))});
$("#adminOpen").addEventListener("click",()=>{showModal("adminModal");$("#adminPassword").value="";$("#adminLogin").hidden=false;$("#adminContent").hidden=true});
$("#loginBtn").addEventListener("click",()=>{if($("#adminPassword").value===ADMIN_PASSWORD){$("#adminLogin").hidden=true;$("#adminContent").hidden=false;renderEditors()}else alert("Incorrect PIN.")});
$("#adminPassword").addEventListener("keydown",e=>{if(e.key==="Enter")$("#loginBtn").click()});
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{currentTab=b.dataset.tab;renderEditors()}));
$("#saveAdmin").addEventListener("click",()=>{
 document.querySelectorAll("[data-p]").forEach(el=>{const p=data.projects[Number(el.dataset.p)],k=el.dataset.k;p[k]=k==="stack"?el.value.split(",").map(x=>x.trim()).filter(Boolean):el.value.trim()});
 document.querySelectorAll("[data-profile]").forEach(el=>{const k=el.dataset.profile;data.profile[k]=k==="skills"?el.value.split(",").map(x=>x.trim()).filter(Boolean):el.value.trim()});
 persist();renderProjects();renderProfile();renderEditors();alert("Saved in this browser. For the public site, update the deployed site files or connect a real CMS.");
});
$("#resetAdmin").addEventListener("click",()=>{if(confirm("Reset all content to the original JZARO starter content?")){data=clone(defaults);persist();renderProjects();renderProfile();renderEditors()}});
$("#menuToggle").addEventListener("click",()=>$(".main-nav").classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>$(".main-nav").classList.remove("open")));
document.addEventListener("mousemove",e=>{const g=$(".cursor-glow");if(g){g.style.left=e.clientX+"px";g.style.top=e.clientY+"px"}});
renderProjects();renderProfile();
