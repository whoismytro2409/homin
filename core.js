/* Homin shell — no backend, local interactive prototype. */
(() => {
  const KEY = 'homin-local-v1';
  const langs = [
    {code:'uk',name:'Українська',flag:'🇺🇦'}, {code:'en',name:'English',flag:'🇬🇧'},
    {code:'pl',name:'Polski',flag:'🇵🇱'}, {code:'de',name:'Deutsch',flag:'🇩🇪'},
    {code:'fr',name:'Français',flag:'🇫🇷'}, {code:'es',name:'Español',flag:'🇪🇸'}
  ];
  let stored={}; try{ stored=JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch{}
  const state={ lang:'uk', theme:'light', ...stored };
  if(!langs.some(l=>l.code===state.lang))state.lang='uk';
  const el=id=>document.getElementById(id);
  const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
  const t=(uk,en,pl,de,fr,es)=>{
    if(uk&&typeof uk==='object')return uk[state.lang]||uk.en||uk.uk||Object.values(uk)[0]||'';
    return ({uk,en,pl,de,fr,es})[state.lang]??en??uk??'';
  };
  // Preserve the original v1 store and migrate its light/dark/system preference.
  const themes=[
    {id:'cloud',name:['Хмара','Cloud','Chmura','Wolke','Nuage','Nube'],dark:false,sample:['#edf5f3','#fffdfb','#087f86']},
    {id:'midnight',name:['Північ','Midnight','Północ','Mitternacht','Minuit','Medianoche'],dark:true,sample:['#0a1523','#142638','#82dfda']},
    {id:'aurora',name:['Сяйво','Aurora','Zorza','Aurora','Aurore','Aurora'],dark:true,sample:['#071c20','#132b30','#63e0c6']},
    {id:'sand',name:['Пісок','Sand','Piasek','Sand','Sable','Arena'],dark:false,sample:['#f5eadb','#fffbf3','#9d6737']},
    {id:'forest',name:['Ліс','Forest','Las','Wald','Forêt','Bosque'],dark:true,sample:['#13221b','#1d3328','#a1d5a4']},
    {id:'lavender',name:['Лаванда','Lavender','Lawenda','Lavendel','Lavande','Lavanda'],dark:false,sample:['#eee8fb','#fcfaff','#7355bb']},
    {id:'ocean',name:['Океан','Ocean','Ocean','Ozean','Océan','Océano'],dark:false,sample:['#e2f0f7','#f8fdff','#0876a0']},
    {id:'ink',name:['Туш','Ink','Tusz','Tinte','Encre','Tinta'],dark:true,sample:['#0b0c0e','#1c1e22','#b6c2d3']}
  ];
  const accents=[
    {id:'auto',name:['За темою','Theme','Motyw','Design','Thème','Tema'],color:'#087f86'},
    {id:'blue',name:['Синій','Blue','Niebieski','Blau','Bleu','Azul'],color:'#385de9'},
    {id:'mint',name:['М’ятний','Mint','Mięta','Minze','Menthe','Menta'],color:'#219b7b'},
    {id:'violet',name:['Фіолетовий','Violet','Fiolet','Violett','Violet','Violeta'],color:'#815acb'},
    {id:'rose',name:['Трояндовий','Rose','Różowy','Rosa','Rose','Rosa'],color:'#c4547d'},
    {id:'amber',name:['Бурштин','Amber','Bursztyn','Bernstein','Ambre','Ámbar'],color:'#b3792a'},
    {id:'cyan',name:['Бірюзовий','Cyan','Cyjan','Cyan','Cyan','Cian'],color:'#0788a3'}
  ];
  const defaults={theme:'cloud',accent:'auto',density:'comfortable',motion:true,system:false};
  function normalizedDesign(d){const z={...defaults,...(d&&typeof d==='object'?d:{})};if(!themes.some(x=>x.id===z.theme))z.theme='cloud';if(!accents.some(x=>x.id===z.accent))z.accent='auto';if(!['comfortable','compact'].includes(z.density))z.density='comfortable';z.motion=z.motion!==false;z.system=z.system===true;return z;}
  state.design=normalizedDesign(stored.design||{theme:state.theme==='dark'?'midnight':'cloud',system:state.theme==='auto'});
  const paths={
    chats:'<path d="M20 11.5a7.5 7.5 0 0 1-8 7.6 9 9 0 0 1-2.5-.4L5 21v-4.2A7.4 7.4 0 0 1 3.9 5.9 8.6 8.6 0 0 1 12 4c4.5 0 8 3.3 8 7.5Z"/><path d="M8 11h.1m3.9 0h.1m3.9 0h.1"/>',
    circles:'<circle cx="9" cy="9" r="4"/><circle cx="16" cy="14" r="4"/><circle cx="7" cy="18" r="2.5"/>',
    updates:'<path d="M5 5h14v11H9l-4 4V5Z"/><path d="M9 9h6M9 12h4"/>',
    calls:'<path d="M5.7 3.5l3.4 3.1-2 3a17 17 0 0 0 7.3 7.3l3-2 3.1 3.4a1.4 1.4 0 0 1-.5 2.2C13.1 23 1 10.9 3.5 4A1.4 1.4 0 0 1 5.7 3.5Z"/>',
    me:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
    plus:'<path d="M12 5v14M5 12h14"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
    x:'<path d="m6 6 12 12M18 6 6 18"/>', back:'<path d="m15 5-7 7 7 7"/>', chevron:'<path d="m9 5 7 7-7 7"/>', right:'<path d="m9 5 7 7-7 7"/>', down:'<path d="m5 9 7 7 7-7"/>', up:'<path d="m5 15 7-7 7 7"/>',
    edit:'<path d="M14 5 19 10M4 20l5-.8L20 8.2a2.8 2.8 0 0 0-4-4L5 15 4 20Z"/>',
    compose:'<path d="M13 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8M14 8l4-4 3 3-4 4-4 1z"/>',
    more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
    video:'<rect x="3" y="5" width="13" height="14" rx="3"/><path d="m16 10 5-3v10l-5-3"/>',
    camera:'<path d="M5 6h3l2-3h4l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
    mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6"/>',
    send:'<path d="m3 4 18 8-18 8 4-8-4-8ZM7 12h14"/>',
    paperclip:'<path d="M9 15 17 7a3 3 0 0 0-4-4l-9 9a5 5 0 0 0 7 7l9-9M7 15l7-7"/>',
    attach:'<path d="M9 15 17 7a3 3 0 0 0-4-4l-9 9a5 5 0 0 0 7 7l9-9M7 15l7-7"/>',
    smile:'<circle cx="12" cy="12" r="9"/><path d="M8 9h.1M16 9h.1M7.5 14a5 5 0 0 0 9 0"/>',
    bell:'<path d="M18 9a6 6 0 1 0-12 0v5l-2 3h16l-2-3V9ZM10 21h4"/>',
    mute:'<path d="M18 9a6 6 0 0 0-10-5M6 9v5l-2 3h16l-2-3v-3M10 21h4M3 3l18 18"/>',
    pin:'<path d="m15 3 6 6-4 2-2 5-3-3-6 8 3-6-3-3 5-2 2-4z"/>',
    archive:'<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v12h14V8M10 12h4"/>',
    folder:'<path d="M3 6h7l2 3h9v11H3z"/>',
    file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8M8 17h5"/>',
    image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m4 18 6-6 4 4 3-3 4 4"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h2M12 14h2M7 18h2"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    tasks:'<rect x="4" y="4" width="16" height="17" rx="2"/><path d="m8 11 2 2 5-5M8 17h8"/>',
    poll:'<path d="M4 20h16M6 16V9M12 16V4M18 16V12"/>',
    map:'<path d="m3 5 6-2 6 3 6-2v16l-6 2-6-3-6 2zM9 3v16M15 6v16"/>',
    place:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    settings:'<path d="m9 3 1 3 4 0 1-3 3 2-1 3 2 2 3 1v3l-3 1-2 2 1 3-3 2-1-3h-4l-1 3-3-2 1-3-2-2-3-1v-3l3-1 2-2-1-3z"/><circle cx="12" cy="12" r="3"/>',
    shield:'<path d="M12 3 4 6v6c0 5 3 8 8 10 5-2 8-5 8-10V6l-8-3Z"/><path d="m8 12 3 3 5-6"/>',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
    vault:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="12" r="5"/><path d="M12 9v3l3 2"/>',
    moon:'<path d="M20 15.5a9 9 0 0 1-11.5-11A9 9 0 1 0 20 15.5Z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    language:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>',
    check:'<path d="m5 12 4 4L19 6"/>', doublecheck:'<path d="m3 12 4 4L17 6m-5 10 9-9"/>',
    heart:'<path d="M12 21S3 15 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 12-9 12Z"/>',
    star:'<path d="m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7h.1"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v2"/>',
    group:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v2"/>',
    play:'<path d="m8 4 13 8-13 8z"/>', pause:'<path d="M9 5v14M15 5v14"/>',
    stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
    upload:'<path d="M12 15V3m-5 5 5-5 5 5M4 17v4h16v-4"/>',
    copy:'<rect x="7" y="7" width="13" height="14" rx="2"/><path d="M16 7V3H3v14h4"/>',
    share:'<path d="M12 15V3m-4 4 4-4 4 4M7 11H4v10h16V11h-3"/>',
    trash:'<path d="M3 6h18M8 6V3h8v3M6 6l1 15h10l1-15M10 10v7M14 10v7"/>',
    reply:'<path d="m10 5-7 7 7 6v-5c6-1 9 1 11 6 0-8-4-11-11-11Z"/>',
    forward:'<path d="m14 5 7 7-7 6v-5c-6-1-9 1-11 6 0-8 4-11 11-11Z"/>',
    filter:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    sort:'<path d="M6 5v14m-3-3 3 3 3-3M14 8h7M14 12h5M14 16h3"/>',
    arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
    sparkles:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5ZM5 2v4M3 4h4"/>',
    translate:'<path d="M3 6h12M9 3v3M5 9c2 5 6 8 10 10M13 6C12 13 8 17 3 19M15 13l5-9 5 9M17 10h6"/>',
    wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8 16a6 6 0 0 1 8 0M12 20h.1"/>',
    device:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/>',
    desktop:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M12 17v4M8 21h8"/>',
    logout:'<path d="M9 4H3v16h6M11 12h10m-4-4 4 4-4 4"/>',
    link:'<path d="M10 8l2-2a5 5 0 0 1 7 7l-2 2M14 16l-2 2a5 5 0 0 1-7-7l2-2M8 16l8-8"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
    eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    qr:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4v4h-7zM17 14h4"/>',
    incoming:'<path d="M18 6 6 18M6 8v10h10"/>', outgoing:'<path d="M6 18 18 6M8 6h10v10"/>',
    headphones:'<path d="M4 14v-3a8 8 0 0 1 16 0v3M4 14h4v7H4zM16 14h4v7h-4z"/>',
    volume:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',
    gift:'<path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9C5 11 4 3 8 4c2 0 4 5 4 5Zm0 0c7 2 8-6 4-5-2 0-4 5-4 5Z"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4 4-2Z"/>',
    bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
    lightning:'<path d="m13 2-9 12h7l-1 8 10-12h-8l1-8z"/>',
    wifiOff:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M12 20h.1M3 3l18 18"/>',
    home:'<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>',
    'phone-off':'<path d="M3 15c6-7 12-7 18 0l-2 4h-5v-4h-4v4H5l-2-4Z"/>',
    'mic-off':'<path d="M9 9V5a3 3 0 0 1 6 0v8M5 10v2a7 7 0 0 0 12 5M12 19v3M9 22h6M3 3l18 18"/>',
    'video-off':'<path d="M3 3l18 18M3 7v12h13v-4M9 5h7v6l5-3v9l-2-1"/>',
    'database':'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
    'grid':'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    'inbox':'<path d="M3 4h18v16H3V4Zm0 10h5l2 3h4l2-3h5"/>',
    'check-circle':'<circle cx="12" cy="12" r="9"/><path d="m7 12 3 3 7-7"/>',
    'contact':'<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="9" r="3"/><path d="M7 17a5 5 0 0 1 10 0"/>',
    'sliders':'<path d="M4 5h16M4 12h16M4 19h16M9 3v4M15 10v4M8 17v4"/>',
    'hash':'<path d="M9 3 6 21M18 3l-3 18M3 9h18M2 15h18"/>',
    'activity':'<path d="M2 12h5l3-8 4 16 3-8h5"/>',
    'cloud':'<path d="M7 19a5 5 0 0 1-1-10 7 7 0 0 1 13 2 4 4 0 0 1-1 8z"/>'
  };
  const aliases={'message':'chats','message-circle':'chats','chat':'chats','phone':'calls','phone-call':'calls','chevron-left':'back','arrow-left':'back','chevron-right':'right','chevron-down':'down','arrow-right':'arrow','more-horizontal':'more','dots':'more','user-circle':'me','check-check':'doublecheck','shield-check':'shield','circle':'circles','moon-star':'moon','sparkle':'sparkles','bot':'sparkles','list':'menu','alert':'info','bell-off':'mute','map-pin':'place','file-text':'file','monitor':'desktop','smartphone':'device','volume-2':'volume','phone-incoming':'incoming','phone-outgoing':'outgoing','log-out':'logout','check-square':'tasks','bar-chart':'poll','photo':'image','picture':'image','laugh':'smile','write':'compose','photo':'image','pencil':'edit','send-horizontal':'send','bookmark':'bookmark'};
  function icon(name,size=24){
    const p=paths[aliases[name]||name]||paths.info;
    const dim=Number(size)||24;
    return `<svg class="h-icon" width="${dim}" height="${dim}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }
  function avatar(name,color,extra){
    name=String(name??'?'); const initials=name.trim().split(/\s+/).slice(0,2).map(s=>s[0]||'').join('').toUpperCase()||'?';
    let n=0; for(const c of name)n=(n*31+c.codePointAt(0))>>>0;
    const palettes=[['#f5d9cb','#d3a6a0','#754d52'],['#dbdefc','#8899cf','#243c83'],['#cee9db','#7cb6a9','#27584c'],['#e6d7f7','#bb9ecb','#613c8f'],['#e9e3cf','#cea877','#80613f'],['#d0e7f6','#9ab9d3','#3d6d98'],['#f6d6e0','#d79eb5','#ad5176']];
    let p=palettes[n%palettes.length];
    if(typeof color==='string'&&/^#[\da-f]{3,8}$/i.test(color))p=[color,color,'#fff'];
    const group=typeof extra==='object'&&extra.group || /circle|group|club|team|універ|курс|група|кампус/i.test(name);
    const option=typeof extra==='object'&&extra||{};
    const first=name.trim().split(/\s+/)[0].toLowerCase();
    const faces={ 'марта':0,'marta':0,'ніна':2,'nina':2,'олександр':8,'oleksandr':8,'юлія':14,'yulia':14,'олена':9,'olena':9,'максим':6,'maksym':6,'anna':5,'анна':5,'марко':15,'marko':15,'лея':11,'lea':11,'софія':12,'sofia':12,'аліна':7,'alina':7,'олег':3,'oleh':3,'ірa':12,'іра':12,'ірина':7,'iryna':7,'данило':1,'danylo':1,'оксана':5,'oksana':5,'роман':13,'roman':13,'наталя':9,'natalia':9,'петро':4,'petro':4,'марія':0,'maria':0,'тарас':10,'taras':10,'леся':11,'lesya':11,'андрій':8,'андрій':8,'andrii':8,'вікторія':2,'viktoria':2,'алекс':1,'alex':1 };
    const face=faces[first]??(option.portrait?n%16:null);
    const portrait=!group&&option.initials!==true&&face!==null;
    const svg=portrait?`<span class="avatar-photo" aria-hidden="true" style="background-position:${(face%4)*100/3}% ${Math.floor(face/4)*100/3}%"></span>`:`<span aria-hidden="true">${esc(initials)}</span>`;
    return `<span class="avatar ${typeof extra==='string'?esc(extra):''}" style="--av1:${p[0]};--av2:${p[1]};--avtext:${p[2]}" title="${esc(name)}">${svg}${option.online?'<i class="online-dot"></i>':''}</span>`;
  }
  const H=window.H={state,langs,el,t,esc,icon,avatar,design:{themes,accents,defaults},tab:'chats',detail:null,
    tap(ms=7){try{if(state.design.motion!==false&&navigator.vibrate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)navigator.vibrate(ms)}catch{}},
    save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch{if(el('toast-stack'))this.toast(t('Сховище браузера переповнене або недоступне. Зміни можуть не зберегтися.','Browser storage is full or unavailable. Changes may not be saved.','Pamięć przeglądarki jest pełna lub niedostępna. Zmiany mogą się nie zapisać.','Der Browserspeicher ist voll oder nicht verfügbar. Änderungen werden möglicherweise nicht gespeichert.','Le stockage du navigateur est plein ou indisponible. Les changements risquent de ne pas être sauvegardés.','El almacenamiento del navegador está lleno o no disponible. Es posible que no se guarden los cambios.'));return false;}},
    setList(html){el('list-pane').innerHTML=html;},
    setDetail(html){el('detail-pane').innerHTML=html; el('app').classList.toggle('has-detail',!!this.detail); el('panes').classList.toggle('has-detail',!!this.detail);},
    go(tab){if(!['chats','circles','updates','calls','me'].includes(tab))return; this.tab=tab;this.detail=null;this.closeModal();this.render();},
    back(){this.detail=null;this.closeModal();this.render();},
    openChat(id){this.tab='chats';this.detail=id;this.closeModal();this.render();},
    selectLang(code){if(!langs.some(x=>x.code===code))return;state.lang=code;this.save();this.closeModal();this.render();},
    applyDesign(patch){const next={...state.design,...patch};if(patch&&'theme' in patch&&!('system' in patch))next.system=false;state.design=normalizedDesign(next);state.theme=state.design.system?'auto':themes.find(x=>x.id===state.design.theme).dark?'dark':'light';this.save();this.render();},
    theme(next){let d=state.design=normalizedDesign(state.design);const expected=d.system?'auto':themes.find(x=>x.id===d.theme).dark?'dark':'light';if(next&&['light','dark','auto'].includes(next))state.theme=next;if(state.theme!==expected||next){d.system=state.theme==='auto';d.theme=state.theme==='dark'?'midnight':'cloud';if(next)this.save();}let preset=d.system?(matchMedia('(prefers-color-scheme: dark)').matches?'midnight':'cloud'):d.theme;let info=themes.find(x=>x.id===preset)||themes[0];let root=document.documentElement;root.dataset.theme=info.dark?'dark':'light';root.dataset.preset=preset;root.dataset.accent=d.accent;root.dataset.density=d.density;root.dataset.motion=d.motion?'on':'off';document.querySelector('meta[name="theme-color"]').content=info.sample[1];root.lang=state.lang;},
    openIntel(){if(this.intel&&typeof this.intel.open==='function')this.intel.open();else this.toast(t('Інтелект завантажується…','Intelligence is loading…','Inteligencja się ładuje…','Intelligenz wird geladen…','Chargement de l’intelligence…','Cargando inteligencia…'));},
    modal(title,html){const m=el('modal');m.hidden=false;m.innerHTML=`<div class="modal-backdrop" data-dismiss></div><section class="modal-sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sheet-grip"></div><header class="modal-heading"><h2>${esc(title)}</h2><button class="icon-btn modal-close" title="${esc(t('Закрити','Close','Zamknij','Schließen','Fermer','Cerrar'))}" onclick="H.closeModal()">${icon('close')}</button></header><div class="modal-content">${html}</div></section>`;m.querySelector('[data-dismiss]').onclick=()=>this.closeModal();const focus=m.querySelector('input,select,textarea');if(focus)requestAnimationFrame(()=>focus.focus({preventScroll:true}));},
    closeModal(){const m=el('modal');if(m){m.hidden=true;m.innerHTML='';}},
    confirm(title,body,action){if(typeof body==='function'){action=body;body=title;}this._confirm=action;this.modal(title,`<p class="modal-message">${esc(body)}</p><div class="actions"><button class="secondary-btn" onclick="H.closeModal()">${t('Скасувати','Cancel','Anuluj','Abbrechen','Annuler','Cancelar')}</button><button class="primary-btn" onclick="const fn=H._confirm;H.closeModal();if(fn)fn()">${t('Підтвердити','Confirm','Potwierdź','Bestätigen','Confirmer','Confirmar')}</button></div>`);},
    toast(message){const node=document.createElement('div');node.className='toast';node.innerHTML=`<span class="toast-icon">${icon('check',18)}</span><span>${esc(message)}</span>`;el('toast-stack').appendChild(node);setTimeout(()=>node.classList.add('toast-out'),2950);setTimeout(()=>node.remove(),3250);},
    showDemo(){this.modal(t('Про Homin','About Homin','O Homin','Über Homin','À propos de Homin','Acerca de Homin'),`<div class="demo-about"><img src="icon.svg" alt="Homin"><h2>Homin</h2><p>${t('Менше шуму. Більше сенсу.','Less noise. More meaning.','Mniej hałasu. Więcej sensu.','Weniger Lärm. Mehr Sinn.','Moins de bruit. Plus de sens.','Menos ruido. Más sentido.')}</p><p>${t('Це локальний інтерактивний прототип 3.0. Чати, контакти й дзвінки демонстраційні: повідомлення не надсилаються реальним людям. Налаштування зберігаються лише в цьому браузері.','This is a local interactive 3.0 prototype. Chats, contacts, and calls are simulated; no messages are sent to real people. Settings are stored only in this browser.','To lokalny prototyp 3.0. Czaty, kontakty i połączenia są symulowane. Ustawienia zapisują się w tej przeglądarce.','Dies ist ein lokaler Prototyp 3.0. Chats, Kontakte und Anrufe sind simuliert. Einstellungen bleiben im Browser.','Ce prototype local 3.0 simule les discussions, contacts et appels. Les réglages restent dans ce navigateur.','Este prototipo local 3.0 simula chats, contactos y llamadas. Los ajustes se guardan en este navegador.')}</p><div class="install-card">${icon('device',20)}<div><strong>${t('Додати на екран «Додому»','Add to Home Screen','Dodaj do ekranu głównego','Zum Home-Bildschirm','Sur l’écran d’accueil','Añadir a pantalla de inicio')}</strong><small>${t('Safari → Поділитися → На екран «Додому».','Safari → Share → Add to Home Screen.','Safari → Udostępnij → Do ekranu początkowego.','Safari → Teilen → Zum Home-Bildschirm.','Safari → Partager → Sur l’écran d’accueil.','Safari → Compartir → Añadir a pantalla de inicio.')}</small></div></div><button class="primary-btn" onclick="H.closeModal()">${t('Зрозуміло','Got it','Rozumiem','Verstanden','Compris','Entendido')}</button></div>`);},
    showLang(){this.modal(t('Мова інтерфейсу','App language','Język aplikacji','App-Sprache','Langue','Idioma'),langs.map(l=>`<button class="list-row language-row" onclick="H.selectLang('${l.code}')"><span class="language-flag">${l.flag}</span><span class="row-main">${esc(l.name)}</span>${state.lang===l.code?icon('check',20):''}</button>`).join(''));},
    nav(){const nav=[['chats',t('Чати','Chats','Czaty','Chats','Discussions','Chats')],['circles',t('Кола','Circles','Kręgi','Kreise','Cercles','Círculos')],['updates',t('Оновлення','Updates','Aktualności','Updates','Actualités','Novedades')],['calls',t('Дзвінки','Calls','Połączenia','Anrufe','Appels','Llamadas')],['me',t('Я','Me','Ja','Ich','Moi','Yo')]];
      const unread=Array.isArray(state.chats)?state.chats.reduce((n,c)=>n+Math.max(0,Number(c.unread)||0),0):0;
      const make=([id,label])=>`<button data-route="${id}" class="nav-item ${this.tab===id?'active':''}" aria-label="${esc(label)}" ${this.tab===id?'aria-current="page"':''} onclick="H.tap();H.go('${id}')"><span class="nav-icon">${icon(id,22)}${id==='chats'&&unread?`<span class="nav-unread" aria-hidden="true">${unread>99?'99+':unread}</span>`:''}</span><span class="nav-label">${esc(label)}</span></button>`;
      const intelLabel=t('Інтелект','Intelligence','Inteligencja','Intelligenz','Intelligence','Inteligencia');
      const intelBtn=`<button class="intel-entry" onclick="H.tap();H.openIntel()" aria-label="${esc(intelLabel)}" title="${esc(intelLabel)}"><span class="intel-orbit">${icon('sparkles',19)}</span><span class="intel-name">${esc(intelLabel)}</span><span class="intel-kicker" aria-hidden="true">01</span></button>`;
      const q=state.profileModule?.quiet, quietActive=q===-1||Number(q)>Date.now();
      const quietBadge=quietActive?`<button class="quiet-pill" onclick="H.tap();H.go('me')" title="${t('Тихий режим','Quiet Mode','Tryb cichy','Ruhemodus','Mode silencieux','Modo silencioso')}">${icon('moon',15)}</button>`:'';
      const demoBadge=`<button class="demo-pill" onclick="H.showDemo()" title="${t('Локальне демо','Local demo','Lokalne demo','Lokale Demo','Démo locale','Demo local')}"><i></i>${t('Локальне демо','Local demo','Lokalne demo','Lokale Demo','Démo locale','Demo local')}</button>`;
      const langBtn=`<button class="icon-btn language-entry" onclick="H.showLang()" title="${t('Мова','Language','Język','Sprache','Langue','Idioma')}" aria-label="${t('Змінити мову','Change language','Zmień język','Sprache ändern','Changer de langue','Cambiar idioma')}">${icon('language',20)}</button>`;
      const activeName=nav.find(x=>x[0]===this.tab)?.[1]||nav[0][1];
      el('side-nav').innerHTML=`<button class="nav-brand" onclick="H.tap();H.go('chats')" aria-label="Homin"><img src="icon.svg" alt="Homin"></button><div class="rail-wordmark" aria-hidden="true">HOMIN</div><div class="nav-items">${nav.map(make).join('')}</div><div class="nav-bottom">${intelBtn}<button class="icon-btn" aria-label="${t('Мова','Language','Język','Sprache','Langue','Idioma')}" onclick="H.showLang()">${icon('language',21)}</button><button class="icon-btn" aria-label="${t('Про застосунок','About','Informacje','Info','À propos','Acerca de')}" onclick="H.showDemo()">${icon('info',21)}</button><span class="version">3.0</span></div>`;
      el('bottom-nav').innerHTML=nav.map(make).join('');
      el('mobile-topbar').innerHTML=`<button class="mobile-brand" onclick="H.showDemo()" aria-label="Homin"><img src="icon.svg" alt=""><strong>homin<span>.</span></strong></button><div class="mobile-top-actions">${quietBadge}${demoBadge}${intelBtn}${langBtn}</div>`;
      el('desk-header').innerHTML=`<div class="desk-brand"><strong>homin<span>.</span></strong><i class="desk-divider"></i><div class="desk-context"><small>${esc(t('Твій простір','Your space','Twoja przestrzeń','Dein Raum','Ton espace','Tu espacio'))}</small><span>${esc(activeName)}</span></div></div><div class="desk-actions">${quietBadge}${demoBadge}${intelBtn}${langBtn}</div>`;
    },
    render(){this.theme();this.nav();el('app').classList.toggle('has-detail',!!this.detail);el('panes').classList.toggle('has-detail',!!this.detail);el('list-pane').setAttribute('data-tab',this.tab);el('detail-pane').setAttribute('data-tab',this.tab);const module=this[this.tab];if(module&&typeof module.render==='function'){module.render();}else{this.setList(`<div class="pane-header"><h1 class="pane-title">Homin</h1></div><div class="empty">${t('Завантаження…','Loading…','Wczytywanie…','Laden…','Chargement…','Cargando…')}</div>`);this.setDetail('');}},
    init(){this.render();const launch=el('launch-mark');if(launch){const caption=launch.querySelector?.('small');if(caption)caption.textContent=t('БУДЬ ПОРУЧ · БУДЬ СОБОЮ','STAY CLOSE · STAY CLEAR','BĄDŹ BLISKO · BĄDŹ SOBĄ','BLEIB NAH · BLEIB KLAR','RESTE PROCHE · RESTE TOI','CERCA · SIN RUIDO');if(!state.design.motion||matchMedia('(prefers-reduced-motion: reduce)').matches)launch.remove();else{setTimeout(()=>launch.classList.add('launch-done'),580);setTimeout(()=>launch.remove(),850);}}const vv=window.visualViewport;if(vv){const fit=()=>{if(innerWidth<=700){const keyboard=vv.height<innerHeight-105;document.documentElement.style.setProperty('--app-vh',keyboard?`${vv.height}px`:'100dvh');document.documentElement.dataset.keyboard=keyboard?'shown':'hidden';}else document.documentElement.style.removeProperty('--app-vh');};vv.addEventListener('resize',fit);fit();}if(!state.seenWelcome){state.seenWelcome=true;this.save();setTimeout(()=>this.toast(t('Вітаємо у Homin! Обирай мову 🌐','Welcome to Homin! Choose your language 🌐','Witaj w Homin! Wybierz język 🌐','Willkommen! Wähle deine Sprache 🌐','Bienvenue ! Choisis ta langue 🌐','¡Hola! Elige tu idioma 🌐')),650);}window.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!el('modal').hidden)this.closeModal();else if(this.detail)this.back();}});try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(state.design.system)this.theme()})}catch{}; if('serviceWorker' in navigator && location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});}
  };
})();
