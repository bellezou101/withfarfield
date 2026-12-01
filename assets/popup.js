/* Pop-up on the "Get started" ripples.
   Opens on hover, click/tap or keyboard focus. Closes on Escape, on a click or tap elsewhere,
   or when the pointer or focus leaves (unless it was opened with a click or tap). */
(function(){
  [].forEach.call(document.querySelectorAll('[data-pop]'),function(box){
    var btn=box.querySelector('.ff-pop-btn'), tip=box.querySelector('.ff-pop-tip');
    if(!btn||!tip) return;
    var pinned=false, hovering=false;
    function open(){ tip.hidden=false; btn.setAttribute('aria-expanded','true'); }
    function close(){ tip.hidden=true; btn.setAttribute('aria-expanded','false'); pinned=false; }
    function maybeClose(){ if(!pinned&&!hovering&&document.activeElement!==btn) close(); }

    box.addEventListener('pointerenter',function(e){ if(e.pointerType==='mouse'){ hovering=true; open(); } });
    box.addEventListener('pointerleave',function(e){ if(e.pointerType==='mouse'){ hovering=false; maybeClose(); } });
    btn.addEventListener('focus',open);
    btn.addEventListener('blur',function(){ setTimeout(maybeClose,0); });
    btn.addEventListener('click',function(e){
      e.stopPropagation();
      if(pinned){ close(); } else { pinned=true; open(); }
    });
    box.addEventListener('pointerdown',function(e){ e.stopPropagation(); });  // don't count taps on the pop-up as "outside"
    document.addEventListener('pointerdown',function(){ if(!tip.hidden){ hovering=false; close(); } });
    document.addEventListener('keydown',function(e){
      if((e.key==='Escape'||e.key==='Esc')&&!tip.hidden){ close(); if(box.contains(document.activeElement)) btn.focus(); }
    });
  });
})();
