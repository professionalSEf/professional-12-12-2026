(function(){
var API='https://script.google.com/macros/s/AKfycbxN__uJwhZbCvg-u2pO-ganPAt-ouc3ZdiUWP-zi-p4Vt8oOtSXDJJ-UJhRc8CGK32G/exec', posts=null;
function contact(){
  var main=document.querySelector('main');
  if(!main||document.getElementById('pp-lead')||API.indexOf('https')!==0)return;
  var f=document.createElement('form');f.id='pp-lead';f.style.cssText='max-width:520px;margin:24px auto;padding:16px;display:grid;gap:8px';
  f.innerHTML='<h2>أرسل طلبك</h2><input name="name" placeholder="الاسم أو الشركة" required><input name="phone" placeholder="الهاتف مع مفتاح الدولة" required><input name="email" type="email" placeholder="البريد (اختياري)"><textarea name="message" rows="4" placeholder="تفاصيل المشروع"></textarea><input name="company_fax" style="display:none" tabindex="-1" autocomplete="off"><label><input type="checkbox" name="consent" required> أوافق على استخدام بياناتي للرد على طلبي</label><button class="pp-btn">إرسال</button><p role="status"></p>';
  f.onsubmit=function(e){e.preventDefault();var s=f.querySelector('p'),b=f.querySelector('button');b.disabled=true;s.textContent='جارٍ الإرسال…';
    fetch(API,{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(f)))}).then(function(r){return r.json()}).then(function(r){if(!r.ok)throw 0;f.reset();s.textContent='وصلنا طلبك، سنتواصل معك.'}).catch(function(){s.textContent='تعذر الإرسال. راسلنا على واتساب +201043610816'}).finally(function(){b.disabled=false})};
  main.appendChild(f);
}
function blog(){
  var ul=document.querySelector('ul.post-list');if(!ul||!posts)return;
  var on=document.querySelector('button[aria-pressed="true"]'),cat=on?on.textContent.trim():'';
  var cats=posts.map(function(p){return p.category});
  posts.slice().reverse().forEach(function(p){
    var li=document.getElementById('pp-'+p.slug);
    if(!li){li=document.createElement('li');li.id='pp-'+p.slug;
      var t=document.createElement('span');t.className='tag';t.textContent=p.category;
      var h=document.createElement('h2'),a=document.createElement('a');a.href='/blog/'+p.slug+'/';a.textContent=p.title;h.appendChild(a);
      var d=document.createElement('p');d.textContent=p.excerpt;li.append(t,h,d);ul.prepend(li)}
    li.hidden=cats.indexOf(cat)>-1&&cat!==p.category;
  });
}
window.addEventListener('load',function(){setInterval(function(){
  var path=location.pathname;
  if(path.indexOf('/contact')===0)contact();
  if(path==='/blog/'||path==='/blog'){if(posts===null){posts=[];fetch('/blog/posts.json').then(function(r){return r.json()}).then(function(j){posts=j}).catch(function(){})}blog()}
},800)});
})();
