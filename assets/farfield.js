/* ===== Signal field: thousands of short marks that follow a field around a center, like iron filings.
   The pointer bends them, a click sends a wave, rings drift outward on their own, and `order` scrambles them. ===== */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TAU=6.283185307;
  function hash(i,j){ var h=Math.sin(i*127.1+j*311.7)*43758.5453; return h-Math.floor(h); }

  function Field(cv,o){
    var ctx=cv.getContext('2d'); if(!ctx) return null;
    var host=o.host||cv.parentElement;
    var W=0,H=0,dpr=1,gap=o.gap,cols=0,rows=0,cx=0,cy=0,maxR=1,len=o.len;
    var t=0,prev=0,raf=0,visible=true,orderT=0,order=0,nextAmbient=2.5;
    var P={x:0,y:0,s:0,target:0}, rip=[];
    var rgb=o.rgb||'42,75,208';

    function size(){
      var r=cv.getBoundingClientRect(); W=r.width; H=r.height; if(!W||!H) return;
      dpr=Math.min(2,window.devicePixelRatio||1);
      cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); ctx.setTransform(dpr,0,0,dpr,0,0);
      var small=W<700; gap=small?(o.gapS||o.gap):o.gap; len=small?(o.lenS||o.len):o.len;
      cols=Math.ceil(W/gap)+1; rows=Math.ceil(H/gap)+1;
      var c=o.center(W,H); cx=c[0]; cy=c[1]; maxR=o.maxR?o.maxR(W,H):Math.hypot(W,H)*.7;
      draw();
    }
    function ripple(x,y,s){ rip.push({x:x,y:y,t0:t,s:s}); if(rip.length>6) rip.shift(); }
    function draw(){
      ctx.clearRect(0,0,W,H);
      var B=[[],[],[],[],[]], X=[], lam=o.lambda, sp=o.speed;
      // ripples: expand, fade
      for(var k=rip.length-1;k>=0;k--){ var q=rip[k]; q.R=(t-q.t0)*560; q.a=q.s*Math.exp(-(t-q.t0)*1.35); if(q.a<.02) rip.splice(k,1); }
      for(var j=0;j<rows;j++){
        for(var i=0;i<cols;i++){
          var x=i*gap+(j&1?gap*.5:0), y=j*gap, dx=x-cx, dy=y-cy, r=Math.sqrt(dx*dx+dy*dy)+.001;
          var vx=-dy/r, vy=dx/r, glow=0, pw=0;
          if(P.s>.01){ var px=x-P.x, py=y-P.y, pd=Math.sqrt(px*px+py*py)+1; pw=Math.exp(-pd/(o.reach||150))*P.s; vx+=-py/pd*pw*2.6; vy+=px/pd*pw*2.6; }
          for(var m=0;m<rip.length;m++){ var rp=rip[m], rx=x-rp.x, ry=y-rp.y, rd=Math.sqrt(rx*rx+ry*ry)+1, u=rd-rp.R, env=Math.exp(-(u*u)/2312)*rp.a; vx+=rx/rd*env*2.8; vy+=ry/rd*env*2.8; glow+=env; }
          if(order>.001){ var n=hash(i,j)*TAU+t*.4*(hash(j,i)-.5); vx+=Math.cos(n)*order*2.8; vy+=Math.sin(n)*order*2.8; }
          var ang=Math.atan2(vy,vx);
          var ph=r/lam*TAU-t*sp, ring=.5+.5*Math.cos(ph); ring*=ring;
          var fall=1-Math.min(1,r/maxR); fall=Math.pow(fall,o.fallPow||.55);
          var a=(o.base+ring*o.ring)*fall+glow*.75+pw*.5;
          if(a<.045) continue;
          var L=len*(.72+.55*ring+.7*glow+.5*pw), ca=Math.cos(ang)*L*.5, sa=Math.sin(ang)*L*.5;
          var b=Math.min(4,Math.floor(a*5)); B[b].push(x-ca,y-sa,x+ca,y+sa);
          if(order>.3&&hash(i+7,j+3)<order*.06) X.push(x,y,hash(i,j+9)*TAU);
        }
      }
      ctx.lineCap='round';
      for(var bi=0;bi<5;bi++){ var S=B[bi]; if(!S.length) continue; ctx.strokeStyle='rgba('+rgb+','+((.16+bi*.18)*.78).toFixed(2)+')'; ctx.lineWidth=1+bi*.14; ctx.beginPath(); for(var s=0;s<S.length;s+=4){ ctx.moveTo(S[s],S[s+1]); ctx.lineTo(S[s+2],S[s+3]); } ctx.stroke(); }
      if(X.length){ ctx.strokeStyle='rgba(11,14,20,.6)'; ctx.lineWidth=1.4; ctx.beginPath(); for(var z=0;z<X.length;z+=3){ var a2=X[z+2], l2=4.5; ctx.moveTo(X[z]-Math.cos(a2)*l2,X[z+1]-Math.sin(a2)*l2); ctx.lineTo(X[z]+Math.cos(a2)*l2,X[z+1]+Math.sin(a2)*l2); } ctx.stroke(); }
    }
    function loop(ts){
      raf=0; if(!prev) prev=ts; var dt=Math.min(.05,(ts-prev)/1000); prev=ts; t+=dt;
      P.s+=(P.target-P.s)*.1; order+=(orderT-order)*.09;
      if(t>nextAmbient){ ripple(cx,cy,o.ambient||.5); nextAmbient=t+8; }
      draw(); if(visible&&!document.hidden) raf=requestAnimationFrame(loop); else prev=0;
    }
    function start(){ if(!raf&&!reduce&&visible&&!document.hidden){ prev=0; raf=requestAnimationFrame(loop); } }
    function local(e){ var r=cv.getBoundingClientRect(); return {x:e.clientX-r.left,y:e.clientY-r.top}; }
    size(); window.addEventListener('resize',size);
    if(!reduce){
      host.addEventListener('pointermove',function(e){ var p=local(e); P.x=p.x; P.y=p.y; P.target=1; },{passive:true});
      host.addEventListener('pointerleave',function(){ P.target=0; },{passive:true});
      host.addEventListener('pointerdown',function(e){ var p=local(e); P.x=p.x; P.y=p.y; P.target=1; ripple(p.x,p.y,1); },{passive:true});
      host.addEventListener('pointerup',function(e){ if(e.pointerType!=='mouse') setTimeout(function(){ P.target=0; },500); },{passive:true});
      if('IntersectionObserver' in window){ new IntersectionObserver(function(es){ visible=es[0].isIntersecting; if(visible) start(); },{threshold:0}).observe(host); }
      document.addEventListener('visibilitychange',function(){ if(!document.hidden) start(); });
      setTimeout(function(){ ripple(cx,cy,.9); },500);
      start();
    }
    return { setOrder:function(v){ orderT=v; if(reduce){ order=v; draw(); } }, draw:draw };
  }

  
  var hero=document.getElementById('heroField');
  if(hero) Field(hero,{host:hero.parentElement,gap:22,gapS:20,len:11,lenS:9,base:.12,ring:.62,lambda:84,speed:1.15,rgb:'92,124,255',
    center:function(W,H){ return W<960?[W*.75,H*.18]:[W*.78,H*.42]; }, maxR:function(W,H){ return Math.hypot(W,H)*.62; }, ambient:.55});
  var cta=document.getElementById('ctaField');
  if(cta) Field(cta,{host:cta.parentElement,gap:22,gapS:20,len:11,lenS:9,base:.1,ring:.55,lambda:84,speed:1.1,rgb:'92,124,255',
    center:function(W,H){ return W<960?[W*.5,H*.3]:[W*.82,H*.5]; }, maxR:function(W,H){ return Math.hypot(W,H)*.55; }});
})();
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IO='IntersectionObserver' in window;
  // problem cards
  var strip=document.getElementById('strip');
  if(strip&&!reduce&&IO){ new IntersectionObserver(function(es,o){ if(es[0].isIntersecting){ strip.classList.add('play'); o.disconnect(); } },{threshold:.35}).observe(strip); }
  // platform
  var APPS=[{"n": "ChatGPT", "d": "Counts the follow-ups that correct the AI. First prompts are never saved.", "x": "<div class=\"q\">\u201cThat\u2019s too long. Keep it under 50 words.\u201d</div><div class=\"res\"><span class=\"counted\">Re-prompt counted</span></div>"}, {"n": "Claude", "d": "Counts the follow-ups that correct the AI. First prompts are never saved.", "x": "<div class=\"q\">\u201cUse the figures from the latest release.\u201d</div><div class=\"res\"><span class=\"counted\">Re-prompt counted</span></div>"}, {"n": "Gemini", "d": "Counts the follow-ups that correct the AI. First prompts are never saved.", "x": "<div class=\"q\">\u201cThat\u2019s the wrong quarter.\u201d</div><div class=\"res\"><span class=\"counted\">Re-prompt counted</span></div>"}, {"n": "Gmail", "d": "Compares the draft the AI wrote with the email that was sent, and labels each change.", "x": "<div class=\"q\">Calloway Foods <del>beat estimates by 4%</del> <ins>came in 1% above consensus</ins></div><div class=\"res\"><span class=\"tag\">Figure or fact</span></div>"}, {"n": "Excel", "d": "Records the cells people change after AI builds or fills the sheet.", "x": "<div class=\"q\">Growth assumption <del>12%</del> <ins>8%</ins></div><div class=\"res\"><span class=\"tag\">Figure or fact</span></div>"}, {"n": "Word", "d": "Records the edits people make to AI-written documents.", "x": "<div class=\"q\">Our <del>customers</del> <ins>clients</ins> saw steady demand</div><div class=\"res\"><span class=\"tag\">Terminology</span></div>"}, {"n": "PowerPoint", "d": "Records the changes people make to AI-built slides.", "x": "<div class=\"q\">Workstream status <del>On track</del> <ins>At risk</ins></div><div class=\"res\"><span class=\"tag\">Figure or fact</span></div>"}], ab=[].slice.call(document.querySelectorAll('.ap')), pn=document.getElementById('apName'), pd=document.getElementById('apDesc'), px=document.getElementById('apEx'), flow=document.getElementById('flow');
  ab.forEach(function(b){ function go(){ var a=APPS[+b.getAttribute('data-k')]; ab.forEach(function(o){ o.classList.toggle('on',o===b); });
      pn.textContent='In '+a.n; pd.textContent=a.d; px.innerHTML=a.x; flow.classList.remove('pulse'); void flow.offsetWidth; flow.classList.add('pulse'); }
    b.addEventListener('click',go); b.addEventListener('mouseenter',go); });
  if(document.getElementById('scrolly')) (function(){
  // how it works: pinned timeline driven by scroll
  var sc=document.getElementById('scrolly'), sb=[].slice.call(document.querySelectorAll('.sb')), dp=[].slice.call(document.querySelectorAll('#stick .pane')), ttl=document.getElementById('winTitle'), cur=-1;
  var wide=function(){ return window.matchMedia('(min-width:981px)').matches; };
  function count(p){ [].forEach.call(p.querySelectorAll('[data-to]'),function(el,k){ var to=+el.getAttribute('data-to'), t0=null, delay=900+k*120; el.textContent='0';
    function f(ts){ if(!t0) t0=ts; var x=Math.min(1,Math.max(0,(ts-t0-delay)/1300)); el.textContent=Math.round(to*(1-Math.pow(1-x,3))); if(x<1) requestAnimationFrame(f); } requestAnimationFrame(f); }); }
  function play(p){ if(reduce) return; p.classList.remove('play'); void p.offsetWidth; p.classList.add('play'); if(p.querySelector('[data-to]')) count(p); }
  function act(i){ if(i===cur) return; cur=i; sb.forEach(function(s,k){ s.classList.toggle('on',k===i); s.setAttribute('aria-current',k===i?'step':'false'); });
    dp.forEach(function(p,k){ p.classList.toggle('cur',k===i); }); ttl.textContent=dp[i].getAttribute('data-title'); play(wide()?dp[i]:sb[i].querySelector('.pane')); }
  function span(){ return sc.offsetHeight-window.innerHeight+68; }
  function onScroll(){ if(!wide()) return; var r=sc.getBoundingClientRect(); var p=(68-r.top)/span(); sc.style.setProperty('--p',Math.min(1,Math.max(0,p)).toFixed(3)); if(p<-.2||p>1.2) return; act(Math.min(3,Math.max(0,Math.floor(p*4)))); }
  window.addEventListener('scroll',onScroll,{passive:true}); window.addEventListener('resize',onScroll);
  if(IO){ var o=new IntersectionObserver(function(es){ if(wide()) return; es.forEach(function(en){ if(en.isIntersecting) act(+en.target.getAttribute('data-i')); }); },{rootMargin:'-40% 0px -40% 0px'}); sb.forEach(function(s){ o.observe(s); }); }
  dp.forEach(function(p,k){ p.classList.toggle('cur',k===0); }); sb[0].classList.add('on');
  sb.forEach(function(s,k){ s.addEventListener('click',function(){ if(!wide()) return; var top=sc.getBoundingClientRect().top+window.pageYOffset-68; window.scrollTo({top:top+(k+.5)/4*span(),behavior:reduce?'auto':'smooth'}); }); });
  })();
  // mobile menu
  var mb=document.querySelector('.menu-btn'), mn=document.getElementById('mnav');
  if(mb&&mn){ mb.addEventListener('click',function(){ var o=mn.hidden; mn.hidden=!o; mb.setAttribute('aria-expanded',o?'true':'false'); });
    [].forEach.call(mn.querySelectorAll('a'),function(a){ a.addEventListener('click',function(){ mn.hidden=true; mb.setAttribute('aria-expanded','false'); }); }); }
  // calculator
  var f=document.getElementById('calc');
  if(f){ var fmt=function(n){ return Math.round(n).toLocaleString('en-US'); };
    var upd=function(){ var v={}; [].forEach.call(f.querySelectorAll('input'),function(i){ v[i.name]=+i.value; f.querySelector('output[for="'+i.id+'"]').textContent=(i.name==='rate'?'$':'')+i.value; });
      var hrs=v.people*v.per*v.min*240/60; document.getElementById('cHours').textContent=fmt(hrs); document.getElementById('cCost').textContent='$'+fmt(hrs*v.rate); };
    f.addEventListener('input',upd); upd(); }
  // security panel
  [].forEach.call(document.querySelectorAll('.sw'),function(s){ s.addEventListener('click',function(){ s.setAttribute('aria-checked',s.getAttribute('aria-checked')==='true'?'false':'true'); }); });
  var WORD={"themes": "<span class=\"th\">Figure or fact</span> \u00b7 Consensus or prices from before the release", "masked": "[Company] <del>beat estimates by \u25ae\u25ae</del> <ins>came in \u25ae\u25ae above consensus</ins>", "full": "Calloway Foods <del>beat estimates by 4%</del> <ins>came in 1% above consensus</ins>"}, seg=[].slice.call(document.querySelectorAll('.seg button')), wp=document.getElementById('wordPrev');
  seg.forEach(function(b){ b.addEventListener('click',function(){ seg.forEach(function(o){ o.setAttribute('aria-pressed',o===b?'true':'false'); }); wp.innerHTML=WORD[b.getAttribute('data-w')]; }); });
})();

