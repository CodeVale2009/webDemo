// Premium interactions
document.addEventListener('DOMContentLoaded',()=>{
  const site=document.getElementById('site');
  const loader=document.getElementById('loader');
  // Simulated loader then reveal site
  setTimeout(()=>{
    if(loader) loader.style.opacity='0';
    setTimeout(()=>{ if(loader) loader.style.display='none'; if(site) site.classList.remove('site--hidden'); },500);
  },1200);

  // Nav toggle
  const navToggle=document.querySelector('.nav-toggle');
  const navLinks=document.querySelector('.nav-links');
  navToggle&&navToggle.addEventListener('click',()=>{
    const expanded = navLinks.style.display === 'flex';
    navLinks.style.display = expanded ? 'none' : 'flex';
    navToggle.setAttribute('aria-expanded', !expanded);
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href=a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Headline letter animation
  const headline=document.querySelector('.headline');
  if(headline){
    const text=headline.textContent.trim(); headline.textContent='';
    text.split(' ').forEach((word,wi)=>{
      const wspan=document.createElement('span'); wspan.style.whiteSpace='nowrap';
      word.split('').forEach((ch,ci)=>{
        const span=document.createElement('span'); span.textContent=ch; span.style.opacity='0'; span.style.display='inline-block'; span.style.transform='translateY(10px)';
        span.style.transition=`all .5s cubic-bezier(.2,.9,.2,1) ${(wi*0.12)+(ci*0.02)}s`;
        wspan.appendChild(span);
      });
      headline.appendChild(wspan); headline.appendChild(document.createTextNode(' '));
    });
    // trigger
    setTimeout(()=>{headline.querySelectorAll('span > span, span').forEach(s=>{ if(s.style){s.style.opacity=1; s.style.transform='translateY(0)'} }); headline.style.opacity=1},900);
  }

  // Hero video subtle zoom
  const heroVideo=document.querySelector('.hero-video');
  if(heroVideo){ heroVideo.addEventListener('play',()=>heroVideo.classList.add('playing')); setTimeout(()=>{ if(heroVideo.paused) heroVideo.play().catch(()=>{}); },500); }

  // Counters using IntersectionObserver
  const counters=document.querySelectorAll('[data-target]');
  const counterObserver=new IntersectionObserver((entries,obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el=entry.target; const target=parseFloat(el.getAttribute('data-target'))||0; let start=0;
        const decimals = (String(target).indexOf('.')>-1)?1:0;
        const dur=1200; const startTime=performance.now();
        function step(now){
          const t=Math.min(1,(now-startTime)/dur); const val = start + (target-start)*t; el.textContent = decimals?val.toFixed(decimals):Math.floor(val);
          if(t<1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step); obs.unobserve(el);
      }
    });
  },{threshold:0.5});
  counters.forEach(c=>counterObserver.observe(c));

  // Pause testimonial float on hover
  document.querySelectorAll('.testimonials-wall, .tw-column').forEach(w=>{
    w.addEventListener('mouseenter',()=>w.style.animationPlayState='paused');
    w.addEventListener('mouseleave',()=>w.style.animationPlayState='running');
  });

  // Masonry lightbox (basic)
  document.querySelectorAll('.masonry img').forEach(img=>{
    img.addEventListener('click',()=>{
      const overlay=document.createElement('div'); overlay.style.position='fixed'; overlay.style.inset=0; overlay.style.background='rgba(2,6,8,0.9)'; overlay.style.display='flex'; overlay.style.alignItems='center'; overlay.style.justifyContent='center'; overlay.style.zIndex=9999; overlay.style.cursor='zoom-out';
      const big=document.createElement('img'); big.src=img.src; big.style.maxWidth='95%'; big.style.maxHeight='95%'; big.style.borderRadius='10px'; overlay.appendChild(big);
      overlay.addEventListener('click',()=>document.body.removeChild(overlay)); document.body.appendChild(overlay);
    });
  });

  // Booking multi-step
  const bookingForm=document.getElementById('booking-form');
  if(bookingForm){
    const steps=[...bookingForm.querySelectorAll('.step')]; let cur=0; const progress=document.querySelector('.progress-bar');
    function showStep(i){ steps.forEach((s,si)=>s.style.display = si===i? 'block' : 'none'); progress.style.width = `${((i)/(steps.length-1))*100}%`; }
    showStep(0);
    bookingForm.addEventListener('click',e=>{
      if(e.target.classList.contains('next-step')){ cur=Math.min(steps.length-1,cur+1); showStep(cur); }
      if(e.target.classList.contains('prev-step')){ cur=Math.max(0,cur-1); showStep(cur); }
    });
    bookingForm.addEventListener('submit',e=>{
      e.preventDefault(); bookingForm.style.display='none'; document.getElementById('booking-success').style.display='block';
    });
  }

  // Accordion FAQ smooth
  document.querySelectorAll('.acc-toggle').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const panel = btn.nextElementSibling; const open = btn.getAttribute('aria-expanded')==='true'; btn.setAttribute('aria-expanded', String(!open));
      if(!open){ panel.style.display='block'; const h=panel.scrollHeight; panel.style.height='0px'; setTimeout(()=>{ panel.style.transition='height .32s ease'; panel.style.height=h+'px'; setTimeout(()=>{ panel.style.height='auto'; panel.style.transition='none'; },350); },10);
      } else { panel.style.height=panel.scrollHeight+'px'; setTimeout(()=>{ panel.style.transition='height .32s ease'; panel.style.height='0px'; setTimeout(()=>{ panel.style.display='none'; panel.style.transition='none'; },350); },10); }
    });
  });

  // Set year
  const y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();

});
