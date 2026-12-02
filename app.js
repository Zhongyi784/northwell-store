// Northwell storefront content is managed in /content/*.json through /admin/.
const DEFAULT_PRODUCTS = [
  {id:"daily",name:"Daily Wellness Formula",desc:"A sample botanical blend for a considered daily routine.",price:29,tag:"DAILY ROUTINE",tone:"",image:""},
  {id:"herbal",name:"Herbal Balance Complex",desc:"A sample formula concept with clearly presented ingredients.",price:35,tag:"BOTANICAL BLEND",tone:"sand",image:""},
  {id:"care",name:"Everyday Care Spray",desc:"A sample personal-care product page for storefront testing.",price:22,tag:"PERSONAL CARE",tone:"dark",image:""}
];
const DEFAULT_SITE = {support_contacts:[
  {label:"WhatsApp",value:"Add WhatsApp number"},{label:"Telegram",value:"Add Telegram number / username"},
  {label:"Phone",value:"Add customer-service phone number"},{label:"Email",value:"Add customer-service email"},
  {label:"Other channel",value:"Add another contact method"}
]};
let PRODUCTS = DEFAULT_PRODUCTS;
let SITE = DEFAULT_SITE;
let PAGE_COPY = {};
function safe(s){return String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll("\"","&quot;").replaceAll("'","&#39;");}
const money=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(Number(n)||0);
function visual(p){if(p.image)return `<div class="product-visual"><img src="${p.image}" alt="${safe(p.name)}" loading="lazy" style="width:100%;height:100%;object-fit:contain"></div>`;return `<div class="product-visual"><div class="bottle ${p.tone||""}">NORTHWELL<br><br>WELLNESS</div></div>`}
function card(p){return `<article class="product-card"><a href="product.html?id=${encodeURIComponent(p.id)}">${visual(p)}<h3>${safe(p.name)}</h3></a><p>${safe(p.desc)}</p><div class="card-bottom"><span class="price">${money(p.price)}</span><a class="quick-add" href="product.html?id=${encodeURIComponent(p.id)}">VIEW PRODUCT</a></div></article>`}
function productById(id){return PRODUCTS.find(p=>p.id===id)||PRODUCTS[0]}
function renderProducts(){let f=document.querySelector("#featured-products");if(f){f.innerHTML=PRODUCTS.map(card).join("")}let all=document.querySelector("#all-products");if(all){let list=[...PRODUCTS];const sort=document.querySelector("#sort");function draw(){let s=sort?.value;if(s==="low")list.sort((a,b)=>a.price-b.price);if(s==="high")list.sort((a,b)=>b.price-a.price);all.innerHTML=list.map(card).join("");const count=document.querySelector("#result-count");if(count)count.textContent=`${list.length} products`}sort?.addEventListener("change",draw);draw()}}
function renderProduct(){let el=document.querySelector("#product-detail");if(!el)return;let p=productById(new URLSearchParams(location.search).get("id"));if(!p)return;document.title=p.name+" — Northwell";el.innerHTML=`<div class="product-detail">${visual(p)}<div><p class="eyebrow">${safe(p.tag||"")}</p><h1>${safe(p.name)}</h1><div class="price">${money(p.price)}</div><p>${safe(p.desc)}</p><p>${safe(SITE.product_disclaimer||"Product information is for general reference. Review verified ingredients, directions and product details before publishing.")}</p><div class="notice"><strong>Interested in this product?</strong><br>Contact our customer service team using the contact details below to ask questions or enquire about purchasing.</div><div id="product-support-contacts" class="support-list"></div><p><a class="text-link" href="contact.html">View all customer service details</a></p></div></div>`;renderSupportContacts("#product-support-contacts")}
function initSearch(){let panel=document.querySelector("#search-panel");if(!panel)return;document.querySelector("#search-open")?.addEventListener("click",()=>panel.classList.add("open"));document.querySelector("#search-close")?.addEventListener("click",()=>panel.classList.remove("open"));document.querySelector("#search-input")?.addEventListener("input",e=>{let q=e.target.value.toLowerCase();document.querySelector("#search-results").innerHTML=PRODUCTS.filter(p=>p.name.toLowerCase().includes(q)).map(p=>`<p><a href="product.html?id=${encodeURIComponent(p.id)}">${safe(p.name)} — ${money(p.price)}</a></p>`).join("")})}
function setText(selector,value){const el=document.querySelector(selector);if(el&&value!==undefined&&value!==null)el.textContent=value}
function applyContent(){
  document.querySelectorAll(".announcement").forEach(e=>{if(SITE.announcement)e.textContent=SITE.announcement});
  document.querySelectorAll(".brand span:nth-child(2)").forEach(e=>{e.childNodes[0].textContent=SITE.brand_name||"NORTHWELL";const sm=e.querySelector("small");if(sm)sm.textContent=SITE.brand_tagline||"MEN'S WELLNESS"});
  setText(".hero-copy .eyebrow",SITE.hero_eyebrow);const heroTitle=document.querySelector(".hero-copy h1");if(heroTitle)heroTitle.innerHTML=`${safe(SITE.hero_title_first||"Wellness that")}<br><em>${safe(SITE.hero_title_second||"moves with you.")}</em>`;
  setText(".hero-copy > p:not(.eyebrow)",SITE.hero_description);setText(".hero-copy .btn",SITE.hero_button);setText(".hero-caption",SITE.hero_caption);
  const benefits=document.querySelectorAll(".benefits > div");(SITE.benefits||[]).forEach((b,i)=>{if(benefits[i]){setText(`.benefits > div:nth-child(${i+1}) b`,b.heading);setText(`.benefits > div:nth-child(${i+1}) span`,b.text)}});
  setText(".story-copy .eyebrow",SITE.story_eyebrow);const storyTitle=document.querySelector(".story-copy h2");if(storyTitle)storyTitle.innerHTML=`${safe(SITE.story_title_first||"Make room for")}<br><em>${safe(SITE.story_title_second||"feeling your best.")}</em>`;setText(".story-copy > p:not(.eyebrow)",SITE.story_description);setText(".story-copy .text-link",SITE.story_link);
  setText(".newsletter .eyebrow",SITE.newsletter_eyebrow);const newsTitle=document.querySelector(".newsletter h2");if(newsTitle)newsTitle.innerHTML=`${safe(SITE.newsletter_title_first||"A little more wellbeing")}<br>${safe(SITE.newsletter_title_second||"in your inbox.")}`;
  document.querySelectorAll(".copyright").forEach(e=>e.textContent=SITE.footer_copyright||"");
  const labelMap={"#nav-home":"nav_home","#nav-shop":"nav_shop","#nav-women":"nav_women","#nav-tracking":"nav_tracking","#footer-explore":"footer_explore","#footer-help":"footer_help","#footer-shop":"footer_shop","#footer-approach":"footer_approach","#footer-tracking":"footer_tracking","#footer-contact":"footer_contact","#footer-shipping":"footer_shipping","#footer-privacy":"footer_privacy","#newsletter-button":"newsletter_button","#newsletter-disclaimer":"newsletter_disclaimer"};
  Object.entries(labelMap).forEach(([sel,key])=>setText(sel,SITE[key]));
  const newsletterInput=document.querySelector("#newsletter-placeholder");if(newsletterInput&&SITE.newsletter_placeholder)newsletterInput.placeholder=SITE.newsletter_placeholder;
  const heroArt=document.querySelector(".hero-art");if(heroArt&&SITE.hero_image){heroArt.style.backgroundImage=`linear-gradient(90deg,rgba(0,0,0,.12),rgba(0,0,0,.05)),url("${safe(SITE.hero_image)}")`;heroArt.style.backgroundSize="cover";heroArt.style.backgroundPosition="center";}
  const storyImage=document.querySelector(".story-image");if(storyImage&&SITE.story_image){storyImage.style.backgroundImage=`url("${safe(SITE.story_image)}")`;storyImage.style.backgroundSize="cover";storyImage.style.backgroundPosition="center";}

  const pageMap={"#shop-page-title":"shop_title","#shop-page-intro":"shop_intro","#about-eyebrow":"about_eyebrow","#about-title":"about_title","#about-body":"about_body","#contact-eyebrow":"contact_eyebrow","#contact-title":"contact_title","#contact-intro":"contact_intro","#shipping-title":"shipping_title","#shipping-body":"shipping_body","#privacy-title":"privacy_title","#privacy-body":"privacy_body","#tracking-title":"tracking_title","#tracking-body":"tracking_body"};
  Object.entries(pageMap).forEach(([sel,key])=>setText(sel,PAGE_COPY[key]));
}
function renderSupportContacts(selector="#support-contacts"){const target=document.querySelector(selector);if(!target)return;target.innerHTML=(SITE.support_contacts||DEFAULT_SITE.support_contacts).map(c=>`<div class="support-item"><span>${safe(c.label)}</span><strong>${safe(c.value||"To be added")}</strong></div>`).join("")}
async function loadContent(){try{const [site,products,pages]=await Promise.all([fetch("content/site.json"),fetch("content/products.json"),fetch("content/pages.json")]);if(site.ok)SITE=await site.json();if(products.ok){const data=await products.json();if(Array.isArray(data.products)&&data.products.length)PRODUCTS=data.products}if(pages.ok)PAGE_COPY=await pages.json()}catch(err){console.warn("Using built-in demo content; content files could not be loaded.",err)}}
async function init(){await loadContent();applyContent();document.querySelector(".menu-toggle")?.addEventListener("click",()=>document.querySelector(".nav")?.classList.toggle("show"));renderProducts();renderProduct();initSearch();renderSupportContacts()}
init();