(function(){
  // ---- Careers form. Paste your form URL here (a Google Apps Script web app URL, or any form service URL).
  //      If empty, the form opens an email to FALLBACK_EMAIL instead.
  var JOIN_ENDPOINT = "";
  var FALLBACK_EMAIL = "contact@withfarfield.com";
  var f=document.getElementById('jform'), st=document.getElementById('jstatus'); if(!f) return;
  function say(m){ st.textContent=m; }
  function send(url,d){
    if(url.indexOf('script.google.com')>-1){ var body=new URLSearchParams(); Object.keys(d).forEach(function(k){ body.append(k,d[k]); }); return fetch(url,{method:'POST',mode:'no-cors',body:body}); }
    return fetch(url,{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},body:JSON.stringify(d)}).then(function(r){ if(!r.ok) throw new Error('bad'); });
  }
  function mailto(d){
    var body='Name: '+d.name+'\nEmail: '+d.email+'\nLinkedIn: '+d.linkedin+'\n\nA time AI got something wrong, and what they did:\n'+d.story;
    window.location.href='mailto:'+FALLBACK_EMAIL+'?subject='+encodeURIComponent('Join the team: '+d.name)+'&body='+encodeURIComponent(body);
    say('Opening your email app. If nothing opens, write to '+FALLBACK_EMAIL+'.');
  }
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var d={}; new FormData(f).forEach(function(v,k){ d[k]=(''+v).trim(); });
    if(d.website) return;
    if(!d.name||!d.email||!d.linkedin||!d.story){ say('Please fill in all four fields.'); return; }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)){ say('Please enter a valid email.'); return; }
    if(d.linkedin.toLowerCase().indexOf('linkedin.')<0){ say('Please add your LinkedIn link.'); return; }
    delete d.website; d.type='Join the team';
    if(!JOIN_ENDPOINT){ mailto(d); return; }
    say('Sending...');
    send(JOIN_ENDPOINT,d).then(function(){ f.reset(); say('Thank you. We’ll be in touch within 24 hours.'); }).catch(function(){ mailto(d); });
  });
})();
