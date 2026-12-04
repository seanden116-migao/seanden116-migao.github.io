const header=document.querySelector('.site-header'),menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>30),{passive:true});
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const timeline=document.querySelector('.resume-timeline');
if(timeline){[...timeline.children].sort((a,b)=>{const getScore=el=>{const text=el.querySelector('.resume-time')?.textContent||'';const ongoing=text.includes('迄今');const dates=[...text.matchAll(/(\d{4})\.(\d{2})/g)].map(m=>Number(`${m[1]}${m[2]}`));return {ongoing,latest:dates.at(-1)||0,start:dates[0]||0}};const first=getScore(a),second=getScore(b);if(first.ongoing!==second.ongoing)return Number(second.ongoing)-Number(first.ongoing);if(first.latest!==second.latest)return second.latest-first.latest;return second.start-first.start}).forEach(item=>timeline.appendChild(item))}
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=`${Math.min(i*.04,.3)}s`;observer.observe(el)});
