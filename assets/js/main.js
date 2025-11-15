
function setActiveNav(){
 var path=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('.nav-link').forEach(function(a){if(a.getAttribute('href')===path){a.classList.add('active')}})
}
function heroSlideshow(){
 var slides=document.querySelectorAll('.hero-slides img'); if(!slides.length) return;
 var i=0; slides[0].style.opacity=1;
 setInterval(function(){slides[i].style.opacity=0;i=(i+1)%slides.length;slides[i].style.opacity=1;},3000);
}
function programFilters(){
 var checks=document.querySelectorAll('.program-filter'); var search=document.getElementById('searchPrograms'); var cards=document.querySelectorAll('.program');
 function apply(){
  var on=new Set(Array.from(checks).filter(c=>c.checked).map(c=>c.value.toLowerCase()));
  var q=(search?search.value:'').toLowerCase();
  cards.forEach(function(card){
   var level=(card.getAttribute('data-level')||'').toLowerCase();
   var title=(card.getAttribute('data-title')||'').toLowerCase();
   var show=on.has(level) && title.indexOf(q)>-1;
   card.parentElement.style.display=show?'':'none';
  });
 }
 checks.forEach(c=>c.addEventListener('change',apply));
 if(search) search.addEventListener('input',apply);
 apply();
}
function coachModal(){
 var modal=document.getElementById('coachModal'); if(!modal) return;
 modal.addEventListener('show.bs.modal',function(e){
  var btn=e.relatedTarget;
  document.getElementById('coachName').textContent=btn.getAttribute('data-coach');
  document.getElementById('coachSpecialty').textContent=btn.getAttribute('data-specialty');
 });
}
function contactForm(){
 var form=document.getElementById('contactForm'); if(!form) return;
 form.addEventListener('submit',function(e){
  e.preventDefault();
  var name=document.getElementById('name'); var email=document.getElementById('email'); var message=document.getElementById('message');
  var ok=true;
  if(!name.value.trim()){name.classList.add('is-invalid'); ok=false}else{name.classList.remove('is-invalid')}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){email.classList.add('is-invalid'); ok=false}else{email.classList.remove('is-invalid')}
  if(!message.value.trim()){message.classList.add('is-invalid'); ok=false}else{message.classList.remove('is-invalid')}
  if(!ok) return;
  var data={name:name.value,email:email.value,phone:(document.getElementById('phone')||{}).value,message:message.value,ts:Date.now()};
  var arr=JSON.parse(localStorage.getItem('ip_messages')||'[]'); arr.push(data); localStorage.setItem('ip_messages',JSON.stringify(arr));
  var tEl=document.getElementById('toastSuccess'); var toast=new bootstrap.Toast(tEl); toast.show();
  form.reset();
 });
}
function planner(){
 var save=document.getElementById('savePlan'); if(!save) return;
 var name=document.getElementById('planName'); var prog=document.getElementById('planProgram'); var days=document.getElementById('planDays'); var table=document.getElementById('planTable');
 function draw(){
  var arr=JSON.parse(localStorage.getItem('ip_plans')||'[]'); table.innerHTML='';
  arr.forEach(function(p,i){
   var tr=document.createElement('tr');
   tr.innerHTML='<td>'+p.name+'</td><td>'+p.program+'</td><td>'+p.days+'</td><td><button data-i="'+i+'" class="btn btn-sm btn-outline-light">Delete</button></td>';
   table.appendChild(tr);
  });
  table.querySelectorAll('button').forEach(function(b){
   b.addEventListener('click',function(){var arr=JSON.parse(localStorage.getItem('ip_plans')||'[]'); arr.splice(parseInt(this.getAttribute('data-i')),1); localStorage.setItem('ip_plans',JSON.stringify(arr)); draw();})
  });
 }
 save.addEventListener('click',function(){
  if(!name.value.trim()||!days.value) return;
  var arr=JSON.parse(localStorage.getItem('ip_plans')||'[]'); arr.push({name:name.value,program:prog.value,days:parseInt(days.value,10)});
  localStorage.setItem('ip_plans',JSON.stringify(arr)); name.value=''; days.value=''; draw();
 });
 draw();
}
document.addEventListener('DOMContentLoaded',function(){
 setActiveNav();
 heroSlideshow();
 programFilters();
 coachModal();
 contactForm();
 planner();
});
