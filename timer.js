/* Dusk timer. The renderer is also embedded verbatim in the downloaded local file. */
function displayCountdown(config) {
  'use strict';
  const get = id => document.getElementById(id);
  const pad = n => String(n).padStart(2, '0');
  const {channel, heading, ending, seconds, deadline, transparent, theme} = config;
  const ticks = get('ticks');
  const number = get('time');
  const zone = get('headline');
  const rail = get('rail');
  document.body.dataset.theme = theme;
  document.body.classList.toggle('clear', transparent);
  get('channel').textContent = channel;
  zone.textContent = heading;
  function fit(el) {
    el.style.transform = 'none';
    const limit = el.parentElement.clientWidth;
    const factor = Math.min(1,limit / Math.max(1, el.scrollWidth));
    el.style.transform = 'scale(' + factor + ')';
  }
  function layout() {
    for(const id of ['channel','headline']) fit(get(id));
  }
  window.addEventListener('resize',layout);
  layout();
  for(let i=0;i<49;i++) {
    const bar=document.createElement('i');
    if(i % 6 === 0)bar.className='tall';
    ticks.appendChild(bar);
  }
  const start=performance.now();
  let current, index;
  function show() {
    // A fixed show time survives refresh and scene switches. A duration
    // counts only from this source's load and ignores wall clock changes.
    const remaining=deadline?(deadline-Date.now())/1000:seconds-(performance.now()-start)/1000;
    const left=Math.max(0,Math.ceil(remaining));
    if(current!==left) {
      current=left;
      const hours=Math.floor(left/3600);
      const clock=deadline && hours>0;
      number.classList.toggle('long',clock);
      number.textContent=(clock?pad(hours)+':':'')+pad(clock?Math.floor(left/60)%60:Math.floor(left/60))+':'+pad(left%60);
    }
    const progress=Math.max(0,Math.min(1,1-remaining/seconds));
    const at=Math.floor(progress*48);
    if(at!==index) {
      index=at;
      Array.from(ticks.children).forEach((el,i)=>el.classList.toggle('on',i<=at));
    }
    rail.style.transform='scaleX('+progress+')';
    if(left===0) {
      zone.textContent=ending;
      document.body.classList.add('ended');
      layout();
      return;
    }
    window.setTimeout(show,80);
  }
  show();
}

function sceneDocument(configuration) {
  const data=JSON.stringify(configuration).replace(/</g,'\\u003C').replace(/>/g,'\\u003E');
  const scene=document.getElementById('scene').innerHTML;
  return '<!doctype html><html lang="'+configuration.lang+'"><head><meta charset="utf-8">'+
    '<meta name="viewport" content="width=device-width,initial-scale=1"><title>Dusk countdown</title>'+
    '<style>'+document.getElementById('stage-style').textContent+'</style></head><body>'+
    scene+'<script>('+displayCountdown.toString()+')('+data+');<\/script></body></html>';
}

(function configure() {
  'use strict';
  const get=id=>document.getElementById(id);
  const form=get('options'), preview=get('preview');
  const defaults = {
    en:{heading:'Starting soon',ending:'Welcome in'},
    tr:{heading:'Yayın başlıyor',ending:'Hoş geldiniz'}
  };
  let lang='en',pending;
  const hourInput=get('deadline');
  const fixed=()=>form.elements.mode.value==='fixed';
  function localMinute(date) {
    const local=new Date(date.getTime()-date.getTimezoneOffset()*60000);
    return local.toISOString().slice(0,16);
  }
  // The input is local civil time. Persist the instant, not a timezone-less string.
  function instant() {
    const s=hourInput.value;
    const value=new Date(s);
    if(!Number.isFinite(value.getTime()) || localMinute(value)!==s)return NaN;
    return value.getTime();
  }
  hourInput.value=localMinute(new Date(Date.now()+15*60000));
  get('zone').textContent=Intl.DateTimeFormat().resolvedOptions().timeZone||'Local';
  function validate() {
    const mm=get('mm'), ss=get('ss');
    const at=fixed();
    get('relative').hidden=at;
    get('absolute').hidden=!at;
    mm.disabled=ss.disabled=at;
    hourInput.disabled=!at;
    const total=Number(mm.value)*60+Number(ss.value);
    const ms=instant()-Date.now();
    const ok=at?ms>0 && ms<=24*3600000:mm.validity.valid && ss.validity.valid && total>0 && total<=5999;
    get('error').hidden=at||ok;
    get('time-error').hidden=!at||ok;
    get('save').disabled=!ok;
    return ok;
  }
  function settings() {
    return {
      lang,
      channel:get('name').value.trim() || 'DUSK',
      heading:get('heading').value.trim() || defaults[lang].heading,
      ending:get('ending').value.trim() || defaults[lang].ending,
      theme:form.elements.theme.value,
      transparent:get('transparent').checked,
      deadline:fixed()?instant():null,
      seconds:fixed()?Math.max(1,Math.ceil((instant()-Date.now())/1000)):Number(get('mm').value)*60+Number(get('ss').value)
    };
  }
  function update() {
    clearTimeout(pending);
    if(!validate()) return;
    const options=settings();
    get('replay-text').textContent=fixed()?(lang==='tr'?'Yenile':'Refresh'):(lang==='tr'?'Yeniden başlat':'Restart');
    preview.srcdoc=sceneDocument(options);
    get('size').textContent=form.elements.shape.value==='tall'?'1080 × 1920':'1920 × 1080';
    get('stage').classList.toggle('tall',form.elements.shape.value==='tall');
    get('stage').classList.toggle('checker',options.transparent);
  }
  form.addEventListener('input',e=>{
    get('success').hidden=true;
    clearTimeout(pending);
    if(!validate())return;
    pending=setTimeout(update,e.target.type==='text'?260:0);
  });
  get('replay').addEventListener('click',update);
  get('language').addEventListener('click',()=>{
    const next=lang==='en'?'tr':'en';
    for(const id of ['heading','ending']){
      if(get(id).value===defaults[lang][id])get(id).value=defaults[next][id];
    }
    lang=next;
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-tr]').forEach(el=>{
      if(!el.hasAttribute('data-en'))el.dataset.en=el.textContent;
      el.textContent=el.dataset[lang];
    });
    get('language').textContent=lang==='en'?'Türkçe':'English';
    preview.title=lang==='en'?'Live preview':'Canlı ön izleme';
    update();
  });
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!validate()||!form.reportValidity())return;
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([sceneDocument(settings())],{type:'text/html;charset=utf-8'}));
    link.download='dusk-countdown.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),5000);
    get('success').hidden=false;
  });
  update();
})();
