
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'}));
const serviceSelect=document.getElementById('service');
if(serviceSelect){const requested=new URLSearchParams(window.location.search).get('service');if(requested&&Array.from(serviceSelect.options).some(option=>option.value===requested)){serviceSelect.value=requested;}}
const enquiry=document.getElementById('enquiry');
if(enquiry)enquiry.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const subject='Crosswire Global Advisory — '+data.get('service')+' enquiry';const body=['Hello Crosswire Global Advisory,','','I would like to request a consultation.','Name: '+data.get('name'),'Company: '+(data.get('company')||'Not provided'),'Email: '+data.get('email'),'Phone: '+(data.get('phone')||'Not provided'),'Country: '+(data.get('country')||'Not provided'),'Service: '+data.get('service'),'','Requirements: '+data.get('message'),'','Thank you.'].join('\n');document.getElementById('status').textContent='Your email draft is ready to open. If your email app does not open, email info@crosswireglobal.com directly.';window.location.href='mailto:info@crosswireglobal.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);});
document.getElementById('year').textContent=String(new Date().getFullYear());
