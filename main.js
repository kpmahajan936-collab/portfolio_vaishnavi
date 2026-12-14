/* Shared components: navigation + footer are built here once. Edit PAGES to change the menu on every page. */
const PAGES=[['index','Home'],['about','About'],['skills','Skills'],['projects','Projects'],['experience','Experience'],['achievements','Achievements'],['creative','Creative Work'],['contact','Contact']];
const cur=document.body.dataset.page;
const links=c=>PAGES.map(([p,t])=>`<a href="${p}.html" class="${p==c?'on':''}">${t}</a>`).join('');
document.body.insertAdjacentHTML('afterbegin',`<header><div class="wrap"><a class="logo" href="index.html">Vaishnavi Mahajan</a><button class="burger" aria-label="Menu" aria-expanded="false">Menu</button><nav id="nav">${links(cur)}</nav></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap"><div><div class="logo">Vaishnavi Mahajan</div><p>Web designer, web developer and software developer in the making.</p></div><nav>${links('')}</nav><small>&copy; ${new Date().getFullYear()} Vaishnavi Mahajan. All rights reserved.</small></div></footer>`);
const b=document.querySelector('.burger'),n=document.getElementById('nav');
b.onclick=()=>b.setAttribute('aria-expanded',n.classList.toggle('open'));
// Page transitions: fade out before navigating
document.querySelectorAll('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,300)}));
requestAnimationFrame(()=>document.body.classList.add('ready'));
window.addEventListener('pageshow',()=>document.body.classList.remove('leaving'));
// Scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// Animated typing headline (home page)
const t=document.getElementById('typed');
if(t&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const w=['Web Designer','Web Developer','Software Developer'];let i=0,j=0,d=false;
(function tick(){const s=w[i];t.textContent=s.slice(0,j);if(!d&&j++==s.length){d=true;return setTimeout(tick,1500)}if(d&&j--==0){d=false;i=(i+1)%w.length}setTimeout(tick,d?40:80)})()}
// Contact form: opens the visitor's email app. Swap for Formspree/Netlify Forms to send directly.
const f=document.getElementById('cf');
if(f)f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));location.href=`mailto:24amtics0156@gmail.com?subject=${encodeURIComponent(v.subject||'Portfolio enquiry')}&body=${encodeURIComponent(v.message+'\n\n'+v.name+' ('+v.email+')')}`};
