(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var bg=$("#bg"),nav=$("#nav");
if(bg)bg.onclick=function(){var o=nav.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
var J=function(u){return fetch(u,{cache:"no-store"}).then(function(r){return r.ok?r.json():Promise.reject()})};
var today=new Date().toISOString().slice(0,10);
var fmt=function(d){return new Date(d+"T00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})};
Promise.allSettled([J("/data/promotions.json"),J("/data/store.json"),J("/data/categories.json")]).then(function(r){
 var p=r[0],s=r[1],c=r[2];
 if(s.status==="fulfilled"){var d=s.value;
  ["name","address","hours"].forEach(function(k){if(d[k])$$('[data-f="'+k+'"]').forEach(function(e){e.textContent=d[k]})});
  if(d.maps_url)$$("[data-dir]").forEach(function(a){a.href=d.maps_url});
  if(d.phone)$$("[data-ph]").forEach(function(e){e.hidden=false;var a=$("a",e);a.textContent=d.phone;a.href="tel:"+d.phone.replace(/[^+\d]/g,"")});
  if(d.email)$$("[data-em]").forEach(function(e){e.hidden=false;var a=$("a",e);a.textContent=d.email;a.href="mailto:"+d.email});
  var so=$("#social");if(so)so.innerHTML=[["facebook","Facebook"],["instagram","Instagram"],["tiktok","TikTok"],["whatsapp","WhatsApp"]].filter(function(x){return d[x[0]]}).map(function(x){return'<li><a href="'+esc(d[x[0]])+'" target="_blank" rel="noopener">'+x[1]+'</a></li>'}).join("")}
 if(p.status==="fulfilled"&&Array.isArray(p.value.promotions)){
  var live=p.value.promotions.filter(function(o){return o.active&&o.start<=today&&today<=o.end}),box=$("#promos");
  if(box&&live.length)box.innerHTML='<div class="grid w">'+live.map(function(o){return'<div class="card"><div class="ph">'+(o.image?'<img src="'+esc(o.image)+'" alt="'+esc(o.title)+'" loading="lazy">':"🏷️")+'</div><div class="in"><span class="badge">Offer</span><h3>'+esc(o.title)+'</h3><p>'+esc(o.desc)+'</p><p><small>Valid '+fmt(o.start)+' – '+fmt(o.end)+'</small></p></div></div>'}).join("")+'</div>'}
 if(c.status==="fulfilled"&&Array.isArray(c.value.categories)&&c.value.categories.length)$$("[data-cats]").forEach(function(g){
  g.innerHTML=c.value.categories.slice(0,+g.getAttribute("data-cats")).map(function(x){return'<div class="card"><div class="ph">'+(x.image?'<img src="'+esc(x.image)+'" alt="'+esc(x.name)+'" loading="lazy">':esc(x.icon||"🛒"))+'</div><div class="in"><h3>'+esc(x.name)+'</h3></div></div>'}).join("")})
});
})();
