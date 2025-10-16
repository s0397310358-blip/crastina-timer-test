(function(){
  const display = document.getElementById('display');
  const startBtn = document.getElementById('startBtn');
  const resetBtn = document.getElementById('resetBtn');
  const preset = document.getElementById('preset');
  const custom = document.getElementById('custom');
  const bell = document.getElementById('bell');
  const muteToggle = document.getElementById('muteToggle');
  const autoNext = document.getElementById('autoNext');
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  let total = 25*60;
  let remain = total;
  let running = false;
  let timerId = null;
  let segment = 'focus'; // focus/rest

  function fmt(sec){
    const m = Math.floor(sec/60).toString().padStart(2,'0');
    const s = Math.floor(sec%60).toString().padStart(2,'0');
    return m+':'+s;
  }
  function render(){ display.textContent = fmt(remain); }
  function tick(){
    if(remain>0){ remain--; render(); }
    else{
      running=false;
      startBtn.textContent='開始';
      clearInterval(timerId);
      if(!muteToggle.checked && bell){ try{ bell.currentTime=0; bell.play().catch(()=>{});}catch(e){} }
      // auto switch
      if(autoNext.checked){
        if(segment==='focus'){ setMinutes(5); segment='rest'; }
        else { setMinutes(25); segment='focus'; }
        start();
      }
    }
  }
  function start(){
    if(running){ // pause
      clearInterval(timerId);
      running=false;
      startBtn.textContent='開始';
    }else{
      running=true;
      startBtn.textContent='暫停';
      timerId = setInterval(tick,1000);
    }
  }
  function reset(){
    running=false;
    clearInterval(timerId);
    remain = total;
    startBtn.textContent='開始';
    render();
  }
  function setMinutes(min){
    const v = Math.max(1, Math.min(240, parseInt(min,10) || 25));
    total = v*60; remain = total; render();
  }

  preset.addEventListener('change', ()=>{
    if(preset.value==='0'){
      custom.focus();
    }else{
      setMinutes(preset.value);
    }
  });
  custom.addEventListener('change', ()=> setMinutes(custom.value));
  startBtn.addEventListener('click', start);
  resetBtn.addEventListener('click', reset);

  render();
})();