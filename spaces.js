(() => {
'use strict';
const H=window.H, t=(...v)=>H.t(...v), e=v=>H.esc(String(v??'')), ico=n=>H.icon(n);
const L=v=>Array.isArray(v)?t(...v):String(v??'');
const id=()=>Math.random().toString(36).slice(2)+Date.now().toString(36);
const today=()=>new Date().toISOString().slice(0,10);
const time=()=>new Intl.DateTimeFormat(H.state.lang||'uk',{hour:'2-digit',minute:'2-digit'}).format(new Date());
const datefmt=v=> {if(!v)return '';try{return new Intl.DateTimeFormat(H.state.lang||'uk',{day:'numeric',month:'long'}).format(new Date(v+'T12:00:00'));}catch{return v;}};
const escL=v=>e(L(v)), get=id=>document.getElementById(id);
const txt={
 circles:['Кола','Circles','Kręgi','Kreise','Cercles','Círculos'],
 updates:['Оновлення','Updates','Aktualności','Updates','Actualités','Novedades'],
 all:['Усі','All','Wszystkie','Alle','Tout','Todos'],
 new:['Створити','Create','Utwórz','Erstellen','Créer','Crear'],
 search:['Пошук','Search','Szukaj','Suchen','Rechercher','Buscar'],
 chat:['Чат','Chat','Czat','Chat','Discussion','Chat'],
 files:['Файли','Files','Pliki','Dateien','Fichiers','Archivos'],
 events:['Події','Events','Wydarzenia','Termine','Événements','Eventos'],
 tasks:['Завдання','Tasks','Zadania','Aufgaben','Tâches','Tareas'],
 polls:['Опитування','Polls','Ankiety','Umfragen','Sondages','Encuestas'],
 album:['Альбом','Album','Album','Album','Album','Álbum'],
 send:['Надіслати','Send','Wyślij','Senden','Envoyer','Enviar'],
 cancel:['Скасувати','Cancel','Anuluj','Abbrechen','Annuler','Cancelar'],
 title:['Назва','Title','Tytuł','Titel','Titre','Título'],
 add:['Додати','Add','Dodaj','Hinzufügen','Ajouter','Añadir'],
 save:['Зберегти','Save','Zapisz','Speichern','Enregistrer','Guardar'],
 members:['учасників','members','członków','Mitglieder','membres','miembros'],
 private:['Приватне коло','Private circle','Prywatny krąg','Privater Kreis','Cercle privé','Círculo privado'],
 pinned:['Закріплене','Pinned','Przypięte','Angeheftet','Épinglé','Fijado'],
 pin:['Закріпити','Pin','Przypnij','Anheften','Épingler','Fijar'],
 unpin:['Відкріпити','Unpin','Odepnij','Lösen','Désépingler','Desfijar'],
 close:['Закрити','Close','Zamknij','Schließen','Fermer','Cerrar'],
 empty:['Поки що тут тихо','Quiet here for now','Na razie tu cicho','Hier ist es noch ruhig','Tout est calme ici','Por ahora está tranquilo'],
 emptySearch:['Нічого не знайдено','No results','Brak wyników','Keine Ergebnisse','Aucun résultat','Sin resultados'],
 more:['Більше','More','Więcej','Mehr','Plus','Más'],
 desc:['Опис','Description','Opis','Beschreibung','Description','Descripción'],
 newCircle:['Нове коло','New circle','Nowy krąg','Neuer Kreis','Nouveau cercle','Nuevo círculo'],
 select:['Оберіть коло, щоб почати','Select a circle to get started','Wybierz krąg, aby rozpocząć','Wähle einen Kreis aus','Choisissez un cercle','Elige un círculo'],
 draft:['Чернетка','Draft','Szkic','Entwurf','Brouillon','Borrador'],
 post:['Публікація','Post','Post','Beitrag','Publication','Publicación'],
 publish:['Опублікувати','Publish','Publikuj','Veröffentlichen','Publier','Publicar'],
 following:['Підписки','Following','Obserwowane','Abonniert','Abonnements','Siguiendo'],
 discover:['Відкрити','Discover','Odkrywaj','Entdecken','Découvrir','Descubrir'],
 bookmark:['Збережене','Saved','Zapisane','Gespeichert','Enregistré','Guardado'],
 places:['Місця','Places','Miejsca','Orte','Lieux','Lugares'],
 subscribe:['Підписатися','Follow','Obserwuj','Abonnieren','Suivre','Seguir'],
 followingBtn:['Ви підписані','Following','Obserwujesz','Abonniert','Abonné','Siguiendo'],
 creator:['Студія автора','Creator studio','Studio twórcy','Creator-Studio','Studio créateur','Estudio creador'],
 community:['Спільнота','Community','Społeczność','Community','Communauté','Comunidad'],
 local:['Місцеве','Local','Lokalne','Lokal','Local','Local'],
 travel:['Подорожі','Travel','Podróże','Reisen','Voyages','Viajes'],
 culture:['Культура','Culture','Kultura','Kultur','Culture','Cultura'],
 technology:['Технології','Technology','Technologia','Technologie','Technologie','Tecnología'],
 arts:['Мистецтво','Arts','Sztuka','Kunst','Arts','Arte'],
 votes:['голосів','votes','głosów','Stimmen','votes','votos'],
 like:['Подобається','Like','Lubię','Gefällt mir',"J’aime",'Me gusta'],
 comments:['Коментарі','Comments','Komentarze','Kommentare','Commentaires','Comentarios'],
 reply:['Відповісти','Reply','Odpowiedz','Antworten','Répondre','Responder'],
 date:['Дата','Date','Data','Datum','Date','Fecha'],
 people:['Люди','People','Osoby','Menschen','Personnes','Personas'],
 demo:['Демонстрація · тільки на цьому пристрої','Demo · on this device only','Demo · tylko na tym urządzeniu','Demo · nur auf diesem Gerät','Démo · sur cet appareil uniquement','Demo · solo en este dispositivo']
};
Object.assign(txt,{
 rooms:['Голосові кімнати','Voice rooms','Pokoje głosowe','Sprachräume','Salons vocaux','Salas de voz'],
 story:['Історія','Story','Relacja','Story','Story','Historia'],
 myStory:['Моя історія','My story','Moja relacja','Meine Story','Ma story','Mi historia'],
 newStory:['Створити історію','Create story','Dodaj relację','Story erstellen','Créer une story','Crear historia'],
 caption:['Підпис','Caption','Podpis','Bildtext','Légende','Texto'],
 join:['Приєднатися','Join','Dołącz','Teilnehmen','Rejoindre','Unirse'],
 leave:['Вийти','Leave','Opuść','Verlassen','Quitter','Salir'],
 listener:['Слухач','Listener','Słuchacz','Zuhörer','Auditeur','Oyente'],
 speaker:['Спікер','Speaker','Mówca','Sprecher','Intervenant','Ponente'],
 simulated:['Симуляція · без живого зв’язку','Simulated · no live connection','Symulacja · brak połączenia','Simulation · keine Live-Verbindung','Simulation · pas de connexion','Simulación · sin conexión real'],
 history:['Історія сеансів','Session history','Historia sesji','Sitzungsverlauf','Historique des sessions','Historial de sesiones']
});
const T=k=>t(...(txt[k]||[k,k,k,k,k,k]));
const btn=(label,on,icon='',cls='secondary-btn')=>`<button type="button" class="${cls}" onclick="${on}">${icon?ico(icon):''}<span>${e(label)}</span></button>`;
const iconbtn=(label,on,icon)=>`<button type="button" aria-label="${e(label)}" title="${e(label)}" class="icon-btn" onclick="${on}">${ico(icon)}</button>`;
const chip=(label,on,active=false)=>`<button class="sp-chip ${active?'active':''}" type="button" onclick="${on}">${e(label)}</button>`;
const formField=(label,field)=>`<label class="sp-field"><span>${e(label)}</span>${field}</label>`;
const input=(id,placeholder='',type='text',value='')=>`<input class="input" id="${id}" type="${type}" placeholder="${e(placeholder)}" value="${e(value)}" maxlength="130">`;
const area=(id,placeholder='',value='')=>`<textarea class="input" id="${id}" rows="3" maxlength="1200" placeholder="${e(placeholder)}">${e(value)}</textarea>`;
const getval=id=>(get(id)?.value||'').trim();
const formActions=(onclick,label=T('save'))=>`<div class="sp-form-actions">${btn(T('cancel'),'H.closeModal()')}${btn(label,onclick,'','primary-btn')}</div>`;
const local=(arr)=>arr;
const covers={
 mountains:['#294b69','#e0b99e','#50767b','#102f42'], city:['#1b3768','#f1be92','#78a9ad','#243750'],
 coast:['#326e8c','#d1e7e2','#e8c7a0','#276277'], gallery:['#58489a','#f3d6bc','#d29fa2','#3f2d71'],
 studio:['#162a52','#90c9c2','#6a7ada','#324a83'], garden:['#315b55','#d6dbaf','#71a994','#28574a']
};
function cover(style='mountains',caption=''){
 const photos={mountains:'scene-mountains.webp',city:'scene-lviv.webp',coast:'scene-tram.webp',garden:'scene-cafe.webp'};
 if(photos[style])return `<img class="sp-cover-photo" src="${photos[style]}" alt="${e(caption)}">`;
 const [a,b,c,d]=covers[style]||covers.mountains;
 const g=`${style}-${e(caption.replace(/[^a-z\d-]/gi,''))}-${Math.random().toString(36).slice(2,7)}`;
 const artwork={
 mountains:`<path d="M0 145 88 54 142 115 201 35 331 154 390 97 480 173V225H0Z" fill="${c}"/><path d="m157 84 44-49 37 35-18-8-18 10-16-8z" fill="#fff" opacity=".7"/><path d="m0 201 120-82 55 50 75-48 230 79v25H0" fill="${d}"/><path d="M0 210q110-50 215 2t265-15v28H0" fill="${a}"/>`,
 city:`<g fill="${d}"><path d="M0 225V115h58v110M65 225V82h63v143M138 225V139h47v86M196 225V56h81v169M287 225v-108h67v108M366 225v-87h48v87M424 225V90h56v135"/></g><path d="M202 55h70l-35-35z" fill="${c}"/><path d="M237 19v-13M230 12h14" stroke="${d}" stroke-width="2"/><g fill="${b}" opacity=".8">${[20,82,151,212,239,305,380,442].map((x,i)=>`<rect x="${x}" y="${i===1?106:151}" width="10" height="18" rx="2"/><rect x="${x}" y="180" width="10" height="15" rx="2"/>`).join('')}</g><path d="M0 207q180-12 480 0v18H0" fill="${a}"/>`,
 coast:`<path d="M0 128q120-25 240 8t240-8v97H0" fill="${c}"/><path d="M0 151q100 14 210-2t270 10v66H0" fill="${a}"/><path d="M0 184q170 10 480-14v55H0" fill="${d}"/><path d="M0 196q180 15 480 4" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none"/><path d="M340 85V145h45z" fill="#fff" opacity=".86"/><path d="M338 85 315 140h23z" fill="${b}"/>`,
 gallery:`<g transform="rotate(-14 235 115)"><rect x="28" y="40" width="135" height="148" rx="15" fill="${c}"/><rect x="174" y="24" width="144" height="185" rx="14" fill="${b}"/><rect x="329" y="53" width="126" height="139" rx="14" fill="${d}"/><circle cx="245" cy="90" r="41" fill="${a}"/><path d="M191 171l43-43 28 22 36-60v82z" fill="${c}"/><circle cx="93" cy="116" r="39" fill="${d}"/><path d="M354 143q43-115 79 10" stroke="${c}" stroke-width="13" fill="none"/></g>`,
 studio:`<g transform="translate(240 112)" fill="none" stroke="${c}" opacity=".6">${[30,55,80,105,130,150].map(r=>`<ellipse rx="${r*1.6}" ry="${r*.7}" transform="rotate(-24)"/>`).join('')}</g><g fill="${b}"><circle cx="110" cy="65" r="13"/><circle cx="348" cy="150" r="18"/><circle cx="240" cy="112" r="28"/></g><g fill="#fff" opacity=".65"><circle cx="420" cy="52" r="3"/><circle cx="68" cy="167" r="5"/><circle cx="317" cy="49" r="4"/></g>`,
 garden:`<g transform="translate(0 12)"><path d="M0 213q70-150 146 0M87 213q48-174 114 0M178 213q65-110 121 0M280 213q77-190 148 0M376 213q65-90 104 0" fill="${c}"/><path d="M0 213q85-42 480-10v10" fill="${d}"/><g stroke="#e8eacf" stroke-width="4" fill="none" opacity=".8"><path d="M93 213V75m0 50-46-34m46 62 54-52M355 213V56m0 70-41-39m41 61 55-40"/></g></g>`
 };
 return `<svg role="img" aria-label="${e(caption)}" viewBox="0 0 480 225" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${g}" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="480" height="225" fill="url(#${g})"/><circle cx="390" cy="43" r="28" fill="${b}" opacity=".7"/>${artwork[style]||artwork.mountains}</svg>`;
}
const seeds=[
 {id:'friends',name:['Наші люди','Our people','Nasza ekipa','Unsere Leute','Notre bande','Nuestra gente'],description:['Невеликі плани, великі пригоди','Small plans, big adventures','Małe plany, wielkie przygody','Kleine Pläne, große Abenteuer','Petits projets, grandes aventures','Pequeños planes, grandes aventuras'],color:'#5b81ca',art:'mountains',members:8,pinned:true,names:['Марко','Софія','Аліна','Олег'],task:[['Знайти маршрут на вихідні','Find a weekend route','Znajdź trasę na weekend','Wochenendroute finden','Trouver un itinéraire','Buscar ruta para el fin de semana'],['Забронювати житло','Book accommodation','Zarezerwuj nocleg','Unterkunft buchen','Réserver un logement','Reservar alojamiento']],msg:[['Софія',['Хто за прогулянку в суботу? ☀️','Who’s up for a walk on Saturday? ☀️','Kto idzie na spacer w sobotę? ☀️','Wer ist Samstag beim Spaziergang dabei? ☀️','Qui veut se balader samedi ? ☀️','¿Quién se apunta al paseo del sábado? ☀️']],['Марко',['Я в ділі! Можемо зустрітися о 10:00.','Count me in! We can meet at 10.','Jasne! Spotkajmy się o 10.','Ich bin dabei! Treffpunkt um 10.','Partant ! Rendez-vous à 10 h.','¡Me apunto! A las 10.']]]},
 {id:'campus',name:['Кампус','Campus','Kampus','Campus','Campus','Campus'],description:['Навчання, зустрічі та спільні проєкти','Study, meetups and shared projects','Nauka, spotkania i projekty','Lernen, Treffen, gemeinsame Projekte','Études, rencontres et projets','Estudios, reuniones y proyectos'],color:'#8e76bc',art:'studio',members:24,pinned:false,names:['Ірина','Данило','Оксана','Роман'],task:[['Переглянути матеріали','Review the materials','Przejrzyj materiały','Materialien prüfen','Relire les documents','Revisar materiales'],['Підготувати презентацію','Prepare presentation','Przygotuj prezentację','Präsentation vorbereiten','Préparer la présentation','Preparar presentación']],msg:[['Ірина',['Матеріали вже додала у файли 📚','Materials are in the files 📚','Materiały są już w plikach 📚','Unterlagen liegen in Dateien 📚','Les documents sont dans les fichiers 📚','Materiales en archivos 📚']],['Данило',['Супер, дякую!','Great, thanks!','Super, dzięki!','Super, danke!','Super, merci !','¡Genial, gracias!']]]},
 {id:'family',name:['Родина','Family','Rodzina','Familie','Famille','Familia'],description:['Місце для найближчих','A place for the closest','Miejsce dla bliskich','Ein Ort für die Liebsten','Un espace pour les proches','Un lugar para los más cercanos'],color:'#d47e8c',art:'garden',members:6,pinned:false,names:['Наталя','Петро','Марія'],task:[['Купити каву','Buy coffee','Kup kawę','Kaffee kaufen','Acheter du café','Comprar café']],msg:[['Марія',['Всім доброго ранку ❤️','Good morning, everyone ❤️','Dzień dobry wszystkim ❤️','Guten Morgen zusammen ❤️','Bonjour tout le monde ❤️','Buenos días a todos ❤️']],['Петро',['В неділю обід разом?','Lunch together Sunday?','Niedzielny obiad razem?','Sonntag zusammen Mittagessen?','Déjeuner ensemble dimanche ?','¿Comemos juntos el domingo?']]]},
 {id:'team',name:['Студія 24','Studio 24','Studio 24','Studio 24','Studio 24','Estudio 24'],description:['Дизайн і прототипування','Design and prototyping','Projektowanie i prototypy','Design und Prototypen','Design et prototypage','Diseño y prototipos'],color:'#388981',art:'gallery',members:12,pinned:false,names:['Анна','Тарас','Леся'],task:[['Погодити кольори','Approve colors','Zatwierdź kolory','Farben freigeben','Valider les couleurs','Aprobar colores'],['Перевірити прототип','Test prototype','Sprawdź prototyp','Prototyp prüfen','Tester le prototype','Probar prototipo']],msg:[['Анна',['Нова версія макета готова!','New mockup is ready!','Nowy projekt gotowy!','Neuer Entwurf ist fertig!','La nouvelle maquette est prête !','¡Nuevo diseño listo!']],['Тарас',['Перевірю сьогодні ввечері.','I’ll review this evening.','Sprawdzę wieczorem.','Ich prüfe es heute Abend.','Je vérifie ce soir.','Lo reviso esta noche.']]]}
];
function circleState(){
 if(!H.state.spCircles){
 H.state.spCircles=seeds.map(s=>({
 id:s.id,name:s.name,description:s.description,color:s.color,art:s.art,members:s.members,pinned:s.pinned,names:s.names,
 msgs:s.msg.map((m,i)=>({id:'seed'+i,person:m[0],text:m[1],time:i?'10:24':'10:12'})),
 files:[{id:'f1',name:s.id==='campus'?'Seminar-notes.txt':'Plan.txt',format:'TXT',size:'2 KB',text:s.description},{id:'f2',name:'Checklist.txt',format:'TXT',size:'1 KB',text:s.task[0]}],
 tasks:s.task.map((v,i)=>({id:'t'+i,text:v,done:i===1})),
 events:[{id:'e1',date:today(),title:['Зустріч кола','Circle meetup','Spotkanie kręgu','Kreistreffen','Rencontre du cercle','Encuentro del círculo'],at:'18:00',going:false}],
 polls:[{id:'p1',question:['Коли зустрінемось?','When should we meet?','Kiedy się spotkamy?','Wann treffen wir uns?','Quand se retrouver ?','¿Cuándo quedamos?'],options:[['П’ятниця','Friday','Piątek','Freitag','Vendredi','Viernes'],['Субота','Saturday','Sobota','Samstag','Samedi','Sábado'],['Неділя','Sunday','Niedziela','Sonntag','Dimanche','Domingo']],counts:[2,3,1],selected:-1}],
 photos:[{id:'a1',style:s.art,caption:['Маленькі моменти','Little moments','Małe chwile','Kleine Momente','Petits moments','Pequeños momentos']},{id:'a2',style:s.id==='friends'?'coast':'city',caption:['Наші спогади','Our memories','Nasze wspomnienia','Unsere Erinnerungen','Nos souvenirs','Nuestros recuerdos']}]
 }));
 }
 return H.state.spCircles;
}
let circleTab='chat', circleSearch='';
function circle(id){return circleState().find(s=>s.id===id)}
function circleDashboard(list){
 const active=list.reduce((sum,c)=>sum+c.tasks.filter(x=>!x.done).length,0),events=list.reduce((sum,c)=>sum+c.events.length,0);
 return `<div class="sp-dashboard"><div class="sp-dashboard-copy"><small>HOMIN / 03</small><strong>${e(t('Разом краще','Better together','Razem lepiej','Zusammen besser','Mieux ensemble','Mejor juntos'))}</strong><p>${e(t('Люди, справи та моменти в одному місці','People, plans and moments in one place','Ludzie, plany i chwile w jednym miejscu','Menschen, Pläne und Momente an einem Ort','Personnes, projets et instants au même endroit','Personas, planes y momentos en un lugar'))}</p></div><div class="sp-dashboard-orbit"><i></i><i></i><i></i><span>${ico('circles')}</span></div><div class="sp-dashboard-stats"><div><b>${list.length}</b><span>${e(T('circles'))}</span></div><div><b>${active}</b><span>${e(T('tasks'))}</span></div><div><b>${events}</b><span>${e(T('events'))}</span></div></div></div>`;
}
function circleQuick(c){
 const active=c.tasks.filter(x=>!x.done).length;
 const actions=[['tasks','tasks',active],['events','calendar',c.events.length],['album','image',c.photos.length],['rooms','mic',c.rooms?.length||2]];
 return `<div class="sp-circle-quick">${actions.map(([k,icon,count])=>`<button class="sp-quick-card" onclick="H.circles.tab('${k}')"><div>${ico(icon)}<strong>${count}</strong></div><span>${e(T(k))}</span></button>`).join('')}</div>`;
}
function circleHead(c){return `<div class="sp-detail-head"><div class="sp-head-top">${iconbtn(T('back')==='back'?t('Назад','Back','Wstecz','Zurück','Retour','Atrás'):T('back'),'H.back()','chevron-left')}${H.avatar(L(c.name),c.color)}<div class="sp-grow"><h2>${escL(c.name)}</h2><p>${e(c.members)} ${e(T('members'))} · ${e(T('private'))}</p></div>${iconbtn(c.pinned?T('unpin'):T('pin'),`H.circles.pin('${c.id}')`,'pin')}${iconbtn(T('more'),`H.circles.info('${c.id}')`,'more')}</div><div class="sp-tabs">${['chat','files','events','tasks','polls','album','rooms'].map(k=>chip(T(k),`H.circles.tab('${k}')`,circleTab===k)).join('')}</div></div>`}
function circleBody(c){
 if(circleTab==='rooms')return voiceRoomList(c);
 if(circleTab==='chat')return `<div class="sp-circle-hero sp-card">${cover(c.art,L(c.name))}<div class="sp-overlay"><strong>${escL(c.name)}</strong><small>${escL(c.description)}</small><div class="sp-hero-members">${c.names.slice(0,4).map(n=>H.avatar(n,c.color)).join('')}<span>${e(c.members)} ${e(T('members'))}</span></div></div></div>${circleQuick(c)}<div class="sp-demo">${ico('lock')} ${e(T('demo'))}</div><div class="sp-group-msgs">${c.msgs.map(m=>`<div class="sp-msg-row ${m.me?'mine':''}">${!m.me?H.avatar(m.person,c.color):''}<div class="sp-msg">${!m.me?`<strong>${e(m.person)}</strong>`:''}<p>${escL(m.text)}</p><small>${e(m.time)}</small></div></div>`).join('')}</div><form class="sp-compose" onsubmit="H.circles.send(event)"><input class="input" id="sp-circle-message" maxlength="600" placeholder="${e(t('Написати повідомлення…','Write a message…','Napisz wiadomość…','Nachricht schreiben…','Écrire un message…','Escribe un mensaje…'))}"><button class="primary-btn" type="submit" aria-label="${e(T('send'))}">${ico('send')}</button></form>`;
 if(circleTab==='files')return `<div class="sp-section-head"><h3>${e(T('files'))}</h3>${btn(T('add'),`H.circles.newFile()`,'plus')}</div>${c.files.length?c.files.map(f=>`<button class="sp-file sp-card" onclick="H.circles.download('${f.id}')"><div class="sp-file-icon">${ico('file')}<small>${e(f.format)}</small></div><div class="sp-grow"><b>${e(f.name)}</b><small>${e(f.size)}</small></div>${ico('download')}</button>`).join(''):empty()}`;
 if(circleTab==='events')return `<div class="sp-section-head"><h3>${e(T('events'))}</h3>${btn(T('add'),'H.circles.newEvent()','plus')}</div>${c.events.map(v=>`<article class="sp-event sp-card"><div class="sp-date"><b>${e(v.date.slice(-2))}</b><small>${e(datefmt(v.date))}</small></div><div class="sp-grow"><b>${escL(v.title)}</b><small>${e(v.at)} · ${e(datefmt(v.date))}</small>${v.place?`<small>${ico('map-pin')} ${e(v.place)}</small>`:''}${v.notes?`<p class="sp-event-notes">${e(v.notes)}</p>`:''}<small>${v.going?'1':'0'} · ${e(t('локальних RSVP','local RSVPs','lokalnych RSVP','lokale Zusagen','RSVP locaux','RSVP locales'))}</small><div class="sp-mini-actions">${btn(v.going?t('✓ Я йду','✓ Going','✓ Idę','✓ Bin dabei','✓ Je viens','✓ Asistiré'):t('Я йду','Join','Dołącz','Teilnehmen','Participer','Asistir'),`H.circles.rsvp('${v.id}')`,'',v.going?'primary-btn':'secondary-btn')}${iconbtn(t('Видалити','Delete','Usuń','Löschen','Supprimer','Eliminar'),`H.circles.remove('events','${v.id}')`,'trash')}</div></div></article>`).join('')||empty()}`;
 if(circleTab==='tasks'){let done=c.tasks.filter(v=>v.done).length;return `<div class="sp-section-head"><h3>${e(T('tasks'))}</h3>${btn(T('add'),'H.circles.newTask()','plus')}</div><div class="sp-card sp-progress"><strong>${done} / ${c.tasks.length} ${e(t('завершено','complete','ukończono','erledigt','terminées','completadas'))}</strong><div><i style="width:${c.tasks.length?done/c.tasks.length*100:0}%"></i></div></div>${c.tasks.map(x=>`<div class="sp-card sp-task"><label><input type="checkbox" ${x.done?'checked':''} onchange="H.circles.toggleTask('${x.id}')"><span class="${x.done?'done':''}">${escL(x.text)}</span></label>${iconbtn(t('Видалити','Delete','Usuń','Löschen','Supprimer','Eliminar'),`H.circles.remove('tasks','${x.id}')`,'trash')}</div>`).join('')||empty()}`}
 if(circleTab==='polls')return `<div class="sp-section-head"><h3>${e(T('polls'))}</h3>${btn(T('add'),'H.circles.newPoll()','plus')}</div>${c.polls.map(p=>{const total=p.counts.reduce((a,b)=>a+b,0);return `<article class="sp-card sp-poll"><h3>${escL(p.question)}</h3>${p.options.map((o,i)=>`<button class="sp-option ${p.selected===i?'selected':''}" onclick="H.circles.vote('${p.id}',${i})"><i style="width:${total?p.counts[i]/total*100:0}%"></i><span>${p.selected===i?'✓ ':''}${escL(o)}</span><b>${total?Math.round(p.counts[i]/total*100):0}%</b></button>`).join('')}<small>${total} ${e(T('votes'))}</small></article>`}).join('')||empty()}`;
 if(circleTab==='album')return `<div class="sp-section-head"><h3>${e(T('album'))}</h3><label class="secondary-btn sp-upload-label">${ico('plus')}${e(T('add'))}<input type="file" accept="image/*" onchange="H.circles.uploadPhoto(this)"></label></div><div class="sp-album">${c.photos.map(p=>`<button class="sp-photo" onclick="H.circles.photo('${p.id}')">${p.src?`<img src="${e(p.src)}" alt="${escL(p.caption)}">`:cover(p.style,L(p.caption))}<span>${escL(p.caption)}</span></button>`).join('')}</div>`;
 return empty();
}
function empty(){return `<div class="sp-empty">${ico('inbox')}<p>${e(T('empty'))}</p></div>`}
function updateListSearch(value,selector){const v=value.toLowerCase();document.querySelectorAll(selector).forEach(row=>{row.hidden=!row.textContent.toLowerCase().includes(v)});}
function current(){return circle(H.detail)}
function storeRender(){H.save();H.render()}
const circles=H.circles={
 render(){
  const list=[...circleState()].sort((a,b)=>Number(b.pinned)-Number(a.pinned));
  const rows=list.map(c=>`<button class="list-row sp-list-row ${H.detail===c.id?'sp-active':''}" onclick="H.circles.open('${c.id}')"><span class="sp-circle-thumbnail">${cover(c.art,L(c.name))}<span>${H.avatar(L(c.name),c.color)}</span></span><div class="row-main"><span class="row-title">${escL(c.name)} ${c.pinned?`<span class="sp-pin">${ico('pin')}</span>`:''}</span><span class="row-subtitle">${escL(c.description)}</span><span class="sp-row-meta">${c.members} ${e(T('members'))} · ${c.tasks.filter(x=>!x.done).length} ${e(T('tasks').toLowerCase())}</span></div>${ico('chevron-right')}</button>`).join('');
  H.setList(`<div class="pane-header"><div><h1 class="pane-title">${e(T('circles'))}</h1><p class="pane-subtitle">${e(t('Спільні справи, близькі люди','Shared plans, close people','Wspólne sprawy, bliscy ludzie','Gemeinsame Pläne, vertraute Menschen','Projets communs, liens proches','Planes compartidos, gente cercana'))}</p></div>${iconbtn(T('newCircle'),'H.circles.create()','plus')}</div>${circleDashboard(list)}<div class="sp-search">${ico('search')}<input id="sp-circle-search" placeholder="${e(T('search'))}" value="${e(circleSearch)}" oninput="H.circles.search(this.value)"></div><div class="sp-list-intro"><span class="sp-live"></span>${e(t('Твій простір довіри','Your trusted space','Twoja przestrzeń zaufania','Dein Vertrauensraum','Votre espace de confiance','Tu espacio de confianza'))}</div><div class="sp-list-items">${rows}</div>${btn(T('newCircle'),'H.circles.create()','plus','sp-new-wide')}`);
  if(circleSearch)updateListSearch(circleSearch,'.sp-list-row');
  const c=current();if(c){H.setDetail(`<div class="sp-detail">${circleHead(c)}<div class="sp-detail-content">${circleBody(c)}</div></div>`)}else H.setDetail(`<div class="sp-circles-home">${circleDashboard(list)}<div class="sp-section-head"><h3>${e(T('circles'))}</h3>${btn(T('newCircle'),'H.circles.create()','plus','primary-btn')}</div><div class="sp-home-grid">${list.map(c=>`<button class="sp-home-card" onclick="H.circles.open('${c.id}')"><div>${cover(c.art,L(c.name))}</div><span>${H.avatar(L(c.name),c.color)}<b>${escL(c.name)}</b></span><small>${escL(c.description)}</small></button>`).join('')}</div></div>`);
 },
 open(id){H.detail=id;circleTab='chat';H.render()},
 tab(k){circleTab=k;H.render()},
 search(v){circleSearch=v;updateListSearch(v,'.sp-list-row')},
 pin(id){const c=circle(id);if(c){c.pinned=!c.pinned;storeRender();H.toast(c.pinned?T('pinned'):T('unpin'))}},
 info(id){const c=circle(id);if(!c)return;H.modal(L(c.name),`<div class="sp-info-art">${cover(c.art,L(c.name))}</div><p>${escL(c.description)}</p><h3>${e(T('people'))} · ${c.members}</h3><div class="sp-members">${c.names.map(n=>`<div>${H.avatar(n,c.color)}<small>${e(n)}</small></div>`).join('')}</div><div class="sp-demo">${e(T('demo'))}</div>${btn(T('close'),'H.closeModal()','','primary-btn')}`)},
 create(){H.modal(T('newCircle'),formField(T('title'),input('sp-name',T('newCircle')))+formField(T('desc'),area('sp-desc'))+formActions('H.circles.createSave()',T('new')))},
 createSave(){let name=getval('sp-name');if(!name)return H.toast(T('title'));const c={id:id(),name,description:getval('sp-desc'),color:'#5479c9',art:'studio',members:1,pinned:false,names:[t('Ви','You','Ty','Du','Vous','Tú')],msgs:[],files:[],tasks:[],events:[],polls:[],photos:[]};circleState().push(c);H.closeModal();H.detail=c.id;circleTab='chat';storeRender()},
 send(ev){ev.preventDefault();const c=current(),value=getval('sp-circle-message');if(!c||!value)return;c.msgs.push({id:id(),person:'',text:value,me:true,time:time()});storeRender();setTimeout(()=>document.querySelector('.sp-compose input')?.focus(),30)},
 newFile(){H.modal(T('files'),formField(T('title'),input('sp-file-name','Notes.txt'))+formField(t('Текст файлу','File text','Tekst pliku','Dateitext','Texte du fichier','Texto del archivo'),area('sp-file-text'))+formActions('H.circles.addFile()',T('add')))},
 addFile(){const c=current(),name=getval('sp-file-name'),value=getval('sp-file-text');if(!c||!name)return H.toast(T('title'));c.files.push({id:id(),name,format:'TXT',size:`${new Blob([value]).size} B`,text:value});H.closeModal();storeRender()},
 download(fid){const f=current()?.files.find(f=>f.id===fid);if(!f)return;const blob=new Blob([L(f.text)],{type:'text/plain;charset=utf-8'});let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)},
 newEvent(){H.modal(T('events'),formField(T('title'),input('sp-event-title'))+formField(T('date'),input('sp-event-date','','date',today()))+formField(t('Час','Time','Godzina','Zeit','Heure','Hora'),input('sp-event-time','','time','18:00'))+formField(t('Місце зустрічі','Meeting place','Miejsce spotkania','Treffpunkt','Lieu de rencontre','Lugar de encuentro'),input('sp-event-place'))+formField(T('desc'),area('sp-event-notes'))+formActions('H.circles.addEvent()',T('add')))},
 addEvent(){const c=current(),title=getval('sp-event-title'),date=getval('sp-event-date');if(!c||!title||!date)return H.toast(T('title'));c.events.push({id:id(),title,date,at:getval('sp-event-time')||'18:00',place:getval('sp-event-place'),notes:getval('sp-event-notes'),going:false});H.closeModal();storeRender()},
 rsvp(eid){const v=current()?.events.find(x=>x.id===eid);if(v){v.going=!v.going;storeRender()}},
 newTask(){H.modal(T('tasks'),formField(T('title'),input('sp-task-title'))+formActions('H.circles.addTask()',T('add')))},
 addTask(){const c=current(),value=getval('sp-task-title');if(!c||!value)return H.toast(T('title'));c.tasks.push({id:id(),text:value,done:false});H.closeModal();storeRender()},
 toggleTask(tid){const v=current()?.tasks.find(x=>x.id===tid);if(v){v.done=!v.done;storeRender()}},
 remove(key,itemId){const c=current();if(c&&['tasks','events'].includes(key)){c[key]=c[key].filter(v=>v.id!==itemId);storeRender()}},
 newPoll(){H.modal(T('polls'),formField(t('Запитання','Question','Pytanie','Frage','Question','Pregunta'),input('sp-poll-question'))+[1,2,3].map(n=>formField(t('Варіант','Option','Opcja','Option','Option','Opción')+' '+n,input('sp-option-'+n))).join('')+formActions('H.circles.addPoll()',T('new')))},
 addPoll(){const c=current(),question=getval('sp-poll-question'),options=[1,2,3].map(n=>getval('sp-option-'+n)).filter(Boolean);if(!c||!question||options.length<2)return H.toast(t('Введіть запитання та два варіанти','Enter a question and two options','Podaj pytanie i dwie opcje','Frage und zwei Optionen eingeben','Saisir une question et deux options','Introduce una pregunta y dos opciones'));c.polls.push({id:id(),question,options,counts:options.map(()=>0),selected:-1});H.closeModal();storeRender()},
 vote(pid,i){const p=current()?.polls.find(x=>x.id===pid);if(!p||!p.options[i])return;if(p.selected>=0)p.counts[p.selected]--;if(p.selected===i)p.selected=-1;else{p.selected=i;p.counts[i]++}storeRender()},
 photo(pid){const p=current()?.photos.find(x=>x.id===pid);if(p)H.modal(L(p.caption),`<div class="sp-full-photo">${p.src?`<img src="${e(p.src)}">`:cover(p.style,L(p.caption))}</div>${btn(T('close'),'H.closeModal()')}`)},
 uploadPhoto(input){const file=input.files[0],c=current();if(!file||!c)return;if(file.size>750000||!/^image\/(jpeg|png|webp|gif)$/.test(file.type))return H.toast(t('Зображення JPG/PNG/WebP/GIF до 750 КБ','JPG/PNG/WebP/GIF up to 750 KB','Grafika do 750 KB','Bild bis 750 KB','Image jusqu’à 750 Ko','Imagen de hasta 750 KB'));const reader=new FileReader();reader.onload=()=>{c.photos.push({id:id(),src:reader.result,caption:file.name});storeRender()};reader.readAsDataURL(file)}
};
const channels=[
{id:'urb',name:'Urban Notes',category:'local',art:'city',color:'#5076ac',count:1450,desc:['Міста очима людей','Cities from a human perspective','Miasta oczami ludzi','Städte aus menschlicher Sicht','La ville à hauteur humaine','Ciudades desde una mirada humana'],posts:[
{title:['Місто, в якому хочеться гуляти','The walkable city','Miasto do spacerowania','Die Stadt zum Spazieren','La ville où l’on aime marcher','La ciudad donde apetece caminar'],body:['Чому невеликі площі, зелені алеї та зручний громадський транспорт змінюють наше повсякдення? Ділимося добіркою ідей для міста, зручного для людей.','How do small squares, green alleys and convenient public transit transform everyday life? Ideas for a more human city.','Jak małe place, zielone aleje i wygodny transport zmieniają codzienność? Pomysły na miasto dla ludzi.','Wie verändern kleine Plätze, grüne Alleen und guter Nahverkehr unseren Alltag? Ideen für eine menschengerechte Stadt.','Comment places, allées vertes et transports changent-ils notre quotidien ? Des idées pour une ville humaine.','¿Cómo transforman las plazas, avenidas verdes y el transporte nuestra vida? Ideas para una ciudad humana.'],art:'city'},
{title:['Ранкові вулиці','Morning streets','Poranne ulice','Morgendliche Straßen','Rues du matin','Calles de la mañana'],body:['Спокійний ранок у старому місті. Знайдіть час зупинитися на каву.','A quiet morning in the old town. Take time to stop for coffee.','Spokojny poranek na starówce. Zatrzymaj się na kawę.','Ein ruhiger Morgen in der Altstadt. Zeit für Kaffee.','Un matin tranquille dans la vieille ville. Une pause café.','Una mañana tranquila en el casco antiguo. Tiempo para un café.'],art:'city'}]},
{id:'weekend',name:'Weekend Atlas',category:'travel',art:'mountains',color:'#477d6a',count:2820,desc:['Малі мандрівки на великий світ','Little trips, big world','Małe wyprawy, wielki świat','Kleine Reisen, große Welt','Petits voyages, grand monde','Pequeños viajes, gran mundo'],posts:[{title:['Тиша Карпат','The quiet Carpathians','Cisza Karpat','Die stillen Karpaten','Le calme des Carpates','La calma de los Cárpatos'],body:['Прокинутись серед гір, побачити світанок над полониною, забути про поспіх. Збережіть цю ідею для наступної мандрівки.','Wake up among mountains, watch sunrise over the meadow, forget the rush. Save this idea for your next trip.','Obudź się w górach, zobacz wschód nad połoniną, zapomnij o pośpiechu. Zapisz na następną wyprawę.','In den Bergen aufwachen, die Sonne über Almen sehen, die Eile vergessen. Merke dir die Idee.','Se réveiller en montagne, voir le soleil sur les alpages, oublier la hâte. À garder pour le prochain voyage.','Despertar en las montañas, ver el amanecer, olvidar las prisas. Guarda la idea para el próximo viaje.'],art:'mountains'}]},
{id:'culture',name:'Culture Room',category:'culture',art:'gallery',color:'#866cb1',count:980,desc:['Мистецтво, книги й події','Art, books and events','Sztuka, książki i wydarzenia','Kunst, Bücher und Events','Art, livres et événements','Arte, libros y eventos'],posts:[{title:['Три причини відвідати маленьку галерею','Three reasons to visit a small gallery','Trzy powody, by odwiedzić małą galerię','Drei Gründe für eine kleine Galerie','Trois raisons de visiter une petite galerie','Tres razones para visitar una pequeña galería'],body:['Несподівані роботи, живі розмови й відкриття нових авторів. Мистецтво ближче, ніж здається.','Unexpected works, lively conversations and new artists. Art is closer than it seems.','Niespodziewane prace, rozmowy i nowi artyści. Sztuka jest bliżej, niż myślisz.','Überraschende Werke, Gespräche und neue Künstler. Kunst ist näher als gedacht.','Des œuvres inattendues, des échanges et des découvertes. L’art est tout proche.','Obras inesperadas, conversaciones y nuevos artistas. El arte está más cerca de lo que crees.'],art:'gallery'}]},
{id:'signal',name:'Signal Lab',category:'technology',art:'studio',color:'#5365c6',count:620,desc:['Ідеї, технології та цифрове життя','Ideas, technology and digital life','Pomysły, technologia i cyfrowe życie','Ideen, Technik und digitales Leben','Idées, technologies et vie numérique','Ideas, tecnología y vida digital'],posts:[{title:['Менше сповіщень, більше фокусу','Less noise, more focus','Mniej powiadomień, więcej skupienia','Weniger Ablenkung, mehr Fokus','Moins de notifications, plus de concentration','Menos ruido, más concentración'],body:['Спробуйте одну годину без сповіщень. Виберіть, хто дійсно може вас потурбувати, і дозвольте собі відпочити.','Try one hour without notifications. Choose who can interrupt you and give yourself a break.','Spróbuj godziny bez powiadomień. Wybierz, kto może Ci przeszkodzić, i daj sobie odpocząć.','Versuche eine Stunde ohne Benachrichtigungen. Wähle, wer dich stören darf, und gönne dir Ruhe.','Essayez une heure sans notifications. Choisissez qui peut vous déranger et reposez-vous.','Prueba una hora sin notificaciones. Decide quién puede interrumpirte y descansa.'],art:'studio'}]},
{id:'slow',name:'Slow Day',category:'community',art:'garden',color:'#bc8261',count:410,desc:['Щоденні маленькі радощі','Everyday little joys','Małe codzienne radości','Kleine Freuden im Alltag','Les petites joies du quotidien','Pequeñas alegrías diarias'],posts:[{title:['П’ять хвилин для себе','Five minutes for yourself','Pięć minut dla siebie','Fünf Minuten für dich','Cinq minutes pour soi','Cinco minutos para ti'],body:['Чай, сонце і свіже повітря. Іноді цього достатньо.','Tea, sunshine and fresh air. Sometimes that’s enough.','Herbata, słońce i świeże powietrze. Czasem to wystarczy.','Tee, Sonne und frische Luft. Manchmal reicht das.','Du thé, du soleil et de l’air frais. Parfois, cela suffit.','Té, sol y aire fresco. A veces basta.'],art:'garden'}]}
];
const channel=id=>channels.find(c=>c.id===id);
function updateState(){
 if(!H.state.spUpdates)H.state.spUpdates={following:['urb','weekend'],posts:channels.flatMap((c,i)=>c.posts.map((p,j)=>({...p,id:c.id+j,channel:c.id,likes:16+i*11+j*4,liked:false,saved:false,replies:[],time:j?'09:12':'12:40'}))),draft:'',draftTitle:'',places:[],stories:[]};
 const u=H.state.spUpdates;
 if(!Array.isArray(u.userStories))u.userStories=[];
 if(!u.storyReactions)u.storyReactions={};
 const old=u.userStories.length;
 u.userStories=u.userStories.filter(s=>Number.isFinite(s.expires)&&s.expires>Date.now());
 if(old!==u.userStories.length)H.save();
 return u;
}
let feedTab='following', feedCat='all',feedSearch='';
function postBy(id){return updateState().posts.find(x=>x.id===id)}
function channelName(p){return channel(p.channel)?.name||'Homin Studio'}
function feedPost(p){const c=channel(p.channel);return `<article class="sp-card sp-post" data-post="${p.id}"><div class="sp-post-by">${H.avatar(channelName(p),c?.color||'#2347f4')}<div class="sp-grow"><b>${e(channelName(p))}</b><small>${e(p.time)} · ${e(T(c?.category||'community'))}</small></div>${iconbtn(T('more'),`H.updates.postMenu('${p.id}')`,'more')}</div><button class="sp-post-image" onclick="H.updates.openPost('${p.id}')" aria-label="${escL(p.title)}">${cover(p.art||'studio',L(p.title))}<span class="sp-image-label">${e(T(c?.category||'community'))}</span></button><div class="sp-post-copy"><h3>${escL(p.title)}</h3><p>${escL(p.body)}</p><button class="sp-read-more" onclick="H.updates.openPost('${p.id}')">${e(t('Обговорення','Discussion','Dyskusja','Diskussion','Discussion','Debate'))} ${ico('chevron-right')}</button></div><div class="sp-post-actions"><button aria-label="${e(T('like'))}" class="${p.liked?'liked':''}" onclick="H.updates.like('${p.id}')">${ico('heart')} ${p.likes}</button><button aria-label="${e(T('comments'))}" onclick="H.updates.openPost('${p.id}')" >${ico('message-circle')} ${p.replies.length}</button><button aria-label="${e(T('bookmark'))}" class="${p.saved?'saved':''}" onclick="H.updates.bookmark('${p.id}')">${ico('bookmark')}</button></div></article>`;}
function channelCard(c){
 const u=updateState(),follow=u.following.includes(c.id);
 return `<article class="sp-card sp-channel-card"><button class="sp-channel-cover" onclick="H.updates.openChannel('${c.id}')" aria-label="${e(c.name)}">${cover(c.art,c.name)}<span class="sp-image-label">${e(T(c.category||'community'))}</span></button><div class="sp-channel-info">${H.avatar(c.name,c.color)}<div class="sp-grow"><b>${e(c.name)}</b><small>${escL(c.desc)}</small><small>${c.count.toLocaleString()} ${e(t('підписників','followers','obserwujących','Abonnenten','abonnés','seguidores'))}</small></div></div>${btn(follow?T('followingBtn'):T('subscribe'),`H.updates.follow('${c.id}')`,'',follow?'secondary-btn':'primary-btn')}</article>`;
}
const places=[
 {id:'caf',name:'Corner Café',art:'gallery',type:['Кав’ярня','Café','Kawiarnia','Café','Café','Cafetería'],dist:'0.8 km'},
 {id:'trail',name:'Forest Loop',art:'mountains',type:['Маршрут','Trail','Szlak','Wanderweg','Sentier','Ruta'],dist:'4.2 km'},
 {id:'park',name:'Green Garden',art:'garden',type:['Парк','Park','Park','Park','Parc','Parque'],dist:'1.6 km'}
];
const updates=H.updates={
 render(){
 const u=updateState();
 const stories=storyCard(u)+channels.filter(c=>u.following.includes(c.id)).map(c=>`<button class="sp-story ${u.stories.includes(c.id)?'seen':''}" onclick="H.updates.story('${c.id}')"><div>${H.avatar(c.name,c.color)}</div><small>${e(c.name)}</small></button>`).join('');
 const filters=['following','discover','bookmark','places'].map(v=>chip(T(v)+(v==='following'?' '+u.following.length:v==='bookmark'?' '+u.posts.filter(p=>p.saved).length:''),`H.updates.tab('${v}')`,feedTab===v)).join('');
 let content='';
 if(feedTab==='discover'){
 content=`${discoveryHero()}<div class="sp-tabs sp-categories">${['all','local','travel','culture','technology','community'].map(v=>chip(T(v),`H.updates.cat('${v}')`,feedCat===v)).join('')}</div><div class="sp-channel-grid">${channels.filter(c=>feedCat==='all'||c.category===feedCat).map(channelCard).join('')}</div>`;
 }else if(feedTab==='places'){
 content=`<div class="sp-demo">${e(t('Вигадані місця · геолокація не використовується','Example places · no location access','Przykładowe miejsca · bez lokalizacji','Beispielorte · kein Standortzugriff','Lieux fictifs · sans localisation','Lugares ficticios · sin geolocalización'))}</div><div class="sp-channel-grid">${places.map(p=>`<article class="sp-card sp-channel-card"><button class="sp-channel-cover" onclick="H.updates.place('${p.id}')">${cover(p.art,p.name)}</button><div class="sp-channel-info"><div class="sp-grow"><strong>${e(p.name)}</strong><small>${escL(p.type)}</small></div></div>${btn(u.places.includes(p.id)?T('bookmark'):T('save'),`H.updates.savePlace('${p.id}')`,'bookmark')}</article>`).join('')}</div>`;
 }else{
 let posts=u.posts.filter(p=>feedTab==='bookmark'?p.saved:u.following.includes(p.channel)||p.channel==='self');
 content=`${feedTab==='following'?`<div class="sp-feed-heading"><strong>${e(t('Історії','Stories','Relacje','Storys','Stories','Historias'))}</strong><small>24h</small></div><div class="sp-stories">${stories}${btn(T('discover'),"H.updates.tab('discover')",'plus','sp-story-add')}</div><div class="sp-feed-heading"><strong>${e(t('Ваша добірка','Your selection','Twój wybór','Deine Auswahl','Votre sélection','Tu selección'))}</strong><small>${posts.length} ${e(t('публікацій','posts','postów','Beiträge','publications','publicaciones'))}</small></div>`:''}<div class="sp-feed">${posts.map(feedPost).join('')||empty()}</div>`;
 }
 H.setList(`<div class="pane-header"><div><h1 class="pane-title">${e(T('updates'))}</h1><p class="pane-subtitle">${e(t('Ідеї та новини, які варто помітити','Ideas and news worth noticing','Pomysły i warte uwagi wiadomości','Ideen und Nachrichten, die zählen','Idées et nouvelles qui comptent','Ideas y noticias que importan'))}</p></div>${iconbtn(T('creator'),'H.updates.creator()','edit')}</div><div class="sp-search">${ico('search')}<input placeholder="${e(T('search'))}" value="${e(feedSearch)}" oninput="H.updates.search(this.value)"></div><div class="sp-tabs">${filters}</div>${content}`);
 if(feedSearch)updates.search(feedSearch);
 if(String(H.detail||'').startsWith('ch:')){
  const c=channel(String(H.detail).slice(3));
  if(c)H.setDetail(`<div class="sp-detail"><div class="sp-detail-head"><div class="sp-head-top">${iconbtn(t('Назад','Back','Wstecz','Zurück','Retour','Atrás'),'H.back()','chevron-left')}${H.avatar(c.name,c.color)}<div class="sp-grow"><h2>${e(c.name)}</h2><p>${escL(c.desc)}</p></div></div></div><div class="sp-detail-content"><div class="sp-channel-preview">${channelCard(c)}</div><div class="sp-feed">${u.posts.filter(p=>p.channel===c.id).map(feedPost).join('')}</div></div></div>`);
 }else if(String(H.detail||'').startsWith('post:')){
  const p=postBy(String(H.detail).slice(5));
  if(p)H.setDetail(`<div class="sp-detail"><div class="sp-detail-head"><div class="sp-head-top">${iconbtn(t('Назад','Back','Wstecz','Zurück','Retour','Atrás'),'H.back()','chevron-left')}<div class="sp-grow"><h2>${e(T('post'))}</h2><p>${e(channelName(p))}</p></div></div></div><div class="sp-detail-content">${feedPost(p)}<h3>${e(T('comments'))} · ${p.replies.length}</h3>${p.replies.map(r=>`<div class="sp-msg-row mine"><div class="sp-msg"><p>${e(r)}</p></div></div>`).join('')||empty()}<form class="sp-compose" onsubmit="H.updates.reply(event,'${p.id}')"><input class="input" id="sp-post-reply" maxlength="400" placeholder="${e(T('reply'))}"><button class="primary-btn" type="submit" aria-label="${e(T('send'))}">${ico('send')}</button></form></div></div>`);
 }else H.setDetail(`<div class="sp-empty sp-welcome"><div class="sp-welcome-art">${cover('city','Homin')}</div><h2>${e(T('updates'))}</h2><p>${e(t('Обирайте те, що цікавить вас. Без нескінченного шуму.','Choose what interests you. Without endless noise.','Wybierz to, co Cię interesuje. Bez ciągłego szumu.','Wähle, was dich interessiert. Ohne endlosen Lärm.','Choisissez ce qui vous intéresse. Sans bruit incessant.','Elige lo que te interesa. Sin ruido interminable.'))}</p>${btn(T('discover'),"H.updates.tab('discover')",'','primary-btn')}</div>`);
 },
 tab(x){feedTab=x;feedSearch='';H.detail=null;H.render()},
 cat(x){feedCat=x;H.render()},
 search(v){feedSearch=v;updateListSearch(v,'#list-pane .sp-channel-card,#list-pane .sp-post')},
 openChannel(id){H.detail='ch:'+id;H.render()},
 openPost(id){H.detail='post:'+id;H.render()},
 follow(id){const u=updateState();if(!channel(id))return;u.following=u.following.includes(id)?u.following.filter(v=>v!==id):[...u.following,id];storeRender()},
 like(id){const p=postBy(id);if(!p)return;p.liked=!p.liked;p.likes+=p.liked?1:-1;storeRender()},
 bookmark(id){const p=postBy(id);if(!p)return;p.saved=!p.saved;storeRender();H.toast(p.saved?T('bookmark'):t('Видалено зі збереженого','Removed from saved','Usunięto z zapisanych','Aus Gespeichert entfernt','Retiré des favoris','Eliminado de guardados'))},
 reply(ev,id){ev.preventDefault();const p=postBy(id),v=getval('sp-post-reply');if(!p||!v)return;p.replies.push(v);storeRender()},
 postMenu(id){const p=postBy(id);if(!p)return;H.modal(L(p.title),`<div class="sp-stack">${btn(T('bookmark'),`H.closeModal();H.updates.bookmark('${id}')`,'bookmark')}${btn(T('comments'),`H.closeModal();H.updates.openPost('${id}')`,'message-circle')}${p.channel!=='self'?btn(channelName(p),`H.closeModal();H.updates.openChannel('${p.channel}')`):btn(t('Видалити','Delete','Usuń','Löschen','Supprimer','Eliminar'),`H.updates.remove('${id}')`,'trash')}</div>`)},
 remove(id){const u=updateState(),p=postBy(id);if(p?.channel==='self'){u.posts=u.posts.filter(v=>v.id!==id);H.detail=null;H.closeModal();storeRender()}},
 story(id){openStory(id)},
 creator(){const u=updateState();H.modal(T('creator'),`<div class="sp-demo">${e(T('demo'))}</div>`+formField(T('title'),input('sp-post-title','', 'text',u.draftTitle))+formField(T('post'),area('sp-post-body','',u.draft))+`<div class="sp-form-actions">${btn(T('draft'),'H.updates.draft()')}${btn(T('publish'),'H.updates.publish()','','primary-btn')}</div>`)},
 draft(){const u=updateState();u.draftTitle=getval('sp-post-title');u.draft=getval('sp-post-body');H.save();H.closeModal();H.toast(T('draft')+' ✓')},
 publish(){const u=updateState(),title=getval('sp-post-title'),body=getval('sp-post-body');if(!title||!body)return H.toast(T('title'));u.posts.unshift({id:id(),title,body,art:'studio',channel:'self',likes:0,liked:false,saved:false,replies:[],time:time()});u.draft='';u.draftTitle='';feedTab='following';H.detail=null;H.closeModal();storeRender();H.toast(T('publish')+' ✓')},
 place(id){const p=places.find(x=>x.id===id);if(!p)return;H.modal(p.name,`<div class="sp-info-art">${cover(p.art,p.name)}</div><p>${escL(p.type)} · ${e(T('demo'))}</p>${btn(T('save'),`H.closeModal();H.updates.savePlace('${id}')`,'bookmark','primary-btn')}`)},
 savePlace(id){const u=updateState();u.places=u.places.includes(id)?u.places.filter(v=>v!==id):[...u.places,id];storeRender()}
};
// 2.0 — local, expiring stories and explicitly simulated voice rooms.
const DAY=86400000, SLIDE_MS=8000;
let storySession=null,storyTick=null,storyPhoto='',storyPhotoToken=0;
const ownLabel=()=>t('Ви','You','Ty','Du','Vous','Tú');
function storyCard(u){
 const latest=u.userStories.at(-1);
 const label=latest?T('myStory'):T('newStory');
 return `<button class="sp-story sp-own-story ${latest?'':'sp-no-story'}" onclick="${latest?"H.updates.story('self')":"H.updates.newStory()"}"><div class="sp-own-ring">${latest?(latest.src?`<img class="sp-story-thumb" src="${e(latest.src)}" alt="">`:H.avatar(ownLabel(),'#5479c9')):H.avatar(ownLabel(),'#5479c9')}<span class="sp-story-plus">+</span></div><small>${e(label)}</small></button>${latest?`<button class="sp-story-add sp-new-story" onclick="H.updates.newStory()" aria-label="${e(T('newStory'))}">${ico('plus')}<span>${e(T('newStory'))}</span></button>`:''}`;
}
function discoveryHero(){
 const c=channel('weekend'),p=updateState().posts.find(p=>p.channel==='weekend');
 return `<button class="sp-discover-hero" onclick="H.updates.openChannel('weekend')">${cover('mountains',c.name)}<div><span class="sp-editorial">${ico('sparkles')} ${e(t('Вибір редакції · демо','Editor’s pick · demo','Wybór redakcji · demo','Redaktionstipp · Demo','Choix de la rédaction · démo','Selección editorial · demo'))}</span><h2>${escL(p?.title||c.desc)}</h2><p>${e(c.name)} · ${e(T('discover'))} →</p></div></button>`;
}
function storySlides(owner){
 const u=updateState();
 if(owner==='self')return u.userStories.map(s=>({...s,own:true,title:ownLabel()}));
 const c=channel(owner);if(!c)return [];
 const posts=u.posts.filter(p=>p.channel===owner).slice(0,2);
 return [{id:'intro-'+owner,title:c.name,art:c.art,caption:c.desc,channel:owner},...posts.map(p=>({id:'story-'+p.id,title:p.title,caption:p.body,art:p.art,channel:owner}))];
}
function clearStoryTick(){if(storyTick!==null){clearInterval(storyTick);storyTick=null}}
function storyStop(close=true){clearStoryTick();storySession=null;if(close)H.closeModal()}
function openStory(owner,index=0){
 const slides=storySlides(owner);
 if(!slides.length)return owner==='self'?updates.newStory():undefined;
 storyStop(false);const u=updateState();
 if(owner!=='self'&&!u.stories.includes(owner))u.stories.push(owner);
 H.save();H.render();storySession={owner,index,elapsed:0,paused:false,last:Date.now(),slides};
 renderStory();
}
function renderStory(){
 const ss=storySession;if(!ss)return;
 const slide=ss.slides[ss.index];if(!slide)return storyStop();
 const author=ss.owner==='self'?ownLabel():channel(ss.owner)?.name||'Homin';
 const u=updateState(),reaction=u.storyReactions[slide.id]||'';
 const reactionRow=slide.own?btn(t('Перегляди','Views','Wyświetlenia','Aufrufe','Vues','Vistas')+' · '+(slide.views||0),'H.updates.storyViews()','users','sp-story-action'):`<div class="sp-story-reactions">${['❤️','👏','🔥','✨'].map(r=>`<button class="${r===reaction?'selected':''}" aria-label="${e(t('Реакція','Reaction','Reakcja','Reaktion','Réaction','Reacción')+' '+r)}" onclick="H.updates.reactStory('${r}',this)">${r}</button>`).join('')}</div>`;
 H.modal(author,`<div class="sp-story-hero sp-story-cinematic" id="sp-story-stage"><div class="sp-story-stage-media">${slide.src?`<img src="${e(slide.src)}" alt="">`:cover(slide.art||'studio',L(slide.title))}</div><div class="sp-story-shade"></div><div class="sp-story-progress">${ss.slides.map((_,i)=>`<span><i style="width:${i<ss.index?100:0}%;" ${i===ss.index?'id="sp-story-timer"':''}></i></span>`).join('')}</div><div class="sp-story-top"><div>${H.avatar(author,'#5577c9')}<span><b>${e(author)}</b><small>${e(slide.own?t('Локальна історія','Local story','Relacja lokalna','Lokale Story','Story locale','Historia local'):t('Приклад · сьогодні','Example · today','Przykład · dziś','Beispiel · heute','Exemple · aujourd’hui','Ejemplo · hoy'))}</small></span></div><div>${iconbtn(t('Пауза','Pause','Pauza','Pause','Pause','Pausa'),'H.updates.pauseStory()','pause')}${iconbtn(T('close'),'H.updates.closeStory()','close')}</div></div><div class="sp-story-hit"><button aria-label="${e(t('Попередня','Previous','Poprzednia','Zurück','Précédente','Anterior'))}" onclick="H.updates.stepStory(-1)">‹</button><button aria-label="${e(t('Наступна','Next','Następna','Weiter','Suivante','Siguiente'))}" onclick="H.updates.stepStory(1)">›</button></div><div class="sp-story-caption"><h2>${escL(slide.title)}</h2><p>${escL(slide.caption||'')}</p>${reactionRow}<div class="sp-story-count">${ss.index+1} / ${ss.slides.length}</div></div></div>${slide.own?btn(t('Видалити історію','Delete story','Usuń relację','Story löschen','Supprimer la story','Eliminar historia'),'H.updates.deleteStory()','trash','secondary-btn'):btn(t('Відкрити канал','Open channel','Otwórz kanał','Kanal öffnen','Ouvrir la chaîne','Abrir canal'),`H.updates.closeStory();H.updates.openChannel('${ss.owner}')`,'','primary-btn')}`);
 clearStoryTick();ss.last=Date.now();storyTick=setInterval(()=>{
  if(!storySession||!get('sp-story-stage'))return storyStop(false);
  if(storySession.paused)return;
  const now=Date.now();storySession.elapsed+=now-storySession.last;storySession.last=now;
  const bar=get('sp-story-timer');if(bar)bar.style.width=Math.min(100,100*storySession.elapsed/SLIDE_MS)+'%';
  if(storySession.elapsed>=SLIDE_MS)updates.stepStory(1);
 },80);
}
Object.assign(updates,{
 newStory(){
  storyStop(false);storyPhoto='';storyPhotoToken++;
  H.modal(T('newStory'),`<div class="sp-story-compose-preview" id="sp-story-preview">${cover('studio','Homin')}<span>Homin · 24h</span></div><div class="sp-demo">${e(T('demo'))} · ${e(t('Зникає через 24 години','Expires after 24 hours','Znika po 24 godzinach','Verfällt nach 24 Stunden','Expire après 24 heures','Caduca en 24 horas'))}</div>`+formField(T('caption'),area('sp-story-caption'))+formField(t('Фото (необов’язково)','Photo (optional)','Zdjęcie (opcjonalne)','Foto (optional)','Photo (facultative)','Foto (opcional)'),`<input class="input" type="file" id="sp-story-file" accept="image/jpeg,image/png,image/webp" onchange="H.updates.storyFile(this)">`)+formActions('H.updates.publishStory()',T('publish')));
 },
 storyFile(input){
  const f=input.files[0],token=++storyPhotoToken;if(!f)return;
  if(f.size>400000||!/^image\/(jpeg|png|webp)$/.test(f.type)){input.value='';return H.toast(t('Фото JPG/PNG/WebP до 400 КБ','JPG/PNG/WebP up to 400 KB','Zdjęcie do 400 KB','Foto bis 400 KB','Photo jusqu’à 400 Ko','Foto de hasta 400 KB'))}
  const reader=new FileReader();reader.onload=()=>{if(token!==storyPhotoToken||!get('sp-story-preview'))return;storyPhoto=String(reader.result);get('sp-story-preview').innerHTML=`<img src="${e(storyPhoto)}" alt=""><span>Homin · 24h</span>`};reader.readAsDataURL(f);
 },
 publishStory(){
  const u=updateState(),caption=getval('sp-story-caption');
  if(!caption&&!storyPhoto)return H.toast(T('caption'));
  if(u.userStories.length>=4)return H.toast(t('До 4 активних історій','Up to four active stories','Do 4 aktywnych relacji','Bis zu 4 aktive Storys','4 stories actives maximum','Hasta 4 historias activas'));
  const now=Date.now(),s={id:id(),caption:caption.slice(0,600),src:storyPhoto,art:'studio',created:now,expires:now+DAY,views:0};
  u.userStories.push(s);storyPhoto='';storyPhotoToken++;H.closeModal();feedTab='following';H.detail=null;storeRender();H.toast(T('publish')+' ✓');
 },
 stepStory(delta){
  const ss=storySession;if(!ss)return;const next=ss.index+delta;
  if(next<0){ss.elapsed=0;ss.last=Date.now();return renderStory()}
  if(next>=ss.slides.length)return storyStop();
  ss.index=next;ss.elapsed=0;ss.last=Date.now();ss.paused=false;renderStory();
 },
 pauseStory(){
  if(!storySession)return;const ss=storySession;
  ss.paused=!ss.paused;ss.last=Date.now();
  const b=get('sp-story-stage')?.querySelector('.sp-story-top button');if(b){b.innerHTML=ico(ss.paused?'play':'pause');b.setAttribute('aria-label',ss.paused?t('Продовжити','Resume','Wznów','Fortsetzen','Reprendre','Reanudar'):t('Пауза','Pause','Pauza','Pause','Pause','Pausa'))}
 },
 closeStory(){storyStop()},
 reactStory(reaction,button){
  const ss=storySession,slide=ss?.slides[ss.index];if(!slide||slide.own)return;
  const u=updateState();if(u.storyReactions[slide.id]===reaction)delete u.storyReactions[slide.id];else u.storyReactions[slide.id]=reaction;H.save();
  const row=button?.parentNode;if(row)row.querySelectorAll('button').forEach(b=>b.classList.toggle('selected',b.textContent===u.storyReactions[slide.id]));
  H.toast(reaction);
 },
 storyViews(){
  const ss=storySession,slide=ss?.slides[ss.index];if(!slide?.own)return;
  storyStop(false);H.modal(t('Перегляди','Views','Wyświetlenia','Aufrufe','Vues','Vistas'),`<div class="sp-story-insights"><strong>${slide.views||0}</strong><p>${e(t('Реальних переглядів у локальній демоверсії немає. Нижче приклад вигляду списку переглядів.','No real views in the local demo. Below is an example viewer list.','Brak rzeczywistych wyświetleń w demo. Poniżej przykładowa lista.','Keine echten Aufrufe im lokalen Demo. Darunter eine Beispielliste.','Aucune vue réelle dans la démo locale. Voici une liste fictive.','No hay vistas reales en la demo local. A continuación una lista de ejemplo.'))}</p></div><div class="sp-demo">${e(T('simulated'))}</div>${['Марко','Софія','Аліна'].map((name,i)=>`<div class="list-row">${H.avatar(name,'#5479c9')}<div class="row-main"><span class="row-title">${e(name)}</span></div><span>${i===0?'❤️':i===1?'✨':'👀'}</span></div>`).join('')}${btn(T('close'),'H.closeModal()')}`);
 },
 deleteStory(){
  const ss=storySession,slide=ss?.slides[ss.index];if(!slide?.own)return;
  const u=updateState();u.userStories=u.userStories.filter(s=>s.id!==slide.id);storyStop();storeRender();
 }
});
function roomState(c){
 if(!Array.isArray(c.rooms))c.rooms=[
  {id:'room-coffee',title:['Розмова за кавою','Coffee talk','Rozmowa przy kawie','Kaffeegespräch','Discussion café','Charla con café'],topic:['Неформальна зустріч','Informal meetup','Nieformalne spotkanie','Lockeres Treffen','Rencontre informelle','Encuentro informal'],created:0,people:c.names.slice(0,4),color:'#5479c9'},
  {id:'room-plans',title:['Плани тижня','Weekly plans','Plany tygodnia','Wochenpläne','Projets de la semaine','Planes de la semana'],topic:['Обмін ідеями та координація','Ideas and coordination','Pomysły i koordynacja','Ideen und Koordination','Idées et coordination','Ideas y coordinación'],created:0,people:c.names.slice(0,3),color:'#388981'}
 ];
 if(!Array.isArray(c.roomHistory))c.roomHistory=[];
 return c;
}
let liveRoom=null,roomTick=null;
function voiceRoomList(c){
 roomState(c);
 return `<div class="sp-section-head"><h3>${e(T('rooms'))}</h3>${btn(T('new'),'H.circles.newRoom()','plus')}</div><div class="sp-room-intro"><span>${ico('mic')}</span><div><b>${e(t('Говоріть без поспіху','Talk at your own pace','Rozmawiaj bez pośpiechu','Reden ohne Eile','Parlez à votre rythme','Habla a tu ritmo'))}</b><p>${e(T('simulated'))}</p></div></div>${c.rooms.map(r=>`<article class="sp-card sp-voice-card"><div class="sp-room-banner"><span class="sp-room-wave">${[1,2,3,4,5,6,7].map(i=>`<i style="--n:${i}"></i>`).join('')}</span><span class="sp-room-tag">● ${e(t('Демо-кімната','Demo room','Pokój demo','Demo-Raum','Salon démo','Sala demo'))}</span></div><div class="sp-room-body"><h3>${escL(r.title)}</h3><p>${escL(r.topic)}</p><div class="sp-room-avatars">${r.people.map(n=>H.avatar(n,r.color)).join('')}<small>${r.people.length} ${e(t('демо-учасників','demo participants','uczestników demo','Demo-Teilnehmer','participants démo','participantes demo'))}</small></div>${btn(T('join'),`H.circles.joinRoom('${r.id}')`,'','primary-btn')}</div></article>`).join('')}<div class="sp-section-head"><h3>${e(T('history'))}</h3></div>${c.roomHistory.slice(0,6).map(h=>`<div class="sp-card sp-history-row">${ico('clock')}<div class="sp-grow"><strong>${escL(h.title)}</strong><small>${e(datefmt(h.date))} · ${e(h.time)}</small></div><span>${Math.max(0,Math.floor(h.duration||0))} s</span></div>`).join('')||empty()}`;
}
function stopRoom(close=true){
 if(roomTick!==null){clearInterval(roomTick);roomTick=null}
 if(liveRoom){const history=roomState(liveRoom.circle).roomHistory;const h=history.find(v=>v.id===liveRoom.logId);if(h){h.duration=(Date.now()-liveRoom.started)/1000;H.save()}liveRoom=null}
 if(close)H.closeModal();
}
function roomModal(){
 const s=liveRoom;if(!s)return;
 const r=s.room,people=r.people;
 H.modal(L(r.title),`<div class="sp-room-screen" id="sp-room-screen"><span class="sp-room-badge">● ${e(T('simulated'))}</span><h2>${escL(r.title)}</h2><p>${escL(r.topic)}</p><div class="sp-room-clock"><i></i><span id="sp-room-timer">00:00</span></div><div class="sp-room-metrics"><span>${ico('users')} ${people.length+1}</span><span>${ico('headphones')} ${e(s.speaker?T('speaker'):T('listener'))}</span><span>${ico('shield')} demo</span></div><div class="sp-room-radar" aria-hidden="true"><i></i><i></i><i></i><b>${ico('mic')}</b></div><div class="sp-room-label">${e(T('speaker'))}</div><div class="sp-room-people">${people.slice(0,2).map((n,i)=>`<div class="sp-person ${i===0?'talking':''}"><div>${H.avatar(n,r.color)}<i></i></div><b>${e(n)}</b><small>${e(T('speaker'))} · demo</small></div>`).join('')}${s.speaker?`<div class="sp-person ${s.mic?'talking':''}"><div>${H.avatar(ownLabel(),'#5479c9')}<i></i></div><b>${e(ownLabel())}</b><small>${e(T('speaker'))} · ${s.mic?'ON':'OFF'}</small></div>`:''}</div><div class="sp-room-label">${e(T('listener'))}</div><div class="sp-room-people">${people.slice(2).map(n=>`<div class="sp-person"><div>${H.avatar(n,r.color)}</div><b>${e(n)}</b><small>demo</small></div>`).join('')}${!s.speaker?`<div class="sp-person"><div>${H.avatar(ownLabel(),'#5479c9')}</div><b>${e(ownLabel())}</b><small>${s.hand?'✋ ':''}${e(T('listener'))}</small></div>`:''}</div><div class="sp-room-controls"><button class="${s.mic?'selected':''}" onclick="H.circles.roomMic()" aria-pressed="${s.mic}">${ico(s.mic?'mic':'mic-off')}<span>${e(t('Мікрофон · демо','Microphone · demo','Mikrofon · demo','Mikrofon · Demo','Micro · démo','Micrófono · demo'))}</span></button><button class="${s.hand?'selected':''}" onclick="H.circles.roomHand()" aria-pressed="${s.hand}"><span class="sp-hand-icon">✋</span><span>${e(t('Підняти руку','Raise hand','Podnieś rękę','Hand heben','Lever la main','Levantar mano'))}</span></button><button class="${s.speaker?'selected':''}" onclick="H.circles.roomSpeaker()" aria-pressed="${s.speaker}">${ico('users')}<span>${e(s.speaker?T('listener'):T('speaker'))}</span></button></div>${btn(T('leave'),'H.circles.leaveRoom()','calls','sp-leave-room')}</div>`
 );
 if(roomTick!==null)clearInterval(roomTick);
 const tick=()=>{const el=get('sp-room-timer');if(!liveRoom||!el)return stopRoom(false);const elapsed=Math.floor((Date.now()-liveRoom.started)/1000);el.textContent=String(Math.floor(elapsed/60)).padStart(2,'0')+':'+String(elapsed%60).padStart(2,'0')};
 tick();roomTick=setInterval(tick,1000);
}
Object.assign(circles,{
 newRoom(){
  H.modal(T('rooms'),`<div class="sp-demo">${e(T('simulated'))}</div>`+formField(T('title'),input('sp-room-name'))+formField(T('desc'),area('sp-room-topic'))+formActions('H.circles.createRoom()',T('new')));
 },
 createRoom(){
  const c=current(),title=getval('sp-room-name');if(!c||!title)return H.toast(T('title'));
  roomState(c).rooms.push({id:id(),title,topic:getval('sp-room-topic'),created:Date.now(),people:c.names.filter(x=>x!==ownLabel()).slice(0,4),color:'#5677c2'});H.closeModal();storeRender();
 },
 joinRoom(rid){
  const c=current();if(!c)return;const r=roomState(c).rooms.find(x=>x.id===rid);if(!r)return;
  stopRoom(false);const logId=id();c.roomHistory.unshift({id:logId,title:r.title,date:today(),time:time(),duration:0});
  liveRoom={circle:c,room:r,started:Date.now(),logId,mic:false,speaker:false,hand:false};H.save();roomModal();
 },
 roomMic(){if(!liveRoom)return;if(!liveRoom.speaker)return H.toast(t('Спочатку оберіть роль спікера','Select speaker role first','Najpierw wybierz rolę mówcy','Zuerst Sprecherrolle wählen','Choisissez le rôle intervenant','Elige el rol de ponente'));liveRoom.mic=!liveRoom.mic;roomModal()},
 roomHand(){if(!liveRoom)return;liveRoom.hand=!liveRoom.hand;roomModal()},
 roomSpeaker(){if(!liveRoom)return;liveRoom.speaker=!liveRoom.speaker;liveRoom.hand=false;if(!liveRoom.speaker)liveRoom.mic=false;roomModal()},
 leaveRoom(){stopRoom();storeRender();H.toast(T('leave')+' ✓')}
});
})();
