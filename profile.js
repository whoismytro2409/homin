(() => {
  'use strict';
  const H = window.H, t = (...v) => H.t(...v), esc = v => H.esc(String(v??''));
  const A = (key) => T[key] ? t(...T[key]) : key;
  const T = {
    me:['Я','Me','Ja','Ich','Moi','Yo'],
    profile:['Мій профіль','My profile','Mój profil','Mein Profil','Mon profil','Mi perfil'],
    edit:['Редагувати','Edit','Edytuj','Bearbeiten','Modifier','Editar'],
    editProfile:['Редагувати профіль','Edit profile','Edytuj profil','Profil bearbeiten','Modifier le profil','Editar perfil'],
    name:['Ім’я','Name','Imię','Name','Nom','Nombre'],
    about:['Про мене','About me','O mnie','Über mich','À propos','Sobre mí'],
    username:['Ім’я користувача','Username','Nazwa użytkownika','Benutzername','Identifiant','Usuario'],
    account:['Обліковий запис','Account','Konto','Konto','Compte','Cuenta'],
    settings:['Налаштування','Settings','Ustawienia','Einstellungen','Paramètres','Ajustes'],
    general:['Загальні','General','Ogólne','Allgemein','Général','General'],
    language:['Мова','Language','Język','Sprache','Langue','Idioma'],
    appearance:['Оформлення','Appearance','Wygląd','Darstellung','Apparence','Apariencia'],
    theme:['Тема','Theme','Motyw','Design','Thème','Tema'],
    light:['Світла','Light','Jasny','Hell','Clair','Claro'],
    dark:['Темна','Dark','Ciemny','Dunkel','Sombre','Oscuro'],
    auto:['Системна','System','Systemowy','System','Système','Sistema'],
    status:['Мій статус','My status','Mój status','Mein Status','Mon statut','Mi estado'],
    available:['На зв’язку','Available','Dostępny','Erreichbar','Disponible','Disponible'],
    slow:['Відповідаю повільно','Slow replies','Odpisuję wolno','Antworte langsam','Réponses lentes','Respuestas lentas'],
    focused:['Зосереджений','Focused','Skupiony','Konzentriert','Concentré','Concentrado'],
    traveling:['У дорозі','Traveling','W podróży','Unterwegs','En déplacement','De viaje'],
    offline:['День без месенджера','Offline day','Dzień offline','Offline-Tag','Journée hors ligne','Día sin conexión'],
    tired:['Соціальна батарейка 3%','Social battery 3%','Bateria społeczna 3%','Sozialer Akku 3%','Batterie sociale 3 %','Batería social 3 %'],
    quiet:['Тихий режим','Quiet Mode','Modo ciszy','Ruhemodus','Mode silencieux','Modo silencio'],
    quietDesc:['Залишайся на зв’язку без зайвих сповіщень','Stay connected without the noise','Bądź w kontakcie bez hałasu','In Kontakt bleiben ohne Lärm','Rester connecté sans bruit','Conéctate sin ruido'],
    hour:['1 година','1 hour','1 godzina','1 Stunde','1 heure','1 hora'],
    four:['4 години','4 hours','4 godziny','4 Stunden','4 heures','4 horas'],
    morning:['До ранку','Until morning','Do rana','Bis morgen früh','Jusqu’au matin','Hasta mañana'],
    forever:['До вимкнення','Until turned off','Do wyłączenia','Bis zum Ausschalten','Jusqu’à désactivation','Hasta desactivar'],
    active:['Активно','Active','Aktywny','Aktiv','Actif','Activo'],
    off:['Вимкнено','Off','Wyłączony','Aus','Désactivé','Desactivado'],
    on:['Увімкнено','On','Włączony','An','Activé','Activado'],
    notifications:['Сповіщення','Notifications','Powiadomienia','Benachrichtigungen','Notifications','Notificaciones'],
    previews:['Попередній перегляд','Message previews','Podgląd wiadomości','Nachrichtenvorschau','Aperçu des messages','Vista previa'],
    sounds:['Звуки','Sounds','Dźwięki','Töne','Sons','Sonidos'],
    mentions:['Лише згадки','Mentions only','Tylko wzmianki','Nur Erwähnungen','Mentions uniquement','Solo menciones'],
    updates:['Новини каналів','Channel updates','Aktualizacje kanałów','Kanal-Updates','Actualités des chaînes','Actualizaciones de canales'],
    lowData:['Економія трафіку','Low data mode','Oszczędzanie danych','Datensparmodus','Économie de données','Ahorro de datos'],
    privacy:['Конфіденційність','Privacy','Prywatność','Datenschutz','Confidentialité','Privacidad'],
    privacyNote:['Це демонстраційні налаштування. Справжнє наскрізне шифрування і віддалені облікові записи не підключені.','These are demo settings. Real end-to-end encryption and remote accounts are not connected.','To ustawienia demonstracyjne. Nie podłączono rzeczywistego szyfrowania end-to-end ani kont zdalnych.','Dies sind Demo-Einstellungen. Echte Ende-zu-Ende-Verschlüsselung und Fernkonten sind nicht verbunden.','Ces réglages sont simulés. Le chiffrement de bout en bout et les comptes distants ne sont pas connectés.','Estos ajustes son de demostración. No hay cifrado de extremo a extremo real ni cuentas remotas.'],
    readReceipts:['Звіти про прочитання','Read receipts','Potwierdzenia odczytu','Lesebestätigungen','Accusés de lecture','Confirmaciones de lectura'],
    onlineStatus:['Статус онлайн','Online status','Status online','Onlinestatus','Statut en ligne','Estado en línea'],
    requests:['Запити від незнайомих','Requests from strangers','Prośby od nieznajomych','Anfragen von Fremden','Demandes d’inconnus','Solicitudes de desconocidos'],
    devices:['Активні пристрої','Active devices','Aktywne urządzenia','Aktive Geräte','Appareils actifs','Dispositivos activos'],
    deviceNote:['Список пристроїв демонстраційний.','The device list is a simulation.','Lista urządzeń jest symulacją.','Die Geräteliste ist simuliert.','La liste des appareils est simulée.','La lista de dispositivos es simulada.'],
    current:['Цей браузер','This browser','Ta przeglądarka','Dieser Browser','Ce navigateur','Este navegador'],
    disconnect:['Від’єднати','Disconnect','Rozłącz','Trennen','Déconnecter','Desconectar'],
    connected:['Підключено','Connected','Połączono','Verbunden','Connecté','Conectado'],
    today:['Сьогодні','Today','Dzisiaj','Heute','Aujourd’hui','Hoy'],
    yesterday:['Вчора','Yesterday','Wczoraj','Gestern','Hier','Ayer'],
    vault:['Сховище Vault','Vault','Sejf Vault','Tresor Vault','Coffre Vault','Bóveda Vault'],
    vaultDesc:['Особисті нотатки та файли','Personal notes and files','Prywatne notatki i pliki','Persönliche Notizen und Dateien','Notes et fichiers personnels','Notas y archivos personales'],
    vaultNote:['Локальна демонстрація. Дані не зашифровані; не зберігайте тут паролі або конфіденційні файли.','Local demonstration. Data is not encrypted; do not store passwords or confidential files here.','Lokalna demonstracja. Dane nie są szyfrowane; nie przechowuj tu haseł ani poufnych plików.','Lokale Demonstration. Daten sind nicht verschlüsselt; hier keine Passwörter oder vertraulichen Dateien speichern.','Démonstration locale. Les données ne sont pas chiffrées ; ne stockez pas de mots de passe ni de fichiers confidentiels.','Demostración local. Los datos no están cifrados; no guardes contraseñas ni archivos confidenciales.'],
    note:['Нотатка','Note','Notatka','Notiz','Note','Nota'],
    newNote:['Нова нотатка','New note','Nowa notatka','Neue Notiz','Nouvelle note','Nueva nota'],
    title:['Назва','Title','Tytuł','Titel','Titre','Título'],
    content:['Текст','Content','Treść','Inhalt','Contenu','Contenido'],
    save:['Зберегти','Save','Zapisz','Speichern','Enregistrer','Guardar'],
    delete:['Видалити','Delete','Usuń','Löschen','Supprimer','Eliminar'],
    cancel:['Скасувати','Cancel','Anuluj','Abbrechen','Annuler','Cancelar'],
    addFile:['Додати файл','Add file','Dodaj plik','Datei hinzufügen','Ajouter un fichier','Añadir archivo'],
    fileLimit:['Максимальний розмір файлу — 256 КБ (демо).','Maximum file size is 256 KB (demo).','Maksymalny rozmiar pliku to 256 KB (demo).','Maximale Dateigröße: 256 KB (Demo).','Taille maximale du fichier : 256 Ko (démo).','Tamaño máximo del archivo: 256 KB (demo).'],
    storage:['Сховище та дані','Storage and data','Pamięć i dane','Speicher und Daten','Stockage et données','Almacenamiento y datos'],
    localStorage:['Локальне сховище','Local storage','Pamięć lokalna','Lokaler Speicher','Stockage local','Almacenamiento local'],
    export:['Експортувати демо-дані','Export demo data','Eksportuj dane demo','Demo-Daten exportieren','Exporter les données','Exportar datos demo'],
    reset:['Скинути демо-дані','Reset demo data','Zresetuj dane demo','Demo-Daten zurücksetzen','Réinitialiser les données','Restablecer datos demo'],
    resetNote:['Це видалить локальні чати, нотатки, налаштування та історію.','This removes local chats, notes, settings and history.','Usunie lokalne czaty, notatki, ustawienia i historię.','Lokale Chats, Notizen, Einstellungen und Verlauf werden gelöscht.','Les discussions, notes, paramètres et historiques locaux seront supprimés.','Eliminará chats, notas, ajustes e historial locales.'],
    plus:['Homin Plus','Homin Plus','Homin Plus','Homin Plus','Homin Plus','Homin Plus'],
    plusDesc:['Більше простору для розмов','More room for conversation','Więcej miejsca na rozmowy','Mehr Raum für Gespräche','Plus de place pour parler','Más espacio para conversar'],
    plusNote:['Концепт майбутньої підписки. Жодної оплати.','Future subscription concept. No payments.','Koncepcja przyszłej subskrypcji. Bez opłat.','Konzept eines zukünftigen Abos. Keine Zahlungen.','Concept d’abonnement futur. Aucun paiement.','Concepto de futura suscripción. Sin pagos.'],
    help:['Допомога та про застосунок','Help and about','Pomoc i informacje','Hilfe und Info','Aide et à propos','Ayuda y acerca de'],
    demo:['Демонстрація','Demo','Demo','Demo','Démo','Demo'],
    localNote:['Інтерактивний прототип. Дані лишаються у цьому браузері. Повідомлення й дзвінки симульовані.','Interactive prototype. Data remains in this browser. Messages and calls are simulated.','Interaktywny prototyp. Dane pozostają w tej przeglądarce. Wiadomości i połączenia są symulowane.','Interaktiver Prototyp. Daten bleiben in diesem Browser. Nachrichten und Anrufe sind simuliert.','Prototype interactif. Les données restent dans ce navigateur. Messages et appels sont simulés.','Prototipo interactivo. Los datos permanecen en este navegador. Los mensajes y llamadas son simulados.'],
    saved:['Збережено','Saved','Zapisano','Gespeichert','Enregistré','Guardado'],
    confirm:['Підтвердити','Confirm','Potwierdź','Bestätigen','Confirmer','Confirmar'],
    calls:['Дзвінки','Calls','Połączenia','Anrufe','Appels','Llamadas'],
    callSub:['Голосові й відеодзвінки','Voice and video calls','Połączenia głosowe i wideo','Sprach- und Videoanrufe','Appels vocaux et vidéo','Llamadas de voz y video'],
    callNew:['Новий дзвінок','New call','Nowe połączenie','Neuer Anruf','Nouvel appel','Nueva llamada'],
    all:['Усі','All','Wszystkie','Alle','Tous','Todas'],
    missed:['Пропущені','Missed','Nieodebrane','Verpasst','Manqués','Perdidas'],
    incoming:['Вхідний','Incoming','Przychodzące','Eingehend','Entrant','Entrante'],
    outgoing:['Вихідний','Outgoing','Wychodzące','Ausgehend','Sortant','Saliente'],
    missedCall:['Пропущений','Missed','Nieodebrane','Verpasst','Manqué','Perdida'],
    audio:['Аудіо','Audio','Audio','Audio','Audio','Audio'],
    video:['Відео','Video','Wideo','Video','Vidéo','Video'],
    ringing:['Виклик…','Ringing…','Dzwonienie…','Klingelt…','Sonnerie…','Llamando…'],
    connecting:['З’єднання…','Connecting…','Łączenie…','Verbinden…','Connexion…','Conectando…'],
    mic:['Мікрофон','Microphone','Mikrofon','Mikrofon','Micro','Micrófono'],
    speaker:['Динамік','Speaker','Głośnik','Lautsprecher','Haut-parleur','Altavoz'],
    camera:['Камера','Camera','Kamera','Kamera','Caméra','Cámara'],
    keypad:['Клавіатура','Keypad','Klawiatura','Tastatur','Clavier','Teclado'],
    end:['Завершити','End','Zakończ','Beenden','Terminer','Finalizar'],
    callDemo:['Симуляція дзвінка · камера лише для вас','Call simulation · camera local only','Symulacja połączenia · kamera tylko lokalnie','Anrufsimulation · Kamera nur lokal','Simulation d’appel · caméra locale','Simulación de llamada · cámara solo local'],
    noCalls:['Дзвінків ще немає','No calls yet','Brak połączeń','Noch keine Anrufe','Aucun appel','Sin llamadas'],
    clearLog:['Очистити історію','Clear history','Wyczyść historię','Verlauf löschen','Effacer l’historique','Borrar historial'],
    callBack:['Передзвонити','Call back','Oddzwoń','Zurückrufen','Rappeler','Devolver llamada'],
    duration:['Тривалість','Duration','Czas trwania','Dauer','Durée','Duración'],
    nameContact:['Ім’я контакту','Contact name','Nazwa kontaktu','Kontaktname','Nom du contact','Nombre del contacto'],
    typing:['Введіть ім’я','Enter a name','Wpisz imię','Namen eingeben','Saisir un nom','Escribe un nombre'],
    start:['Почати','Start','Rozpocznij','Starten','Démarrer','Iniciar'],
    back:['Назад','Back','Wróć','Zurück','Retour','Atrás'],
    emptyVault:['Тут ще нічого немає','Nothing here yet','Jeszcze nic tu nie ma','Hier ist noch nichts','Rien ici pour l’instant','Todavía no hay nada'],
    close:['Закрити','Close','Zamknij','Schließen','Fermer','Cerrar'],
    online:['На зв’язку','Online','Online','Online','En ligne','En línea']
  };
  Object.assign(T,{
    groupCall:['Груповий дзвінок','Group call','Połączenie grupowe','Gruppenanruf','Appel de groupe','Llamada grupal'],
    incomingDemo:['Вхідний дзвінок · демо','Incoming call demo','Przychodzące · demo','Eingehender Anruf · Demo','Appel entrant · démo','Llamada entrante · demo'],
    simulateIncoming:['Симуляція вхідного дзвінка','Simulate incoming call','Symuluj połączenie przychodzące','Eingehenden Anruf simulieren','Simuler un appel entrant','Simular llamada entrante'],
    accept:['Прийняти','Accept','Odbierz','Annehmen','Accepter','Aceptar'],
    decline:['Відхилити','Decline','Odrzuć','Ablehnen','Refuser','Rechazar'],
    incomingCall:['Вхідний дзвінок…','Incoming call…','Połączenie przychodzące…','Eingehender Anruf…','Appel entrant…','Llamada entrante…'],
    choosePeople:['Оберіть учасників','Choose participants','Wybierz uczestników','Teilnehmer auswählen','Choisir les participants','Elegir participantes'],
    twoPeople:['Оберіть щонайменше двох учасників','Choose at least two participants','Wybierz co najmniej dwóch uczestników','Mindestens zwei Teilnehmer auswählen','Choisissez au moins deux participants','Elige al menos dos participantes'],
    participants:['Учасники','Participants','Uczestnicy','Teilnehmende','Participants','Participantes'],
    reactions:['Реакції','Reactions','Reakcje','Reaktionen','Réactions','Reacciones'],
    cameraView:['Локальна камера','Local camera','Kamera lokalna','Lokale Kamera','Caméra locale','Cámara local'],
    cameraPending:['Очікування дозволу…','Waiting for camera permission…','Oczekiwanie na zezwolenie…','Warten auf Kamerafreigabe…','En attente de l’autorisation…','Esperando permiso de cámara…'],
    cameraDenied:['Доступ до камери не дозволено. Дозвольте камеру в налаштуваннях браузера або продовжіть без неї.','Camera permission was denied. Allow the camera in browser settings or continue without it.','Nie udzielono dostępu do kamery. Zezwól na kamerę w ustawieniach przeglądarki lub kontynuuj bez niej.','Kamerazugriff verweigert. Erlaube die Kamera im Browser oder fahre ohne sie fort.','Accès caméra refusé. Autorisez la caméra dans le navigateur ou continuez sans elle.','Permiso de cámara denegado. Permite la cámara en el navegador o continúa sin ella.'],
    cameraUnsupported:['Цей браузер не підтримує доступ до камери. На iPhone відкрийте Homin у Safari та спробуйте ще раз.','This browser does not support camera access. On iPhone, open Homin in Safari and try again.','Ta przeglądarka nie obsługuje dostępu do kamery. Na iPhonie otwórz Homin w Safari i spróbuj ponownie.','Dieser Browser unterstützt keinen Kamerazugriff. Öffne Homin auf dem iPhone in Safari und versuche es erneut.','Ce navigateur ne prend pas en charge la caméra. Sur iPhone, ouvrez Homin dans Safari et réessayez.','Este navegador no admite acceso a la cámara. En iPhone, abre Homin en Safari e inténtalo de nuevo.'],
    cameraPaused:['Камеру тимчасово призупинив пристрій.','The device temporarily paused the camera.','Urządzenie tymczasowo wstrzymało kamerę.','Das Gerät hat die Kamera vorübergehend angehalten.','L’appareil a mis temporairement la caméra en pause.','El dispositivo pausó temporalmente la cámara.'],
    cameraMissing:['Камера недоступна на цьому пристрої або зайнята. Дзвінок можна продовжити.','The camera is unavailable or busy on this device. You can continue the call.','Kamera jest niedostępna lub zajęta. Możesz kontynuować połączenie.','Die Kamera ist nicht verfügbar oder belegt. Du kannst den Anruf fortsetzen.','La caméra est indisponible ou occupée. L’appel peut continuer.','La cámara no está disponible o está ocupada. Puedes continuar la llamada.'],
    cameraSecure:['Для камери потрібен захищений HTTPS-зв’язок. Симуляція працює без камери.','Camera access requires a secure HTTPS connection. The simulation works without it.','Kamera wymaga bezpiecznego połączenia HTTPS. Symulacja działa bez kamery.','Die Kamera benötigt eine sichere HTTPS-Verbindung. Die Simulation funktioniert ohne sie.','La caméra nécessite une connexion HTTPS sécurisée. La simulation fonctionne sans elle.','La cámara requiere una conexión HTTPS segura. La simulación funciona sin ella.'],
    cameraStopped:['Камера вимкнена через переривання доступу.','Camera stopped because access was interrupted.','Kamera wyłączona z powodu przerwania dostępu.','Die Kamera wurde wegen unterbrochenem Zugriff ausgeschaltet.','Caméra arrêtée après interruption de l’accès.','Cámara apagada por interrupción del acceso.'],
    cameraLocal:['Камера показує справжнє локальне відео лише вам. Нічого не записується чи передається; співрозмовники та мікрофон — симуляція.','Your camera shows real local video only to you. Nothing is recorded or transmitted; other participants and microphone are simulated.','Kamera pokazuje prawdziwy lokalny obraz tylko Tobie. Nic nie jest nagrywane ani przesyłane; rozmówcy i mikrofon są symulowani.','Die Kamera zeigt echtes lokales Video nur dir. Nichts wird aufgezeichnet oder übertragen; Teilnehmende und Mikrofon sind simuliert.','La caméra montre une vidéo locale réelle uniquement à vous. Rien n’est enregistré ni transmis; participants et micro sont simulés.','La cámara muestra vídeo local real solo para ti. No se graba ni transmite nada; participantes y micrófono son simulados.'],
    cameraFlip:['Змінити камеру','Switch camera','Zmień kamerę','Kamera wechseln','Changer de caméra','Cambiar cámara'],
    cameraReady:['Камеру увімкнено · локально','Camera on · local only','Kamera włączona · lokalnie','Kamera an · nur lokal','Caméra active · locale','Cámara activa · local'],
    cameraOn:['Увімкнути камеру','Enable camera','Włącz kamerę','Kamera einschalten','Activer la caméra','Activar cámara'],
    cameraTurnOff:['Вимкнути камеру','Turn off camera','Wyłącz kamerę','Kamera ausschalten','Désactiver la caméra','Desactivar cámara'],
    cameraCancel:['Скасувати запит камери','Cancel camera request','Anuluj żądanie kamery','Kameraanfrage abbrechen','Annuler la demande caméra','Cancelar solicitud de cámara'],
    cameraRemote:['Демо-співрозмовник','Simulated participant','Symulowany rozmówca','Simulierter Teilnehmer','Participant simulé','Participante simulado'],
    cameraOff:['Камера вимкнена','Camera off','Kamera wyłączona','Kamera aus','Caméra désactivée','Cámara desactivada'],
    self:['Ви','You','Ty','Du','Vous','Tú'],
    cover:['Обкладинка профілю','Profile cover','Okładka profilu','Profilbild-Hintergrund','Couverture du profil','Portada del perfil'],
    photo:['Фото профілю','Profile photo','Zdjęcie profilowe','Profilfoto','Photo de profil','Foto de perfil'],
    addPhoto:['Вибрати фото','Choose photo','Wybierz zdjęcie','Foto auswählen','Choisir une photo','Elegir foto'],
    removePhoto:['Прибрати фото','Remove photo','Usuń zdjęcie','Foto entfernen','Supprimer la photo','Eliminar foto'],
    photoLimit:['Лише JPEG, PNG або WebP до 256 КБ','JPEG, PNG or WebP up to 256 KB','JPEG, PNG lub WebP do 256 KB','JPEG, PNG oder WebP bis 256 KB','JPEG, PNG ou WebP jusqu’à 256 Ko','JPEG, PNG o WebP hasta 256 KB'],
    profileLocal:['Фото й обкладинка зберігаються лише у цьому браузері.','Photo and cover are only stored in this browser.','Zdjęcie i okładka są zapisane tylko w tej przeglądarce.','Foto und Cover bleiben nur in diesem Browser.','Photo et couverture restent dans ce navigateur.','La foto y portada se guardan solo en este navegador.'],
    themes:['Теми оформлення','Theme presets','Motywy','Designvorlagen','Thèmes prédéfinis','Temas predefinidos'],
    accent:['Акцентний колір','Accent color','Kolor akcentu','Akzentfarbe','Couleur d’accent','Color de acento'],
    density:['Щільність інтерфейсу','Interface density','Gęstość interfejsu','Oberflächendichte','Densité de l’interface','Densidad de interfaz'],
    comfortable:['Комфортна','Comfortable','Wygodna','Komfortabel','Confortable','Cómoda'],
    compact:['Компактна','Compact','Kompaktowa','Kompakt','Compacte','Compacta'],
    motion:['Анімації','Animations','Animacje','Animationen','Animations','Animaciones'],
    media:['Спільні медіа','Shared media','Udostępnione multimedia','Geteilte Medien','Médias partagés','Medios compartidos'],
    mediaDesc:['Фотографії та вкладення','Photos and attachments','Zdjęcia i załączniki','Fotos und Anhänge','Photos et pièces jointes','Fotos y adjuntos'],
    intel:['Homin Intelligence','Homin Intelligence','Homin Intelligence','Homin Intelligence','Homin Intelligence','Homin Intelligence'],
    intelDesc:['Розумний помічник','Intelligent assistant','Inteligentny asystent','Intelligenter Assistent','Assistant intelligent','Asistente inteligente'],
    noMedia:['Поки немає спільних медіа','No shared media yet','Brak wspólnych multimediów','Noch keine geteilten Medien','Aucun média partagé','Aún no hay medios compartidos']
  });
  const covers=[
    {id:'aurora',colors:'#18568d,#73c9b1,#a7a9f0',name:['Сяйво','Aurora','Zorza','Aurora','Aurore','Aurora']},
    {id:'dawn',colors:'#b65f70,#e8b68e,#d6d4b9',name:['Світанок','Dawn','Świt','Morgendämmerung','Aube','Amanecer']},
    {id:'marine',colors:'#14315b,#2b83a1,#7ac7ca',name:['Море','Marine','Morze','Meer','Mer','Mar']},
    {id:'forest',colors:'#315952,#749c72,#d6ca8e',name:['Ліс','Forest','Las','Wald','Forêt','Bosque']},
    {id:'lavender',colors:'#615b9a,#b399da,#ddd4ef',name:['Лаванда','Lavender','Lawenda','Lavendel','Lavande','Lavanda']},
    {id:'midnight',colors:'#141d38,#3c4c82,#667bba',name:['Опівніч','Midnight','Północ','Mitternacht','Minuit','Medianoche']}
  ];
  const contacts = [
    {name:'Софія Марченко',nameInt:'Sofia Marchenko',color:'#a66b86'},
    {name:'Максим Коваленко',nameInt:'Maksym Kovalenko',color:'#427f9a'},
    {name:'Анна Бойко',nameInt:'Anna Boiko',color:'#8466bf'},
    {name:'Олександр Мороз',nameInt:'Oleksandr Moroz',color:'#6b8a6d'}
  ];
  const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);
  const baseProfile = {name:'Алекс',handle:'alex.homin',bio:'',status:'available',color:'#5267da',cover:'aurora',photo:''};
  const defaults = {
    profile:baseProfile,
    quiet:0, notify:true, previews:true, sounds:true, mentions:false, updates:true, lowData:false,
    readReceipts:true, onlineStatus:true, requests:true, devices:[{name:'MacBook Air · Web',last:'yesterday'},{name:'iPhone 15 · Safari',last:'today'}],
    vault:[], callFilter:'all',
    calls:[
      {id:'hist1',...contacts[0],mode:'video',type:'incoming',date:Date.now() - 1000*60*42,duration:372},
      {id:'hist2',...contacts[1],mode:'audio',type:'outgoing',date:Date.now()-1000*60*213,duration:98},
      {id:'hist3',...contacts[2],mode:'audio',type:'missed',date:Date.now()-1000*60*60*27,duration:0},
      {id:'hist4',...contacts[3],mode:'video',type:'incoming',date:Date.now()-1000*60*60*32,duration:611}
    ]
  };
  let saved = H.state.profileModule;
  H.state.profileModule = {...defaults,...(saved||{}),profile:{...baseProfile,...saved?.profile}};
  const S=()=>H.state.profileModule;
  const icon=name=>H.icon(name);
  const data=(action,value='')=>`data-hp="${action}" data-value="${esc(value)}"`;
  const act=(action,key,classes='secondary-btn',value='') => `<button type="button" class="${classes}" ${data(action,value)}>${esc(A(key))}</button>`;
  const heading=(title,subtitle,extra='')=>`<header class="pane-header hp-head"><div><div class="pane-title">${esc(A(title))}</div><div class="pane-subtitle">${esc(A(subtitle))}</div></div>${extra}</header>`;
  const row=(title,action,value='',symbol='settings',sub='',right='')=>`<button type="button" class="list-row hp-row" ${data(action,value)}><span class="hp-row-icon">${icon(symbol)}</span><span class="row-main"><span class="row-title">${esc(A(title))}</span>${sub?`<span class="row-subtitle">${esc(sub)}</span>`:''}</span><span class="row-end">${right || icon('chevron-right')}</span></button>`;
  const formatTime = sec => String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
  const dateFmt=ms=>new Intl.DateTimeFormat({uk:'uk-UA',en:'en-US',pl:'pl-PL',de:'de-DE',fr:'fr-FR',es:'es-ES'}[H.state.lang]||'en-US',{hour:'numeric',minute:'2-digit',month:'short',day:'numeric'}).format(ms);
  const refresh=()=>{H.save();H.render()};
  const callName=x=>Array.isArray(x.nameLocale)?t(...x.nameLocale):(H.state.lang!=='uk'&&x.nameInt?x.nameInt:(x.nameUk||x.name));
  const callAvatar=x=>H.avatar(callName(x),x.color,{group:!!x.group,portrait:!x.group});
  const coverCss=p=>'linear-gradient(136deg,'+(covers.find(x=>x.id===p.cover)||covers[0]).colors+')';
  const safePhoto=v=>/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v||'')?v:'';
  const profileAvatar=p=>safePhoto(p.photo)?`<span class="avatar hp-photo"><img src="${esc(safePhoto(p.photo))}" alt="${esc(p.name)}"></span>`:H.avatar(p.name,p.color,{portrait:true});
  const openPage=page=>{H.detail=page;H.render()};
  const page=(title,body)=>`<header class="detail-header hp-detail-header"><button class="icon-btn mobile-back" type="button" aria-label="${esc(A('back'))}" ${data('back')}>${icon('arrow-left')}</button><div class="hp-detail-title">${esc(A(title))}</div></header><div class="detail-body hp-page">${body}</div>`;
  const section=(title,inside)=>`<section class="hp-section"><div class="section-label">${esc(A(title))}</div><div class="hp-section-card">${inside}</div></section>`;
  const toggle=key=>`<button type="button" class="list-row hp-row" ${data('toggle',key)} role="switch" aria-label="${esc(A(key))}" aria-checked="${!!S()[key]}"><span class="row-main"><span class="row-title">${esc(A(key))}</span></span><span class="hp-switch ${S()[key]?'is-on':''}"></span></button>`;
  const choice=(title,action,value,selected,sub='')=>row(title,action,value,'check',sub,selected?'<span class="hp-tick">✓</span>':'<span class="hp-empty-tick"></span>');
  const note=v=>`<div class="hp-info">${icon('info')}<span>${esc(A(v))}</span></div>`;
  const listPages = [
    ['profile','user','editProfile'],['status','smile','status'],['quiet','moon','quiet'],['language','globe','language'],
    ['appearance','sun','appearance'],['notifications','bell','notifications'],['privacy','shield','privacy'],['devices','monitor','devices'],
    ['vault','lock','vault'],['storage','database','storage'],['media','image','media'],['intel','sparkles','intel'],['plus','star','plus'],['help','info','help']
  ];
  function renderMe(){
    let p=S().profile;
    let lang=(H.langs||[]).find(x=>x.code===H.state.lang);
    const quiet=S().quiet===-1 || S().quiet>Date.now();
    let hero=`<div class="hp-profile-hero"><div class="hp-profile-cover" style="background:${coverCss(p)}"></div><span class="hp-profile-avatar">${profileAvatar(p)}</span><div class="hp-profile-name">${esc(p.name)}</div><div class="hp-profile-handle">@${esc(p.handle)}</div>${p.bio?`<div class="hp-profile-bio">${esc(p.bio)}</div>`:''}<div class="hp-status-pill"><i></i>${esc(A(p.status))}</div>${act('page','edit','secondary-btn','editProfile')}</div>`;
    const sub={status:A(p.status),quiet:A(quiet?'active':'off'),language:lang?.name||H.state.lang,appearance:A(H.state.theme||'auto'),vault:A('vaultDesc'),plus:A('plusDesc'),media:A('mediaDesc'),intel:A('intelDesc')};
    const entries=range=>range.map(([key,sym,dest])=>row(key,'page',dest,sym,sub[key]||'')).join('');
    H.setList(heading('me','settings')+`<div class="hp-scroll">${hero}${section('account',entries(listPages.slice(0,3)))}${section('general',entries(listPages.slice(3,6)))}${section('privacy',entries(listPages.slice(6,10)))} ${section('media',entries(listPages.slice(10,12)))}${section('help',entries(listPages.slice(12)))}<div class="hp-foot">HOMIN · 3.0 · ${esc(A('demo'))}</div></div>`);
    const body=renderPage(H.detail||'editProfile');
    H.setDetail(body);
  }
  function renderPage(id){
    const p=S().profile;
    let body='';
    switch(id){
      case 'editProfile':
        body=`<div class="hp-cover-editor" style="background:${coverCss(p)}"><div class="hp-large-avatar">${profileAvatar(p)}</div></div><div class="hp-vault-actions"><label class="secondary-btn hp-file-label">${esc(A('addPhoto'))}<input type="file" id="hp-profile-photo" accept="image/png,image/jpeg,image/webp" hidden></label>${p.photo?act('removePhoto','removePhoto'): ''}</div><div class="section-label">${esc(A('cover'))}</div><div class="hp-cover-swatches">${covers.map(c=>`<button type="button" class="${p.cover===c.id?'chosen':''}" style="background:linear-gradient(136deg,${c.colors})" ${data('cover',c.id)} aria-label="${esc(t(...c.name))}"><span>${esc(t(...c.name))}</span></button>`).join('')}</div><form id="hp-profile-form" class="hp-form">
        <label>${esc(A('name'))}<input class="input" name="name" maxlength="48" required value="${esc(p.name)}"></label>
        <label>${esc(A('username'))}<input class="input" name="handle" maxlength="24" pattern="[A-Za-z0-9_.]{2,24}" required value="${esc(p.handle)}"></label>
        <label>${esc(A('about'))}<textarea class="input" name="bio" maxlength="180" rows="3">${esc(p.bio)}</textarea></label>
        <div class="hp-colors">${['#5267da','#a66b86','#268b89','#b16f32','#56805e','#9463bf'].map(c=>`<button type="button" aria-label="${c}" style="background:${c}" class="${p.color===c?'selected':''}" ${data('color',c)}></button>`).join('')}</div>
        <button class="primary-btn">${esc(A('save'))}</button></form>${note('localNote')}`;break;
      case 'status':body=section('status',['available','slow','focused','traveling','offline','tired'].map(k=>choice(k,'status',k,p.status===k)).join(''));break;
      case 'quiet':
        body=`<div class="hp-feature-hero hp-quiet">${icon('moon')}<h2>${esc(A('quiet'))}</h2><p>${esc(A('quietDesc'))}</p><strong>${esc(A(S().quiet===-1 || S().quiet>Date.now()?'active':'off'))}</strong></div>`+section('quiet',['hour','four','morning','forever','off'].map(k=>row(k,'quiet',k,'clock')).join(''));break;
      case 'language':
        body=section('language',(H.langs?.length?H.langs:[{code:'uk',name:'Українська',flag:'🇺🇦'},{code:'en',name:'English',flag:'🇬🇧'},{code:'pl',name:'Polski',flag:'🇵🇱'},{code:'de',name:'Deutsch',flag:'🇩🇪'},{code:'fr',name:'Français',flag:'🇫🇷'},{code:'es',name:'Español',flag:'🇪🇸'}]).map(l=>`<button type="button" class="list-row hp-row" ${data('lang',l.code)}><span class="hp-row-icon hp-flag">${esc(l.flag||'🌐')}</span><span class="row-main"><span class="row-title">${esc(l.name)}</span></span>${H.state.lang===l.code?'<span class="hp-tick">✓</span>':''}</button>`).join(''));break;
      case 'appearance':
        body=(H.design?.themes?.length?`<div class="section-label">${esc(A('themes'))}</div><div class="hp-design-grid">${H.design.themes.map(d=>`<button class="hp-theme-choice ${H.state.design?.theme===d.id?'chosen':''}" ${data('designTheme',d.id)}><span class="hp-preset-thumb" style="--hp-bg:${d.sample?.[0]||'#f0f3f7'};--hp-surface:${d.sample?.[1]||'#fff'};--hp-accent:${d.sample?.[2]||'#2347f4'}"><i></i><i></i><i></i><i></i></span><b>${esc(t(...d.name))}</b></button>`).join('')}</div><div class="section-label">${esc(A('accent'))}</div><div class="hp-design-accents">${H.design.accents.map(d=>`<button class="${H.state.design?.accent===d.id?'chosen':''}" ${data('designAccent',d.id)} style="--hp-accent:${d.color||'var(--blue)'}"><i></i><span>${esc(t(...d.name))}</span></button>`).join('')}</div><div class="section-label">${esc(A('density'))}</div><div class="hp-vault-actions">${['comfortable','compact'].map(k=>act('designDensity',k,H.state.design?.density===k?'primary-btn':'secondary-btn',k)).join('')}</div><div class="hp-section-card">${row('motion','designMotion','','sparkles','',`<span class="hp-switch ${H.state.design?.motion!==false?'is-on':''}"></span>`)}</div>`:'')+`<div class="section-label">${esc(A('theme'))}</div>`+`<div class="hp-theme-grid">${['light','dark','auto'].map(k=>`<button type="button" class="hp-theme-choice ${H.state.theme===k?'chosen':''}" ${data('theme',k)}><span class="hp-theme-thumb ${k}"><i></i><i></i><i></i><i></i></span><b>${esc(A(k))}</b></button>`).join('')}</div>`;break;
      case 'notifications':
        body=section('notifications',['notify','previews','sounds','mentions','updates'].map(k=>toggle(k==='notify'?'notify':k)).join(''))+section('storage',toggle('lowData'));break;
      case 'privacy':
        body=note('privacyNote')+section('privacy',['readReceipts','onlineStatus','requests'].map(toggle).join(''));break;
      case 'devices':
        body=note('deviceNote')+section('devices',row('current','noop','','monitor',A('active'),'<span class="hp-connected">'+esc(A('connected'))+'</span>')+S().devices.map((d,i)=>`<div class="list-row hp-row"><span class="hp-row-icon">${icon('monitor')}</span><span class="row-main"><span class="row-title">${esc(d.name)}</span><span class="row-subtitle">${esc(A(d.last))}</span></span>${act('deviceRemove','disconnect','hp-text-button',i)}</div>`).join(''));break;
      case 'vault':
        body=note('vaultNote')+`<div class="hp-vault-actions">${act('newNote','newNote','primary-btn')}<label class="secondary-btn hp-file-label">${esc(A('addFile'))}<input type="file" id="hp-vault-file" hidden></label></div>`+
        (S().vault.length?S().vault.map(v=>`<div class="card hp-vault-card"><button class="hp-vault-title" ${data(v.type==='file'?'vaultDownload':'vaultView',v.id)}><span class="hp-row-icon">${icon(v.type==='file'?'file':'edit')}</span><span><b>${esc(v.title)}</b><small>${esc(v.type==='file'?Math.round(v.size/1024)+' KB':v.content.slice(0,60))}</small></span></button><button class="icon-btn" ${data('vaultRemove',v.id)} aria-label="${esc(A('delete'))}">${icon('trash')}</button></div>`).join(''):`<div class="empty hp-empty">${icon('lock')}<p>${esc(A('emptyVault'))}</p></div>`);break;
      case 'media':
        body=renderLocalMedia();break;
      case 'intel':
        body=`<div class="hp-feature-hero hp-plus">${icon('sparkles')}<h2>Homin Intelligence</h2><p>${esc(A('intelDesc'))}</p></div>${act('intelOpen','intel','primary-btn')}`;break;
      case 'storage':
        body=`<div class="hp-feature-hero"><div class="hp-storage-meter">${(new Blob([JSON.stringify(H.state)]).size/1024).toFixed(1)} <small>KB</small></div><p>${esc(A('localStorage'))}</p></div>`+section('storage',toggle('lowData')+row('export','export','','download')+row('reset','resetAsk','','trash'))+note('localNote');break;
      case 'plus':
        body=`<div class="hp-feature-hero hp-plus">${icon('star')}<h2>Homin Plus</h2><p>${esc(A('plusDesc'))}</p></div>${note('plusNote')}`+section('plus',[['🌈',t('Більше тем','More themes','Więcej motywów','Mehr Designs','Plus de thèmes','Más temas')],['⚡',t('Розширений асистент','Extended assistant','Rozszerzony asystent','Erweiterter Assistent','Assistant étendu','Asistente ampliado')],['📁',t('Великі файли','Large files','Duże pliki','Große Dateien','Fichiers volumineux','Archivos grandes')]].map(([em,txt])=>`<div class="list-row hp-row"><span>${em}</span><span class="row-title">${esc(txt)}</span></div>`).join(''));break;
      case 'help':
        body=`<div class="hp-feature-hero"><h2>Homin 3.0</h2><p>${esc(t('Говори по-людськи.','Stay close. Stay clear.','Bądź blisko. Mów jasno.','Bleib nah. Bleib klar.','Reste proche. Reste clair.','Mantente cerca. Habla claro.'))}</p></div>`+note('localNote');break;
      default: return renderPage('editProfile');
    }
    return page(id,body);
  }
  function renderLocalMedia(){
    const chats=Array.isArray(H.state.chats)?H.state.chats:[];
    const media=chats.flatMap(c=>(c.messages||[]).filter(m=>['photo','image','file','voice','video'].includes(m.kind)).map(m=>({m,c}))).slice(-30).reverse();
    return note('localNote')+`<div class="hp-media-grid">${media.map(({m,c})=>{
      const src=safePhoto(m.data||m.url||m.src);
      return `<button class="hp-media-card" ${data('mediaChat',c.id)}>${src?`<img src="${esc(src)}" alt="">`:`<span>${icon(m.kind==='voice'?'mic':m.kind==='photo'?'image':'file')}</span>`}<b>${esc(m.filename||(Array.isArray(m.text)?t(...m.text):m.text)||m.kind)}</b><small>${esc(callName(c))}</small></button>`
    }).join('')}</div>`+(media.length?'':`<div class="empty">${icon('image')}<p>${esc(A('noMedia'))}</p></div>`);
  }
  T.notify=['Дозволити сповіщення','Allow notifications','Zezwól na powiadomienia','Benachrichtigungen erlauben','Autoriser les notifications','Permitir notificaciones'];
  const callContacts=()=> {
    const existing=Array.isArray(H.state.chats)?H.state.chats.filter(c=>c.kind==='person'||!c.kind):[];
    return existing.length?existing.slice(0,8):contacts;
  };
  function renderCalls(){
    let s=S(), log=s.calls.filter(x=>s.callFilter==='all'||x.type==='missed');
    const add=`<button class="icon-btn hp-add" type="button" aria-label="${esc(A('callNew'))}" ${data('newCall')}>${icon('plus')}</button>`;
    H.setList(heading('calls','callSub',add)+`<div class="hp-call-quick"><button class="hp-call-quick-btn" ${data('newGroup')}>${icon('users')}<span>${esc(A('groupCall'))}</span></button><button class="hp-call-quick-btn" ${data('incomingDemo')}>${icon('phone-incoming')}<span>${esc(A('incomingDemo'))}</span></button></div><div class="chip-row hp-call-filter">${['all','missed'].map(k=>`<button type="button" class="chip ${s.callFilter===k?'active selected':''}" ${data('callFilter',k)}>${esc(A(k))}</button>`).join('')}</div><div class="hp-scroll"><div class="hp-section-card">${log.length?log.map(x=>`<div class="list-row hp-call-row"><button type="button" class="hp-call-row-main" ${data('callDetail',x.id)}>${callAvatar(x)}<span class="row-main"><span class="row-title ${x.type==='missed'?'hp-missed':''}">${esc(callName(x))}</span><span class="row-subtitle"><span class="${x.type==='missed'?'hp-missed':'hp-call-arrow'}">${x.type==='outgoing'?'↗':x.type==='missed'?'↙':'↙'}</span> ${esc(A(x.type==='missed'?'missedCall':x.type))} · ${esc(dateFmt(x.date))}</span></span></button><button class="icon-btn" aria-label="${esc(A('callBack'))}" ${data('callBack',x.id)}>${icon(x.mode==='video'?'video':'phone')}</button></div>`).join(''):`<div class="empty hp-empty"><p>${esc(A('noCalls'))}</p></div>`}</div>${s.calls.length?act('clearAsk','clearLog','secondary-btn hp-clear-log'):''}</div>`);
    const x=s.calls.find(c=>c.id===H.detail);
    H.setDetail(x?page('calls',`<div class="hp-feature-hero hp-call-detail">${callAvatar(x)}<h2>${esc(callName(x))}</h2><p>${esc(A(x.mode))} · ${esc(A(x.type==='missed'?'missedCall':x.type))}<br>${esc(dateFmt(x.date))}</p><strong>${esc(A('duration'))}: ${formatTime(x.duration)}</strong></div>${x.participants?.length?section('participants',x.participants.map(m=>`<div class="list-row hp-row">${callAvatar(m)}<span class="row-title">${esc(callName(m))}</span></div>`).join('')):''}${x.reactions?.length?section('reactions',`<div class="hp-log-reactions">${x.reactions.map(esc).join(' ')}</div>`):''}<div class="hp-vault-actions">${act('callBack','callBack','primary-btn',x.id)}${act('callRemove','delete','secondary-btn',x.id)}</div>`):`<div class="empty hp-call-placeholder">${icon('phone')}<h2>${esc(A('calls'))}</h2><p>${esc(A('callSub'))}</p>${act('newCall','callNew','primary-btn')}</div>`);
  }
  let call=null, ringTimer, callTimer, ringAudio, reactionTimer;
  // Local camera only. The stream is never added to state or sent anywhere.
  let cameraStream=null, cameraGeneration=0;
  function stopTracks(stream){
    try { stream?.getTracks().forEach(track=>{try{track.stop()}catch{}}); } catch{}
  }
  function stopCamera(redraw=true,reason=''){
    cameraGeneration++;
    const old=cameraStream;cameraStream=null;
    const video=document.getElementById('hp-local-camera');if(video){try{video.pause();video.srcObject=null}catch{}}
    if(call){call.camera=false;call.cameraPending=false;call.cameraMuted=false;call.cameraError=reason}
    stopTracks(old);
    if(redraw&&call)renderCallOverlay();
  }
  async function requestCamera(facing='user'){
    if(!call||call.phase!=='active')return;
    const current=call;
    stopCamera(false);
    const generation=++cameraGeneration;
    if(window.isSecureContext===false){current.cameraError='cameraSecure';renderCallOverlay();return;}
    if(!navigator.mediaDevices||typeof navigator.mediaDevices.getUserMedia!=='function'){current.cameraError='cameraUnsupported';renderCallOverlay();return;}
    current.cameraPending=true; current.cameraFacing=facing; current.cameraError='';
    // getUserMedia is invoked synchronously from the explicit click handler before any await.
    let pending;
    try{pending=navigator.mediaDevices.getUserMedia({video:{facingMode:facing},audio:false});}
    catch(err){current.cameraPending=false;current.cameraError=err?.name==='NotAllowedError'?'cameraDenied':'cameraMissing';renderCallOverlay();return;}
    renderCallOverlay();
    let stream;
    try{
      stream=await pending;
      if(call!==current||generation!==cameraGeneration||document.hidden||!document.querySelector('.h-call-overlay')){
        stopTracks(stream);if(call===current&&generation===cameraGeneration){current.cameraPending=false;current.cameraError='cameraStopped';if(document.querySelector('.h-call-overlay'))renderCallOverlay();}return;
      }
      const tracks=stream.getVideoTracks();
      if(!tracks.some(t=>t.readyState==='live')){
        stopTracks(stream);current.cameraPending=false;current.cameraError='cameraMissing';renderCallOverlay();return;
      }
      cameraStream=stream;current.camera=true;current.cameraPending=false;current.cameraError='';
      tracks.forEach(track=>{
        track.addEventListener('ended',()=>{if(cameraStream===stream&&call===current)stopCamera(true,'cameraStopped');},{once:true});
        track.addEventListener('mute',()=>{if(cameraStream===stream&&call===current){current.cameraMuted=true;renderCallOverlay();}});
        track.addEventListener('unmute',()=>{if(cameraStream===stream&&call===current){current.cameraMuted=false;renderCallOverlay();}});
      });
      renderCallOverlay();
    }catch(err){
      if(stream)stopTracks(stream);
      if(cameraStream===stream)cameraStream=null;
      if(call!==current||generation!==cameraGeneration)return;
      current.cameraPending=false;current.camera=false;
      current.cameraError=['NotAllowedError','PermissionDeniedError','SecurityError'].includes(err?.name)?'cameraDenied':'cameraMissing';
      renderCallOverlay();
    }
  }
  function toggleCamera(){
    if(!call||call.phase!=='active')return;
    if(call.camera||call.cameraPending){stopCamera(true);return;}
    // Always request the front camera for the initial enable.
    requestCamera('user');
  }
  function attachCameraPreview(){
    const video=document.getElementById('hp-local-camera');
    if(!video||!cameraStream)return;
    video.muted=true;video.playsInline=true;video.autoplay=true;
    if(video.srcObject!==cameraStream)video.srcObject=cameraStream;
    try{const playing=video.play();playing?.catch(()=>{});}catch{}
  }
  function tone(){
    if(!S().sounds||!call||call.phase==='active'||call.phase==='connecting')return;
    try{
      const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
      ringAudio ||= new C();ringAudio.resume();
      const o=ringAudio.createOscillator(),g=ringAudio.createGain();o.type='sine';o.frequency.value=call.direction==='incoming'?520:440;g.gain.setValueAtTime(0,ringAudio.currentTime);g.gain.linearRampToValueAtTime(.045,ringAudio.currentTime+.03);g.gain.exponentialRampToValueAtTime(.001,ringAudio.currentTime+.45);o.connect(g);g.connect(ringAudio.destination);o.start();o.stop(ringAudio.currentTime+.5);
    }catch{}
  }
  function normalizeName(name,color='#5674a5'){
    let identity={};
    if(name&&typeof name==='object'){
      color=/^#[0-9a-f]{3,8}$/i.test(name.color||'')?name.color:color;
      const raw=name.nameLocale||name.name;
      identity.group=Boolean(name.group || (name.kind&&name.kind!=='person'));
      if(Array.isArray(raw)){identity.nameLocale=raw.slice(0,6).map(v=>String(v||'').slice(0,80));name=t(...identity.nameLocale);}
      else{
        identity.nameUk=String(name.nameUk||name.name||'Homin').slice(0,80);
        identity.nameInt=String(name.nameInt||identity.nameUk).slice(0,80);
        name=H.state.lang==='uk'?identity.nameUk:identity.nameInt;
      }
    }
    return {...identity,name:String(name||'Homin').slice(0,80),color};
  }
  function beginCall(){
    if(!call)return;
    clearInterval(ringTimer);clearTimeout(callTimer);
    call.phase='active';call.activeAt=Date.now();renderCallOverlay();
    callTimer=setInterval(()=>{let el=document.getElementById('hp-call-time');if(el&&call)el.textContent=formatTime(Math.floor((Date.now()-call.activeAt)/1000));},500);
  }
  function startCall(name,mode='audio',color='#5674a5',direction='outgoing',participants=[]){
    if(call)return;
    mode=mode==='video'?'video':'audio';
    if(name?.participants?.length && !participants.length)participants=name.participants;
    const identity=normalizeName(name,color), members=participants.slice(0,8).map(x=>normalizeName(x));
    call={...identity,mode,direction,participants:members,phase:direction==='incoming'?'incoming':'ringing',mic:true,speaker:false,camera:false,cameraPending:false,cameraMuted:false,cameraFacing:'user',cameraError:'',keypad:false,digits:'',started:Date.now(),activeAt:0,reaction:'',reactions:[]};
    renderCallOverlay();tone();ringTimer=setInterval(tone,1400);
    if(direction!=='incoming')callTimer=setTimeout(beginCall,2600);
    else callTimer=setTimeout(()=>{if(call?.phase==='incoming')endCall('missed');},25000);
  }
  function groupCall(participants,mode='video'){
    if(!Array.isArray(participants)||participants.length<2)return H.toast(A('twoPeople'));
    startCall({name:T.groupCall,group:true,color:'#627bc8'},mode,'#627bc8','outgoing',participants);
  }
  function incomingCall(contact,mode='audio'){
    startCall(contact||callContacts()[0],mode,'#5674a5','incoming');
  }
  function conference(c){
    const members=c.participants.length?c.participants:[c];
    const isVideo=c.mode==='video';
    const people=members.map((m,i)=>`<div class="hp-video-tile hp-video-tile-${i%4}"><div class="hp-video-avatar">${callAvatar(m)}</div><div class="hp-video-badge"><i></i>${esc(callName(m))}<small>${esc(A('cameraRemote'))}</small></div><div class="hp-tile-wave" style="--wave-delay:${i*.23}s"><i></i><i></i><i></i></div></div>`);
    if(isVideo||members.length>1||c.camera||c.cameraPending)people.push(`<div class="hp-video-tile hp-video-self ${c.camera?'cam-live':'cam-off'}">${c.camera?`<video id="hp-local-camera" class="${c.cameraFacing==='user'?'mirrored':''}" muted autoplay playsinline webkit-playsinline aria-label="${esc(A('cameraView'))}"></video>`:`<div class="hp-video-avatar">${profileAvatar(S().profile)}</div>${c.cameraPending?'<span class="hp-camera-loader"></span>':''}`}<div class="hp-video-badge">${esc(A('self'))} · ${esc(A(c.camera?'cameraReady':c.cameraPending?'cameraPending':'cameraOff'))}</div>${c.camera?`<button class="hp-camera-flip" ${data('cameraFlip')} type="button" aria-label="${esc(A('cameraFlip'))}"><span aria-hidden="true">↻</span></button>`:''}</div>`);
    return `<div class="hp-conference ${members.length===1?'single':''}">${people.join('')}</div>`;
  }
  function renderCallOverlay(){
    if(!call)return;
    let el=document.querySelector('.h-call-overlay');
    if(!el){el=document.createElement('div');el.className='h-call-overlay';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',A('callDemo'));document.body.appendChild(el);}
    const c=call, isIncoming=c.phase==='incoming', isActive=c.phase==='active';
    const control=(key,symbol,isOn)=>`<button class="hp-call-control" ${data('callToggle',key)} aria-pressed="${isOn}"><span class="${isOn?'lit':''}">${icon(symbol)}</span><small>${esc(A(key))}</small></button>`;
    const reactions=isActive?`<div class="hp-call-reactions" role="group" aria-label="${esc(A('reactions'))}">${['👍','❤️','👏','😂','🎉'].map(k=>`<button type="button" ${data('callReact',k)} aria-label="${esc(k)}">${k}</button>`).join('')}</div>`:'';
    const groupOrVideo=isActive&&(c.mode==='video'||c.participants.length>0||c.camera||c.cameraPending);
    const incomingActions=`<div class="hp-incoming-actions"><button class="hp-call-end" ${data('rejectCall')}>${icon('phone-off')}<span>${esc(A('decline'))}</span></button><button class="hp-call-accept" ${data('acceptCall')}>${icon('phone')}<span>${esc(A('accept'))}</span></button></div>`;
    const activeActions=`<div class="hp-call-controls">${control('mic',c.mic?'mic':'mic-off',!c.mic)}${control('speaker','volume',c.speaker)}<button class="hp-call-control hp-camera-button ${c.cameraPending?'pending':''}" ${data('callToggle','camera')} type="button" aria-disabled="${!isActive}" aria-pressed="${c.camera}" aria-label="${esc(A(c.camera?'cameraTurnOff':c.cameraPending?'cameraCancel':'cameraOn'))}" ${!isActive?'disabled':''}><span class="${c.camera?'lit':''}">${icon(c.camera?'video':'video-off')}</span><small>${esc(A('camera'))}</small></button>${control('keypad','grid',c.keypad)}</div><button class="hp-call-end" ${data('endCall')}>${icon('phone-off')}<span>${esc(A('end'))}</span></button>`;
    el.innerHTML=`<div class="hp-call-card ${c.phase!=='active'?'hp-ringing':''} ${c.mode==='video'?'hp-video':''} ${groupOrVideo?'hp-conference-call':''}">
      <div class="hp-call-top"><span class="hp-call-demo-label"><i></i>${esc(A('callDemo'))}</span><span>HOMIN</span></div>
      <div class="hp-call-person">
        ${groupOrVideo?conference(c):`<div class="hp-call-avatar">${callAvatar(c)}</div>`}
        <h2>${esc(callName(c))}</h2>${c.participants.length?`<small class="hp-call-count">${esc(A('participants'))}: ${c.participants.length+1}</small>`:''}
        <p id="hp-call-time">${isActive?formatTime(Math.floor((Date.now()-c.activeAt)/1000)):esc(A(isIncoming?'incomingCall':'ringing'))}</p>
        ${isActive&&!groupOrVideo?'<div class="hp-speech"><i></i><i></i><i></i><i></i><i></i></div>':''}
      </div>
      ${c.reaction?`<div class="hp-floating-reaction" aria-live="polite">${esc(c.reaction)}</div>`:''}
      ${c.keypad?`<div class="hp-keypad"><div class="hp-key-digits">${esc(c.digits||'—')}</div><div class="hp-key-grid">${'123456789*0#'.split('').map(k=>`<button type="button" ${data('callDigit',k)}>${k}</button>`).join('')}</div></div>`:''}
      ${c.cameraError||c.cameraPending||c.cameraMuted?`<div class="hp-camera-note ${c.cameraError?'hp-camera-warning':''}" aria-live="polite">${esc(A(c.cameraError||(c.cameraMuted?'cameraPaused':'cameraPending')))}</div>`:''}
      ${isActive?`<div class="hp-camera-explainer">${esc(A('cameraLocal'))}</div>`:''}
      ${reactions}${isIncoming?incomingActions:activeActions}</div>`;
    attachCameraPreview();
  }
  function reactCall(emoji){
    if(!call||call.phase!=='active'||!['👍','❤️','👏','😂','🎉'].includes(emoji))return;
    call.reaction=emoji;call.reactions.push(emoji);renderCallOverlay();clearTimeout(reactionTimer);
    reactionTimer=setTimeout(()=>{if(call){call.reaction='';renderCallOverlay();}},1300);
  }
  function endCall(type){
    if(!call)return;
    clearInterval(ringTimer);clearInterval(callTimer);clearTimeout(callTimer);clearTimeout(reactionTimer);
    stopCamera(false);const c=call;call=null;
    document.querySelector('.h-call-overlay')?.remove();
    S().calls.unshift({id:makeId(),name:c.name,...(c.nameLocale?{nameLocale:c.nameLocale}:{}),...(c.nameUk?{nameUk:c.nameUk,nameInt:c.nameInt}:{}),group:!!c.group,participants:c.participants,reactions:c.reactions,color:c.color,mode:c.mode,type:type||(c.direction==='incoming'?(c.activeAt?'incoming':'missed'):'outgoing'),date:c.started,duration:c.activeAt?Math.max(1,Math.floor((Date.now()-c.activeAt)/1000)):0});refresh();
  }
  function modalForm(name,title,inner,saveKey='save'){
    H.modal(A(title),`<form id="${name}" class="hp-form">${inner}<button class="primary-btn">${esc(A(saveKey))}</button></form>`);
  }
  function ask(title,body,action,value=''){
    H.modal(A(title),`<p>${esc(A(body))}</p><div class="hp-vault-actions">${act(action,'confirm','primary-btn',value)}${act('closeModal','cancel')}</div>`);
  }
  function newNote(id){
    const item=S().vault.find(v=>v.id===id);
    modalForm('hp-note-form','newNote',`<input type="hidden" name="id" value="${esc(item?.id||'')}"><label>${esc(A('title'))}<input class="input" name="title" maxlength="60" required value="${esc(item?.title||'')}"></label><label>${esc(A('content'))}<textarea class="input" name="content" required rows="5" maxlength="3000">${esc(item?.content||'')}</textarea></label>`);
  }
  function download(blobOrUrl,name){
    const a=document.createElement('a'),url=typeof blobOrUrl==='string'?blobOrUrl:URL.createObjectURL(blobOrUrl);a.href=url;a.download=name;a.click();if(typeof blobOrUrl!=='string')setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-hp]');if(!b)return;e.preventDefault();const a=b.dataset.hp,v=b.dataset.value;
    const s=S();
    switch(a){
      case 'page':
        if(v==='intel'&&H.openIntel){H.openIntel();return;}
        if(v==='media'&&H.chats?.showMedia){H.chats.showMedia();return;}
        openPage(v);return;
      case 'intelOpen':if(H.openIntel)H.openIntel();else H.intel?.open();return;
      case 'mediaChat':H.openChat(v);return;
      case 'cover':if(covers.some(c=>c.id===v))s.profile.cover=v;break;
      case 'removePhoto':s.profile.photo='';break;
      case 'designTheme':H.applyDesign?.({theme:v});return;
      case 'designAccent':H.applyDesign?.({accent:v});return;
      case 'designDensity':H.applyDesign?.({density:v});return;
      case 'designMotion':H.applyDesign?.({motion:H.state.design?.motion===false});return;
      case 'back':H.back();return;
      case 'status':s.profile.status=v;break;
      case 'color':s.profile.color=v;H.save();b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('selected',x===b));return;
      case 'quiet':{let morning=new Date();morning.setDate(morning.getDate()+1);morning.setHours(8,0,0,0);s.quiet={hour:Date.now()+3600000,four:Date.now()+14400000,morning:+morning,forever:-1,off:0}[v];break;}
      case 'lang':H.selectLang(v);return;
      case 'theme':H.theme?.(v);H.state.theme=v;break;
      case 'toggle':s[v]=!s[v];break;
      case 'deviceRemove':s.devices.splice(Number(v),1);break;
      case 'newNote':newNote('');return;
      case 'vaultView':newNote(v);return;
      case 'vaultDownload':{const item=s.vault.find(x=>x.id===v);if(item?.url)download(item.url,item.title);return;}
      case 'vaultRemove':s.vault=s.vault.filter(x=>x.id!==v);break;
      case 'export':download(new Blob([JSON.stringify(H.state,null,2)],{type:'application/json'}),'homin-demo.json');return;
      case 'resetAsk':ask('reset','resetNote','reset');return;
      case 'reset':{
        // Reset only the Homin app's own data. Do not clear unrelated origins or keys.
        Object.keys(H.state).forEach(k=>delete H.state[k]);H.save();location.reload();return;
      }
      case 'callFilter':s.callFilter=v;H.detail=null;break;
      case 'callDetail':openPage(v);return;
      case 'callBack':{let x=s.calls.find(c=>c.id===v);if(x)startCall(x,x.mode,x.color);return;}
      case 'callRemove':s.calls=s.calls.filter(x=>x.id!==v);H.detail=null;break;
      case 'clearAsk':ask('clearLog','clearLog','clearLog');return;
      case 'clearLog':s.calls=[];H.detail=null;H.closeModal();break;
      case 'incomingDemo':
        modalForm('hp-incoming-form','simulateIncoming',`<label>${esc(A('nameContact'))}<select class="input" name="contact">${callContacts().map((c,i)=>`<option value="${i}">${esc(callName(c))}</option>`).join('')}</select></label><label>${esc(A('calls'))}<select class="input" name="mode"><option value="audio">${esc(A('audio'))}</option><option value="video">${esc(A('video'))}</option></select></label>`,'start');return;
      case 'newGroup':
        modalForm('hp-group-form','groupCall',`<div class="section-label">${esc(A('choosePeople'))}</div><div class="hp-people-select">${callContacts().map((c,i)=>`<label><input name="person" type="checkbox" value="${i}">${callAvatar(c)}<span>${esc(callName(c))}</span></label>`).join('')}</div><label>${esc(A('calls'))}<select class="input" name="mode"><option value="video">${esc(A('video'))}</option><option value="audio">${esc(A('audio'))}</option></select></label>`,'start');return;
      case 'acceptCall':if(call?.phase==='incoming')beginCall();return;
      case 'rejectCall':endCall('missed');return;
      case 'callReact':reactCall(v);return;
      case 'newCall':modalForm('hp-call-form','callNew',`<label>${esc(A('nameContact'))}<input class="input" name="name" required maxlength="48" placeholder="${esc(A('typing'))}" list="hp-call-contacts"><datalist id="hp-call-contacts">${callContacts().map(c=>`<option value="${esc(callName(c))}"></option>`).join('')}</datalist></label><label>${esc(A('calls'))}<select class="input" name="mode"><option value="audio">${esc(A('audio'))}</option><option value="video">${esc(A('video'))}</option></select></label>`,'start');return;
      case 'cameraFlip':if(e.isTrusted!==false&&call?.phase==='active'&&call.camera)requestCamera(call.cameraFacing==='user'?'environment':'user');return;
      case 'callToggle':if(call){if(v==='camera'){if(e.isTrusted!==false)toggleCamera();return;}if(['mic','speaker','keypad'].includes(v)){call[v]=!call[v];renderCallOverlay()}}return;
      case 'callDigit':if(call){call.digits=(call.digits+v).slice(-18);renderCallOverlay()}return;
      case 'endCall':endCall();return;
      case 'closeModal':H.closeModal();return;
      case 'noop':return;
      default:return;
    }
    refresh();
  });
  document.addEventListener('submit',e=>{
    const f=e.target;
    if(!['hp-profile-form','hp-note-form','hp-call-form','hp-incoming-form','hp-group-form'].includes(f.id))return;
    e.preventDefault();
    const data=new FormData(f);
    if(f.id==='hp-profile-form'){
      S().profile.name=String(data.get('name')).trim()||baseProfile.name;S().profile.handle=String(data.get('handle')).trim();S().profile.bio=String(data.get('bio'));refresh();H.toast(A('saved'));
    }else if(f.id==='hp-note-form'){
      const id=String(data.get('id')||'')||makeId(), item={id,title:String(data.get('title')),type:'note',content:String(data.get('content'))};
      const i=S().vault.findIndex(v=>v.id===id);if(i>=0)S().vault[i]=item;else S().vault.unshift(item);H.closeModal();refresh();H.toast(A('saved'));
    }else if(f.id==='hp-incoming-form'){
      const c=callContacts()[Number(data.get('contact'))];if(!c)return;H.closeModal();incomingCall(c,String(data.get('mode')));
    }else if(f.id==='hp-group-form'){
      const members=data.getAll('person').map(i=>callContacts()[Number(i)]).filter(Boolean);if(members.length<2){H.toast(A('twoPeople'));return;}H.closeModal();groupCall(members,String(data.get('mode')));
    }else{
      const name=String(data.get('name')).trim();if(!name)return;H.closeModal();startCall(callContacts().find(c=>callName(c)===name||c.name===name||c.nameInt===name)||name,String(data.get('mode')));
    }
  });
  document.addEventListener('change',e=>{
    if(e.target.id==='hp-profile-photo'){
      const f=e.target.files?.[0];if(!f)return;
      if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>256*1024){H.toast(A('photoLimit'));return;}
      const r=new FileReader();r.onload=()=>{if(!safePhoto(r.result)){H.toast(A('photoLimit'));return;}S().profile.photo=r.result;refresh();H.toast(A('saved'));};r.readAsDataURL(f);return;
    }
    if(e.target.id!=='hp-vault-file')return;
    const file=e.target.files?.[0];if(!file)return;
    if(file.size>256*1024||S().vault.filter(v=>v.type==='file').length>=8){H.toast(A('fileLimit'));return;}
    const r=new FileReader();r.onload=()=>{S().vault.unshift({id:makeId(),title:file.name.slice(0,100),type:'file',size:file.size,url:r.result});refresh();H.toast(A('saved'));};r.readAsDataURL(file);
  });
  document.addEventListener('keydown',e=>{if(call&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();endCall();}},true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&(cameraStream||call?.cameraPending))stopCamera(true,'cameraStopped');});
  if(window.addEventListener){
    window.addEventListener('pagehide',()=>stopCamera(false));
    window.addEventListener('pageshow',()=>{if(call)renderCallOverlay();});
  }
  // Leaving the call screen by any internal navigation cannot keep the camera active.
  ['go','back','openChat'].forEach(key=>{const fn=H[key];if(typeof fn==='function')H[key]=function(...args){if(call&&(cameraStream||call.cameraPending))stopCamera(true,'cameraStopped');return fn.apply(this,args);};});
  if(typeof MutationObserver!=='undefined'&&document.body)new MutationObserver(()=>{if((cameraStream||call?.cameraPending)&&!document.querySelector('.h-call-overlay'))stopCamera(false);}).observe(document.body,{childList:true});
  H.calls={render:renderCalls,start:startCall,stop:endCall,incoming:incomingCall,group:groupCall};
  H.me={render:renderMe};
})();
