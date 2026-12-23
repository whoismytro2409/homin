(() => {
'use strict';
const H = window.H;
if (!H) return;
const T = (...a)=>H.t(...a), E = s=>H.esc(String(s??'')), L = s=>Array.isArray(s)?T(...s):String(s??'');
const lang = ()=>H.state.lang||'uk';
const languages=['uk','en','pl','de','fr','es'];
const d = (uk,en,pl,de,fr,es)=>[uk,en,pl,de,fr,es];
const labels = {
 title:d('Homin Intelligence','Homin Intelligence','Homin Intelligence','Homin Intelligence','Homin Intelligence','Homin Intelligence'),
 subtitle:d('Менше шуму. Більше ясності.','Less noise. More clarity.','Mniej szumu. Więcej jasności.','Weniger Lärm. Mehr Klarheit.','Moins de bruit. Plus de clarté.','Menos ruido. Más claridad.'),
 local:d('Локальна демонстрація · без запитів до ШІ-сервера','Local demonstration · no AI server requests','Lokalne demo · bez zapytań do serwera AI','Lokale Demo · keine KI-Serveranfragen','Démo locale · sans requêtes vers un serveur IA','Demo local · sin peticiones a servidores IA'),
 digest:d('Огляд чатів','Chat digest','Podsumowanie','Chat-Übersicht','Résumé des chats','Resumen de chats'),
 digestDesc:d('Зберіть непрочитане в один огляд.','Bring unread messages into one view.','Zbierz nieprzeczytane w jednym widoku.','Ungelesene Nachrichten auf einen Blick.','Regroupez les messages non lus.','Reúne los mensajes sin leer.'),
 rewrite:d('Перефразувати','Rewrite','Przeredaguj','Umformulieren','Reformuler','Reescribir'),
 rewriteDesc:d('Скоротіть, пом’якшіть або формалізуйте текст.','Make text shorter, softer or more formal.','Skróć, złagodź lub sformalizuj tekst.','Kürzer, freundlicher oder formeller schreiben.','Raccourcissez, adoucissez ou formalisez.','Acorta, suaviza o formaliza texto.'),
 translate:d('Перекласти','Translate','Przetłumacz','Übersetzen','Traduire','Traducir'),
 translateDesc:d('Переклад типових фраз за словником.','Translate common phrases with a dictionary.','Tłumacz typowe zwroty ze słownika.','Häufige Sätze per Wörterbuch übersetzen.','Traduisez des phrases courantes via un lexique.','Traduce frases habituales con un diccionario.'),
 event:d('Знайти подію','Find event','Znajdź wydarzenie','Termin erkennen','Trouver un événement','Detectar evento'),
 eventDesc:d('Знайдіть дату й час, збережіть подію в колі.','Find a date and time and save to a circle.','Wykryj datę i czas, zapisz w kręgu.','Datum und Uhrzeit erkennen, im Kreis speichern.','Détectez la date et l’heure, enregistrez dans un cercle.','Detecta fecha y hora y guarda en un círculo.'),
 voice:d('Голосові нотатки','Voice notes','Notatki głosowe','Sprachnotizen','Notes vocales','Notas de voz'),
 voiceDesc:d('Огляд доступних текстових транскрипцій.','Review existing text transcripts.','Przejrzyj dostępne transkrypcje.','Vorhandene Transkripte zusammenfassen.','Résumez les transcriptions existantes.','Resume transcripciones existentes.'),
 history:d('Історія','History','Historia','Verlauf','Historique','Historial'),
 choose:d('Що зробити?','How can I help?','W czym pomóc?','Was kann ich tun?','Comment vous aider ?','¿En qué te ayudo?'),
 run:d('Почати','Run','Uruchom','Starten','Lancer','Empezar'),
 stop:d('Зупинити','Stop','Zatrzymaj','Stoppen','Arrêter','Detener'),
 shorter:d('Коротше','Shorter','Krócej','Kürzer','Plus court','Más breve'),
 softer:d('М’якше','Softer','Łagodniej','Freundlicher','Plus doux','Más amable'),
 formal:d('Офіційніше','Formal','Formalniej','Formeller','Plus formel','Más formal'),
 target:d('Мова перекладу','Translate to','Język docelowy','Zielsprache','Langue cible','Idioma de destino'),
 source:d('Введіть або вставте текст','Enter or paste text','Wpisz lub wklej tekst','Text eingeben oder einfügen','Saisissez ou collez le texte','Escribe o pega texto'),
 output:d('Результат · можна редагувати','Result · editable','Wynik · edytowalny','Ergebnis · bearbeitbar','Résultat · modifiable','Resultado · editable'),
 copy:d('Копіювати','Copy','Kopiuj','Kopieren','Copier','Copiar'),
 copied:d('Скопійовано','Copied','Skopiowano','Kopiert','Copié','Copiado'),
 save:d('Зберегти','Save','Zapisz','Speichern','Enregistrer','Guardar'),
 saved:d('Збережено','Saved','Zapisano','Gespeichert','Enregistré','Guardado'),
 example:d('Приклад','Try example','Przykład','Beispiel','Exemple','Ejemplo'),
 think:d('Збираю дані…','Gathering data…','Zbieram dane…','Sammle Daten…','Collecte des données…','Recopilando datos…'),
 analyze:d('Аналізую локально…','Analyzing locally…','Analizuję lokalnie…','Analysiere lokal…','Analyse locale…','Analizando localmente…'),
 compose:d('Формую відповідь…','Preparing result…','Przygotowuję wynik…','Bereite Ergebnis vor…','Préparation du résultat…','Preparando resultado…'),
 done:d('Готово','Done','Gotowe','Fertig','Terminé','Listo'),
 canceled:d('Зупинено','Stopped','Zatrzymano','Angehalten','Arrêté','Detenido'),
 empty:d('Поки нічого немає','Nothing yet','Na razie pusto','Noch nichts','Rien pour le moment','Aún no hay nada'),
 clear:d('Очистити історію','Clear history','Wyczyść historię','Verlauf löschen','Effacer l’historique','Borrar historial'),
 noInput:d('Спочатку введіть текст.','Enter text first.','Najpierw wpisz tekst.','Zuerst Text eingeben.','Saisissez d’abord du texte.','Escribe texto primero.'),
 noUnread:d('Усі чати прочитані. Ви вже в курсі!','All chats are read. You’re up to date!','Wszystkie czaty przeczytane. Jesteś na bieżąco!','Alle Chats sind gelesen. Alles aktuell!','Tous les chats sont lus. Vous êtes à jour !','Todos los chats están leídos. ¡Estás al día!'),
 unread:d('Непрочитані повідомлення','Unread messages','Nieprzeczytane wiadomości','Ungelesene Nachrichten','Messages non lus','Mensajes sin leer'),
 transMissing:d('Немає готової транскрипції. Автоматичне розпізнавання аудіо в цьому демо недоступне.','No existing transcript. Automatic audio recognition is unavailable in this demo.','Brak gotowej transkrypcji. Automatyczne rozpoznawanie dźwięku nie jest dostępne w demo.','Kein Transkript vorhanden. Automatische Spracherkennung ist in dieser Demo nicht verfügbar.','Aucune transcription. La reconnaissance audio automatique est indisponible dans cette démo.','No hay transcripción. El reconocimiento automático de audio no está disponible en esta demo.'),
 voiceLabel:d('Існуюча транскрипція (текстовий зразок)','Existing transcript (text sample)','Istniejąca transkrypcja (próbka tekstowa)','Vorhandenes Transkript (Textbeispiel)','Transcription existante (exemple textuel)','Transcripción existente (muestra textual)'),
 eventTitle:d('Назва події','Event title','Nazwa wydarzenia','Termintitel','Titre de l’événement','Nombre del evento'),
 date:d('Дата','Date','Data','Datum','Date','Fecha'),
 time:d('Час','Time','Godzina','Uhrzeit','Heure','Hora'),
 circle:d('Коло','Circle','Krąg','Kreis','Cercle','Círculo'),
 personal:d('Мої нотатки (локально)','Personal notes (local)','Moje notatki (lokalnie)','Eigene Notizen (lokal)','Mes notes (locales)','Mis notas (locales)'),
 eventSave:d('Зберегти подію','Save event','Zapisz wydarzenie','Termin speichern','Enregistrer l’événement','Guardar evento'),
 eventSaved:d('Подію збережено локально','Event saved locally','Wydarzenie zapisane lokalnie','Termin lokal gespeichert','Événement enregistré localement','Evento guardado localmente'),
 eventIncomplete:d('Уточніть назву й дату.','Check the title and date.','Uzupełnij tytuł i datę.','Titel und Datum prüfen.','Vérifiez le titre et la date.','Comprueba el nombre y la fecha.'),
 detected:d('Виявлено','Detected','Wykryto','Erkannt','Détecté','Detectado'),
 missing:d('Не вказано — уточніть','Not specified — please check','Nie podano — uzupełnij','Nicht angegeben — bitte prüfen','Non précisé — vérifiez','Sin especificar — verifica'),
 check:d('Перевірте дату й час перед збереженням.','Review the date and time before saving.','Sprawdź datę i czas przed zapisaniem.','Datum und Uhrzeit vor dem Speichern prüfen.','Vérifiez date et heure avant d’enregistrer.','Revisa fecha y hora antes de guardar.'),
 unsupported:d('Немає відповідника в локальному словнику. Оригінальний текст не змінено.','No match in the local dictionary. Original text kept unchanged.','Brak zwrotu w lokalnym słowniku. Zachowano tekst oryginalny.','Kein Eintrag im lokalen Wörterbuch. Original bleibt unverändert.','Pas d’équivalent dans le lexique local. Texte original conservé.','No hay equivalencia en el diccionario local. Se conserva el texto original.'),
 matched:d('Знайдено фразу у вбудованому словнику.','Matched a phrase in the built-in dictionary.','Znaleziono zwrot we wbudowanym słowniku.','Satz im integrierten Wörterbuch gefunden.','Phrase reconnue dans le lexique intégré.','Frase encontrada en el diccionario integrado.'),
 rules:d('Результат простих правил, перевірте зміст.','Rule-based result, please check the meaning.','Wynik reguł, sprawdź sens.','Regelbasiertes Ergebnis, bitte Inhalt prüfen.','Résultat par règles, vérifiez le sens.','Resultado por reglas, comprueba el significado.'),
 none:d('Не знайдено','Not found','Nie znaleziono','Nicht gefunden','Introuvable','No encontrado'),
 active:d('Готовий допомогти','Ready to help','Gotowy do pomocy','Bereit zu helfen','Prêt à vous aider','Listo para ayudar'),
 notes:d('Збережені події','Saved events','Zapisane wydarzenia','Gespeicherte Termine','Événements enregistrés','Eventos guardados'),
 chats:d('чатів','chats','czatów','Chats','conversations','chats'),
 show:d('Відкрити','Open','Otwórz','Öffnen','Ouvrir','Abrir'),
 edit:d('Зберегти зміни','Save changes','Zapisz zmiany','Änderungen speichern','Enregistrer les modifications','Guardar cambios')
};
const txt=k=>L(labels[k]||k);
const modes=['digest','rewrite','translate','event','voice'];
const icon={digest:'▤',rewrite:'✎',translate:'文',event:'◷',voice:'≋',history:'◴'};
const data=()=>{const x=H.state.intelligence;if(!x||typeof x!=='object'||Array.isArray(x))H.state.intelligence={history:[],events:[]};const s=H.state.intelligence;if(!Array.isArray(s.history))s.history=[];if(!Array.isArray(s.events))s.events=[];return s;};
let current='digest', source='', tone='shorter', target='en', voiceId='', result=null, running=false, stage='active', generation=0, chain=[];
const sample=(mode)=>({rewrite:T('Привіт, мені здається, що, можливо, варто перенести зустріч, тому що я сьогодні трошки запізнююсь. Дякую за розуміння.','Hi, I think maybe we should move the meeting because I am running a little late today. Thanks for understanding.','Hej, chyba powinniśmy przełożyć spotkanie, bo trochę się spóźniam. Dziękuję za zrozumienie.','Hallo, vielleicht sollten wir das Treffen verschieben, weil ich mich etwas verspäte. Danke für dein Verständnis.','Salut, je pense qu’on devrait peut-être déplacer le rendez-vous, car je serai un peu en retard. Merci de ta compréhension.','Hola, quizá debamos cambiar la reunión porque hoy llegaré un poco tarde. Gracias por entenderlo.'),translate:T('Дякую за допомогу!','Thank you for your help!','Dziękuję za pomoc!','Danke für deine Hilfe!','Merci pour ton aide !','¡Gracias por tu ayuda!'),event:T('Зустріч у кав’ярні завтра о 18:30.','Café meetup tomorrow at 18:30.','Spotkanie w kawiarni jutro o 18:30.','Treffen im Café morgen um 18:30.','Rendez-vous au café demain à 18h30.','Encuentro en el café mañana a las 18:30.')})[mode]||'';
const clean=s=>String(s).normalize('NFKC').toLocaleLowerCase().trim().replace(/[.!?¡¿,;:]+$/u,'').replace(/^([¡¿])+/, '').replace(/\s+/g,' ').replace(/[’‘]/g,"'").trim();
const dict=[
d('Привіт','Hello','Cześć','Hallo','Salut','Hola'),d('Доброго ранку','Good morning','Dzień dobry','Guten Morgen','Bonjour','Buenos días'),d('Добрий вечір','Good evening','Dobry wieczór','Guten Abend','Bonsoir','Buenas tardes'),
d('Дякую','Thank you','Dziękuję','Danke','Merci','Gracias'),d('Дякую за допомогу','Thank you for your help','Dziękuję za pomoc','Danke für deine Hilfe','Merci pour ton aide','Gracias por tu ayuda'),d('Будь ласка','Please','Proszę','Bitte','S’il vous plaît','Por favor'),
d('Як справи','How are you','Jak się masz','Wie geht es dir','Comment vas-tu','Cómo estás'),d('Усе добре','All is well','Wszystko dobrze','Alles gut','Tout va bien','Todo está bien'),d('До зустрічі','See you','Do zobaczenia','Bis später','À bientôt','Hasta luego'),
d('На добраніч','Good night','Dobranoc','Gute Nacht','Bonne nuit','Buenas noches'),d('Я запізнююсь','I am running late','Spóźnię się','Ich verspäte mich','Je suis en retard','Voy con retraso'),d('Де ти','Where are you','Gdzie jesteś','Wo bist du','Où es-tu','Dónde estás'),
d('Я вже в дорозі','I am on my way','Już jadę','Ich bin unterwegs','Je suis en route','Estoy en camino'),d('Побачимось завтра','See you tomorrow','Do zobaczenia jutro','Bis morgen','À demain','Hasta mañana'),d('Зателефонуй мені','Call me','Zadzwoń do mnie','Ruf mich an','Appelle-moi','Llámame'),
d('Гарного дня','Have a nice day','Miłego dnia','Schönen Tag','Bonne journée','Que tengas un buen día'),d('Вітаю з днем народження','Happy birthday','Wszystkiego najlepszego','Alles Gute zum Geburtstag','Joyeux anniversaire','Feliz cumpleaños'),d('Я не розумію','I don’t understand','Nie rozumiem','Ich verstehe nicht','Je ne comprends pas','No entiendo'),
d('Скільки це коштує','How much does it cost','Ile to kosztuje','Wie viel kostet das','Combien ça coûte','Cuánto cuesta'),d('Де зустрінемось','Where shall we meet','Gdzie się spotkamy','Wo treffen wir uns','Où se retrouve-t-on','Dónde nos encontramos'),d('Можеш допомогти мені','Can you help me','Czy możesz mi pomóc','Kannst du mir helfen','Peux-tu m’aider','Puedes ayudarme'),
d('Вибач','Sorry','Przepraszam','Entschuldigung','Désolé','Lo siento'),d('Так','Yes','Tak','Ja','Oui','Sí'),d('Ні','No','Nie','Nein','Non','No'),d('Чудова ідея','Great idea','Świetny pomysł','Tolle Idee','Bonne idée','Buena idea'),d('Погоджуюсь','I agree','Zgadzam się','Ich stimme zu','Je suis d’accord','Estoy de acuerdo')
];
function translate(s,to){let hit=0;const out=s.split(/(?<=[.!?])\s+|\n+/u).map(part=>{const row=dict.find(r=>r.some(a=>clean(a)===clean(part)));if(!row)return part;hit++;const punct=part.match(/[.!?]$/)?.[0]||'';return row[languages.indexOf(to)] + punct;}).join('\n');return {text:out,note:hit?(hit===s.split(/(?<=[.!?])\s+|\n+/u).length?txt('matched'):txt('matched')+' '+txt('unsupported')):txt('unsupported'),matched:hit};}
function rewrite(s,kind){
 const lc=lang(), orig=s.trim().replace(/\s+/g,' ');
 const fillers={uk:/\b(?:мені здається|можливо|трошки|тобто|насправді|в принципі)\b,?\s*/giu,en:/\b(?:I think|maybe|a little|actually|basically|you know)\b,?\s*/gi,pl:/\b(?:chyba|trochę|właściwie|w zasadzie)\b,?\s*/giu,de:/\b(?:vielleicht|ein bisschen|eigentlich|sozusagen)\b,?\s*/giu,fr:/\b(?:je pense que|peut-être|un peu|en fait)\b,?\s*/giu,es:/\b(?:quizá|un poco|en realidad|básicamente)\b,?\s*/giu};
 // Non-Latin word boundaries are handled separately to avoid dropping legitimate letters.
 if(kind==='shorter'){
   let v=lc==='uk'?orig.replace(/(^|[ ,])(?:мені здається,?|можливо,?|трошки|тобто,?|насправді|в принципі)(?=\s|$)/giu,'$1'):orig.replace(fillers[lc]||fillers.en,'');
   v=v.replace(/\s+/g,' ').replace(/([,;])\s*[,;]/g,'$1').trim();if(v.length>200){const sentences=v.match(/[^.!?]+[.!?]?/g)||[v];v=sentences.slice(0,2).join(' ').trim();if(v.length>200){const cut=v.lastIndexOf(' ',190);v=v.slice(0,cut>50?cut:190).trim()+'…';}}
   return {text:v||orig,note:txt('rules')};
 }
 const greetings=kind==='formal'?d('Добрий день!','Hello,','Dzień dobry,','Guten Tag,','Bonjour,','Buenos días,'):d('Будь ласка,','Could we please','Proszę,','Könnten wir bitte','S’il vous plaît,','Por favor,');
 const thanks=kind==='formal'?d('Дякую за розуміння.','Thank you for your understanding.','Dziękuję za zrozumienie.','Vielen Dank für Ihr Verständnis.','Merci de votre compréhension.','Gracias por su comprensión.'):d('Дякую!','Thank you!','Dziękuję!','Danke!','Merci !','¡Gracias!');
 let v=orig.replace(/!{2,}/g,'!');
 if(kind==='formal'){
   v=v.replace(/^(привіт|hi|hey|salut|hallo|cześć|hola)[!,.]?\s+/iu,'');
   const formalAlready=/^(добрий день|доброго дня|hello|bonjour|guten tag|dzień dobry|buenos días)/iu.test(v);
   v=(formalAlready?v:L(greetings)+'\n'+v)+(new RegExp('дякую|thank|dziękuj|dank|merci|gracias','iu').test(v)?'':'\n'+L(thanks));
 }else{
   const commands={uk:[[/^надішли(?:те)?\s/iu,'Будь ласка, надішли '],[/^зроби(?:ть)?\s/iu,'Будь ласка, зроби '],[/^дай\s/iu,'Будь ласка, дай ']],en:[[/^send\s/i,'Please send '],[/^do\s/i,'Please do '],[/^give\s/i,'Please give ']],pl:[[/^wyślij\s/iu,'Proszę, wyślij ']],de:[[/^schick\s/iu,'Bitte schick ']],fr:[[/^envoie\s/iu,'S’il te plaît, envoie ']],es:[[/^envía\s/iu,'Por favor, envía ']]};
   for(const [pattern,repl] of commands[lc]||commands.en){if(pattern.test(v)){v=v.replace(pattern,repl);break;}}
   if(!new RegExp('дякую|thank|dziękuj|dank|merci|gracias','iu').test(v))v+='\n'+L(thanks);
 }
 return {text:v,note:txt('rules')};
}
const iso=dt=>dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');
const validDate=(yy,mm,dd)=>{const date=new Date(yy,mm-1,dd);return date.getFullYear()===yy&&date.getMonth()===mm-1&&date.getDate()===dd?iso(date):''};
function detectEvent(s,now=new Date()){
 let date='',at='';const v=s.toLocaleLowerCase();let m;
 if((m=v.match(/\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/)))date=validDate(+m[1],+m[2],+m[3]);
 else if((m=v.match(/(?:^|\s)(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?(?=\D|$)/))){let y=m[3]?+m[3]:now.getFullYear();if(y<100)y+=2000;date=validDate(y,+m[2],+m[1]);}
 else if(/завтра|tomorrow|jutro|morgen|demain|mañana/u.test(v)){const n=new Date(now);n.setDate(n.getDate()+1);date=iso(n);}
 else if(/сьогодні|today|dzisiaj|dziś|heute|aujourd’hui|aujourd'hui|hoy/u.test(v))date=iso(now);
 else {const names=[/неділю|неділя|sunday|niedziel|sonntag|dimanche|domingo/u,/понеділок|monday|poniedziałek|montag|lundi|lunes/u,/вівторок|tuesday|wtorek|dienstag|mardi|martes/u,/середу|середа|wednesday|środa|środę|mittwoch|mercredi|miércoles/u,/четвер|thursday|czwartek|donnerstag|jeudi|jueves/u,/п'ятниц|п’ятниц|пятниц|friday|piątek|freitag|vendredi|viernes/u,/суботу|субота|saturday|sobot|samstag|samedi|sábado/u];const day=names.findIndex(r=>r.test(v));if(day>=0){const n=new Date(now);n.setDate(n.getDate()+((day-n.getDay()+7)%7));date=iso(n);}}
 if((m=v.match(/(?:^|[^\d])(\d{1,2})\s*[:h]\s*(\d{2})(?:\s*(am|pm))?(?=\D|$)/i))){let h=+m[1],mi=+m[2];if(m[3])h=(h%12)+(m[3].toLowerCase()==='pm'?12:0);if(h<24&&mi<60)at=String(h).padStart(2,'0')+':'+String(mi).padStart(2,'0');}
 else if((m=v.match(/(?:^|\s)(?:о|at|o|um|à|a las)\s+(\d{1,2})(?:\s*(am|pm))?(?=\D|$)/iu))){let h=+m[1];if(m[2])h=(h%12)+(m[2].toLowerCase()==='pm'?12:0);if(h<24)at=String(h).padStart(2,'0')+':00';}
 let title=s.trim().split(/[\n.!?]/)[0].slice(0,100);
 return {title,date,at};
}
const clip=(s,n=130)=>s.length>n?s.slice(0,n-1)+'…':s;
function chatName(c){return lang()==='uk'?c.name:(c.nameInt||c.name)}
function digest(){const rows=(H.state.chats||[]).filter(c=>Number(c.unread)>0);if(!rows.length)return {text:txt('noUnread'),note:txt('rules')};
 const count=rows.reduce((a,c)=>a+Number(c.unread||0),0);
 return {text:txt('unread')+': '+count+' · '+rows.length+' '+txt('chats')+'\n\n'+rows.map(c=>{const recent=(c.messages||[]).filter(m=>!m.own).slice(-Math.min(Number(c.unread),3));const lines=recent.map(m=>clip(L(m.transcript||m.text||m.filename)));return '• '+chatName(c)+' ('+c.unread+')\n  '+(lines.join('\n  ')||L(c.preview)||'—');}).join('\n\n'),note:txt('rules')};
}
const voiceRows=()=> (H.state.chats||[]).flatMap(c=>(c.messages||[]).filter(m=>m.kind==='voice').map(m=>({id:c.id+':'+m.id,c,m})));
function voiceSummary(){const row=voiceRows().find(x=>x.id===voiceId);const tr=source.trim()||L(row?.m.transcript);if(!tr)return {text:txt('transMissing'),note:txt('local')};return {text:txt('voiceLabel')+':\n'+tr+'\n\n'+txt('digest')+':\n'+rewrite(tr,'shorter').text,note:txt('rules')};}
function produce(){if(current==='digest')return digest();if(current==='rewrite')return rewrite(source,tone);if(current==='translate')return translate(source,target);if(current==='voice')return voiceSummary();if(current==='event'){const ev=detectEvent(source);return {text:txt('eventTitle')+': '+ev.title+'\n'+txt('date')+': '+(ev.date||txt('missing'))+'\n'+txt('time')+': '+(ev.at||txt('missing')),note:txt('check'),event:ev};}return {text:'',note:''};}
function el(id){return document.getElementById(id);}
function card(k){return '<button type="button" class="hi-tool '+(current===k?'is-active':'')+'" aria-pressed="'+(current===k)+'" onclick="H.intel.select(\''+k+'\')"><span class="hi-tool-icon">'+icon[k]+'</span><span>'+E(txt(k))+'</span></button>';}
function refresh(){
 const host=el('hi-root');if(!host)return;host.classList.toggle('hi-reduced',H.state.design?.motion===false);
 const rows=voiceRows();if(!voiceId&&rows.length)voiceId=rows[0].id;
 const input=current==='digest'?'<div class="hi-summary-count"><b>'+E((H.state.chats||[]).filter(c=>Number(c.unread)>0).length)+'</b><span>'+E(txt('chats'))+' · '+E(txt('unread'))+'</span></div>':current==='history'?'':(current==='voice'?'<label class="hi-label">'+E(txt('voiceLabel'))+'<select id="hi-voice" class="input" onchange="H.intel.voice(this.value)">'+rows.map(x=>'<option value="'+E(x.id)+'" '+(voiceId===x.id?'selected':'')+'>'+E(chatName(x.c))+' · '+E(x.m.time||'')+(x.m.transcript?' ✓':'')+'</option>').join('')+'</select></label>':'')+'<label class="hi-label">'+E(txt('source'))+'<textarea class="input hi-input" id="hi-input" maxlength="3000" oninput="H.intel.input(this.value)" placeholder="'+E(txt('source'))+'">'+E(source)+'</textarea></label>';
 const opts=current==='rewrite'?'<div class="hi-options">'+['shorter','softer','formal'].map(k=>'<button class="hi-pill '+(tone===k?'is-active':'')+'" aria-pressed="'+(tone===k)+'" onclick="H.intel.setTone(\''+k+'\')">'+E(txt(k))+'</button>').join('')+'</div>':current==='translate'?'<label class="hi-label">'+E(txt('target'))+'<select class="input" id="hi-target" onchange="H.intel.setTarget(this.value)">'+(H.langs||languages.map(code=>({code,name:code}))).map(l=>'<option value="'+E(l.code)+'" '+(target===l.code?'selected':'')+'>'+E(l.name)+'</option>').join('')+'</select></label>':'';
 host.innerHTML='<div class="hi-hero"><div class="hi-orb '+(running?'is-thinking':'')+'" aria-hidden="true"><i></i><i></i><i></i><span>H</span></div><div class="hi-hero-copy"><strong>'+E(txt('subtitle'))+'</strong><div id="hi-stage" role="status" aria-live="polite"><i></i>'+E(txt(stage))+'</div></div><span class="hi-beta">LAB</span></div><p class="hi-disclaimer">'+E(txt('local'))+'</p><div class="hi-heading">'+E(txt('choose'))+'</div><div class="hi-tools">'+[...modes,'history'].map(card).join('')+'</div>'+(current==='history'?historyHTML():'<div class="hi-panel"><h3>'+E(txt(current))+'</h3><p>'+E(txt(current+'Desc'))+'</p>'+input+opts+'<div class="hi-actions">'+(sample(current)?'<button class="secondary-btn" onclick="H.intel.example()">'+E(txt('example'))+'</button>':'')+'<button class="primary-btn hi-run" onclick="H.intel.'+(running?'stop':'run')+'()">'+(running?'■ ':'✦ ')+E(txt(running?'stop':'run'))+'</button></div></div><div id="hi-result"></div>');
 if(result&&current!=='history')renderResult();
}
function historyHTML(){const s=data();return '<div class="hi-panel"><div class="hi-panel-top"><h3>'+E(txt('history'))+'</h3><button class="hi-text-btn" onclick="H.intel.clear()">'+E(txt('clear'))+'</button></div>'+(s.history.length?s.history.map((r,i)=>'<button class="hi-history-row" onclick="H.intel.restore('+i+')"><span class="hi-tool-icon">'+(icon[r.mode]||'✦')+'</span><span><b>'+E(txt(r.mode))+'</b><small>'+E(clip(r.text,85))+'</small></span><span>›</span></button>').join(''):'<p>'+E(txt('empty'))+'</p>')+'<h3 class="hi-notes-title">'+E(txt('notes'))+'</h3>'+(s.events.length?s.events.map(ev=>'<div class="hi-event-note"><b>'+E(ev.title)+'</b><small>'+E(ev.date)+' · '+E(ev.at||'—')+'</small></div>').join(''):'<p>'+E(txt('empty'))+'</p>')+'</div>';}
function renderResult(){const host=el('hi-result');if(!host||!result)return;host.innerHTML='<div class="hi-result-card"><div class="hi-result-heading"><span>✦</span><strong>'+E(txt('output'))+'</strong></div><textarea id="hi-output" class="input hi-output" maxlength="5000" oninput="H.intel.edit(this.value)" rows="5">'+E(result.text||'')+'</textarea><p>'+E(result.note||'')+'</p><div class="hi-actions"><button class="secondary-btn" onclick="H.intel.copy()">'+E(txt('copy'))+'</button><button class="primary-btn" onclick="H.intel.saveResult()">'+E(txt('edit'))+'</button></div>'+(result.event?eventHTML(result.event):'')+'</div>';}
function eventHTML(ev){return '<div class="hi-event-form"><label class="hi-label">'+E(txt('eventTitle'))+'<input id="hi-event-title" class="input" maxlength="100" value="'+E(ev.title)+'"></label><div class="hi-event-grid"><label class="hi-label">'+E(txt('date'))+'<input type="date" id="hi-event-date" class="input" value="'+E(ev.date)+'" required></label><label class="hi-label">'+E(txt('time'))+'<input type="time" id="hi-event-time" class="input" value="'+E(ev.at)+'"></label></div><label class="hi-label">'+E(txt('circle'))+'<select id="hi-event-circle" class="input"><option value="">'+E(txt('personal'))+'</option>'+((H.state.spCircles||[]).map(c=>'<option value="'+E(c.id)+'">'+E(L(c.name))+'</option>').join(''))+'</select></label><button class="primary-btn" onclick="H.intel.saveEvent()">'+E(txt('eventSave'))+'</button></div>';}
function cancel(reset=false){generation++;chain.forEach(clearTimeout);chain=[];running=false;if(!reset)stage='canceled';}
function keep(){const s=data();if(!result?.text?.trim())return;const item={mode:current,text:result.text,note:result.note,event:result.event||null,at:new Date().toISOString()};if(s.history[0]?.text!==item.text||s.history[0]?.mode!==item.mode)s.history.unshift(item);else Object.assign(s.history[0],item);s.history=s.history.slice(0,20);H.save();}
function stageNow(k){stage=k;const node=el('hi-stage');if(node){node.innerHTML='<i></i>'+E(txt(stage));}}
const api = {
 open(mode='digest',text=''){cancel(true);current=modes.includes(mode)||mode==='history'?mode:'digest';source=String(text??'');result=null;stage='active';H.modal(txt('title'),'<div id="hi-root" class="hi-root"></div>');refresh();},
 select(k){if(![...modes,'history'].includes(k))return;cancel(true);current=k;source='';result=null;stage='active';refresh();},
 input(v){source=String(v??'').slice(0,3000);}, setTone(v){if(['shorter','softer','formal'].includes(v)){tone=v;refresh();}},setTarget(v){if(languages.includes(v))target=v;},
 voice(v){voiceId=v;source='';refresh();},example(){source=sample(current);refresh();},
 run(){if(running)return;if(['rewrite','translate','event'].includes(current)&&!source.trim()){H.toast(txt('noInput'));return;}cancel(true);result=null;running=true;stage='think';refresh();const mine=generation;const live=()=>mine===generation&&!!el('hi-root');const reduced=H.state.design?.motion===false||window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;const times=reduced?[0,0,0]:[320,760,1300];
 chain.push(setTimeout(()=>{if(live())stageNow('analyze');},times[0]),setTimeout(()=>{if(live())stageNow('compose');},times[1]),setTimeout(()=>{if(!live())return;const full=produce();if(reduced){running=false;stage='done';result=full;refresh();keep();return;}const finalText=full.text;result={text:'',note:full.note};refresh();const chars=Array.from(finalText),step=Math.max(1,Math.ceil(chars.length/15));let pos=0;const reveal=()=>{if(!live())return;pos=Math.min(chars.length,pos+step);result.text=chars.slice(0,pos).join('');const output=el('hi-output');if(output)output.value=result.text;if(pos<chars.length){chain.push(setTimeout(reveal,36));}else{running=false;stage='done';result=full;refresh();keep();}};reveal();},times[2]));},
 stop(){cancel();result=null;refresh();},edit(s){if(result)result.text=String(s||'').slice(0,5000);},
 async copy(){if(!result)return;const text=el('hi-output')?.value||result.text;try{await navigator.clipboard.writeText(text);H.toast(txt('copied'));}catch{const ta=el('hi-output');ta?.select();try{if(document.execCommand('copy'))H.toast(txt('copied'));else H.toast(txt('copy'));}catch{H.toast(txt('copy'));}}},
 saveResult(){if(result){keep();H.toast(txt('saved'));}},
 saveEvent(){if(!result?.event)return;const title=el('hi-event-title')?.value.trim(),date=el('hi-event-date')?.value,at=el('hi-event-time')?.value||'',circle=el('hi-event-circle')?.value||'';if(!title||!date){H.toast(txt('eventIncomplete'));return;}const ev={id:'intel-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),title,date,at,going:false};const s=data(),c=(H.state.spCircles||[]).find(x=>x.id===circle);if(c){if(!Array.isArray(c.events))c.events=[];c.events.push(ev);}s.events.unshift({...ev,circle});s.events=s.events.slice(0,30);result.event={title,date,at};H.save();H.toast(txt('eventSaved'));result.note=txt('eventSaved');renderResult();},
 restore(i){const r=data().history[i];if(!r)return;cancel(true);current=modes.includes(r.mode)?r.mode:'digest';result={text:r.text,note:r.note,event:r.event||null};stage='done';source='';refresh();},
 clear(){const s=data();s.history=[];H.save();refresh();},
 _test:{translate,rewrite,detectEvent,digest,voiceRows,dict}
};
H.intel=api;
})();
