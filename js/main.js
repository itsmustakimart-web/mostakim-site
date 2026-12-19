// ছোট, dependency-free interaction helpers for the portfolio.
(function(){
  const root=document.documentElement;
  const toggle=document.getElementById("theme-toggle");
  const saved=localStorage.getItem("mostakim-theme");
  if(saved==="light"||saved==="dark") root.dataset.theme=saved;
  function syncTheme(){if(!toggle)return;const dark=root.dataset.theme==="dark"||( !root.dataset.theme && window.matchMedia("(prefers-color-scheme: dark)").matches);toggle.setAttribute("aria-pressed",String(dark));toggle.textContent=dark?"☀ Light":"◐ Dark";}
  if(toggle){toggle.addEventListener("click",function(){const dark=root.dataset.theme==="dark"||(!root.dataset.theme&&window.matchMedia("(prefers-color-scheme: dark)").matches);root.dataset.theme=dark?"light":"dark";localStorage.setItem("mostakim-theme",root.dataset.theme);syncTheme();});syncTheme();}
  const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
  const projects=[];
  const listProjects=document.getElementById("project-list");
  if(listProjects&&projects.length){projects.forEach(function(p){const card=document.createElement("article");card.className="card";const h=document.createElement("h3");if(p.link){const a=document.createElement("a");a.href=p.link;a.textContent=p.title;h.appendChild(a);}else{h.textContent=p.title;}const t=document.createElement("p");t.textContent=p.text||"";card.appendChild(h);card.appendChild(t);listProjects.appendChild(card);});}
  const search=document.getElementById("poem-search"),list=document.getElementById("poem-list"),empty=document.getElementById("poem-empty");
  if(search&&list){const items=Array.from(list.querySelectorAll("li"));search.addEventListener("input",function(){const q=search.value.trim().toLocaleLowerCase("bn");let visible=0;items.forEach(function(item){const show=item.textContent.toLocaleLowerCase("bn").includes(q);item.hidden=!show;if(show)visible++;});if(empty)empty.hidden=visible!==0;});}
})();
