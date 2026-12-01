const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('#nav');menuButton?.addEventListener('click',()=>nav.classList.toggle('open'));nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));document.querySelector('#year').textContent=new Date().getFullYear();
// Hero slider: three banners rotate automatically, with manual controls and pause on hover/focus.
const slides=[...document.querySelectorAll('.hero-slide')];const dots=[...document.querySelectorAll('.hero-dot')];let activeSlide=0;let sliderTimer;function showSlide(index){if(!slides.length)return;activeSlide=(index+slides.length)%slides.length;slides.forEach((slide,i)=>slide.classList.toggle('is-active',i===activeSlide));dots.forEach((dot,i)=>dot.classList.toggle('active',i===activeSlide));}function startSlider(){clearInterval(sliderTimer);sliderTimer=setInterval(()=>showSlide(activeSlide+1),5500);}document.querySelector('[data-next]')?.addEventListener('click',()=>{showSlide(activeSlide+1);startSlider();});document.querySelector('[data-prev]')?.addEventListener('click',()=>{showSlide(activeSlide-1);startSlider();});dots.forEach(dot=>dot.addEventListener('click',()=>{showSlide(Number(dot.dataset.go));startSlider();}));const slider=document.querySelector('.hero-slider');slider?.addEventListener('mouseenter',()=>clearInterval(sliderTimer));slider?.addEventListener('mouseleave',startSlider);slider?.addEventListener('focusin',()=>clearInterval(sliderTimer));slider?.addEventListener('focusout',startSlider);startSlider();
document.querySelector('#quoteForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const subject=encodeURIComponent('House Cleaning Quote Request - '+f.get('name'));const body=encodeURIComponent('Name: '+f.get('name')+'\\nEmail: '+f.get('email')+'\\nPhone: '+f.get('phone')+'\\nService: '+f.get('service')+'\\nDetails: '+f.get('message'));document.querySelector('#formStatus').textContent='Opening your email app to send the quote request…';window.location.href='mailto:?subject='+subject+'&body='+body;});
// Services dropdown click support (especially on touch/mobile).
const servicesToggle=document.querySelector('.nav-dropdown-toggle');const servicesPanel=document.querySelector('.nav-dropdown-panel');servicesToggle?.addEventListener('click',()=>{const open=servicesPanel.classList.toggle('open');servicesToggle.setAttribute('aria-expanded',String(open));});servicesPanel?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{servicesPanel.classList.remove('open');servicesToggle?.setAttribute('aria-expanded','false');nav?.classList.remove('open');}));
/* Horizontal service cards carousel controls */
const serviceCarousel=document.querySelector('#serviceCarousel');
document.querySelector('[data-services-next]')?.addEventListener('click',()=>serviceCarousel?.scrollBy({left:serviceCarousel.clientWidth*.78,behavior:'smooth'}));
document.querySelector('[data-services-prev]')?.addEventListener('click',()=>serviceCarousel?.scrollBy({left:-serviceCarousel.clientWidth*.78,behavior:'smooth'}));

/* Auto-advance cards; pause while visitors hover, focus or interact */
(()=> {
 const rail=document.querySelector('#serviceCarousel');
 if(!rail) return;
 let pauseUntil=0;
 const cardStep=()=>{const card=rail.querySelector('.service-slide-card');if(!card)return rail.clientWidth*.75;const gap=parseFloat(getComputedStyle(rail).gap)||0;return card.getBoundingClientRect().width+gap;};
 const advance=()=>{if(Date.now()<pauseUntil||rail.matches(':hover')||rail.contains(document.activeElement))return;const max=rail.scrollWidth-rail.clientWidth;if(rail.scrollLeft>=max-8)rail.scrollTo({left:0,behavior:'smooth'});else rail.scrollBy({left:cardStep(),behavior:'smooth'});};
 const pause=(ms=5000)=>{pauseUntil=Date.now()+ms;};
 rail.addEventListener('pointerenter',()=>pause(999999));rail.addEventListener('pointerleave',()=>pause(1500));rail.addEventListener('focusin',()=>pause(999999));rail.addEventListener('focusout',()=>pause(1500));rail.addEventListener('touchstart',()=>pause(8000),{passive:true});rail.addEventListener('wheel',()=>pause(5000),{passive:true});
 document.querySelector('[data-services-next]')?.addEventListener('click',()=>pause(6000));document.querySelector('[data-services-prev]')?.addEventListener('click',()=>pause(6000));
 setInterval(advance,3200);
})();
