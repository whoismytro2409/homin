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
  const typing=new Set(), draft={}, activeAudio={};
  const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
  const stamp=()=>new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:false});
  const find=c=>S().find(x=>x.id===c);
  const selected=()=>find(H.detail);
  const name=c=>H.state.lang==='uk'?c.name:(c.nameInt||c.name);
  const text=m=>L(m.text);
  const persist=()=>H.save();
  const redraw=()=>H.render();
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
    return `<header class="pane-header hc-list-header"><div class="hc-title-row"><div><p class="hc-eyebrow">HOMIN · ${T('ПОВІДОМЛЕННЯ','MESSAGES','WIADOMOŚCI','NACHRICHTEN','MESSAGES','MENSAJES')}</p><h2 class="pane-title">${loc.chats()}</h2></div><div class="hc-header-actions">${iconBtn('sparkles',T('Розумний огляд','Smart digest','Podsumowanie','Übersicht','Résumé','Resumen'),'digest')}${iconBtn('edit',loc.newChat(),'new','hc-new')}</div></div><label class="hc-search">${I('search')}<input id="hc-search" autocomplete="off" placeholder="${E(loc.search())}" value="${E(query)}"><button data-hc="clear" title="${E(loc.clear())}" ${query?'':'hidden'}>×</button></label><div class="hc-filters">${filters.map(k=>`<button class="hc-filter ${k===filter?'active':''}" data-hc="filter:${E(k)}">${E(tabLabel(k))}</button>`).join('')}<button class="hc-filter hc-folder" data-hc="folder" aria-label="${E(T('Створити простір','Create space','Utwórz przestrzeń','Bereich erstellen','Créer un espace','Crear espacio'))}">＋</button></div></header><div class="hc-list-body" id="hc-results">${resultHtml()}</div>`;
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
    if(m.kind==='poll'){const total=m.votes.reduce((a,b)=>a+b,0)+(m.userVote!==undefined?1:0);return `<b class="hc-poll-title">${E(text(m))}</b><span class="hc-media-caption">${T('Анонімне опитування','Anonymous poll','Ankieta anonimowa','Anonyme Umfrage','Sondage anonyme','Encuesta anónima')}</span>${m.options.map((o,i)=>{const cnt=m.votes[i]+(m.userVote===i?1:0);return `<button class="hc-poll-opt ${m.userVote===i?'voted':''}" data-hc="vote:${m.id}:${i}"><i style="width:${total?cnt/total*100:0}%"></i><span>${m.userVote===i?'✓ ':''}${E(L(o))}</span><strong>${total?Math.round(cnt/total*100):0}%</strong></button>`}).join('')}<small>${total} ${T('голосів','votes','głosów','Stimmen','votes','votos')}</small>`;}
    if(m.kind==='voice')return `<div class="hc-voice"><button class="hc-play" data-hc="play:${E(m.id)}" aria-label="${T('Відтворити','Play','Odtwórz','Abspielen','Écouter','Reproducir')}">▶</button><div class="hc-wave">${waves()}</div><button class="hc-speed" data-hc="speed:${E(m.id)}">${voiceSpeed}×</button></div><div class="hc-voice-footer"><span>0:${String(m.duration||8).padStart(2,'0')}</span><button data-hc="transcript:${E(m.id)}">${T('Транскрипція','Transcript','Transkrypcja','Transkript','Transcription','Transcripción')}</button></div>${m.showTranscript?`<p class="hc-transcript">${E(m.transcript?L(m.transcript):T('Запис на вашому пристрої. Автоматична транскрипція недоступна.','Recording on your device. Automatic transcription unavailable.','Nagranie lokalne. Transkrypcja niedostępna.','Lokale Aufnahme. Transkription nicht verfügbar.','Enregistrement local. Transcription indisponible.','Grabación local. Transcripción no disponible.'))}</p>`:''}`;
    if(m.kind==='photo')return `<div class="hc-photo">${m.data?.startsWith('data:image/')?`<img alt="${E(text(m))}" src="${E(m.data)}">`:['scene-cafe.webp','scene-lviv.webp','scene-mountains.webp','scene-tram.webp'].includes(m.asset)?`<img alt="${E(text(m))}" src="${E(m.asset)}">`:photoSvg}</div>${text(m)?`<div class="hc-message-text">${E(text(m))}</div>`:''}`;
    if(m.kind==='file')return `<button class="hc-file" data-hc="file:${E(m.id)}"><span class="hc-file-icon">▤</span><span><b>${E(m.filename)}</b><small>${Math.round((m.size||0)/1024)} KB · ${m.data?T('Локальний файл','Local file','Plik lokalny','Lokale Datei','Fichier local','Archivo local'):T('Демо-файл','Demo file','Plik demo','Demo-Datei','Fichier fictif','Archivo ficticio')}</small></span><span>↓</span></button>`;
    return `<span class="hc-message-text">${E(text(m)).replace(/\n/g,'<br>')}</span>`;
  }
  function message(m,c){
    const ref=m.replyTo&&c.messages.find(x=>x.id===m.replyTo);
    return `<article class="hc-message ${m.own?'own':'incoming'}" id="hc-m-${E(m.id)}"><div class="hc-message-top">${!m.own&&m.sender?`<span class="hc-sender">${E(m.sender)}</span>`:''}<div class="hc-bubble" data-mid="${E(m.id)}">${ref?`<div class="hc-quote"><b>${ref.own?T('Ви','You','Ty','Du','Vous','Tú'):E(ref.sender||name(c))}</b><small>${E(text(ref).slice(0,130))}</small></div>`:''}${msgBody(m)}<div class="hc-time">${m.edited?T('ред.','edited','edyt.','bearb.','modifié','editado')+' · ':''}${E(m.time)} ${m.own?'<span class="'+(m.status==='read'?'read':'')+'">'+(m.status==='read'?'✓✓':'✓')+'</span>':''}</div></div><button class="hc-msg-menu" data-hc="msgmenu:${E(m.id)}" aria-label="${loc.more()}">⋯</button></div>${m.reaction?`<button class="hc-reaction" data-hc="msgmenu:${E(m.id)}">${E(m.reaction)} <span>1</span></button>`:''}${m.thread?.length?`<button class="hc-thread-link" data-hc="thread:${E(m.id)}">↳ ${m.thread.length} ${T('відповідей у гілці','thread replies','odpowiedzi','Antworten','réponses','respuestas')}</button>`:''}</article>`;
  }
  function detailHtml(c){
    if(!c)return `<div class="hc-welcome"><div class="hc-welcome-badge">H</div><h2>${T('Говори по-людськи.','Stay close. Stay clear.','Bądź blisko.','Bleib verbunden.','Restez proches.','Mantente cerca.')}</h2><p>${T('Менше шуму. Більше сенсу. Оберіть розмову, щоб почати.','Less noise. More meaning. Choose a conversation to begin.','Mniej hałasu. Więcej sensu. Wybierz rozmowę.','Weniger Lärm. Mehr Sinn. Wähle ein Gespräch.','Moins de bruit. Plus de sens. Choisissez une discussion.','Menos ruido. Más sentido. Elige una conversación.')}</p><button class="primary-btn" data-hc="new">＋ ${loc.newChat()}</button></div>`;
    const card=currentEdit?c.messages.find(m=>m.id===currentEdit):currentReply?c.messages.find(m=>m.id===currentReply):null;
    return `<section class="hc-conversation"><header class="hc-convo-header"><div class="hc-convo-person">${iconBtn('chevron-left',T('Назад','Back','Wstecz','Zurück','Retour','Volver'),'back','hc-back')}<button class="hc-convo-profile" data-hc="info">${H.avatar(name(c),c.color,{online:!!c.online})}<span><strong>${E(name(c))}</strong><small class="${typing.has(c.id)||c.online?'online':''}">${typing.has(c.id)?T('друкує…','typing…','pisze…','schreibt…','écrit…','escribiendo…'):c.kind!=='person'?T('6 учасників · приватна група','6 members · private group','6 osób · grupa prywatna','6 Mitglieder · privat','6 membres · privé','6 miembros · privado'):c.online?L(c.onlineText||D('у мережі','online','online','online','en ligne','en línea')):loc.offline()}</small></span></button></div><div class="hc-convo-actions">${iconBtn('phone',T('Аудіодзвінок','Audio call','Rozmowa audio','Sprachanruf','Appel audio','Llamada de audio'),'call:audio')}${iconBtn('video',T('Відеодзвінок','Video call','Rozmowa wideo','Videoanruf','Appel vidéo','Videollamada'),'call:video')}${iconBtn('more-horizontal',loc.more(),'chatmenu')}</div></header><div class="hc-log" id="hc-log"><div class="hc-day"><span>${loc.today()}</span></div><div class="hc-notice">⌑ ${T('Демо-розмова · повідомлення залишаються на цьому пристрої','Demo conversation · messages stay on this device','Rozmowa demo · wiadomości pozostają na urządzeniu','Demo-Gespräch · Nachrichten bleiben auf diesem Gerät','Discussion de démonstration · messages locaux','Conversación demo · mensajes locales')}</div>${c.messages.map(m=>message(m,c)).join('')}${typing.has(c.id)?'<div class="hc-typing"><i></i><i></i><i></i></div>':''}</div><div class="hc-composer-wrap">${card?`<div class="hc-compose-context"><span><b>${currentEdit?loc.edit():loc.reply()}</b><small>${E(text(card).slice(0,100))}</small></span><button data-hc="cancel-context" aria-label="${loc.cancel()}">×</button></div>`:''}${c.later?`<div class="hc-later-info">◷ ${loc.later()} <button data-hc="later">${T('Готово','Done','Gotowe','Fertig','Terminé','Listo')}</button></div>`:''}<div class="hc-composer">${iconBtn('plus',T('Додати файл','Attach file','Dodaj plik','Datei anhängen','Joindre un fichier','Adjuntar archivo'),'attach')}<div class="hc-textbox"><textarea id="hc-input" rows="1" autocomplete="off" placeholder="${E(loc.type())}">${E(draft[c.id]||'')}</textarea>${iconBtn('smile','Emoji','emoji')}${iconBtn('sparkles','Assist','assist')}</div>${iconBtn('mic',T('Записати голосове','Record voice','Nagraj głos','Sprachaufnahme','Enregistrer','Grabar voz'),'voice','hc-voice-btn')}<button class="hc-send" data-hc="send" aria-label="${loc.send()}">${I('send')}</button></div><input id="hc-file-input" type="file" accept="image/png,image/jpeg,image/webp,application/pdf,text/plain,application/zip,audio/*" hidden><p class="hc-composer-bottom">${T('Пробіл для ідей. Enter — надіслати.','A space for ideas. Enter to send.','Miejsce na pomysły. Enter — wyślij.','Platz für Ideen. Enter zum Senden.','Un espace pour les idées. Entrée pour envoyer.','Un espacio para ideas. Intro para enviar.')}</p></div></section>`;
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
    modal(name(c),`<div class="hc-contact-hero">${H.avatar(name(c),c.color,{online:!!c.online})}<h3>${E(name(c))}</h3><p class="muted">${c.kind==='person'?'@'+E((c.nameInt||c.name).toLowerCase().replace(/\s+/g,'.')):T('Приватна група','Private group','Grupa prywatna','Private Gruppe','Groupe privé','Grupo privado')}</p></div><div class="hc-info-grid"><span><b>${c.messages.length}</b>${T('повідомлень','messages','wiadomości','Nachrichten','messages','mensajes')}</span><span><b>${c.messages.filter(m=>m.kind==='file'||m.kind==='photo').length}</b>${T('файлів','files','pliki','Dateien','fichiers','archivos')}</span><span><b>${c.messages.filter(m=>m.kind==='voice').length}</b>${T('голосових','voice notes','głosowe','Sprachnachrichten','messages vocaux','audios')}</span></div><p class="hc-inline-note">⌑ ${loc.demo()}</p>${action(c.pinned?loc.unpin():loc.pin(),'pin')}${action(c.muted?loc.unmute():loc.mute(),'mute')}`);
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
  function scheduleReply(c,m){
    if(c.kind==='work'||c.kind==='group'||typing.has(c.id))return;
    typing.add(c.id);redraw();
    const response=replyPool.find(r=>r.match.test(text(m)))?.text||D('Зрозуміло, дякую! Напишу тобі, щойно матиму хвилинку.','Got it, thanks! I’ll message you when I have a minute.','Jasne, dzięki! Napiszę, gdy będę mieć chwilę.','Verstanden, danke! Ich melde mich, sobald ich Zeit habe.','Compris, merci ! Je t’écris dès que j’ai un moment.','Entendido, ¡gracias! Te escribo en cuanto pueda.');
    setTimeout(()=>{
      typing.delete(c.id);if(!find(c.id))return;
      m.status='read';c.messages.push({id:id(),text:response,time:stamp(),demo:true});c.editedAt=Date.now();if(H.tab!=='chats'||H.detail!==c.id)c.unread=(c.unread||0)+1;persist();if(H.tab==='chats')redraw();else H.toast(name(c)+': '+L(response));
    },1800+Math.min(1500,text(m).length*15));
  }
  function send(c,extra){
    const inp=document.getElementById('hc-input'),val=(inp?.value??draft[c.id]??'').trim();
    if(extra?.data&&JSON.stringify(H.state).length+extra.data.length>2100000){H.toast(T('Сховище демо заповнено. Видаліть старі вкладення.','Demo storage full. Delete older attachments.','Pamięć demo pełna. Usuń stare załączniki.','Demo-Speicher voll. Alte Anhänge löschen.','Stockage démo plein. Supprimez les anciens fichiers.','Almacenamiento demo lleno. Borra archivos antiguos.'));return;}
    if(currentEdit&&val&&!extra){const m=c.messages.find(x=>x.id===currentEdit);if(m){m.text=val;m.edited=true;}currentEdit=null;draft[c.id]='';persist();redraw();return;}
    if(!val&&!extra)return;
    const m={id:id(),own:true,text:extra?extra.text||'':val,time:stamp(),status:'sent',replyTo:currentReply||undefined,...extra};
    c.messages.push(m);c.editedAt=Date.now();draft[c.id]='';currentReply=currentEdit=null;persist();redraw();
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
    const el=ev.target.closest('[data-hc]');if(!el)return;if(H.tab!=='chats'&&!el.closest('.hc-modal-content'))return;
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
      case 'find-msg':if(c){modal(T('Пошук повідомлень','Find messages','Szukaj wiadomości','Nachrichten suchen','Chercher messages','Buscar mensajes'),`<input class="input" id="hc-find-message" placeholder="${E(loc.search())}"><div id="hc-found-messages">${c.messages.map(x=>`<button class="hc-found" data-hc="jump:${E(x.id)}" data-content="${E(text(x).toLowerCase())}">${E(text(x).slice(0,180))}<small>${E(x.time)}</small></button>`).join('')}</div>`);}break;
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
    if(x.id==='hc-find-message'){const q=x.value.toLowerCase();document.querySelectorAll('.hc-found').forEach(el=>el.hidden=!el.dataset.content.includes(q));}
  });
  document.addEventListener('keydown',ev=>{if(ev.target.id==='hc-input'&&ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing){ev.preventDefault();const c=selected();if(c)send(c);}});
  document.addEventListener('change',ev=>{if(ev.target.id==='hc-file-input'){const c=selected();if(c)fileData(ev.target.files?.[0],c);}});
  H.chats={render,ensureChat,find,all:S,loc,open:chooseChat};
})();
