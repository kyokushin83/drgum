(()=>{
  const BLOG='https://blog.naver.com/pet-travel';
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const style=document.createElement('style');
  style.textContent='header .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px}.dq-tools{display:flex;align-items:center;justify-content:flex-end;gap:8px}.intro-panel .eyebrow{display:inline-flex!important;align-items:center!important;height:34px!important;box-sizing:border-box!important;vertical-align:top!important;margin:0!important}.intro-panel .dq-tools{display:inline-flex!important;align-items:center!important;vertical-align:top!important;margin:0 0 0 8px!important;height:34px!important}.intro-panel .dq-blog,.intro-panel .dq-lang{margin:0!important;flex:0 0 56px!important}.dq-blog,.dq-lang{display:inline-flex;align-items:center;justify-content:center;width:56px;height:34px;border-radius:10px;padding:0;border:1px solid #c9d8f2;background:#fff;color:#0b1f4a;font-size:12px;font-weight:900;text-decoration:none;cursor:pointer}.dq-blog{background:#03c75a;border-color:#03c75a;color:#fff}@media(max-width:640px){header .wrap{align-items:flex-start}.dq-tools{gap:5px}.dq-blog,.dq-lang{width:50px;height:32px}.brand{font-size:14px}.brand small{font-size:9px}}';
  style.textContent+=`
  .intro-panel .dq-tools{display:flex!important;justify-content:flex-start!important;margin:12px 0 16px!important;height:36px!important;gap:8px}
  .dq-activity{position:relative;isolation:isolate;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:5px;flex:0 0 96px;width:96px;height:36px;padding:0 10px;border:1px solid #9bc0ff;border-radius:10px;background:linear-gradient(125deg,#1d4ed8,#5964ee);color:#fff;font-size:12px;font-weight:900;white-space:nowrap;box-shadow:0 0 0 0 #547fff30;text-decoration:none;animation:dq-activity-glow 3.8s ease-in-out infinite;transition:transform .2s,box-shadow .2s}
  .dq-activity::before{content:'';position:absolute;inset:-70% auto -70% -90%;width:45%;background:linear-gradient(90deg,transparent,#ffffff85,transparent);transform:skewX(-20deg);animation:dq-activity-shine 4.8s ease-in-out infinite;z-index:-1}
  .dq-activity .sparkle{font-size:14px;animation:dq-activity-sparkle 2.8s ease-in-out infinite}
  .dq-activity:hover{transform:translateY(-2px);box-shadow:0 5px 17px #3c62df45}
  .dq-activity:focus-visible{outline:3px solid #ffae52;outline-offset:3px}
  @keyframes dq-activity-shine{0%,58%{left:-90%}83%,100%{left:160%}}
  @keyframes dq-activity-glow{0%,100%{box-shadow:0 0 0 0 #547fff22}50%{box-shadow:0 0 0 4px #547fff15,0 3px 16px #536bdf22}}
  @keyframes dq-activity-sparkle{0%,100%{opacity:.8;transform:scale(.95)}50%{opacity:1;transform:scale(1.15)}}
  @media(prefers-reduced-motion:reduce){.dq-activity,.dq-activity::before,.dq-activity .sparkle{animation:none!important}.dq-activity{transition:none}}
  `;
  document.head.append(style);
  const anchor=$('.eyebrow'); if(!anchor) return;
  const tools=document.createElement('div'); tools.className='dq-tools';
  tools.innerHTML='<a class="dq-blog" href="'+BLOG+'" target="_blank" rel="noopener">블로그</a><a class="dq-activity" href="activity.html"><span class="sparkle" aria-hidden="true">✦</span><span class="activity-label">의뢰 현황</span></a><button class="dq-lang" type="button" aria-label="언어 변경">EN</button>';
  anchor.insertAdjacentElement('afterend',tools);
  const countryEN={
    '러시아':'Russia','유럽':'Europe','미국':'United States','일본':'Japan','중국':'China','태국':'Thailand','필리핀':'Philippines','베트남':'Vietnam','싱가포르':'Singapore','말레이시아':'Malaysia','인도네시아':'Indonesia','대만':'Taiwan','홍콩':'Hong Kong','호주':'Australia','뉴질랜드':'New Zealand','캐나다':'Canada','영국':'United Kingdom','프랑스':'France','독일':'Germany','네덜란드':'Netherlands','벨기에':'Belgium','스위스':'Switzerland','이탈리아':'Italy','스페인':'Spain','포르투갈':'Portugal','덴마크':'Denmark','스웨덴':'Sweden','노르웨이':'Norway','핀란드':'Finland','아일랜드':'Ireland','아랍에미리트':'United Arab Emirates','사우디아라비아':'Saudi Arabia','카타르':'Qatar','터키':'Türkiye','기타':'Other'
  };
  const ko={blog:'블로그',eye:'전국 어디서나 이용 가능',h1:'어디로 가시나요?<br>바로 준비해드릴게요.',lead:'전국 어디서나 반려동물 해외출국 준비를 도와드립니다. 출국 정보와 거주지역을 선택하면 필요한 준비사항과 예상 견적을 바로 확인할 수 있습니다.',points:['수의사 직접 진행','수의사 직접 상담','해외 응급콜','빠른 출국 준비'],card:'해외출국 준비 확인',sub:'거주지역까지 5가지만 입력해주세요.',labels:['출국 나라','동물등록(내장형) 여부','반려동물','출국 예정일','거주지역 (시·도)'],button:'일정 및 금액 확인',call:'24시간 콜센터',nationwide:'전국 어디서나 상담·이용 가능합니다.',regionChoose:'시·도 선택',regionNote:'전국 이용 가능 · 상세 주소는 입력하지 않습니다.',countryLoading:'국가 불러오는 중...',countryChoose:'국가 선택',registered:'등록',unregistered:'미등록',dog:'강아지',cat:'고양이',interior:['닥터검역 1 · 상담실 내부','닥터검역 2 · 진료·검역 준비 공간']};
  const en={blog:'Blog',eye:'AVAILABLE THROUGHOUT KOREA',h1:'Where are you going?<br>We will prepare it for you.',lead:'Pet overseas travel support is available throughout Korea. Select your departure details and region to check the required steps and estimated cost.',points:['Veterinarian-led service','Veterinarian consultation','Overseas emergency call','Fast departure preparation'],card:'Overseas Travel Check',sub:'Please enter these 5 details, including your region.',labels:['Destination','Microchip registration','Pet','Departure date','Residence (city/province)'],button:'Check schedule & estimate',call:'24-hour call center',nationwide:'Consultations and services available throughout Korea.',regionChoose:'Select a city/province',regionNote:'Available nationwide · No detailed address required.',countryLoading:'Loading countries...',countryChoose:'Select a country',registered:'Registered',unregistered:'Not registered',dog:'Dog',cat:'Cat',interior:['Dr. Quarantine 1 · Consultation room','Dr. Quarantine 2 · Examination & preparation room']};
  let lang='ko';
  function localizeOptions(d){
    const country=$('#country'), registered=$('#registered'), pet=$('#pet'), date=$('#date');
    if(country) [...country.options].forEach(o=>{const k=o.dataset.ko||(o.dataset.ko=o.textContent.trim());if(!k)return;o.textContent=lang==='en'?(k==='국가 불러오는 중...'?d.countryLoading:k==='국가 선택'?d.countryChoose:(countryEN[k]||k)):k;});
    if(registered){registered.options[0].textContent=d.registered;registered.options[1].textContent=d.unregistered;}
    if(pet){pet.options[0].textContent=d.dog;pet.options[1].textContent=d.cat;}
    const region=$('#region'); if(region?.options[0]) region.options[0].textContent=d.regionChoose;
    if(date){const value=date.value;if(lang==='en'){if(date.type!=='text')date.type='text';date.value=value;date.placeholder='YYYY-MM-DD';date.inputMode='numeric';date.lang='en-US';}else{if(date.type!=='date')date.type='date';date.value=value;date.placeholder='';date.lang='ko-KR';}date.setAttribute('aria-label',d.labels[3]);}
  }
  function apply(next){
    lang=next; const d=lang==='en'?en:ko; document.documentElement.lang=lang;
    $('.dq-blog').textContent=d.blog; $('.dq-lang').textContent=lang==='ko'?'EN':'KO';
    $('.activity-label').textContent=lang==='ko'?'의뢰 현황':'Case board';
    $('.eyebrow').textContent=d.eye; $('.intro-panel h1').innerHTML=d.h1; $('.lead').textContent=d.lead;
    $$('.point span').forEach((el,i)=>el.textContent=d.points[i]); $('.card h2').textContent=d.card; $('.card .sub').textContent=d.sub;
    $$('.form-grid label').forEach((el,i)=>el.textContent=d.labels[i]); $('.card>button').textContent=d.button;
    const info=$('.center-info'); if(info) info.innerHTML='<div><b>'+d.call+'</b> : <a href="tel:01064957571">010-6495-7571</a></div><div>'+d.nationwide+'</div>';
    $('#region-note').textContent=d.regionNote;
    $$('.interior-photo span').forEach((el,i)=>el.textContent=d.interior[i]);
    localizeOptions(d);
  }
  $('.dq-lang').addEventListener('click',()=>apply(lang==='ko'?'en':'ko'));
  const country=$('#country'); if(country) new MutationObserver(()=>localizeOptions(lang==='en'?en:ko)).observe(country,{childList:true});
  const region=$('#region'); if(region) new MutationObserver(()=>localizeOptions(lang==='en'?en:ko)).observe(region,{childList:true});
  apply('ko');
})();
