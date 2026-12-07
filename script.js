(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Starfield canvas: one efficient animation loop, disabled for reduced motion.
  const canvas = $('#starfield'), ctx = canvas.getContext('2d');
  let stars = [], width = 0, height = 0;
  function resizeStars() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width*dpr; canvas.height = height*dpr;
    canvas.style.width = width+'px'; canvas.style.height = height+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    stars = Array.from({length: Math.min(130, Math.floor(width/8))}, () => ({
      x: Math.random()*width, y: Math.random()*height, r: Math.random()*1.5+.3,
      a: Math.random()*.65+.2, speed: Math.random()*.008+.002
    }));
  }
  function drawStars(t=0) {
    ctx.clearRect(0,0,width,height);
    for (const s of stars) {
      const alpha = reduced ? s.a : s.a*(.72+.28*Math.sin(t*s.speed));
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(255,220,239,${alpha})`; ctx.fill();
    }
    if (!reduced) requestAnimationFrame(drawStars);
  }
  resizeStars(); drawStars(0); window.addEventListener('resize', resizeStars);

  // Entrance transition.
  $('#enterBtn').addEventListener('click', () => {
    const intro = $('#intro'), main = $('#mainSite');
    intro.classList.add('leaving');
    intro.style.transition = 'opacity .8s, transform .9s';
    intro.style.opacity = '0'; intro.style.transform = 'scale(1.12)';
    setTimeout(() => {
      intro.remove(); main.classList.remove('hidden'); window.scrollTo(0,0);
      if (window.gsap && !reduced) {
        gsap.from('.hero-copy > *', {y:25, opacity:0, duration:.9, stagger:.12, ease:'power3.out'});
        gsap.from('.hero-art', {scale:.75, opacity:0, duration:1.2, ease:'back.out(1.5)'});
        if (gsap.registerPlugin && window.ScrollTrigger) {
          gsap.registerPlugin(ScrollTrigger);
          gsap.utils.toArray('.reveal,.reason-card,.memory-card,.language-card').forEach((el) => {
            gsap.from(el,{y:28,opacity:0,duration:.7,scrollTrigger:{trigger:el,start:'top 88%'}});
          });
        }
      }
      startTypewriter(); startPetals();
    }, 650);
  });

  // Typewriter rotation.
  const phrases = [
    'You are my favourite hello.',
    'You are my safest place.',
    'You are my favourite chapter.',
    'You make ordinary moments magical.',
    'If I could choose again, I would always choose you a million times, Chello.'
  ];
  let phraseIndex=0, charIndex=0, deleting=false;
  function startTypewriter() {
    const target=$('#typewriter'); if (!target) return;
    function tick() {
      const phrase=phrases[phraseIndex];
      charIndex += deleting ? -1 : 1;
      target.textContent=phrase.slice(0,charIndex);
      let delay=deleting?28:48;
      if (!deleting && charIndex===phrase.length) {deleting=true;delay=1900;}
      else if (deleting && charIndex===0) {deleting=false;phraseIndex=(phraseIndex+1)%phrases.length;delay=400;}
      setTimeout(tick, reduced?240:delay);
    }
    tick();
  }

  // Falling rose petals.
  function startPetals() {
    if (reduced) return;
    const layer=$('#petals');
    setInterval(() => {
      if (document.hidden) return;
      const p=document.createElement('span'); p.className='petal'; p.textContent=Math.random()>.5?'✿':'♥';
      p.style.left=Math.random()*100+'%'; p.style.fontSize=(9+Math.random()*13)+'px';
      p.style.animationDuration=(8+Math.random()*8)+'s'; layer.appendChild(p);
      setTimeout(()=>p.remove(),17000);
    }, 900);
  }

  // Lightbox for hero image and memory gallery.
  const lightbox=$('#lightbox'), lightboxImage=$('#lightboxImage');
  function openLightbox(src) { lightboxImage.src=src; lightbox.classList.add('show'); lightbox.setAttribute('aria-hidden','false'); }
  function closeLightbox() { lightbox.classList.remove('show'); lightbox.setAttribute('aria-hidden','true'); lightboxImage.src=''; }
  $('#mainPhotoBtn').addEventListener('click',()=>openLightbox('assets/couple_display.jpg'));
  $$('.memory-card').forEach(card=>card.addEventListener('click',()=>openLightbox(card.dataset.image)));
  $('#lightboxClose').addEventListener('click',closeLightbox);
  lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeLightbox();closeLetter();}});

  // Envelope and letter reveal.
  const paper=$('#letterPaper'), envelope=$('#openLetter');
  envelope.addEventListener('click',()=>{
    envelope.classList.add('open'); paper.classList.add('show'); paper.setAttribute('aria-hidden','false');
    paper.scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'});
  });
  function closeLetter(){paper.classList.remove('show');paper.setAttribute('aria-hidden','true');envelope.classList.remove('open');}
  $('#closeLetter').addEventListener('click',closeLetter);

  // Clickable constellation stars.
  $$('.const-star').forEach(star=>star.addEventListener('click',()=>{
    $('#starMessage').textContent=star.dataset.message;
    if (!reduced) star.animate([{transform:'scale(1)'},{transform:'scale(1.7)'},{transform:'scale(1)'}],{duration:550});
  }));

  // Optional elapsed-time counter. Add a date in YYYY-MM-DD format to enable.
  const relationshipDate = ''; // Example: '2024-02-14'
  if (relationshipDate) {
    const start=new Date(relationshipDate+'T00:00:00');
    if (!Number.isNaN(start.getTime())) {
      $('#timeNote').textContent='Every second since our story began is a little treasure.';
      const update=()=>{
        let seconds=Math.max(0,Math.floor((Date.now()-start.getTime())/1000));
        $('#days').textContent=Math.floor(seconds/86400); seconds%=86400;
        $('#hours').textContent=String(Math.floor(seconds/3600)).padStart(2,'0'); seconds%=3600;
        $('#minutes').textContent=String(Math.floor(seconds/60)).padStart(2,'0');
        $('#seconds').textContent=String(seconds%60).padStart(2,'0');
      };
      update(); setInterval(update,1000);
    }
  }

  // Music is opt-in; missing local file is handled gracefully.
  const music=$('#loveMusic'), musicBtn=$('#musicToggle'), musicLabel=$('#musicLabel');
  let musicAvailable=true;
  music.addEventListener('error',()=>{musicAvailable=false;musicBtn.disabled=true;musicLabel.textContent='Add music file';musicBtn.title='Place romantic_music.mp3 inside assets/';});
  musicBtn.addEventListener('click',async()=>{
    if (!musicAvailable) return;
    if (music.paused) {
      try { await music.play(); musicLabel.textContent='Pause'; musicBtn.classList.add('playing'); }
      catch { musicLabel.textContent='Unavailable'; }
    } else { music.pause(); musicLabel.textContent='Music'; musicBtn.classList.remove('playing'); }
  });

  // Final celebration: a burst of hearts and a dramatic reveal.
  $('#yesBtn').addEventListener('click',()=>{
    $('#finalReveal').classList.add('show');
    $('#yesBtn').textContent='FOREVER & ALWAYS ❤️';
    const layer=$('#petals');
    for(let i=0;i<90;i++){
      const h=document.createElement('span'); h.className='petal'; h.textContent=Math.random()>.25?'♥':'✦';
      h.style.left=Math.random()*100+'%'; h.style.top=(35+Math.random()*45)+'%';
      h.style.fontSize=(12+Math.random()*23)+'px'; h.style.color=Math.random()>.5?'#ff69b4':'#d8a2ff';
      h.style.animationDuration=(3+Math.random()*4)+'s'; layer.appendChild(h);
      setTimeout(()=>h.remove(),7500);
    }
    if (window.gsap && !reduced) gsap.fromTo('.final-reveal h3',{scale:.65,opacity:0},{scale:1,opacity:1,duration:1.1,ease:'elastic.out(1,.55)'});
  });
})();