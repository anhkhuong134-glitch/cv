(function(){
if(location.pathname!=='/du-an/'&&location.pathname!=='/du-an')return;
var template=null,busy=false;
function shouldShow(){
 var active=document.querySelector('.filter-pill.active');
 var cat=active?active.dataset.category:'all';
 if(cat!=='all'&&cat!=='design')return false;
 var q=(document.getElementById('searchInput')||{}).value||'';
 q=q.toLowerCase().trim();
 if(!q)return true;
 return ['poster','banner','thiết kế','thiet ke','social','canva','gdn','key visual'].some(function(k){return k.indexOf(q)>-1||q.indexOf(k)>-1});
}
function counts(){
 var total=document.getElementById('totalProjectsCount');if(total)total.textContent='8';
 document.querySelectorAll('.filter-pill').forEach(function(p){var c=p.querySelector('.pill-count');if(!c)return;if(p.dataset.category==='all')c.textContent='8';if(p.dataset.category==='design')c.textContent='2'});
 var desc=document.getElementById('catInfoDesc');if(desc&&desc.textContent.indexOf('Bảy hồ sơ')>-1)desc.textContent=desc.textContent.replace('Bảy hồ sơ','Tám hồ sơ');
 var pill=document.getElementById('catCountPill');
 var grid=document.getElementById('projectsGrid');
 if(pill&&grid){var n=grid.querySelectorAll('.project-card').length;var q=((document.getElementById('searchInput')||{}).value||'').trim();pill.textContent=q?(n+' kết quả tìm kiếm'):(n+' hồ sơ')}
}
function apply(){
 if(busy)return;busy=true;
 try{
  var grid=document.getElementById('projectsGrid');if(!grid)return;
  var existing=document.getElementById('design-case-card');
  if(existing&&!template)template=existing.cloneNode(true);
  if(!template){
   var cards=[].slice.call(grid.querySelectorAll('.project-card'));
   var src=cards.filter(function(c){return c.textContent.indexOf('Thiết Kế Banner Ads')>-1})[0];
   if(src){template=src.cloneNode(true);template.id='design-case-card';
    var h=template.querySelector('h3');if(h)h.innerHTML='<a href="/thiet-ke/" style="color:inherit;text-decoration:none;">Thư viện thiết kế Banner & Poster: key visual, social và quy trình</a>';
    var d=template.querySelector('.project-desc');if(d)d.textContent='Case show thiết kế banner/poster: hệ thống banner Potty 19+ kích thước GDN, poster tài chính, sức khỏe, gaming và hình social công nghệ. Lọc theo banner, poster, social; kèm quy trình thiết kế, bảng kích thước chuẩn và link Drive file gốc.';
   }
  }
  if(shouldShow()&&template&&!document.getElementById('design-case-card')){
   var empty=grid.querySelector('.empty-state-box');if(empty)empty.remove();
   var card=template.cloneNode(true);card.onclick=function(){location.href='/thiet-ke/'};
   var cards2=[].slice.call(grid.querySelectorAll('.project-card'));
   var after=cards2.filter(function(c){return c.textContent.indexOf('kịch bản video')>-1})[0];
   if(after&&after.nextSibling)grid.insertBefore(card,after.nextSibling);else grid.appendChild(card);
  }
  counts();
 }finally{busy=false}
}
function init(){
 var grid=document.getElementById('projectsGrid');if(!grid){setTimeout(init,200);return}
 apply();
 new MutationObserver(function(){setTimeout(apply,30)}).observe(grid,{childList:true});
 var bar=document.getElementById('filterPillsBar');if(bar)bar.addEventListener('click',function(){setTimeout(apply,60)});
 var s=document.getElementById('searchInput');if(s)s.addEventListener('input',function(){setTimeout(apply,60)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(init,120)});else setTimeout(init,120);
})();
