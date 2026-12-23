(() => {
  'use strict';
  const H=window.H;
  if(!H) return;
  const T=(...v)=>H.t(...v), E=v=>H.esc(String(v??'')), I=n=>H.icon(n);
  const D=(uk,en,pl,de,fr,es)=>[uk,en,pl,de,fr,es], L=v=>Array.isArray(v)?T(...v):String(v??'');
  const initial = [
    {id:'marta',name:'Марта Коваль',nameInt:'Marta Koval',color:'#A5D3CA',kind:'person',online:true,pinned:true,onlineText:D('у мережі','online','online','online','en ligne','en línea'),unread:2,preview:D('Тоді до зустрічі о 18:30! ☀️','See you at 18:30 then! ☀️','Do zobaczenia o 18:30! ☀️','Bis 18:30 Uhr! ☀️','À 18h30 alors ! ☀️','¡Nos vemos a las 18:30! ☀️'),time:'18:02',messages:[
      {id:'m1',text:D('Привіт! Як почуваєшся після цього шаленого тижня?','Hey! How are you after that crazy week?','Hej! Jak się czujesz po tym szalonym tygodniu?','Hey! Wie geht es dir nach dieser verrückten Woche?','Salut ! Ça va après cette semaine folle ?','¡Hola! ¿Cómo estás después de esta semana tan loca?'),time:'17:42'},
      {id:'m2',own:true,text:D('Краще, нарешті є вечір для себе. 😊','Better, finally an evening to myself. 😊','Lepiej, w końcu wieczór dla siebie. 😊','Besser, endlich ein Abend für mich. 😊','Mieux, enfin une soirée pour moi. 😊','Mejor, por fin una tarde para mí. 😊'),time:'17:45',status:'read'},
      {id:'m3',text:D('Може, зустрінемося в новій кав’ярні біля парку? Мені там обіцяли найкращі круасани.','Want to meet at the new café near the park? They promised the best croissants there.','Może spotkamy się w nowej kawiarni przy parku? Podobno mają najlepsze croissanty.','Wollen wir uns im neuen Café am Park treffen? Dort soll es die besten Croissants geben.','On se retrouve au nouveau café près du parc ? Il paraît qu’ils ont les meilleurs croissants.','¿Nos vemos en el café nuevo junto al parque? Dicen que tienen los mejores cruasanes.'),time:'17:50'},
      {id:'m3p',kind:'photo',asset:'scene-cafe.webp',text:D('Та сама кав’ярня ☕','That café ☕','Ta kawiarnia ☕','Dieses Café ☕','Ce café ☕','Ese café ☕'),time:'17:51'},
      {id:'m4',own:true,text:D('Чудова ідея! Можу бути там о 18:30.','Great idea! I can be there at 18:30.','Świetny pomysł! Mogę być o 18:30.','Tolle Idee! Ich kann um 18:30 da sein.','Super idée ! Je peux être là à 18h30.','¡Buena idea! Puedo estar allí a las 18:30.'),time:'17:55',status:'read',reaction:'❤️'},
      {id:'m5',text:D('Тоді до зустрічі о 18:30! ☀️','See you at 18:30 then! ☀️','Do zobaczenia o 18:30! ☀️','Bis 18:30 Uhr! ☀️','À 18h30 alors ! ☀️','¡Nos vemos a las 18:30! ☀️'),time:'18:02'}
    ]},
    {id:'weekend',name:'Вихідні разом',nameInt:'Weekend together',color:'#C4B5FD',kind:'group',pinned:true,unread:4,time:'17:58',messages:[
      {id:'w1',sender:'Олег',text:D('Народ, хто за невелику мандрівку в суботу? 🏔️','Who’s up for a little trip Saturday? 🏔️','Kto chętny na wycieczkę w sobotę? 🏔️','Wer hat Lust auf einen Ausflug am Samstag? 🏔️','Qui est partant pour une escapade samedi ? 🏔️','¿Quién se apunta a una excursión el sábado? 🏔️'),time:'17:20'},
      {id:'w2',sender:'Іра',text:D('Я за! Пропоную вирушити десь о 9.','I’m in! Let’s leave around 9.','Jestem za! Ruszmy około 9.','Ich bin dabei! Gegen 9 los?','Partante ! Vers 9h ?','¡Me apunto! ¿Sobre las 9?'),time:'17:32'},
      {id:'w3',sender:'Олег',kind:'poll',text:D('Куди поїдемо?','Where shall we go?','Dokąd jedziemy?','Wohin fahren wir?','Où allons-nous ?','¿Adónde vamos?'),options:[D('В гори','Mountains','Góry','Berge','Montagnes','Montañas'),D('До озера','Lake','Jezioro','See','Lac','Lago'),D('На пікнік','Picnic','Piknik','Picknick','Pique-nique','Pícnic')],votes:[3,2,1],time:'17:58'}
    ]},
    {id:'studio',name:'Студія North',nameInt:'North studio',color:'#F4C6A0',kind:'work',unread:3,time:'17:31',messages:[
      {id:'s1',sender:'Софія',text:D('Оновила макет першого екрану. Погляньте, будь ласка.','I updated the first screen design. Please take a look.','Zaktualizowałam pierwszy ekran. Zerknijcie.','Ich habe den ersten Entwurf aktualisiert. Schaut bitte mal.','J’ai mis à jour le premier écran. Regardez, s’il vous plaît.','Actualicé el primer diseño. Echadle un vistazo.'),time:'16:40'},
      {id:'s2',sender:'Софія',kind:'file',filename:'North–identity.pdf',size:724582,text:D('Візуальна концепція · v3','Visual concept · v3','Koncepcja wizualna · v3','Visuelles Konzept · v3','Concept visuel · v3','Concepto visual · v3'),time:'16:41'},
      {id:'s3',sender:'Андрій',text:D('Все виглядає чудово. Залишив декілька коментарів.','Looks great. I left a few comments.','Wygląda świetnie. Zostawiłem uwagi.','Sieht toll aus. Ein paar Kommentare hinterlassen.','Ça a l’air super. J’ai laissé quelques commentaires.','Quedó genial. Dejé algunos comentarios.'),time:'17:31'}
    ]},
    {id:'nina',name:'Ніна Петренко',nameInt:'Nina Petrenko',color:'#F2B9C7',kind:'person',online:true,unread:0,time:'16:54',messages:[
      {id:'n1',text:D('Я знайшла той плейлист ☺️','I found that playlist ☺️','Znalazłam tę playlistę ☺️','Ich habe die Playlist gefunden ☺️','J’ai trouvé la playlist ☺️','Encontré esa lista ☺️'),time:'16:51'},
      {id:'n2',own:true,text:D('Надсилай!','Send it!','Wyślij!','Schick sie!','Envoie-la !','¡Mándamela!'),time:'16:52',status:'read'},
      {id:'n3',kind:'voice',duration:12,text:D('Голосове повідомлення','Voice message','Wiadomość głosowa','Sprachnachricht','Message vocal','Mensaje de voz'),transcript:D('Я зробила нову добірку музики на вечір. Там кілька чудових треків — послухаєш у дорозі!','I made a new evening playlist. There are some wonderful tracks — listen on the way!','Zrobiłam nową playlistę na wieczór. Posłuchasz po drodze!','Ich habe eine neue Abend-Playlist erstellt. Hör sie unterwegs!','J’ai préparé une playlist pour ce soir. Écoute-la en chemin !','Hice una lista para esta noche. ¡Escúchala de camino!'),time:'16:54'}
    ]},
    {id:'family',name:'Родина',nameInt:'Family',color:'#BBD7E8',kind:'group',muted:true,unread:1,time:'15:20',messages:[
      {id:'f1',sender:'Олена',text:D('Вечеря буде о сьомій! 🍝','Dinner is at seven! 🍝','Kolacja o siódmej! 🍝','Abendessen um sieben! 🍝','Dîner à sept heures ! 🍝','¡La cena a las siete! 🍝'),time:'15:20'}
    ]},
    {id:'alex',name:'Олександр Ліс',nameInt:'Oleksandr Lis',color:'#C5D9A7',kind:'person',unread:0,time:'14:04',messages:[
      {id:'a1',text:D('Дякую за допомогу! 🙌','Thanks for helping! 🙌','Dzięki za pomoc! 🙌','Danke für die Hilfe! 🙌','Merci pour ton aide ! 🙌','¡Gracias por la ayuda! 🙌'),time:'14:04'}
    ]},
    {id:'campus',name:'Campus · навчання',nameInt:'Campus · study',color:'#B9C9FB',kind:'group',unread:0,time:'12:15',messages:[
      {id:'u1',sender:'Вікторія',text:D('Конспекти вже в спільній папці. Гарного дня!','Notes are in the shared folder. Have a great day!','Notatki są w folderze. Miłego dnia!','Notizen sind im Ordner. Schönen Tag!','Les notes sont dans le dossier. Bonne journée !','¡Los apuntes están en la carpeta!'),time:'12:15'}
    ]},
    {id:'julia',name:'Юлія Сонце',nameInt:'Yulia Sontse',color:'#EAD49F',kind:'person',unread:0,time:'11:48',messages:[
      {id:'j1',text:D('Дивись, який гарний вечір сьогодні 🌅','Look at this beautiful evening 🌅','Spójrz, jaki piękny wieczór 🌅','Schau dir diesen schönen Abend an 🌅','Regarde cette belle soirée 🌅','Mira qué tarde tan bonita 🌅'),time:'11:40'},
      {id:'j2',kind:'photo',asset:'scene-lviv.webp',text:D('Вечір у місті','Evening in the city','Wieczór w mieście','Abend in der Stadt','Soirée en ville','Tarde en la ciudad'),time:'11:48'}
    ]},
    {id:'design',name:'Design & Coffee',nameInt:'Design & Coffee',color:'#CFBFE4',kind:'work',unread:0,muted:true,time:'Вчора',messages:[
      {id:'d1',sender:'Anna',text:D('Завтра покажу нові ідеї.','I’ll show new ideas tomorrow.','Jutro pokażę nowe pomysły.','Morgen zeige ich neue Ideen.','Je montrerai de nouvelles idées demain.','Mañana mostraré nuevas ideas.'),time:'19:12'}
    ]}
  ];
  const contacts = [
    {id:'olena',name:'Олена Мирна',nameInt:'Olena Myrna',color:'#E3B7AD',kind:'person',online:true},
    {id:'max',name:'Максим Рій',nameInt:'Maksym Rii',color:'#B2D4F0',kind:'person',online:false},
    {id:'anna',name:'Анна Браун',nameInt:'Anna Braun',color:'#D0B9F2',kind:'person',online:true},
    {id:'marco',name:'Марко Соловей',nameInt:'Marko Solovei',color:'#A3C9B8',kind:'person',online:false},
    {id:'lea',name:'Лея Мороз',nameInt:'Lea Moroz',color:'#EDD4A2',kind:'person',online:true}
  ];
  if(!Array.isArray(H.state.chats)) H.state.chats=structuredClone(initial);
  if(!Array.isArray(H.state.chatFolders)) H.state.chatFolders=[];
  const S=()=>H.state.chats;
  let filter='all', query='', searching=false, currentReply=null, currentEdit=null, threadParent=null, recorder=null, recordStart=0, recordStream=null, recordCancelled=false, voiceSpeed=1;
  const typing=new Set(), draft={}, activeAudio={}, pending=new Map();let gesture=null,suppressUntil=0,lastSentId=null,searchScope=null;
  const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
  const stamp=()=>new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:false});
  const find=c=>S().find(x=>x.id===c);
  const selected=()=>find(H.detail);
  const name=c=>H.state.lang==='uk'?c.name:(c.nameInt||c.name);
  const text=m=>L(m.text);
  const persist=()=>H.save();
  const redraw=()=>{const old=document.getElementById('hc-input'),focused=document.activeElement?.id==='hc-input',a=old?.selectionStart,b=old?.selectionEnd;H.render();if(focused){const n=document.getElementById('hc-input');if(n){n.focus({preventScroll:true});try{n.setSelectionRange(a,b)}catch{}}}};
  const loc={
    chats:()=>T('Чати','Chats','Czaty','Chats','Discussions','Chats'),
    search:()=>T('Пошук у чатах','Search chats','Szukaj czatów','Chats suchen','Rechercher','Buscar chats'),
    all:()=>T('Усі','All','Wszystkie','Alle','Tous','Todos'),person:()=>T('Люди','People','Osoby','Personen','Personnes','Personas'),group:()=>T('Групи','Groups','Grupy','Gruppen','Groupes','Grupos'),work:()=>T('Робота','Work','Praca','Arbeit','Travail','Trabajo'),unread:()=>T('Непрочитані','Unread','Nieprzeczytane','Ungelesen','Non lus','No leídos'),muted:()=>T('Без звуку','Muted','Wyciszone','Stumm','Silencieux','Silenciados'),later:()=>T('Відповісти пізніше','Reply later','Odpowiedz później','Später antworten','Répondre plus tard','Responder luego'),
    newChat:()=>T('Новий чат','New chat','Nowy czat','Neuer Chat','Nouvelle discussion','Nuevo chat'),clear:()=>T('Очистити пошук','Clear search','Wyczyść','Suche löschen','Effacer','Borrar búsqueda'),
    today:()=>T('Сьогодні','Today','Dzisiaj','Heute','Aujourd’hui','Hoy'),
    type:()=>T('Повідомлення…','Message…','Wiadomość…','Nachricht…','Message…','Mensaje…'),
    send:()=>T('Надіслати','Send','Wyślij','Senden','Envoyer','Enviar'),
    reply:()=>T('Відповісти','Reply','Odpowiedz','Antworten','Répondre','Responder'),edit:()=>T('Редагувати','Edit','Edytuj','Bearbeiten','Modifier','Editar'),del:()=>T('Видалити','Delete','Usuń','Löschen','Supprimer','Eliminar'),copy:()=>T('Копіювати','Copy','Kopiuj','Kopieren','Copier','Copiar'),
    cancel:()=>T('Скасувати','Cancel','Anuluj','Abbrechen','Annuler','Cancelar'),save:()=>T('Зберегти','Save','Zapisz','Speichern','Enregistrer','Guardar'),
    demo:()=>T('Локальна демонстрація','Local demo','Demo lokalne','Lokale Demo','Démo locale','Demo local'),
    voice:()=>T('Голосове','Voice message','Głosowa','Sprachnachricht','Message vocal','Audio'),offline:()=>T('був/-ла нещодавно','recently active','ostatnio aktywny/a','kürzlich aktiv','actif récemment','activo recientemente'),
    more:()=>T('Більше','More','Więcej','Mehr','Plus','Más'),pin:()=>T('Закріпити','Pin','Przypnij','Anheften','Épingler','Fijar'),unpin:()=>T('Відкріпити','Unpin','Odepnij','Lösen','Désépingler','Desfijar'),mute:()=>T('Вимкнути звук','Mute','Wycisz','Stummschalten','Mettre en sourdine','Silenciar'),unmute:()=>T('Увімкнути звук','Unmute','Włącz dźwięk','Ton aktivieren','Réactiver le son','Activar sonido')
  };
  const iconBtn=(icon,label,act,cls='')=>`<button class="icon-btn hc-icon ${cls}" data-hc="${act}" title="${E(label)}" aria-label="${E(label)}">${I(icon)}</button>`;
  function row(c){
    const m=c.messages.at(-1), p=m?(m.kind==='voice'?'◉ ':m.kind==='file'?'▧ ':m.kind==='poll'?'◫ ':m.kind==='photo'?'▧ ':'')+(m.own?T('Ви: ','You: ','Ty: ','Du: ','Vous : ','Tú: '):'')+text(m):T('Почніть розмову','Start a conversation','Rozpocznij rozmowę','Beginne ein Gespräch','Commencez une discussion','Empieza a conversar');
    return `<button type="button" class="hc-chat-row ${H.detail===c.id?'is-active':''}" data-hc="chat:${E(c.id)}">${H.avatar(name(c),c.color,{online:!!c.online})}<span class="hc-chat-main"><span class="hc-chat-name">${E(name(c))} ${c.muted?'<span class="hc-muted-icon">◌</span>':''}</span><span class="hc-chat-preview">${E(typing.has(c.id)?T('друкує…','typing…','pisze…','schreibt…','écrit…','escribiendo…'):p)}</span></span><span class="hc-chat-end"><small>${E(m?.time||c.time||'')}</small>${c.unread?'<span class="hc-unread">'+c.unread+'</span>':c.pinned?'<span class="hc-pin">⌖</span>':c.later?'<span class="hc-pin">◷</span>':''}</span></button>`;
  }
  function results(){
    const q=query.toLocaleLowerCase().trim();
    return S().filter(c=>{
      const match=filter==='all'||filter===c.kind||filter==='unread'&&c.unread||filter==='muted'&&c.muted||filter==='later'&&c.later||H.state.chatFolders.find(f=>'folder:'+f.id===filter)?.ids?.includes(c.id);
      return match&&(!q||name(c).toLowerCase().includes(q)||c.messages.some(m=>text(m).toLowerCase().includes(q)));
    }).sort((a,b)=>Number(!!b.pinned)-Number(!!a.pinned)||(b.editedAt||0)-(a.editedAt||0));
  }
  const tabLabel=k=>loc[k]?loc[k]():H.state.chatFolders.find(f=>'folder:'+f.id===k)?.name||k;
  function listHtml(){
    const filters=['all','person','group','work','unread','muted','later',...H.state.chatFolders.map(f=>'folder:'+f.id)];
    return `<header class="pane-header hc-list-header"><div class="hc-title-row"><div><p class="hc-eyebrow"><i></i> ${T('ВАШ ПРОСТІР','YOUR SPACE','TWOJA PRZESTRZEŃ','DEIN RAUM','VOTRE ESPACE','TU ESPACIO')}</p><h2 class="pane-title">${loc.chats()}</h2><p class="hc-list-summary">${S().length} ${T('розмов','conversations','rozmów','Gespräche','discussions','conversaciones')}<span> · </span>${S().reduce((n,c)=>n+(c.unread||0),0)} ${T('непрочитаних','unread','nieprzeczytanych','ungelesen','non lus','sin leer')}</p></div><div class="hc-header-actions">${iconBtn('sparkles',T('Розумний огляд','Smart digest','Podsumowanie','Übersicht','Résumé','Resumen'),'digest')}${iconBtn('edit',loc.newChat(),'new','hc-new')}</div></div><label class="hc-search">${I('search')}<input id="hc-search" autocomplete="off" placeholder="${E(loc.search())}" value="${E(query)}"><button data-hc="clear" title="${E(loc.clear())}" ${query?'':'hidden'}>×</button></label><div class="hc-search-tools"><button data-hc="advanced">${I('sliders')} ${X.search()}</button><button data-hc="scheduled-list">${I('clock')} ${X.scheduled()}${scheduled().length?' · '+scheduled().length:''}</button></div><div class="hc-filters">${filters.map(k=>`<button class="hc-filter ${k===filter?'active':''}" data-hc="filter:${E(k)}">${E(tabLabel(k))}</button>`).join('')}<button class="hc-filter hc-folder" data-hc="folder" aria-label="${E(T('Створити простір','Create space','Utwórz przestrzeń','Bereich erstellen','Créer un espace','Crear espacio'))}">＋</button></div></header><div class="hc-list-body" id="hc-results">${resultHtml()}</div>`;
  }
  function resultHtml(){
    const rr=results();
    if(!rr.length)return `<div class="empty hc-empty"><div class="hc-empty-symbol">⌕</div><strong>${T('Нічого не знайдено','No conversations found','Brak rozmów','Keine Gespräche','Aucune discussion','No se encontraron chats')}</strong><p>${T('Змініть пошук або почніть новий чат.','Try another search or start a new chat.','Zmień wyszukiwanie lub rozpocznij czat.','Suche ändern oder Chat beginnen.','Modifiez la recherche ou démarrez une discussion.','Cambia la búsqueda o inicia un chat.')}</p></div>`;
    const pinned=rr.filter(c=>c.pinned), rest=rr.filter(c=>!c.pinned);
    return (pinned.length?`<div class="section-label hc-section">${T('Закріплені','Pinned','Przypięte','Angeheftet','Épinglés','Fijados')}</div>${pinned.map(row).join('')}`:'')+ (rest.length?`<div class="section-label hc-section">${T('Розмови','Conversations','Rozmowy','Gespräche','Discussions','Conversaciones')}</div>${rest.map(row).join('')}`:'');
  }
  const photoSvg=`<svg viewBox="0 0 300 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sunset landscape"><defs><linearGradient id="hcsunset1" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#969DD0"/><stop offset=".55" stop-color="#E5A7A1"/><stop offset="1" stop-color="#FBE6A4"/></linearGradient><linearGradient id="hcsea1" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#D69CA4"/><stop offset="1" stop-color="#56768A"/></linearGradient></defs><rect width="300" height="110" fill="url(#hcsunset1)"/><circle cx="204" cy="88" r="24" fill="#FFDB9F"/><path d="M0 96 Q40 81 92 99 T170 100 T300 94 V165H0Z" fill="url(#hcsea1)"/><path d="M0 127 Q32 118 60 126 T120 126 T180 128 T240 126 T300 128 M100 142Q140 135 190 142 M180 116H232 M175 121H240" fill="none" stroke="#FFD5B6" opacity=".65"/><path d="M0 151L44 134 73 146 109 139 151 165H0Z" fill="#424B60"/><path d="M235 37q7 -5 13 0q6 -5 12 0" stroke="#4D546A" fill="none"/></svg>`;
  const waves=(n=29)=>Array.from({length:n},(_,i)=>`<i style="height:${8+(Math.sin(i*1.9)*Math.cos(i*.72)+1)*15}px"></i>`).join('');
  function msgBody(m){
    if(m.kind==='sticker'||m.kind==='animation')return stickerArt(m.sticker,m.kind==='animation');
    if(m.kind==='poll'){const total=m.votes.reduce((a,b)=>a+b,0)+(m.userVote!==undefined?1:0);return `<b class="hc-poll-title">${E(text(m))}</b><span class="hc-media-caption">${T('Анонімне опитування','Anonymous poll','Ankieta anonimowa','Anonyme Umfrage','Sondage anonyme','Encuesta anónima')}</span>${m.options.map((o,i)=>{const cnt=m.votes[i]+(m.userVote===i?1:0);return `<button class="hc-poll-opt ${m.userVote===i?'voted':''}" data-hc="vote:${m.id}:${i}"><i style="width:${total?cnt/total*100:0}%"></i><span>${m.userVote===i?'✓ ':''}${E(L(o))}</span><strong>${total?Math.round(cnt/total*100):0}%</strong></button>`}).join('')}<small>${total} ${T('голосів','votes','głosów','Stimmen','votes','votos')}</small>`;}
    if(m.kind==='voice')return `<div class="hc-voice"><button class="hc-play" data-hc="play:${E(m.id)}" aria-label="${T('Відтворити','Play','Odtwórz','Abspielen','Écouter','Reproducir')}">▶</button><div class="hc-wave">${waves()}</div><button class="hc-speed" data-hc="speed:${E(m.id)}">${voiceSpeed}×</button></div><div class="hc-voice-footer"><span>0:${String(m.duration||8).padStart(2,'0')}</span><button data-hc="transcript:${E(m.id)}">${T('Транскрипція','Transcript','Transkrypcja','Transkript','Transcription','Transcripción')}</button></div>${m.showTranscript?`<p class="hc-transcript">${E(m.transcript?L(m.transcript):T('Запис на вашому пристрої. Автоматична транскрипція недоступна.','Recording on your device. Automatic transcription unavailable.','Nagranie lokalne. Transkrypcja niedostępna.','Lokale Aufnahme. Transkription nicht verfügbar.','Enregistrement local. Transcription indisponible.','Grabación local. Transcripción no disponible.'))}</p>`:''}`;
    if(m.kind==='photo')return `<div class="hc-photo">${m.data?.startsWith('data:image/')?`<img alt="${E(text(m))}" src="${E(m.data)}">`:['scene-cafe.webp','scene-lviv.webp','scene-mountains.webp','scene-tram.webp'].includes(m.asset)?`<img alt="${E(text(m))}" src="${E(m.asset)}">`:photoSvg}</div>${text(m)?`<div class="hc-message-text">${E(text(m))}</div>`:''}`;
    if(m.kind==='file')return `<button class="hc-file" data-hc="file:${E(m.id)}"><span class="hc-file-icon">▤</span><span><b>${E(m.filename)}</b><small>${Math.round((m.size||0)/1024)} KB · ${m.data?T('Локальний файл','Local file','Plik lokalny','Lokale Datei','Fichier local','Archivo local'):T('Демо-файл','Demo file','Plik demo','Demo-Datei','Fichier fictif','Archivo ficticio')}</small></span><span>↓</span></button>`;
    return `<span class="hc-message-text">${E(text(m)).replace(/\n/g,'<br>')}</span>${links(m).slice(0,2).map(u=>`<a class="hc-link-card" href="${E(u)}" rel="noopener noreferrer" target="_blank">${I('link')} <b>${E(new URL(u).hostname)}</b><small>${E(u.slice(0,80))}</small></a>`).join('')}`;
  }
  function message(m,c){
    const ref=m.replyTo&&c.messages.find(x=>x.id===m.replyTo);
    return `<article class="hc-message ${m.own?'own':'incoming'} ${m.id===lastSentId?'hc-just-sent':''}" id="hc-m-${E(m.id)}"><div class="hc-message-top">${!m.own&&m.sender?`<span class="hc-sender">${E(m.sender)}</span>`:''}<div class="hc-bubble ${m.kind==='sticker'||m.kind==='animation'?'hc-bubble-sticker':''}" tabindex="0" data-mid="${E(m.id)}">${ref?`<div class="hc-quote"><b>${ref.own?T('Ви','You','Ty','Du','Vous','Tú'):E(ref.sender||name(c))}</b><small>${E(text(ref).slice(0,130))}</small></div>`:''}${msgBody(m)}<div class="hc-time">${m.edited?T('ред.','edited','edyt.','bearb.','modifié','editado')+' · ':''}${E(m.time)} ${m.own?'<span class="'+(m.status==='read'?'read':'')+'">'+(m.status==='read'||m.status==='delivered'?'✓✓':'✓')+'</span>':''}</div></div><button class="hc-msg-menu" data-hc="msgmenu:${E(m.id)}" aria-label="${loc.more()}">⋯</button></div>${m.reaction?`<button class="hc-reaction" data-hc="msgmenu:${E(m.id)}">${E(m.reaction)} <span>1</span></button>`:''}${m.thread?.length?`<button class="hc-thread-link" data-hc="thread:${E(m.id)}">↳ ${m.thread.length} ${T('відповідей у гілці','thread replies','odpowiedzi','Antworten','réponses','respuestas')}</button>`:''}</article>`;
  }
  function quickSuggestions(c){
    const last=c?.messages?.at(-1);if(!last||last.own||typing.has(c.id)||draft[c.id]?.trim()||currentReply||currentEdit)return [];
    const q=text(last);
    if(/дякую|спасибі|thank|merci|gracias|dzięk|dank/i.test(q))return [T('Будь ласка!','You’re welcome!','Proszę!','Gerne!','Avec plaisir !','¡De nada!'),T('Радий допомогти','Glad to help','Cieszę się, że pomogłem','Gern geholfen','Ravi d’aider','Encantado de ayudar')];
    if(/18:30|зустрі|поїд|каву|coffee|meet|café|cafe|kawa|treffen|trip|мандрів/i.test(q))return [T('Домовились!','Sounds good!','Umowa!','Abgemacht!','D’accord !','¡De acuerdo!'),T('Уточнимо час?','Shall we confirm the time?','Ustalimy godzinę?','Uhrzeit klären?','On précise l’heure ?','¿Confirmamos la hora?')];
    if(/привіт|hello|hej|hallo|bonjour|hola/i.test(q))return [T('Привіт! 😊','Hey! 😊','Cześć! 😊','Hallo! 😊','Salut ! 😊','¡Hola! 😊'),T('Як справи?','How are you?','Co słychać?','Wie geht’s?','Comment ça va ?','¿Qué tal?')];
    if(q.includes('?'))return [T('Розкажи більше','Tell me more','Opowiedz więcej','Erzähl mir mehr','Dis-m’en plus','Cuéntame más'),T('Ще подумаю','Let me think','Jeszcze pomyślę','Ich denke nach','Je vais réfléchir','Déjame pensarlo')];
    return [T('Чудово!','Great!','Świetnie!','Super!','Super !','¡Genial!'),T('Дякую 😊','Thank you 😊','Dziękuję 😊','Danke 😊','Merci 😊','Gracias 😊')];
  }
  function quickBar(c){const suggestions=quickSuggestions(c);return suggestions.length?`<div class="hc-quick-bar" aria-label="${T('Швидкі відповіді','Quick replies','Szybkie odpowiedzi','Schnellantworten','Réponses rapides','Respuestas rápidas')}"><span>${I('sparkles')}</span>${suggestions.map((q,i)=>`<button data-hc="quick:${i}">${E(q)}</button>`).join('')}</div>`:'';}
  function detailHtml(c){
    if(!c)return `<div class="hc-welcome"><div class="hc-welcome-badge"><img src="icon.svg" alt="Homin"></div><h2>${T('Говори по-людськи.','Stay close. Stay clear.','Bądź blisko.','Bleib verbunden.','Restez proches.','Mantente cerca.')}</h2><p>${T('Менше шуму. Більше сенсу. Оберіть розмову, щоб почати.','Less noise. More meaning. Choose a conversation to begin.','Mniej hałasu. Więcej sensu. Wybierz rozmowę.','Weniger Lärm. Mehr Sinn. Wähle ein Gespräch.','Moins de bruit. Plus de sens. Choisissez une discussion.','Menos ruido. Más sentido. Elige una conversación.')}</p><div class="hc-welcome-actions"><button class="primary-btn" data-hc="new">${I('edit')} ${loc.newChat()}</button><button class="secondary-btn" data-hc="advanced">${I('search')} ${X.search()}</button></div><div class="hc-welcome-local">${I('shield')} ${T('Ваше локальне демо. Нічого не надсилається реальним контактам.','Your local demo. Nothing is sent to real contacts.','Lokalne demo. Nic nie jest wysyłane do prawdziwych kontaktów.','Lokale Demo. Nichts wird an echte Kontakte gesendet.','Démo locale. Rien n’est envoyé à de vrais contacts.','Demo local. Nada se envía a contactos reales.')}</div></div>`;
    const card=currentEdit?c.messages.find(m=>m.id===currentEdit):currentReply?c.messages.find(m=>m.id===currentReply):null;
    return `<section class="hc-conversation"><header class="hc-convo-header"><div class="hc-convo-person">${iconBtn('chevron-left',T('Назад','Back','Wstecz','Zurück','Retour','Volver'),'back','hc-back')}<button class="hc-convo-profile" data-hc="info">${H.avatar(name(c),c.color,{online:!!c.online})}<span><strong>${E(name(c))}</strong><small class="${typing.has(c.id)||c.online?'online':''}">${typing.has(c.id)?T('друкує…','typing…','pisze…','schreibt…','écrit…','escribiendo…'):c.kind!=='person'?T('6 учасників · приватна група','6 members · private group','6 osób · grupa prywatna','6 Mitglieder · privat','6 membres · privé','6 miembros · privado'):c.online?L(c.onlineText||D('у мережі','online','online','online','en ligne','en línea')):loc.offline()}</small></span></button></div><div class="hc-convo-actions">${iconBtn('phone',T('Аудіодзвінок','Audio call','Rozmowa audio','Sprachanruf','Appel audio','Llamada de audio'),'call:audio')}${iconBtn('video',T('Відеодзвінок','Video call','Rozmowa wideo','Videoanruf','Appel vidéo','Videollamada'),'call:video')}${iconBtn('more-horizontal',loc.more(),'chatmenu')}</div></header><div class="hc-log" id="hc-log"><div class="hc-day"><span>${loc.today()}</span></div><div class="hc-notice">⌑ ${T('Демо-розмова · повідомлення залишаються на цьому пристрої','Demo conversation · messages stay on this device','Rozmowa demo · wiadomości pozostają na urządzeniu','Demo-Gespräch · Nachrichten bleiben auf diesem Gerät','Discussion de démonstration · messages locaux','Conversación demo · mensajes locales')}</div>${c.messages.map(m=>message(m,c)).join('')}${typing.has(c.id)?`<div class="hc-typing-row"><span class="hc-typing-person">${H.avatar(name(c),c.color,{online:true})}</span><div class="hc-typing"><i></i><i></i><i></i></div><small>${E(name(c))} · ${T('друкує…','typing…','pisze…','schreibt…','écrit…','escribiendo…')}</small></div>`:''}</div><div class="hc-composer-wrap">${quickBar(c)}<div class="hc-compose-tools"><button data-hc="schedule">${I('clock')} ${X.schedule()}</button><button data-hc="sticker-picker">${I('smile')} ${X.sticker()}</button><button data-hc="media">${I('image')} ${X.media()}</button>${H.intel?.open?'<button data-hc="intel">✦ Intelligence</button>':''}</div>${card?`<div class="hc-compose-context"><span><b>${currentEdit?loc.edit():loc.reply()}</b><small>${E(text(card).slice(0,100))}</small></span><button data-hc="cancel-context" aria-label="${loc.cancel()}">×</button></div>`:''}${c.later?`<div class="hc-later-info">◷ ${loc.later()} <button data-hc="later">${T('Готово','Done','Gotowe','Fertig','Terminé','Listo')}</button></div>`:''}<div class="hc-composer">${iconBtn('plus',T('Додати файл','Attach file','Dodaj plik','Datei anhängen','Joindre un fichier','Adjuntar archivo'),'attach')}<div class="hc-textbox"><textarea id="hc-input" rows="1" autocomplete="off" placeholder="${E(loc.type())}">${E(draft[c.id]||'')}</textarea>${iconBtn('smile','Emoji','emoji')}${iconBtn('sparkles','Assist','assist')}</div>${iconBtn('mic',T('Записати голосове','Record voice','Nagraj głos','Sprachaufnahme','Enregistrer','Grabar voz'),'voice','hc-voice-btn')}<button class="hc-send" data-hc="send" aria-label="${loc.send()}">${I('send')}</button></div><input id="hc-file-input" type="file" accept="image/png,image/jpeg,image/webp,application/pdf,text/plain,application/zip,audio/*" hidden><p class="hc-composer-bottom">${I('shield')} ${T('Локальна розмова · Enter — надіслати','Local conversation · Enter to send','Rozmowa lokalna · Enter — wyślij','Lokales Gespräch · Enter zum Senden','Discussion locale · Entrée pour envoyer','Conversación local · Intro para enviar')}</p></div></section>`;
  }
  function render(){
    const c=selected();
    if(c&&c.unread){c.unread=0;persist();}
    if(H.setList)H.setList(listHtml());else document.getElementById('list-pane').innerHTML=listHtml();
    H.setDetail(detailHtml(c));
    requestAnimationFrame(()=>{const log=document.getElementById('hc-log');if(log)log.scrollTop=log.scrollHeight;const inp=document.getElementById('hc-input');if(inp)autoGrow(inp);});
  }
  function autoGrow(inp){inp.style.height='auto';inp.style.height=Math.min(inp.scrollHeight,108)+'px';}
  function modal(title,html){H.modal(title,`<div class="hc-modal-content">${html}</div>`);}
  const action=(label,cmd,extra='')=>`<button class="hc-action ${extra}" data-hc="${cmd}">${E(label)}<span>›</span></button>`;
  function chooseChat(chatId){currentReply=currentEdit=threadParent=null;H.closeModal();H.openChat(chatId);}
  function ensureChat(cid, label, color='#B9C9FB', kind='person'){
    let c=find(cid);if(!c){c={id:cid,name:label,nameInt:label,color,kind,unread:0,messages:[],editedAt:Date.now()};S().unshift(c);persist();}return c;
  }
  function newChat(){
    modal(loc.newChat(),`<p class="muted">${T('Оберіть демо-контакт або створіть власний локальний чат.','Choose a demo contact or create a local chat.','Wybierz kontakt demo lub utwórz lokalny czat.','Wähle einen Demo-Kontakt oder eigenen Chat.','Choisissez un contact démo ou créez un chat local.','Elige un contacto demo o crea un chat local.')}</p><input class="input" id="hc-contact-search" placeholder="${E(T('Ім’я контакту','Contact name','Nazwa kontaktu','Kontaktname','Nom du contact','Nombre del contacto'))}"><div id="hc-contacts">${[...S().filter(c=>c.kind==='person'),...contacts.filter(c=>!find(c.id))].map(c=>`<button class="hc-contact" data-hc="contact:${E(c.id)}" data-name="${E(name(c).toLowerCase())}">${H.avatar(name(c),c.color,{online:!!c.online})}<span>${E(name(c))}<small>${c.online?T('У мережі','Online','Online','Online','En ligne','En línea'):loc.offline()}</small></span><span>›</span></button>`).join('')}</div>${action(T('Створити локальний контакт','Create local contact','Utwórz kontakt','Kontakt erstellen','Créer un contact local','Crear contacto local'),'create-contact')}`);
  }
  function messageMenu(mid){
    const c=selected(),m=c?.messages.find(x=>x.id===mid);if(!m)return;
    modal(T('Дії з повідомленням','Message actions','Akcje wiadomości','Nachrichtenaktionen','Actions du message','Acciones del mensaje'),`<div class="hc-reaction-picker">${['❤️','👍','😂','🔥','✨','😮','😢'].map(e=>`<button data-hc="react:${mid}:${e}" aria-label="${e}">${e}</button>`).join('')}</div>${action('↩  '+loc.reply(),'reply:'+mid)}${action('↳  '+T('Відкрити гілку','Open thread','Otwórz wątek','Thread öffnen','Ouvrir le fil','Abrir hilo'),'thread:'+mid)}${action('□  '+loc.copy(),'copy:'+mid)}${m.own&&m.kind!=='file'&&m.kind!=='voice'&&m.kind!=='photo'?action('✎  '+loc.edit(),'edit:'+mid):''}${action('×  '+loc.del(),'delete:'+mid,'danger')}`);
  }
  function chatMenu(c){
    modal(name(c),`${action('⌖  '+(c.pinned?loc.unpin():loc.pin()),'pin')}${action('◌  '+(c.muted?loc.unmute():loc.mute()),'mute')}${action('◷  '+(c.later?T('Позначити виконаним','Mark done','Oznacz jako gotowe','Als erledigt markieren','Marquer terminé','Marcar hecho'):loc.later()),'later')}${action('⌕  '+T('Пошук повідомлень','Find messages','Szukaj wiadomości','Nachrichten suchen','Chercher messages','Buscar mensajes'),'find-msg')}${action('◫  '+T('Про чат','Chat details','Informacje o czacie','Chatdetails','Détails du chat','Detalles del chat'),'info')}`);
  }
  function info(c){
    modal(name(c),`<div class="hc-contact-hero hc-rich-contact"><div class="hc-cover"><span>HOMIN</span></div>${H.avatar(name(c),c.color,{online:!!c.online})}<h3>${E(name(c))}</h3><p class="muted">${c.kind==='person'?'@'+E((c.nameInt||c.name).toLowerCase().replace(/\s+/g,'.')):T('Приватна група','Private group','Grupa prywatna','Private Gruppe','Groupe privé','Grupo privado')}</p></div><div class="hc-info-grid"><span><b>${c.messages.length}</b>${T('повідомлень','messages','wiadomości','Nachrichten','messages','mensajes')}</span><span><b>${c.messages.filter(m=>m.kind==='file'||m.kind==='photo').length}</b>${T('файлів','files','pliki','Dateien','fichiers','archivos')}</span><span><b>${c.messages.filter(m=>m.kind==='voice').length}</b>${T('голосових','voice notes','głosowe','Sprachnachrichten','messages vocaux','audios')}</span></div><p class="hc-inline-note">⌑ ${loc.demo()}</p>${action(X.media(),'media')}${action(X.scheduled(),'scheduled-list')}${action(c.pinned?loc.unpin():loc.pin(),'pin')}${action(c.muted?loc.unmute():loc.mute(),'mute')}`);
  }
  function digest(){
    const group=S().filter(c=>c.unread||c.later);
    modal(T('Розумний огляд','Smart digest','Inteligentny przegląd','Intelligente Übersicht','Résumé intelligent','Resumen inteligente'),`<p class="hc-inline-note">✦ ${T('Огляд на основі локальних повідомлень · демо','Summary from local messages · demo','Podsumowanie lokalnych wiadomości · demo','Übersicht lokaler Nachrichten · Demo','Résumé de messages locaux · démo','Resumen de mensajes locales · demo')}</p>${(group.length?group:S().slice(0,3)).map(c=>`<button class="hc-digest-row" data-hc="chat:${E(c.id)}">${H.avatar(name(c),c.color,{online:!!c.online})}<span><b>${E(name(c))}</b><small>${E(text(c.messages.at(-1)||{}))}</small></span><em>${c.later?'◷':c.unread||'✓'}</em></button>`).join('')}`);
  }
  function assistant(c){
    const inp=document.getElementById('hc-input'),val=inp?.value||draft[c.id]||'';
    modal('Homin Assist',`<div class="hc-assist-hero">✦ <b>${T('Ваш текст, лише краще','Your words, just clearer','Twoje słowa, tylko lepsze','Deine Worte, nur klarer','Vos mots, plus clairs','Tus palabras, más claras')}</b></div><p class="muted">${T('Локальна демонстрація: перетворення за шаблонами, не генеративний ШІ.','Local demo: template transformations, not generative AI.','Demo lokalne: szablony, nie generatywna AI.','Lokale Demo: Vorlagen statt generativer KI.','Démo locale : modèles, pas d’IA générative.','Demo local: plantillas, no IA generativa.')}</p><textarea class="input" id="hc-assist-source" rows="3" placeholder="${E(loc.type())}">${E(val)}</textarea><div class="hc-assist-controls">${action(T('Ввічливіше','Gentler tone','Uprzejmiej','Höflicher','Plus poli','Más amable'),'transform:gentle')}${action(T('Формальніше','Formal tone','Formalnie','Formeller','Plus formel','Más formal'),'transform:formal')}${action(T('Коротше','Shorter','Krócej','Kürzer','Plus court','Más breve'),'transform:short')}</div><textarea class="input" id="hc-assist-result" rows="4" placeholder="${T('Тут з’явиться пропозиція','Suggestion appears here','Sugestia pojawi się tutaj','Vorschlag erscheint hier','La suggestion apparaît ici','La sugerencia aparece aquí')}"></textarea><button class="primary-btn" data-hc="assist-use">${T('Вставити у повідомлення','Use in message','Użyj w wiadomości','In Nachricht übernehmen','Utiliser','Usar en mensaje')}</button>`);
  }
  function transform(mode){
    const s=document.getElementById('hc-assist-source')?.value.trim()||'',out=document.getElementById('hc-assist-result');if(!out)return;
    if(mode==='short'){out.value=s.replace(/\s+/g,' ').split(/(?<=[.!?])\s+/).slice(0,2).join(' ').slice(0,260);}
    else if(mode==='gentle')out.value=T('Привіт! ','Hi! ','Cześć! ','Hallo! ','Bonjour ! ','¡Hola! ')+s+(s&&/[.!?]$/.test(s)?'':'.')+T(' Дякую!',' Thank you!',' Dziękuję!',' Vielen Dank!',' Merci !',' ¡Gracias!');
    else out.value=T('Доброго дня. ','Hello. ','Dzień dobry. ','Guten Tag. ','Bonjour. ','Buenos días. ')+s+(s&&/[.!?]$/.test(s)?'':'.')+T(' З повагою.',' Kind regards.',' Z poważaniem.',' Mit freundlichen Grüßen.',' Cordialement.',' Un saludo.');
  }
  const replyPool=[
    {match:/\?|як|коли|де\b|how|when|where|wann|wo\b|kiedy|gdzie|quand|où|dónde|cuándo/i,text:D('Гарне питання! Давай уточнимо деталі трохи пізніше 😊','Good question! Let’s work out the details a little later 😊','Dobre pytanie! Ustalmy szczegóły później 😊','Gute Frage! Lass uns die Details später klären 😊','Bonne question ! On précise les détails plus tard 😊','¡Buena pregunta! Concretamos los detalles luego 😊')},
    {match:/дякую|спасибі|thank|thanks|dzięk|dank|merci|gracias/i,text:D('Завжди будь ласка! 💙','Anytime! 💙','Zawsze do usług! 💙','Immer gerne! 💙','Avec plaisir ! 💙','¡De nada! 💙')},
    {match:/привіт|вітаю|hello|^hi\b|hej|hallo|bonjour|hola/i,text:D('Привіт! Як проходить твій день?','Hey! How is your day going?','Hej! Jak mija dzień?','Hallo! Wie läuft dein Tag?','Salut ! Comment se passe ta journée ?','¡Hola! ¿Cómo va tu día?')},
    {match:/18:30|зустрі|meet|coffee|каву|café|kawa|treffen|café|cafe/i,text:D('Домовились! Я напишу, коли буду поруч ☕','Sounds good! I’ll message when I’m nearby ☕','Umowa! Napiszę, gdy będę blisko ☕','Abgemacht! Ich schreibe, wenn ich da bin ☕','D’accord ! Je t’écris quand j’arrive ☕','¡De acuerdo! Te escribo cuando llegue ☕')}
  ];
  const personalities={
    marta:{match:/зустрі|coffee|каву|кав’яр|meet|café|cafe|treffen|kawa|18:30|croissant|круасан/i,topic:[D('Тоді забронюю столик біля вікна ☕','Then I’ll save us a table by the window ☕','Zajmę stolik przy oknie ☕','Dann reserviere ich einen Platz am Fenster ☕','Je garde une table près de la fenêtre ☕','Guardaré una mesa junto a la ventana ☕'),D('На місці напишу тобі. Уявляю вже ті круасани 😄','I’ll text when I arrive. Dreaming of those croissants already 😄','Napiszę na miejscu. Już myślę o rogalikach 😄','Ich schreibe vor Ort. Ich träume schon von Croissants 😄','Je t’écris en arrivant. Vivement les croissants 😄','Te escribo al llegar. ¡Ya pienso en los cruasanes! 😄')],generic:[D('Ого, розкажи трохи більше, цікаво!','Oh, tell me more, I’m curious!','O, opowiedz więcej!','Oh, erzähl mir mehr!','Raconte-m’en plus !','¡Cuéntame más!'),D('Ха, ну ти вмієш підняти настрій 😊','Haha, you do know how to lift my mood 😊','Ha, umiesz poprawić humor 😊','Haha, du hebst meine Laune 😊','Haha, tu sais me remonter le moral 😊','Jaja, sabes alegrarme el día 😊')]},
    nina:{match:/music|музик|пісн|трек|playlist|плейлист|song|musik|musique|música|utwór/i,topic:[D('Додам у вечірню добірку — смак у нас схожий! 🎧','I’ll add it to the evening mix — we have similar taste! 🎧','Dodam do wieczornej listy! 🎧','Ich packe es in den Abendmix! 🎧','Je l’ajoute à ma playlist du soir ! 🎧','Lo añadiré a la lista de noche! 🎧')],generic:[D('Ооо, мені подобається ця ідея ✨','Ooh, I like that idea ✨','Ooo, podoba mi się ten pomysł ✨','Oh, die Idee gefällt mir ✨','Oh, j’aime cette idée ✨','¡Oooh, me gusta la idea! ✨'),D('Звучить як план на гарний вечір.','Sounds like a plan for a good evening.','Brzmi jak plan na udany wieczór.','Klingt nach einem schönen Abend.','Ça ressemble à une belle soirée.','Suena a una buena tarde.')]},
    alex:{generic:[D('Окей, прийняв. Напишу, коли буде конкретика.','Okay, noted. I’ll message when I have specifics.','OK, przyjąłem. Napiszę ze szczegółami.','Okay, notiert. Melde mich mit Details.','D’accord, je reviens vers toi avec les détails.','Vale, anotado. Te escribiré con detalles.')]},
    julia:{match:/foto|photo|фото|сонце|sunset|міст|city|stadt|ville|ciudad/i,topic:[D('Світло сьогодні неймовірне, все таке тепле!','The light today is incredible, everything looks so warm!','Dziś światło jest niesamowite!','Das Licht heute ist unglaublich!','La lumière aujourd’hui est incroyable !','¡La luz de hoy es increíble!')],generic:[D('Я зараз гуляю містом, потім ще напишу 🌿','I’m walking around the city, I’ll text later 🌿','Spaceruję po mieście, napiszę później 🌿','Ich spaziere gerade, schreibe später 🌿','Je me promène en ville, je t’écris plus tard 🌿','Estoy paseando por la ciudad, te escribiré luego 🌿')]},
    weekend:{sender:'Олег',generic:[D('Я за! Давайте ще узгодимо час. 🏔️','I’m in! Let’s agree on the time. 🏔️','Jestem za! Ustalmy czas. 🏔️','Ich bin dabei! Uhrzeit noch klären. 🏔️','Partant ! On fixe l’heure. 🏔️','¡Me apunto! Acordemos la hora. 🏔️')]},
    studio:{sender:'Софія',generic:[D('Занотувала. Давайте зведемо всі зміни до одного списку.','Noted. Let’s put all changes into one list.','Zanotowane. Zbierzmy zmiany w jedną listę.','Notiert. Änderungen in einer Liste sammeln.','Noté. Regroupons les modifications.','Anotado. Reunamos los cambios en una lista.')]},
    family:{sender:'Олена',generic:[D('Добре, бережи себе! ❤️','All right, take care! ❤️','Dobrze, uważaj na siebie! ❤️','Okay, pass auf dich auf! ❤️','D’accord, prends soin de toi ! ❤️','Vale, ¡cuídate! ❤️')]},
    campus:{sender:'Вікторія',generic:[D('Дякую, додам це до спільних нотаток.','Thanks, I’ll add that to our shared notes.','Dzięki, dodam do wspólnych notatek.','Danke, ich ergänze die gemeinsamen Notizen.','Merci, j’ajouterai aux notes partagées.','Gracias, lo añado a las notas compartidas.')]}
  };
  function responseFor(c,m){const p=personalities[c.id]||{},q=text(m),match=replyPool.find(r=>r.match.test(q)),items=(p.match?.test(q)?p.topic:null)||(match?[match.text]:null)||p.generic||[D('Зрозуміло, дякую!','Got it, thanks!','Jasne, dzięki!','Verstanden, danke!','Compris, merci !','Entendido, ¡gracias!'),D('Почув тебе. Продовжимо трохи згодом 👍','I hear you. Let’s continue in a bit 👍','Rozumiem. Dokończymy później 👍','Verstanden. Später weiter 👍','Compris. On continue un peu plus tard 👍','Te entiendo. Seguimos en un rato 👍')];return {text:items[c.messages.filter(x=>x.demo).length%items.length],sender:p.sender};}
  function scheduleReply(c,m){
    const cid=c.id;
    setTimeout(()=>{if(find(cid)&&c.messages.includes(m)&&m.status==='sent'){m.status='delivered';persist();if(H.tab==='chats'&&H.detail===cid)redraw();}},320);
    let batch=pending.get(cid);if(!batch){batch={messages:[],timer:null,turn:0};pending.set(cid,batch);}
    batch.messages.push(m);batch.turn++;const turn=batch.turn;
    if(batch.timer)clearTimeout(batch.timer);
    const last=batch.messages.at(-1),p=personalities[c.id]||{};
    const first=typing.has(cid)?380:560+Math.min(550,text(last).length*8)+(c.kind==='work'?350:0);
    const begin=()=>{
      if(!find(cid)||pending.get(cid)!==batch||batch.turn!==turn)return;
      typing.add(cid);if(H.tab==='chats')redraw();
      let delay=1500+Math.min(1200,text(last).length*12);
      batch.timer=setTimeout(()=>{
        if(!find(cid)||pending.get(cid)!==batch||batch.turn!==turn)return;
        let result;
        try{if(H.dialogue?.reply)result=H.dialogue.reply(c,batch.messages.at(-1),c.messages);}catch(err){console.warn('Homin dialogue demo fallback',err);}
        if(!result||typeof result.text!=='string'||!result.text.trim())result=responseFor(c,batch.messages.at(-1));
        const extraDelay=Number.isFinite(result.delay)?Math.max(0,Math.min(900,result.delay-delay)):0;
        const commit=()=>{
          if(!find(cid)||pending.get(cid)!==batch||batch.turn!==turn)return;
          typing.delete(cid);pending.delete(cid);
          for(const src of batch.messages)if(c.messages.includes(src))src.status='read';
          c.messages.push({id:id(),text:result.text,sender:result.sender||p.sender,time:stamp(),at:Date.now(),demo:true});
          c.editedAt=Date.now();if(H.tab!=='chats'||H.detail!==cid)c.unread=(c.unread||0)+1;persist();
          if(H.tab==='chats')redraw();else if(!c.muted)H.toast(name(c)+': '+L(result.text));
        };
        if(extraDelay){batch.timer=setTimeout(commit,extraDelay);}else commit();
      },delay);
    };
    batch.timer=setTimeout(begin,first);
  }
  function send(c,extra){
    const inp=document.getElementById('hc-input'),val=(inp?.value??draft[c.id]??'').trim();
    if(extra?.data&&JSON.stringify(H.state).length+extra.data.length>2100000){H.toast(T('Сховище демо заповнено. Видаліть старі вкладення.','Demo storage full. Delete older attachments.','Pamięć demo pełna. Usuń stare załączniki.','Demo-Speicher voll. Alte Anhänge löschen.','Stockage démo plein. Supprimez les anciens fichiers.','Almacenamiento demo lleno. Borra archivos antiguos.'));return;}
    if(currentEdit&&val&&!extra){const m=c.messages.find(x=>x.id===currentEdit);if(m){m.text=val;m.edited=true;}currentEdit=null;draft[c.id]='';persist();redraw();return;}
    if(!val&&!extra)return;
    const m={id:id(),own:true,text:extra?extra.text||'':val,time:stamp(),at:Date.now(),status:'sent',replyTo:currentReply||undefined,...extra};
    c.messages.push(m);lastSentId=m.id;c.editedAt=Date.now();draft[c.id]='';currentReply=currentEdit=null;persist();redraw();
    if(!extra)scheduleReply(c,m);else setTimeout(()=>{m.status='read';persist();if(H.tab==='chats'&&H.detail===c.id)redraw();},1000);
  }
  function emoji(){
    modal('Emoji',`<div class="hc-emoji-grid">${Array.from('😀😃😄😁😆😅😂🤣😊🙃😉😍😘😎🤔😮😢😭😴😇🤗🤩🥳😅🙌👏👍👋🤝💙❤️🔥✨🎉☀️🌙☕🏔️🌅🍕📸').filter(x=>x!=='️').map(e=>`<button data-hc="emoji-add:${e}">${e}</button>`).join('')}</div>`);
  }
  function thread(c,m){
    threadParent=m.id;
    modal(T('Гілка розмови','Context thread','Wątek rozmowy','Kontext-Thread','Fil de discussion','Hilo de conversación'),`<div class="hc-thread-original"><b>${m.own?T('Ви','You','Ty','Du','Vous','Tú'):E(m.sender||name(c))}</b><p>${E(text(m))}</p></div><div id="hc-thread-replies">${(m.thread||[]).map(x=>`<p class="hc-thread-msg">${E(x.text)} <small>${E(x.time)}</small></p>`).join('')||`<p class="muted">${T('Відповіді не засмічують основний чат.','Replies keep the main chat clear.','Odpowiedzi nie zaśmiecają czatu.','Antworten halten den Chat übersichtlich.','Les réponses gardent le chat clair.','Las respuestas no saturan el chat.')}</p>`}</div><textarea class="input" id="hc-thread-input" rows="2" placeholder="${E(loc.type())}"></textarea><button class="primary-btn" data-hc="thread-send">${loc.send()}</button>`);
  }
  async function beginVoice(c){
    if(recorder&&recorder.state==='recording'){recorder.stop();return;}
    modal(loc.voice(),`<div class="hc-record-display"><div id="hc-record-dot">●</div><h3 id="hc-record-label">${T('Запис голосу','Record voice','Nagraj głos','Stimme aufnehmen','Enregistrer la voix','Grabar voz')}</h3><p class="muted">${T('Мікрофон використовується лише локально.','Microphone is used locally only.','Mikrofon działa tylko lokalnie.','Mikrofon nur lokal verwendet.','Microphone utilisé uniquement en local.','Micrófono solo en local.')}</p></div><button class="primary-btn" data-hc="record-start">${T('Почати запис','Start recording','Rozpocznij nagrywanie','Aufnahme starten','Commencer','Empezar')}</button>${action(T('Надіслати зразок (демо)','Send sample (demo)','Wyślij próbkę (demo)','Beispiel senden (Demo)','Envoyer un exemple (démo)','Enviar muestra (demo)'),'voice-sample')}`);
  }
  async function recordStartFn(c){
    if(recorder?.state==='recording'){recorder.stop();return;}
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){H.toast(T('Запис недоступний у цьому браузері','Recording unavailable in this browser','Nagrywanie niedostępne','Aufnahme nicht verfügbar','Enregistrement indisponible','Grabación no disponible'));return;}
    try{
      recordStream=await navigator.mediaDevices.getUserMedia({audio:true});
      if(!document.getElementById('hc-record-label')) {recordStream.getTracks().forEach(t=>t.stop());return;}
      const parts=[];recordCancelled=false;recorder=new MediaRecorder(recordStream);const thisRecorder=recorder;recordStart=Date.now();recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};
      recorder.onstop=()=>{recordStream?.getTracks().forEach(t=>t.stop());recordStream=null;if(recordCancelled)return;const blob=new Blob(parts,{type:thisRecorder.mimeType||'audio/webm'});const duration=Math.max(1,Math.round((Date.now()-recordStart)/1000));if(blob.size>1200000){H.toast(T('Запис завеликий','Recording too large','Nagranie za duże','Aufnahme zu groß','Enregistrement trop volumineux','Grabación demasiado grande'));return;} const reader=new FileReader();reader.onload=()=>{H.closeModal();send(c,{kind:'voice',data:reader.result,duration,text:loc.voice()});};reader.readAsDataURL(blob);};
      recorder.start();document.getElementById('hc-record-label').textContent=T('Запис триває…','Recording…','Nagrywanie…','Aufnahme läuft…','En cours…','Grabando…');document.querySelector('[data-hc="record-start"]').textContent=T('Зупинити і надіслати','Stop & send','Zatrzymaj i wyślij','Stoppen und senden','Arrêter et envoyer','Detener y enviar');document.getElementById('hc-record-dot').classList.add('recording');setTimeout(()=>{if(thisRecorder===recorder && recorder?.state==='recording')recorder.stop();},30000);
    }catch{H.toast(T('Немає доступу до мікрофона. Можна скористатися зразком.','Microphone unavailable. Try the sample.','Brak mikrofonu. Spróbuj próbki.','Kein Mikrofon. Beispiel verwenden.','Micro indisponible. Essayez l’exemple.','Micrófono no disponible. Prueba la muestra.'));}
  }
  const fileData=async(file,c)=>{
    if(!file)return;if(file.size>1200000){H.toast(T('Файл до 1,2 МБ','File limit 1.2 MB','Limit 1,2 MB','Dateilimit 1,2 MB','Limite 1,2 Mo','Límite 1,2 MB'));return;}
    const reader=new FileReader();reader.onload=()=>{const img=/^image\/(png|jpeg|webp)$/.test(file.type);send(c,{kind:img?'photo':'file',filename:file.name,size:file.size,data:reader.result,text:img?file.name:T('Вкладення','Attachment','Załącznik','Anhang','Pièce jointe','Adjunto')});};reader.readAsDataURL(file);
  };
  function call(c,mode){
    if(H.calls?.start){H.calls.start(name(c),mode,c.color);return;}if(H.calls?.startCall){H.calls.startCall(name(c),mode,c.color);return;}
    modal(mode==='video'?T('Відеодзвінок','Video call','Wideo','Videoanruf','Appel vidéo','Videollamada'):T('Аудіодзвінок','Audio call','Audio','Sprachanruf','Appel audio','Llamada de audio'),`<div class="hc-contact-hero">${H.avatar(name(c),c.color,{online:!!c.online})}<h3>${E(name(c))}</h3><p>${T('Демо: виклик…','Demo: calling…','Demo: dzwoni…','Demo: Anruf…','Démo : appel…','Demo: llamando…')}</p><button class="primary-btn danger" data-hc="close">${T('Завершити','End call','Zakończ','Beenden','Raccrocher','Colgar')}</button></div>`);
  }
  function actions(ev){
    if(Date.now()<suppressUntil)return;const el=ev.target.closest('[data-hc]');if(!el)return;if(H.tab!=='chats'&&!el.closest('.hc-modal-content'))return;
    const [cmd,arg,more]=el.dataset.hc.split(':'),c=selected(),m=c?.messages.find(x=>x.id===arg);
    switch(cmd){
      case 'chat':chooseChat(arg);break;
      case 'back':currentReply=currentEdit=null;H.back?H.back():(H.detail=null,redraw());break;
      case 'filter':filter=el.dataset.hc.slice(7);redraw();break;
      case 'clear':query='';redraw();document.getElementById('hc-search')?.focus();break;
      case 'new':newChat();break;
      case 'contact':{const existing=find(arg),p=contacts.find(x=>x.id===arg);if(!existing&&p){S().unshift({...p,messages:[],unread:0,editedAt:Date.now()});persist();}chooseChat(arg);break;}
      case 'create-contact':{const n=document.getElementById('hc-contact-search')?.value.trim();if(!n){H.toast(T('Введіть ім’я','Enter a name','Wpisz nazwę','Name eingeben','Saisissez un nom','Introduce un nombre'));break;}const newc=ensureChat('local-'+id(),n);chooseChat(newc.id);break;}
      case 'folder':modal(T('Новий простір','New space','Nowa przestrzeń','Neuer Bereich','Nouvel espace','Nuevo espacio'),`<input class="input" id="hc-folder-name" placeholder="${E(T('Назва простору','Space name','Nazwa przestrzeni','Bereichsname','Nom de l’espace','Nombre del espacio'))}"><div class="hc-folder-choices">${S().map(x=>`<label><input type="checkbox" value="${E(x.id)}"> ${E(name(x))}</label>`).join('')}</div><button class="primary-btn" data-hc="folder-save">${loc.save()}</button>`);break;
      case 'folder-save':{const n=document.getElementById('hc-folder-name')?.value.trim(),ids=[...document.querySelectorAll('.hc-folder-choices input:checked')].map(x=>x.value);if(!n)return;const f={id:id(),name:n,ids};H.state.chatFolders.push(f);filter='folder:'+f.id;persist();H.closeModal();redraw();break;}
      case 'digest':digest();break;
      case 'send':if(c)send(c);break;
      case 'quick':if(c){const q=quickSuggestions(c)[Number(arg)];if(q)setDraft(q,true);}break;
      case 'advanced':advancedSearch();break;
      case 'search-jump':chooseChat(arg);requestAnimationFrame(()=>{const e=document.getElementById('hc-m-'+more);e?.scrollIntoView({block:'center'});e?.classList.add('hc-highlight');});break;
      case 'schedule':scheduleModal(c);break;
      case 'scheduled-list':scheduleList();break;
      case 'schedule-save':{if(!c)break;const val=document.getElementById('hc-schedule-text')?.value.trim(),due=new Date(document.getElementById('hc-schedule-date')?.value||'').getTime();if(!val||!(due>Date.now())){H.toast(T('Введіть текст і майбутній час','Enter text and a future time','Wpisz tekst i przyszłą godzinę','Text und künftige Zeit eingeben','Saisissez le texte et une date future','Escribe texto y una hora futura'));break;}scheduled().push({id:id(),chatId:c.id,text:val,due});draft[c.id]='';persist();H.closeModal();redraw();H.toast(X.scheduled()+' ✓');break;}
      case 'schedule-cancel':H.state.chatSchedule=scheduled().filter(x=>x.id!==arg);persist();scheduleList();break;
      case 'media':mediaHub(c);break;
      case 'media-filter':mediaHub(c,arg);break;
      case 'sticker-picker':stickerPicker(false);break;
      case 'gif-picker':stickerPicker(true);break;
      case 'sticker-send':case 'gif-send':if(c&&stickers[Number(arg)]){H.closeModal();send(c,{kind:cmd==='gif-send'?'animation':'sticker',sticker:Number(arg),text:stickers[Number(arg)][1]});}break;
      case 'intel':if(H.intel?.open)H.intel.open('rewrite',draft[c.id]||'');break;
      case 'msgmenu':messageMenu(arg);break;
      case 'react':if(m){m.reaction=m.reaction===more?undefined:more;persist();H.closeModal();redraw();}break;
      case 'reply':if(m){currentReply=m.id;currentEdit=null;H.closeModal();redraw();document.getElementById('hc-input')?.focus();}break;
      case 'edit':if(m?.own){currentEdit=m.id;currentReply=null;draft[c.id]=text(m);H.closeModal();redraw();document.getElementById('hc-input')?.focus();}break;
      case 'cancel-context':if(currentEdit&&c)draft[c.id]='';currentReply=currentEdit=null;redraw();break;
      case 'copy':if(m){navigator.clipboard?.writeText(text(m)).then(()=>H.toast(T('Скопійовано','Copied','Skopiowano','Kopiert','Copié','Copiado'))).catch(()=>H.toast(text(m)));H.closeModal();}break;
      case 'delete':if(m){c.messages=c.messages.filter(x=>x.id!==m.id);persist();H.closeModal();redraw();H.toast(loc.del()+' ✓');}break;
      case 'thread':if(m)thread(c,m);break;
      case 'thread-send':{const p=c?.messages.find(x=>x.id===threadParent),s=document.getElementById('hc-thread-input')?.value.trim();if(p&&s){(p.thread||=[]).push({text:s,time:stamp()});persist();thread(c,p);redraw();}break;}
      case 'chatmenu':if(c)chatMenu(c);break;
      case 'info':if(c)info(c);break;
      case 'pin':case 'mute':case 'later':if(c){const k={pin:'pinned',mute:'muted',later:'later'}[cmd];c[k]=!c[k];persist();H.closeModal();redraw();}break;
      case 'find-msg':if(c)advancedSearch(c);break;
      case 'jump':H.closeModal();document.getElementById('hc-m-'+arg)?.scrollIntoView({behavior:'smooth',block:'center'});document.getElementById('hc-m-'+arg)?.classList.add('hc-highlight');break;
      case 'emoji':emoji();break;
      case 'emoji-add':if(c){draft[c.id]=(draft[c.id]||'')+arg;H.closeModal();redraw();document.getElementById('hc-input')?.focus();}break;
      case 'assist':if(c)assistant(c);break;
      case 'transform':transform(arg);break;
      case 'assist-use':if(c){draft[c.id]=document.getElementById('hc-assist-result')?.value||draft[c.id]||'';H.closeModal();redraw();document.getElementById('hc-input')?.focus();}break;
      case 'attach':document.getElementById('hc-file-input')?.click();break;
      case 'file':if(m){if(m.data?.startsWith('data:')){const a=document.createElement('a');a.href=m.data;a.download=m.filename||'attachment';a.click();}else H.toast(T('Зразок вкладення, без реального файлу','Sample attachment, no real file','Przykładowy załącznik','Beispielanhang','Pièce jointe fictive','Adjunto de ejemplo'));}break;
      case 'voice':if(c)beginVoice(c);break;
      case 'record-start':if(c)recordStartFn(c);break;
      case 'voice-sample':if(c){H.closeModal();send(c,{kind:'voice',duration:6,text:loc.voice(),transcript:D('Привіт! Це демонстраційне голосове повідомлення.','Hello! This is a sample voice message.','Cześć! To przykładowa wiadomość głosowa.','Hallo! Dies ist eine Demo-Sprachnachricht.','Bonjour ! Ceci est un exemple de message vocal.','¡Hola! Este es un mensaje de audio de muestra.')});}break;
      case 'transcript':if(m){m.showTranscript=!m.showTranscript;persist();redraw();}break;
      case 'speed':voiceSpeed=({1:1.25,1.25:1.5,1.5:2,2:1})[voiceSpeed]||1;Object.values(activeAudio).forEach(a=>a.playbackRate=voiceSpeed);redraw();break;
      case 'play':if(m){const existing=activeAudio[m.id];if(existing){existing.paused?existing.play():existing.pause();break;}if(m.data?.startsWith('data:audio/')){const a=new Audio(m.data);a.playbackRate=voiceSpeed;activeAudio[m.id]=a;a.play().catch(()=>H.toast(T('Не вдалося відтворити','Playback unavailable','Błąd odtwarzania','Wiedergabe nicht verfügbar','Lecture indisponible','Reproducción no disponible')));}else if('speechSynthesis' in window){window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(L(m.transcript||m.text));u.lang=({uk:'uk-UA',en:'en-US',pl:'pl-PL',de:'de-DE',fr:'fr-FR',es:'es-ES'})[H.state.lang]||'en-US';u.rate=voiceSpeed;window.speechSynthesis.speak(u);H.toast(T('Синтезований зразок (демо)','Synthetic sample (demo)','Synteza (demo)','Synthetisches Beispiel (Demo)','Exemple synthétique (démo)','Muestra sintética (demo)'));}else H.toast(T('Відтворення недоступно','Playback unavailable','Odtwarzanie niedostępne','Wiedergabe nicht verfügbar','Lecture indisponible','Reproducción no disponible'));}break;
      case 'vote':if(m?.kind==='poll'){m.userVote=m.userVote===Number(more)?undefined:Number(more);persist();redraw();}break;
      case 'call':if(c)call(c,arg);break;
      case 'close':H.closeModal();break;
    }
  }
  function cancelRecording(){
    if(recorder?.state==='recording'){recordCancelled=true;recorder.stop();}
    recordStream?.getTracks().forEach(t=>t.stop());recordStream=null;
  }
  if(typeof MutationObserver!=="undefined" && document.getElementById("modal"))new MutationObserver(()=>{if(recordStream&&(!document.getElementById('hc-record-label')||H.tab!=='chats'))cancelRecording();}).observe(document.getElementById('modal'),{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
  window.addEventListener('pagehide',cancelRecording);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelRecording();});
  document.addEventListener('click',actions);
  document.addEventListener('input',ev=>{
    const x=ev.target,c=selected();if(x.id==='hc-search'){query=x.value;document.getElementById('hc-results').innerHTML=resultHtml();const b=x.parentElement.querySelector('[data-hc="clear"]');if(b)b.hidden=!query;}
    if(x.id==='hc-input'&&c){draft[c.id]=x.value;autoGrow(x);}
    if(x.id==='hc-contact-search'){const q=x.value.toLowerCase();document.querySelectorAll('.hc-contact').forEach(el=>el.hidden=!el.dataset.name.includes(q));}
    if(x.id==='hc-find-message')searchResults();
  });
  document.addEventListener('keydown',ev=>{if(ev.target.id==='hc-input'&&ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing){ev.preventDefault();const c=selected();if(c)send(c);}});
  document.addEventListener('change',ev=>{if(ev.target.id?.startsWith('hc-advanced-'))searchResults();if(ev.target.id==='hc-file-input'){const c=selected();if(c)fileData(ev.target.files?.[0],c);}});
  if(!Array.isArray(H.state.chatSchedule))H.state.chatSchedule=[];
  const scheduled=()=>H.state.chatSchedule;
  const seedIds=new Set(initial.flatMap(c=>c.messages.map(m=>m.id)));
  for(const c of S())for(const m of c.messages)if(seedIds.has(m.id)&&!m.at){const d=new Date();const [h,n]=String(m.time||'12:00').split(':').map(Number);d.setHours(h||12,n||0,0,0);m.at=d.getTime();}
  const dkey=ms=>{if(!ms)return '';const d=new Date(ms);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
  const fullDate=ms=>new Date(ms).toLocaleString(H.state.lang,{dateStyle:'medium',timeStyle:'short'});
  const localDate=ms=>{const d=new Date(ms);return dkey(ms)+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
  const msgDate=m=>m.at?fullDate(m.at):T('Дата невідома','Date unknown','Data nieznana','Datum unbekannt','Date inconnue','Fecha desconocida');
  const context=()=>{const c=selected();return c?{id:c.id,name:name(c),kind:c.kind,history:c.messages.map(m=>({role:m.own?'user':'contact',text:text(m),time:m.time,at:m.at,sender:m.sender||null,kind:m.kind||'text'})),draft:draft[c.id]||''}:null;};
  const setDraft=(value,focus=true)=>{const c=selected();if(!c)return;draft[c.id]=String(value??'');redraw();if(focus)document.getElementById('hc-input')?.focus();};
  const X={
    search:()=>T('Розширений пошук','Advanced search','Wyszukiwanie zaawansowane','Erweiterte Suche','Recherche avancée','Búsqueda avanzada'),
    schedule:()=>T('Запланувати','Schedule','Zaplanuj','Planen','Programmer','Programar'),
    scheduled:()=>T('Заплановані','Scheduled','Zaplanowane','Geplant','Programmés','Programados'),
    media:()=>T('Спільні медіа','Shared media','Wspólne media','Geteilte Medien','Médias partagés','Multimedia'),
    photo:()=>T('Фото','Photos','Zdjęcia','Fotos','Photos','Fotos'),
    file:()=>T('Файли','Files','Pliki','Dateien','Fichiers','Archivos'),
    links:()=>T('Посилання','Links','Linki','Links','Liens','Enlaces'),
    voice:()=>T('Голосові','Voice','Głosowe','Audio','Vocaux','Audios'),
    sticker:()=>T('Стікери','Stickers','Naklejki','Sticker','Autocollants','Pegatinas'),
    animation:()=>T('Анімації','Animations','Animacje','Animationen','Animations','Animaciones'),
    date:()=>T('Дата й час','Date and time','Data i czas','Datum und Uhrzeit','Date et heure','Fecha y hora'),
    local:()=>T('Лише локальне демо: повідомлення з’явиться, поки застосунок відкритий або при наступному запуску.','Local demo only: messages appear while open or at the next launch.','Tylko lokalne demo: wiadomość pojawi się w otwartej aplikacji lub po uruchomieniu.','Nur lokale Demo: Nachrichten erscheinen beim Öffnen oder beim nächsten Start.','Démo locale : les messages apparaissent dans l’application ouverte ou au prochain lancement.','Demo local: los mensajes aparecen mientras está abierta o al próximo inicio.')
  };
  const stickers=[
    ['💛',D('Тепло','Warmth','Ciepło','Wärme','Chaleur','Calor'),'gold'],
    ['☕',D('Кава','Coffee','Kawa','Kaffee','Café','Café'),'coffee'],
    ['🫶',D('Обійми','Hugs','Uściski','Umarmung','Câlin','Abrazo'),'mint'],
    ['🎉',D('Ура!','Yay!','Hurra!','Juhu!','Hourra !','¡Hurra!'),'purple'],
    ['🐈',D('Киця','Kitty','Kotek','Katze','Chat','Gatito'),'peach'],
    ['🌙',D('Добраніч','Good night','Dobranoc','Gute Nacht','Bonne nuit','Buenas noches'),'night'],
    ['🌻',D('Сонце','Sunshine','Słońce','Sonne','Soleil','Sol'),'gold'],
    ['🚀',D('Уперед','Let’s go','Naprzód','Los geht’s','On y va','Vamos'),'purple']
  ];
  const stickerArt=(n,motion=false)=>{const [e,l,color]=stickers[Number(n)]||stickers[0];return `<span class="hc-sticker hc-sticker-${color} ${motion?'animated':''}"><i>${e}</i><small>${E(L(l))}</small></span>`};
  const links=m=>(text(m).match(/https?:\/\/[^\s<>"']+/g)||[]).map(x=>x.replace(/[),.!?]+$/,'')).filter(x=>{try{return ['http:','https:'].includes(new URL(x).protocol)}catch{return false}});
  const kind=m=>m.kind==='photo'?'photo':m.kind==='file'?'file':m.kind==='voice'?'voice':m.kind==='sticker'||m.kind==='animation'?'sticker':links(m).length?'links':'text';
  function scheduleModal(c){if(!c)return;const now=Date.now();modal(X.schedule(),`<p class="hc-inline-note">◷ ${X.local()}</p><label class="form-field">${loc.type()}<textarea id="hc-schedule-text" class="input" rows="3" maxlength="4000">${E(draft[c.id]||'')}</textarea></label><label class="form-field">${X.date()}<input id="hc-schedule-date" type="datetime-local" min="${localDate(now)}" value="${localDate(now+300000)}"></label><button class="primary-btn" data-hc="schedule-save">${X.schedule()}</button><button class="secondary-btn" data-hc="scheduled-list">${X.scheduled()}</button>`);}
  function scheduleList(){const items=scheduled().slice().sort((a,b)=>a.due-b.due);modal(X.scheduled(),`<p class="hc-inline-note">${X.local()}</p>${items.map(x=>`<div class="hc-scheduled-row"><b>${E(name(find(x.chatId)||{name:'Homin'}))}</b><small>${E(fullDate(x.due))}</small><p>${E(x.text)}</p><button class="secondary-btn" data-hc="schedule-cancel:${E(x.id)}">${loc.cancel()}</button></div>`).join('')||`<p class="muted">${T('Немає запланованих повідомлень','No scheduled messages','Brak zaplanowanych wiadomości','Keine geplanten Nachrichten','Aucun message programmé','Sin mensajes programados')}</p>`}`);}
  function processScheduled(at=Date.now()){const due=scheduled().filter(x=>x.due<=at);if(!due.length)return 0;H.state.chatSchedule=scheduled().filter(x=>x.due>at);for(const item of due){const c=find(item.chatId);if(!c||c.messages.some(m=>m.id===item.id))continue;c.messages.push({id:item.id,own:true,text:item.text,time:stamp(),at,status:'delivered',scheduled:true});c.editedAt=at;}persist();if(H.tab==='chats')redraw();return due.length;}
  function searchResults(){const inp=document.getElementById('hc-find-message'),el=document.getElementById('hc-found-messages');if(!inp||!el)return;const q=inp.value.toLocaleLowerCase().trim(),ct=document.getElementById('hc-advanced-person')?.value||'all',k=document.getElementById('hc-advanced-type')?.value||'all',date=document.getElementById('hc-advanced-date')?.value||'',from=document.getElementById('hc-advanced-sender')?.value||'all';const hits=S().filter(c=>(ct==='all'||c.id===ct)&&(!searchScope||c.id===searchScope)).flatMap(c=>c.messages.filter(m=>(k==='all'||kind(m)===k)&&(!date||dkey(m.at)===date)&&(from==='all'||(from==='own'?m.own:!m.own))&&(!q||[text(m),m.filename||'',m.sender||'',m.transcript?L(m.transcript):''].some(v=>v.toLocaleLowerCase().includes(q)))).map(m=>({c,m}))).sort((a,b)=>(b.m.at||0)-(a.m.at||0)).slice(0,120);el.innerHTML=`<p class="muted">${hits.length} ${T('результатів','results','wyników','Ergebnisse','résultats','resultados')}</p>`+hits.map(({c,m})=>`<button class="hc-found" data-hc="search-jump:${E(c.id)}:${E(m.id)}"><b>${E(name(c))} · ${E(m.sender||(m.own?T('Ви','You','Ty','Du','Vous','Tú'):name(c)))}</b><span>${E(text(m).slice(0,170)||m.filename||'…')}</span><small>${E(msgDate(m))}</small></button>`).join('');}
  function advancedSearch(c=null){searchScope=c?.id||null;const types=[['all',loc.all()],['text',T('Текст','Text','Tekst','Text','Texte','Texto')],['photo',X.photo()],['file',X.file()],['links',X.links()],['voice',X.voice()],['sticker',X.sticker()]];modal(X.search(),`<input class="input" id="hc-find-message" placeholder="${E(loc.search())}"><div class="hc-advanced-grid"><label class="form-field">${loc.chats()}<select id="hc-advanced-person" ${c?'disabled':''}><option value="all">${loc.all()}</option>${S().map(x=>`<option value="${E(x.id)}" ${x.id===c?.id?'selected':''}>${E(name(x))}</option>`).join('')}</select></label><label class="form-field">${T('Тип','Type','Typ','Typ','Type','Tipo')}<select id="hc-advanced-type">${types.map(([v,l])=>`<option value="${v}">${E(l)}</option>`).join('')}</select></label><label class="form-field">${T('Автор','Sender','Nadawca','Absender','Auteur','Remitente')}<select id="hc-advanced-sender"><option value="all">${loc.all()}</option><option value="own">${T('Ви','You','Ty','Du','Vous','Tú')}</option><option value="other">${T('Контакти','Contacts','Kontakty','Kontakte','Contacts','Contactos')}</option></select></label><label class="form-field">${X.date()}<input id="hc-advanced-date" type="date"></label></div><div id="hc-found-messages"></div>`);searchResults();}
  function stickerPicker(animated=false){modal(animated?X.animation():X.sticker(),`<p class="muted">${T('Локальний набір Homin','Homin local pack','Lokalny pakiet Homin','Lokales Homin-Paket','Pack local Homin','Paquete Homin local')}</p><div class="hc-sticker-tabs"><button class="hc-filter ${animated?'':'active'}" data-hc="sticker-picker">${X.sticker()}</button><button class="hc-filter ${animated?'active':''}" data-hc="gif-picker">${X.animation()}</button></div><div class="hc-sticker-grid">${stickers.map((a,i)=>`<button aria-label="${E(L(a[1]))}" data-hc="${animated?'gif-send':'sticker-send'}:${i}">${stickerArt(i,animated)}</button>`).join('')}</div>`);}
  function mediaHub(c=selected(),filter='all'){if(typeof c==='string')c=find(c);const chats=c?[c]:S(),objs=chats.flatMap(c=>c.messages.filter(m=>kind(m)!=='text'&&(filter==='all'||kind(m)===filter)).map(m=>({c,m})));const tabs=[['all',loc.all()],['photo',X.photo()],['file',X.file()],['links',X.links()],['voice',X.voice()],['sticker',X.sticker()]];modal(X.media(),`<p class="muted">${E(c?name(c):loc.chats())} · ${objs.length}</p><div class="hc-filters">${tabs.map(([k,l])=>`<button class="hc-filter ${filter===k?'active':''}" data-hc="media-filter:${k}">${E(l)}</button>`).join('')}</div><div class="hc-media-grid">${objs.map(({c,m})=>kind(m)==='photo'?`<button class="hc-media-tile" data-hc="search-jump:${E(c.id)}:${E(m.id)}">${msgBody(m)}<small>${E(name(c))}</small></button>`:kind(m)==='sticker'?`<button class="hc-media-tile" data-hc="search-jump:${E(c.id)}:${E(m.id)}">${stickerArt(m.sticker,m.kind==='animation')}<small>${E(name(c))}</small></button>`:kind(m)==='links'?links(m).map(u=>`<a class="hc-media-row" href="${E(u)}" target="_blank" rel="noopener noreferrer">${I('link')}<b>${E(new URL(u).hostname)}</b><small>${E(u)}</small></a>`).join(''):`<button class="hc-media-row" data-hc="search-jump:${E(c.id)}:${E(m.id)}">${I(kind(m)==='file'?'file':'mic')}<b>${E(m.filename||text(m))}</b><small>${E(name(c))} · ${E(msgDate(m))}</small></button>`).join('')||`<p class="muted">${T('Поки що порожньо','Nothing here yet','Na razie pusto','Noch leer','Encore vide','Todavía vacío')}</p>`}</div>`);}
  function gestureCancel(){if(!gesture)return;clearTimeout(gesture.timer);gesture.target?.classList.remove('hc-swipe-active');if(gesture.target?.style)gesture.target.style.transform='';gesture=null;}
  document.addEventListener('pointerdown',ev=>{if(H.tab!=='chats'||ev.pointerType==='mouse'&&ev.button!==0)return;const b=ev.target.closest('.hc-bubble');if(!b||ev.target.closest('button,a,input,textarea'))return;gestureCancel();const g={pointer:ev.pointerId,x:ev.clientX,y:ev.clientY,target:b,mid:b.dataset.mid,kind:null};gesture=g;g.timer=setTimeout(()=>{if(gesture===g&&!g.kind){g.kind='hold';suppressUntil=Date.now()+350;messageMenu(g.mid);if(navigator.vibrate)navigator.vibrate(10);gestureCancel();}},520);},{passive:true});
  document.addEventListener('pointermove',ev=>{const g=gesture;if(!g||g.pointer!==ev.pointerId)return;const dx=ev.clientX-g.x,dy=ev.clientY-g.y;if(!g.kind&&Math.max(Math.abs(dx),Math.abs(dy))>8){clearTimeout(g.timer);if(Math.abs(dy)>Math.abs(dx)*1.1){gestureCancel();return;}if(Math.abs(dx)>Math.abs(dy)*1.25)g.kind='swipe';}if(g.kind==='swipe'){if(Math.abs(dy)>Math.abs(dx)*1.1){gestureCancel();return;}g.target.classList.add('hc-swipe-active');g.target.style.transform='translateX('+Math.max(-74,Math.min(74,dx))+'px)';if(ev.cancelable)ev.preventDefault();}},{passive:false});
  document.addEventListener('pointerup',ev=>{const g=gesture;if(!g||g.pointer!==ev.pointerId)return;const dx=ev.clientX-g.x,dy=ev.clientY-g.y,reply=g.kind==='swipe'&&Math.abs(dx)>=55&&Math.abs(dx)>Math.abs(dy)*1.2;gestureCancel();if(reply){suppressUntil=Date.now()+350;currentReply=g.mid;currentEdit=null;if(navigator.vibrate)navigator.vibrate(10);redraw();document.getElementById('hc-input')?.focus();}},{passive:true});
  document.addEventListener('pointercancel',gestureCancel,{passive:true});
  document.addEventListener('contextmenu',ev=>{const b=ev.target.closest('.hc-bubble');if(b&&H.tab==='chats'&&!ev.target.closest('a,button')){ev.preventDefault();gestureCancel();messageMenu(b.dataset.mid);}});
  H.chats={render,ensureChat,find,all:S,loc,open:chooseChat,context,setDraft,selected,processScheduled,advancedSearch,mediaHub,showMedia:mediaHub,mediaCenter:mediaHub};
  if(typeof window.setInterval==='function'){window.setInterval(()=>processScheduled(),10000);window.addEventListener('focus',()=>processScheduled());}
  document.addEventListener('DOMContentLoaded',()=>processScheduled());

})();
