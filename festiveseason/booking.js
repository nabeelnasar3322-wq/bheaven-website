(()=>{'use strict';
const form=document.getElementById('fest-booking');if(!form)return;
const event=form.elements.event,guests=form.elements.guests,phone=form.elements.phone,total=document.getElementById('fest-total'),timing=document.getElementById('fest-timing'),status=document.getElementById('fest-status');
const data={
  xmas:{name:'Christmas Eve Dinner',date:'24 December 2026',time:'6:30 PM – 10:30 PM',end:'2026-12-24T22:30:00+04:00',rates:{soft:175,house:250,premium:350}},
  nye:{name:"New Year's Eve Celebration",date:'31 December 2026',time:'8:00 PM – 2:00 AM',end:'2027-01-01T02:00:00+04:00',rates:{soft:399,house:499,premium:599}}
};
const money=n=>'AED '+n.toLocaleString('en-AE');
const eligible=k=>Object.prototype.hasOwnProperty.call(data,k)&&Date.now()<Date.parse(data[k].end);
const selectedPackage=()=>form.querySelector('input[name="preference"]:checked');
for(const opt of event.options){if(opt.value&&!eligible(opt.value))opt.disabled=true}

function update(){
  const d=eligible(event.value)?data[event.value]:null;
  document.querySelectorAll('[data-package-price]').forEach(el=>{el.textContent=d?money(d.rates[el.dataset.packagePrice]):'Pick an event'});
  const pkg=selectedPackage(),key=pkg?pkg.dataset.package:'soft';
  const n=Number(guests.value);
  total.textContent=!d?'Select an available event':Number.isInteger(n)&&n>=1&&n<=20?money(d.rates[key]*n):'Enter guest count';
  timing.textContent=d?d.date+' · '+d.time+' · B-Heaven Pool Area':'';
}

const selected=new URLSearchParams(location.search).get('event');if(eligible(selected))event.value=selected;
form.addEventListener('input',update);form.addEventListener('change',update);
document.querySelectorAll('[data-select-event]').forEach(a=>{a.addEventListener('click',e=>{const key=a.dataset.selectEvent;if(!eligible(key))return;e.preventDefault();event.value=key;event.dispatchEvent(new Event('change',{bubbles:true}));update();document.getElementById('booking').scrollIntoView();event.focus({preventScroll:true});history.replaceState(null,'','?event='+key+'#booking')})});
phone.addEventListener('input',()=>phone.setCustomValidity(''));
form.elements.name.addEventListener('input',()=>form.elements.name.setCustomValidity(''));

form.addEventListener('submit',e=>{
  e.preventDefault();
  if(!eligible(event.value)){event.setCustomValidity('Select an available event.');event.reportValidity();event.setCustomValidity('');return}
  const digits=phone.value.replace(/\D/g,'');
  if(!/^[+0-9() .-]+$/.test(phone.value)||digits.length<7||digits.length>15){phone.setCustomValidity('Enter a valid phone number including country code.');phone.reportValidity();return}
  if(!form.elements.name.value.trim()){form.elements.name.setCustomValidity('Enter your full name.');form.elements.name.reportValidity();return}
  if(!form.reportValidity())return;
  const d=data[event.value],n=Number(guests.value),pkg=selectedPackage();
  const message=['Hello B-Heaven, I would like to request a festive dining reservation.','Event: '+d.name,'Date: '+d.date,'Time: '+d.time,'Guests: '+n,'Package: '+pkg.value,'Estimated total: '+money(d.rates[pkg.dataset.package]*n),'Full name: '+form.elements.name.value.trim(),'Phone: '+phone.value.trim(),'Email: '+form.elements.email.value.trim(),'Special requests: '+(form.elements.notes.value.trim()||'None')].join('\n');
  const review=document.getElementById('fest-review');
  pending={event:event.value,package:pkg.dataset.package,guests:n,name:form.elements.name.value.trim(),phone:phone.value.trim(),email:form.elements.email.value.trim(),notes:form.elements.notes.value.trim(),consent:true};
  recorded=false;
  document.getElementById('fest-message').value=message;document.getElementById('fest-whatsapp').href='https://wa.me/971506129150?text='+encodeURIComponent(message);review.hidden=false;track('fest','Request reviewed');status.textContent='Review the details below before sending.';document.getElementById('fest-copy-status').textContent='';document.getElementById('fest-review-title').focus();review.scrollIntoView({block:'start'});
});

const review=document.getElementById('fest-review'),messageBox=document.getElementById('fest-message'),copyStatus=document.getElementById('fest-copy-status');
// Record the request once, when the guest copies it or opens WhatsApp. Storage is best effort:
// a failure never stops the guest from sending the request on WhatsApp.
let pending=null,recorded=false;
function recordRequest(){
  if(recorded||!pending)return;
  recorded=true;
  fetch('/api/stats?kind=festive',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(pending),keepalive:true,credentials:'same-origin'}).catch(()=>{});
}
document.getElementById('fest-copy').addEventListener('click',recordRequest);
// Count a tap on "Open WhatsApp" (the guest actually sending the request) in the site's own click
// analytics, the same cookie-free collector the rest of the site uses, so it shows up in /admin Stats.
let fsid;
try{fsid=sessionStorage.getItem('bh_sid');if(!fsid){fsid=Math.random().toString(36).slice(2)+Date.now().toString(36);sessionStorage.setItem('bh_sid',fsid)}}catch(_){fsid=''}
function track(t,label){
  try{
    const p=JSON.stringify({s:fsid,e:[{t,l:String(label).slice(0,60)}]});
    if(!(navigator.sendBeacon&&navigator.sendBeacon('/api/track',new Blob([p],{type:'application/json'}))))
      fetch('/api/track',{method:'POST',headers:{'Content-Type':'application/json'},body:p,keepalive:true}).catch(()=>{});
  }catch(_){}
}
function trackSend(label){track('book',label)}
// Booking funnel (shown in /admin Stats): page visit, form started, request reviewed, copied, opened WhatsApp.
track('fest','Page visit');
let formStarted=false;
form.addEventListener('input',()=>{if(!formStarted){formStarted=true;track('fest','Form started')}});
document.getElementById('fest-copy').addEventListener('click',()=>track('fest','Copied request'));
review.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>a.addEventListener('click',()=>{
  recordRequest();
  trackSend('Festive booking sent ('+(pending&&pending.event==='nye'?'NYE':'Christmas Eve')+')');
  track('fest','Opened WhatsApp');
}));
function clearReview(){review.hidden=true;messageBox.value='';copyStatus.textContent=''}
form.addEventListener('input',clearReview);form.addEventListener('change',clearReview);
document.getElementById('fest-edit').addEventListener('click',()=>{clearReview();event.focus()});
document.getElementById('fest-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(messageBox.value);copyStatus.textContent='Copied. Open WhatsApp, paste the message and send it.'}catch(_){messageBox.focus();messageBox.select();copyStatus.textContent='Select and copy the request manually, then paste it into WhatsApp.'}});
window.addEventListener('pagehide',clearReview);
form.querySelector('.booking-fields').disabled=false;update();
})();
