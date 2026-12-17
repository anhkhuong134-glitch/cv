(function(){
function esc(s){return String(s)}
function breakLists(){
 document.querySelectorAll('.brief-item').forEach(function(it){var lab=it.querySelector('span'),v=it.querySelector('strong');if(!lab||!v)return;if(/LSI|Từ khóa phụ|Secondary/.test(lab.textContent)){var t=v.textContent.trim();if(t.indexOf('·')>-1)v.innerHTML=t.split('·').map(function(x){return esc(x.trim())}).join('<br>');else if(t.indexOf(',')>-1)v.innerHTML=t.split(',').map(function(x){return esc(x.trim())}).join('<br>')}});
 document.querySelectorAll('.blueprint-card').forEach(function(c){var lab=c.querySelector('.card-label'),v=c.querySelector('.card-value');if(!lab||!v)return;if(/Secondary|LSI/.test(lab.textContent)){var t=v.textContent.trim();if(t.indexOf('·')>-1)v.innerHTML=t.split('·').map(function(x){return esc(x.trim())}).join('<br>');else if(t.indexOf(',')>-1)v.innerHTML=t.split(',').map(function(x){return esc(x.trim())}).join('<br>')}});
}
function style(){
 if(document.getElementById('spd-style'))return;
 var s=document.createElement('style');s.id='spd-style';
 s.textContent='.spd{margin:28px auto;max-width:980px;padding:26px;border:1px solid #e5d9c8;border-radius:20px;background:#fffdf8;color:#29251f;line-height:1.65}.spd h2{font-family:Georgia,serif;margin:4px 0 10px}.spd h3{margin:22px 0 8px;color:#b85c28}.spd .kicker{letter-spacing:.12em;font-size:12px;font-weight:800;color:#b85c28}.spd table{width:100%;border-collapse:collapse;font-size:14px}.spd th,.spd td{border:1px solid #e5d9c8;padding:8px;text-align:left;vertical-align:top}.spd th{background:#f8f3e9}.spd .wrap{overflow-x:auto}.spd ol{padding-left:20px}.spd li{margin:4px 0}.spd .step{border-top:1px solid #eee1cf;padding-top:6px}html[data-theme=dark] .spd{background:#211d18;color:#f3ead9;border-color:#4a3f31}html[data-theme=dark] .spd th{background:#2c261f}html[data-theme=dark] .spd th,html[data-theme=dark] .spd td{border-color:#4a3f31}';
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
 var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(function(n){if(n.nodeValue.indexOf('6 hồ sơ')>-1)n.nodeValue=n.nodeValue.replace(/6 hồ sơ/g,'7 hồ sơ')});
 document.querySelectorAll('*').forEach(function(el){if(el.children.length===0&&el.textContent.trim()==='Đồ án & Tuyển tập'){var prev=el.previousElementSibling;if(prev&&prev.textContent.trim()==='6')prev.textContent='7'}});
}
function run(){
 breakLists();
 var path=location.pathname;
 if(path==='/'){fixHome();return}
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
