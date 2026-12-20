(() => {
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector("#primary-nav");
 if(toggle&&nav){
  toggle.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")==="true";toggle.setAttribute("aria-expanded",String(!open));toggle.setAttribute("aria-label",open?"Open navigation":"Close navigation");nav.classList.toggle("is-open",!open)});
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");nav.classList.remove("is-open")}));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("is-open")){toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");nav.classList.remove("is-open");toggle.focus()}});
 }
 const year=document.querySelector("#current-year");if(year)year.textContent=new Date().getFullYear();
 // Analytics-ready hook: connect to GTM/GA4 after production ID and consent are configured.
 document.querySelectorAll("[data-cta]").forEach(el=>el.addEventListener("click",()=>{window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:"cta_click",cta_location:el.dataset.cta||"unknown",cta_label:el.textContent.trim().replace(/\s+/g," ")})}));
})();