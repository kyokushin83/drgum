(() => {
  'use strict';
  const flags={미국:'🇺🇸',독일:'🇩🇪',일본:'🇯🇵',태국:'🇹🇭',말레이시아:'🇲🇾',베트남:'🇻🇳',멕시코:'🇲🇽',필리핀:'🇵🇭',체코:'🇨🇿',스웨덴:'🇸🇪',싱가포르:'🇸🇬',우즈베키스탄:'🇺🇿',인도네시아:'🇮🇩',대만:'🇹🇼',아랍에미리트:'🇦🇪',러시아:'🇷🇺',호주:'🇦🇺',영국:'🇬🇧',캐나다:'🇨🇦',프랑스:'🇫🇷',뉴질랜드:'🇳🇿'};
  function summarize(snapshot) {
    if(snapshot.schemaVersion!==1||!Array.isArray(snapshot.cases)||!Number.isFinite(Date.parse(snapshot.updatedAt)))throw new Error('Invalid snapshot');
    const cases=snapshot.cases.filter(item=>typeof item.country==='string'&&/^[가-힣]{2,15}$/.test(item.country)&&Array.isArray(item.preparationChecks)&&item.preparationChecks.length===4&&item.preparationChecks.every(check=>typeof check==='boolean')&&(item.departureMonth===null||/^20\d{2}-(0[1-9]|1[0-2])$/.test(item.departureMonth)))
      .map(item=>({country:item.country,departureMonth:item.departureMonth,preparationChecks:item.preparationChecks.slice()}))
      .sort((a,b)=>(b.departureMonth||'').localeCompare(a.departureMonth||'')||a.country.localeCompare(b.country,'ko'));
    if(!cases.length)throw new Error('Empty snapshot');
    const counts=new Map();cases.forEach(item=>counts.set(item.country,(counts.get(item.country)||0)+1));
    return {cases,countries:[...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'ko')),checked:cases.filter(item=>item.preparationChecks.every(Boolean)).length,latest:cases[0].departureMonth};
  }
  if(typeof module!=='undefined'&&module.exports){module.exports={summarize};return;}
  const $=id=>document.getElementById(id);
  const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const month=value=>value?value.replace('-','. '):'출국월 미입력';
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let board,lastFetch=0,updatedAt='',selected='',visible=6,highlightIndex=0,paused=false;
  function counter(id,value){
    const element=$(id),initial=Number(element.dataset.value||0);element.dataset.value=value;element.setAttribute('aria-label',String(value));
    if(reduced.matches||initial===value){element.textContent=value.toLocaleString('ko-KR');return;}
    const started=performance.now();
    function tick(now){if(element.dataset.value!==String(value))return;const progress=Math.max(0,Math.min((now-started)/900,1));element.textContent=Math.round(initial+(value-initial)*(1-Math.pow(1-progress,3))).toLocaleString('ko-KR');if(progress<1)requestAnimationFrame(tick);}
    requestAnimationFrame(tick);
  }
  function records(){
    const list=board.cases.filter(item=>!selected||item.country===selected);
    $('result-count').textContent=`${list.length}건`;
    $('reset-filter').hidden=!selected;$('country-filter').value=selected;
    $('record-list').innerHTML=list.slice(0,visible).map((item,index)=>{
      const checks=item.preparationChecks.filter(Boolean).length;
      return `<article class="record" style="--delay:${Math.min(index,5)*45}ms"><span class="country-icon" aria-hidden="true">${flags[item.country]||'🌐'}</span><div><h3>${escape(item.country)} 출국 준비</h3><p>${escape(month(item.departureMonth))} · 출국 기록</p></div><div class="record-meta"><span class="check-tag ${checks===4?'':'partial'}">${checks===4?'준비 항목 확인':checks===0?'준비 기록 미입력':`항목 기록 ${checks}/4`}</span><span class="step-dots" role="img" aria-label="${checks===0?'준비 기록 미입력':`준비 항목 ${checks}개 완료 기록`}">${item.preparationChecks.map(checked=>`<i class="${checked?'checked':''}"></i>`).join('')}</span></div></article>`;
    }).join('')||'<p class="loading">해당 국가의 등록 기록이 없습니다.</p>';
    $('load-more').hidden=visible>=list.length;
    document.querySelectorAll('.country-bar').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.country===selected)));
  }
  function choose(value,scroll=false){selected=value;visible=6;records();if(scroll)$('records').scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});}
  function draw(snapshot){
    board=summarize(snapshot);
    counter('total-count',board.cases.length);counter('country-count',board.countries.length);counter('checked-count',board.checked);
    $('latest-month').textContent=board.latest?board.latest.replace('-','. '):'미입력';
    $('country-bars').innerHTML=board.countries.map(([country,count])=>`<button type="button" class="country-bar" data-country="${escape(country)}" aria-pressed="false" aria-label="${escape(country)} ${count}건 보기"><span class="country-bar-top"><span>${flags[country]||'🌐'} ${escape(country)}</span><b>${count}건</b></span><span class="bar-track"><i class="bar-fill" style="--fill:${count/board.countries[0][1]*100}%"></i></span></button>`).join('');
    document.querySelectorAll('.country-bar').forEach(button=>button.onclick=()=>choose(button.dataset.country,true));
    $('country-filter').replaceChildren(new Option('전체 국가',''),...board.countries.map(([country,count])=>new Option(`${country} · ${count}건`,country)));
    if(!board.countries.some(([country])=>country===selected))selected='';
    board.countries.slice(0,2).forEach(([country,count],index)=>{$(index?'route-two':'route-one').textContent=`${flags[country]||'🌐'} ${country} · ${count}건의 기록`;});
    records();highlightIndex=0;highlight();
    updatedAt=snapshot.updatedAt;
    $('last-updated').textContent='집계 갱신 '+new Date(updatedAt).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
    const old=Date.now()-Date.parse(updatedAt)>36*60*60*1000;
    $('data-notice').hidden=!old&&!snapshot.isPreview;
    $('data-notice').textContent=snapshot.isPreview?'디자인 검토용 예시 데이터입니다. 실제 고객·접수 건수가 아닙니다.':old?'마지막으로 집계된 기록입니다. 자동 갱신이 지연되어 최신 시트 내용과 차이가 있을 수 있습니다.':'';
  }
  function highlight(){
    if(!board)return;
    const item=board.cases[highlightIndex++%board.cases.length],checks=item.preparationChecks.filter(Boolean).length;
    $('record-highlight').textContent=`${item.country} · ${month(item.departureMonth)} 출국 기록 · ${checks===0?'준비 기록 미입력':`준비 항목 ${checks}/4 확인`}`;
  }
  async function refresh(){
    lastFetch=Date.now();
    try{
      const response=await fetch('./data/case-summary.json?v='+Date.now(),{cache:'no-store'});
      if(!response.ok)throw new Error('Snapshot unavailable');
      const snapshot=await response.json();if(snapshot.updatedAt!==updatedAt)draw(snapshot);
    }catch(error){
      $('data-notice').hidden=false;$('data-notice').textContent=board?'새 집계 연결이 지연되어 이전에 불러온 기록을 표시하고 있습니다.':'집계 기록을 불러오지 못했습니다. 잠시 후 다시 방문해 주세요.';
      if(!board){$('last-updated').textContent='집계 연결 확인 중';$('country-bars').textContent='등록 기록을 확인하고 있습니다.';$('record-list').textContent='집계가 연결되면 국가별 출국 기록이 표시됩니다.';}
      console.warn('Case summary unavailable',error);
    }
  }
  $('country-filter').onchange=event=>choose(event.target.value);
  $('reset-filter').onclick=()=>choose('');
  $('load-more').onclick=()=>{visible+=6;records();};
  $('pause-highlight').onclick=()=>{paused=!paused;$('pause-highlight').setAttribute('aria-pressed',String(paused));$('pause-highlight').textContent=paused?'다시 재생':'일시정지';};
  if(reduced.matches){paused=true;$('pause-highlight').hidden=true;}
  setInterval(()=>{if(!paused&&!document.hidden&&!document.querySelector('.record-ribbon:focus-within,.record-ribbon:hover'))highlight();},6500);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastFetch>15*60*1000)refresh();});
  setInterval(()=>{if(!document.hidden)refresh();},15*60*1000);
  refresh();
})();
