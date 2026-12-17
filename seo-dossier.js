(function(){
function esc(s){return String(s)}
function breakLists(){
 document.querySelectorAll('.brief-item').forEach(function(it){var lab=it.querySelector('span'),v=it.querySelector('strong');if(!lab||!v)return;if(/LSI|Từ khóa phụ|Secondary/.test(lab.textContent)){var t=v.textContent.trim();if(t.indexOf('·')>-1)v.innerHTML=t.split('·').map(function(x){return esc(x.trim())}).join('<br>');else if(t.indexOf(',')>-1)v.innerHTML=t.split(',').map(function(x){return esc(x.trim())}).join('<br>')}});
 document.querySelectorAll('.blueprint-card').forEach(function(c){var lab=c.querySelector('.card-label'),v=c.querySelector('.card-value');if(!lab||!v)return;if(/Secondary|LSI/.test(lab.textContent)){var t=v.textContent.trim();if(t.indexOf('·')>-1)v.innerHTML=t.split('·').map(function(x){return esc(x.trim())}).join('<br>');else if(t.indexOf(',')>-1)v.innerHTML=t.split(',').map(function(x){return esc(x.trim())}).join('<br>')}});
}
function fixTexts(){
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),ns=[];
 while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(function(n){
  n.nodeValue=n.nodeValue.replace('chưa có dữ liệu thứ hạng hoặc lượng tìm kiếm','chưa có dữ liệu thứ hạng; volume đã tra bằng Google Keyword Planner ở bảng từ khóa của bài');
  n.nodeValue=n.nodeValue.replace('chưa có dữ liệu lượng tìm kiếm hoặc phân tích SERP hoàn chỉnh','volume đã tra bằng Google Keyword Planner ngày 17/12/2026 trong bảng từ khóa riêng của từng bài');
 });
}
function style(){
 if(document.getElementById('spd-style'))return;
 var s=document.createElement('style');s.id='spd-style';
 s.textContent='.spd{margin:28px auto;max-width:980px;padding:26px;border:1px solid #e5d9c8;border-radius:20px;background:#fffdf8;color:#29251f;line-height:1.65}.spd h2{font-family:\'Noto Serif\',Georgia,serif;margin:4px 0 10px}.spd h3{margin:22px 0 8px;color:#b85c28}.spd .kicker{letter-spacing:.12em;font-size:12px;font-weight:800;color:#b85c28}.spd table{width:100%;border-collapse:collapse;font-size:14px}.spd th,.spd td{border:1px solid #e5d9c8;padding:8px;text-align:left;vertical-align:top}.spd th{background:#f8f3e9}.spd .wrap{overflow-x:auto}.spd ol{padding-left:20px}.spd li{margin:4px 0}.spd .step{border-top:1px solid #eee1cf;padding-top:6px}html[data-theme=dark] .spd{background:#211d18;color:#f3ead9;border-color:#4a3f31}html[data-theme=dark] .spd th{background:#2c261f}html[data-theme=dark] .spd th,html[data-theme=dark] .spd td{border-color:#4a3f31}';
 document.head.appendChild(s);
}
function processHTML(){
 var h='<h3>Quy trình làm SEO từ lên ý tưởng đến đăng bài và đẩy SEO</h3>';
 (window.SEO_STEPS||[]).forEach(function(st){h+='<div class="step"><h3>'+esc(st[0])+'</h3><ol>'+st[1].map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol></div>'});
 return h;
}
function keywordTable(slug,data){
 var intent=data[0],vol=window.SEO_VOL||{},rows=[[data[1],'Từ khóa chính','Ưu tiên 1']].concat(data[2].map(function(k,i){return [k,i<3?'Từ khóa phụ':'LSI / Long-tail','Ưu tiên '+(i+2)]}));
 var h='<h3>Bảng từ khóa của bài này</h3><p>Volume, cạnh tranh và giá thầu tra bằng Google Keyword Planner, thị trường Việt Nam, ngày 17/12/2026, khoảng 12 tháng trước. Google chỉ trả khoảng volume cho tài khoản này; dấu — nghĩa là Google không có dữ liệu cho từ khóa đó.</p><div class="wrap"><table><thead><tr><th>Từ khóa</th><th>Loại</th><th>Volume/tháng</th><th>Cạnh tranh</th><th>Giá thầu đầu trang</th><th>Intent</th><th>Ưu tiên</th><th>URL đích</th></tr></thead><tbody>';
 rows.forEach(function(r){var v=vol[r[0].toLowerCase()]||['—','—','—'];h+='<tr><td><strong>'+esc(r[0])+'</strong></td><td>'+r[1]+'</td><td>'+esc(v[0])+'</td><td>'+esc(v[1])+'</td><td>'+esc(v[2])+'</td><td>'+esc(intent)+'</td><td>'+r[2]+'</td><td>/seo/'+slug+'/</td></tr>'});
 h+='</tbody></table></div><h3>Cách lập bảng từ khóa này</h3><ol><li>Lấy từ khóa hạt giống từ chủ đề bài viết.</li><li>Mở rộng bằng Google Suggest, People Also Ask, tìm kiếm liên quan và công cụ nghiên cứu từ khóa.</li><li>Tra volume/tháng, độ cạnh tranh, giá thầu và xu hướng theo mùa bằng Google Keyword Planner.</li><li>Lọc trùng và lọc từ khóa sai intent.</li><li>Gom cụm cùng intent, map vào một URL đích duy nhất.</li><li>Xếp ưu tiên và đưa vào brief, outline, title, heading và internal link.</li><li>Sau khi đăng, đối chiếu query thật trong Google Search Console rồi cập nhật lại bảng.</li></ol>';
 return h;
}
function fixHome(){
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),ns=[];
 while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(function(n){n.nodeValue=n.nodeValue.replace(/6 hồ sơ/g,'8 hồ sơ').replace(/7 hồ sơ/g,'8 hồ sơ')});
 document.querySelectorAll('*').forEach(function(el){if(el.children.length===0&&el.textContent.trim()==='Đồ án & Tuyển tập'){var p=el.previousElementSibling;if(p&&/^[67]$/.test(p.textContent.trim()))p.textContent='8'}});
}
function fixProjects(){
 var grid=document.getElementById('projectsGrid');if(!grid||document.getElementById('design-case-card'))return;
 var cards=[].slice.call(grid.querySelectorAll('.project-card'));
 var src=cards.filter(function(c){return c.textContent.indexOf('Thiết Kế Banner')>-1})[0]||cards[1];if(!src)return;
 var card=src.cloneNode(true);card.id='design-case-card';card.onclick=function(){location.href='/thiet-ke/'};
 var img=card.querySelector('img');if(img){img.src='/image/potty-banner.webp';img.alt='Thiết kế banner và poster'}
 var badge=card.querySelector('.preview-badge');if(badge)badge.innerHTML='<i class="fas fa-circle-check"></i> Banner · Poster · Social';
 var h=card.querySelector('h3');if(h)h.innerHTML='<a href="/thiet-ke/" style="color:inherit;text-decoration:none;">Thư viện thiết kế Banner & Poster: key visual, social và quy trình</a>';
 var d=card.querySelector('.project-desc');if(d)d.textContent='Case show thiết kế banner/poster: hệ thống banner Potty 19+ kích thước GDN, poster tài chính, sức khỏe, gaming và hình social công nghệ. Lọc theo banner, poster, social; kèm quy trình thiết kế, bảng kích thước chuẩn và link Drive file gốc.';
 var auth=card.querySelector('.authorship-text');if(auth)auth.innerHTML='<strong>Vai trò và phạm vi:</strong> Ấn phẩm do Tuấn Anh thiết kế/thực hành cho Potty và các tuyến nội dung portfolio; ghi rõ định dạng và kích thước, không trình bày số liệu quảng cáo chưa có.';
 var links=card.querySelector('.card-direct-links-row');if(links)links.innerHTML='<a href="/thiet-ke/" class="card-direct-link-btn btn-potty-visit"><i class="fas fa-palette"></i> Xem thư viện thiết kế</a><a href="/du-an/thiet-ke-banner/" class="card-direct-link-btn"><i class="fas fa-rectangle-ad"></i> Case banner 19+ kích thước</a>';
 var dur=card.querySelector('.project-duration');if(dur)dur.innerHTML='<i class="far fa-calendar-alt"></i> Banner · Poster · Social';
 var type=card.querySelector('.project-cat-badge span');if(type)type.textContent='Thiết kế Banner & Poster';
 var after=cards.filter(function(c){return c.textContent.indexOf('kịch bản video')>-1})[0];
 if(after&&after.nextSibling)grid.insertBefore(card,after.nextSibling);else grid.appendChild(card);
 var total=document.getElementById('totalProjectsCount');if(total)total.textContent='8';
 var pill=document.getElementById('catCountPill');if(pill&&/7/.test(pill.textContent))pill.textContent='8 hồ sơ';
 document.querySelectorAll('.filter-pill').forEach(function(p){var c=p.querySelector('.pill-count');if(!c)return;if(p.dataset.category==='all')c.textContent='8';if(p.dataset.category==='design')c.textContent='2'});
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(function(n){n.nodeValue=n.nodeValue.replace(/Bảy hồ sơ/g,'Tám hồ sơ').replace(/7 hồ sơ/g,'8 hồ sơ')});
}
function run(){
 breakLists();fixTexts();
 var path=location.pathname;
 if(path==='/'){fixHome();return}
 if(path==='/du-an/'||path==='/du-an'){setTimeout(fixProjects,50);return}
 var m=path.match(/^\/seo\/([^/]+)\/?$/),isLib=(path==='/seo/'||path==='/seo');
 if(!m&&!isLib)return;
 if(document.getElementById('seo-process-dossier'))return;
 style();
 var sec=document.createElement('section');sec.className='spd';sec.id='seo-process-dossier';
 if(isLib){sec.innerHTML='<p class="kicker">QUY TRÌNH SEO</p><h2>Từ lên ý tưởng đến đăng bài và đẩy SEO</h2><p>Mỗi bài trong thư viện có bảng từ khóa riêng, hồ sơ On-Page riêng và cùng một quy trình làm việc dưới đây.</p>'+processHTML()}
 else{
  var slug=m[1],data=(window.SEO_KW||{})[slug];if(!data)return;
  if(slug==='len-ke-hoach-mini-game-dau-tien'){
   var items=document.querySelectorAll('.article-brief .brief-item');
   if(items[1])items[1].innerHTML='<span>Từ khóa phụ / LSI</span><strong>'+data[2].map(esc).join('<br>')+'</strong>';
   if(items[2])items[2].innerHTML='<span>Người đọc</span><strong>Người mới tự học làm game 2D</strong>';
   if(items[3])items[3].innerHTML='<span>Search Intent</span><strong>Informational / How-to<br>Thu nhỏ ý tưởng và sắp xếp việc làm</strong>';
   var bh=document.getElementById('blueprint-heading');if(bh)bh.textContent='Bản thiết kế On-Page Blueprint · Hồ sơ SEO';
  }
  sec.innerHTML='<p class="kicker">HỒ SƠ SEO CỦA BÀI NÀY</p><h2>Bảng từ khóa và quy trình SEO</h2><p>Bảng dưới đây là của riêng bài <strong>'+esc(data[1])+'</strong>, không dùng chung với bài khác.</p>'+keywordTable(slug,data)+processHTML();
 }
 var bp=document.getElementById('seo-blueprint');
 if(bp&&bp.parentNode)bp.parentNode.insertBefore(sec,bp.nextSibling);else(document.querySelector('main')||document.body).appendChild(sec);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
