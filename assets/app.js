'use strict';
const copy={
 de:{skip:'Zum Inhalt',skipIntro:'Intro überspringen',navExperience:'Die Lounge',navMenu:'Die Karte',navOccasions:'Dein Anlass',navGallery:'Einblicke',reserve:'Tisch anfragen',hero1:'Die Nacht.',hero2:'Dein Revier.',heroLead:'Feine Drinks. Charaktervolle Shisha. Goldene Momente. Willkommen an dem Ort, an dem aus einem Abend eine Erinnerung wird.',heroCta:'Deinen Abend planen',exploreMenu:'Die Karte entdecken',hoursShort:'Täglich ab 11:30 · Open End',scroll:'ENTDECKEN ↓',experienceLabel:'THE BAVARIA EXPERIENCE',exp1:'Nicht einfach ausgehen.',exp2:'Ankommen.',expLead:'Ein guter Drink. Deine Lieblingsmenschen. Und kein Grund, schon zu gehen.',expCopy:'Bavaria Lounge ist Shisha-Bar und Hookah-Lounge in Hildesheim. Genieße Wasserpfeife und Shisha, Cocktails und Mocktails, alkoholfreie Drinks sowie Eiscreme. Entspanne bei Musik, triff Freunde oder feiere deinen Geburtstag.',feature1:'Dein Geschmack. Dein Ritual.',feature1Copy:'Von fruchtig-frisch bis klassisch-intensiv. Entdecke deine nächste Lieblingssession.',feature2:'Ein Glas voller Charakter.',feature2Copy:'Cocktail-Klassiker, kräftige Shortdrinks und alkoholfreie Highlights.',feature3:'Der Sound deines Abends.',feature3Copy:'Deine Runde, deine Stimmung. Musikwünsche stimmen wir persönlich mit dir ab.',menuLabel:'GOOD TASTE. GREAT CHOICES.',menuTitle:'Eine Karte.',menuTitle2:'So viele Möglichkeiten.',menuLead:'Für jeden Geschmack ein Lieblingsmoment. Blättere durch unsere beispielhafte Auswahl.',spirits:'Spirits & Classics',zero:'Alkoholfrei',menuCollection:'AUSGEWÄHLT FÜR DEINEN ABEND',occasionLabel:'MAKE IT AN OCCASION',occasion1:'Dein Anlass.',occasion2:'Unser Lieblingsabend.',occasionLead:'Manche Momente verdienen mehr als einen Gruppenchat. Plane deinen besonderen Abend mit uns.',birthday:'Geburtstage',birthdayCopy:'Dein Tag. Deine Menschen. Drinks, Shisha und eine Runde, die etwas zu feiern hat.',bachelor:'Junggesellenabschied',bachelorCopy:'JGA oder Mädelsabend vor der Hochzeit — startet eure besondere Nacht im Bavaria.',private:'Private Feiern',privateCopy:'Jubiläum, Wiedersehen oder Teamabend. Wünsche und Möglichkeiten stimmen wir individuell ab.',music:'Musikwünsche',musicCopy:'Der passende Sound gehört dazu. Sag uns, welche Musik euren Abend besonders macht.',planNow:'Jetzt anfragen',galleryLabel:'A LITTLE LOOK INSIDE',gallery1:'Weniger erzählen.',gallery2:'Mehr erleben.',socialCopy:'Momente aus der Lounge. Noch mehr Einblicke und aktuelle Posts auf Instagram.',liveSocial:'Aktuelle Beiträge aus dem verbundenen Instagram-Account.',bookLabel:'YOUR NEXT GOOD NIGHT',book1:'Ein Tisch.',book2:'Deine Geschichte.',bookCopy:'Date Night, große Runde oder besonderer Anlass — bereite deine Anfrage vor und schicke sie dem Team auf Instagram.',bookNote:'Die Reservierung gilt erst nach persönlicher Bestätigung durch das Bavaria-Team.',name:'Dein Name',contact:'Telefon oder E-Mail',date:'Datum',time:'Uhrzeit',guests:'Gäste',occasion:'Dein Anlass',evening:'Ein schöner Abend',message:'Deine Wünsche',formPrivacy:'Dieses Formular bereitet nur einen Text vor. Deine Angaben werden nicht gespeichert oder automatisch versendet.',prepareRequest:'Anfrage vorbereiten',requestReady:'Deine Anfrage ist vorbereitet. Kopiere den Text und sende ihn dem Team über Instagram.',copy:'Text kopieren',copied:'Kopiert. Öffne Instagram und füge den Text in deine Nachricht ein.',copyFallback:'Bitte markiere den vorbereiteten Text und kopiere ihn manuell.',openInstagram:'Instagram öffnen ↗',findUs:'FIND YOUR WAY',contact1:'Mitten in Hildesheim.',contact2:'Mitten im Moment.',directions:'Route planen',addressLabel:'DU FINDEST UNS HIER',hoursLabel:'WIR SIND FÜR DICH DA',hours:'Montag – Sonntag\nAb 11:30 Uhr · Open End',backTop:'NACH OBEN ↑',draftNote:'Privater Designentwurf · Vor Veröffentlichung müssen Kontaktdaten, verbindliche Karte und Pflichtangaben vom Betreiber bestätigt und ergänzt werden.',galleryPause:'Galerie pausieren',galleryPlay:'Galerie automatisch abspielen',previous:'Zurück',next:'Weiter',close:'Schließen',effects:'Raucheffekte umschalten',openNav:'Menü öffnen',closeNav:'Menü schließen'},
 en:{skip:'Skip to content',skipIntro:'Skip intro',navExperience:'The lounge',navMenu:'The menu',navOccasions:'Your occasion',navGallery:'Inside Bavaria',reserve:'Request a table',hero1:'The night.',hero2:'Your territory.',heroLead:'Beautiful drinks. Shisha with character. Golden moments. Welcome to the place where an evening becomes a memory.',heroCta:'Plan your evening',exploreMenu:'Explore the menu',hoursShort:'Daily from 11:30 · Open end',scroll:'EXPLORE ↓',experienceLabel:'THE BAVARIA EXPERIENCE',exp1:'More than going out.',exp2:'Feeling at home.',expLead:'A great drink. Your favourite people. And no reason to leave just yet.',expCopy:'Bavaria Lounge is a shisha bar and hookah lounge in Hildesheim, serving cocktails, mocktails, alcohol-free drinks and ice cream. Relax with music, meet friends or celebrate a birthday.',feature1:'Your flavour. Your ritual.',feature1Copy:'From fresh and fruity to bold and classic. Discover your next favourite session.',feature2:'A glass with character.',feature2Copy:'Cocktail classics, bold short drinks and alcohol-free highlights.',feature3:'The sound of your night.',feature3Copy:'Your people, your mood. Talk to us about music requests for your evening.',menuLabel:'GOOD TASTE. GREAT CHOICES.',menuTitle:'One menu.',menuTitle2:'So many possibilities.',menuLead:'A favourite moment for every taste. Browse our sample selection.',spirits:'Spirits & classics',zero:'Alcohol-free',menuCollection:'CURATED FOR YOUR EVENING',occasionLabel:'MAKE IT AN OCCASION',occasion1:'Your occasion.',occasion2:'Our favourite evening.',occasionLead:'Some moments deserve more than a group chat. Plan your special evening with us.',birthday:'Birthdays',birthdayCopy:'Your day. Your people. Drinks, shisha and a group with something to celebrate.',bachelor:'Stag & hen nights',bachelorCopy:'A stag party or a pre-wedding girls’ night — start your special evening at Bavaria.',private:'Private celebrations',privateCopy:'Anniversaries, reunions or team nights. We discuss your wishes and the possibilities personally.',music:'Music requests',musicCopy:'Every memorable night has a soundtrack. Tell us the music that makes it yours.',planNow:'Enquire now',galleryLabel:'A LITTLE LOOK INSIDE',gallery1:'Less telling.',gallery2:'More experiencing.',socialCopy:'Moments from the lounge. Find more impressions and current posts on Instagram.',liveSocial:'Recent posts from the connected Instagram account.',bookLabel:'YOUR NEXT GOOD NIGHT',book1:'One table.',book2:'Your story.',bookCopy:'Date night, your whole group or a special occasion — prepare an enquiry and send it to the team on Instagram.',bookNote:'A reservation is only valid after personal confirmation by the Bavaria team.',name:'Your name',contact:'Phone or email',date:'Date',time:'Time',guests:'Guests',occasion:'Your occasion',evening:'A great evening',message:'Your wishes',formPrivacy:'This form only prepares a message. Your details are not stored or sent automatically.',prepareRequest:'Prepare enquiry',requestReady:'Your enquiry is ready. Copy the message and send it to the team on Instagram.',copy:'Copy message',copied:'Copied. Open Instagram and paste the text into your message.',copyFallback:'Please select the prepared message and copy it manually.',openInstagram:'Open Instagram ↗',findUs:'FIND YOUR WAY',contact1:'Heart of Hildesheim.',contact2:'Heart of the moment.',directions:'Get directions',addressLabel:'FIND US HERE',hoursLabel:'HERE FOR YOUR EVENING',hours:'Monday – Sunday\nFrom 11:30 · Open end',backTop:'BACK TO TOP ↑',draftNote:'Private design draft · Sample menu · Before publishing, the operator must confirm the contact details and final menu and provide the required business information.',galleryPause:'Pause gallery',galleryPlay:'Play gallery automatically',previous:'Previous',next:'Next',close:'Close',effects:'Toggle smoke effects',openNav:'Open menu',closeNav:'Close menu'}
};
const menu=window.BAVARIA_MENU;
copy.uk={"skip": "До вмісту", "skipIntro": "Пропустити заставку", "navExperience": "Лаунж", "navMenu": "Меню", "navOccasions": "Ваше свято", "navGallery": "Галерея", "reserve": "Запит на столик", "hero1": "Ця ніч.", "hero2": "Твоя історія.", "heroLead": "Вишукані напої. Кальян із характером. Золоті миті. Місце, де вечір стає спогадом.", "heroCta": "Спланувати вечір", "exploreMenu": "Переглянути меню", "hoursShort": "Щодня з 11:30 · До останнього гостя", "scroll": "ВІДКРИВАЙ ↓", "experienceLabel": "АТМОСФЕРА BAVARIA", "exp1": "Більше ніж відпочинок.", "exp2": "Відчуй себе своїм.", "expLead": "Улюблений напій. Близькі люди. Вечір, який хочеться продовжити.", "expCopy": "Bavaria Lounge — кальян-бар і лаунж у Хільдесгаймі: кальян, коктейлі та моктейлі, безалкогольні напої й морозиво. Відпочинь під музику, зустрінься з друзями або відсвяткуй день народження.", "feature1": "Твій смак. Твій ритуал.", "feature1Copy": "Від свіжих фруктових поєднань до насиченої класики. Знайди свій улюблений смак.", "feature2": "Напій із характером.", "feature2Copy": "Класичні коктейлі, міцні напої та яскраві безалкогольні поєднання.", "feature3": "Музика твого вечора.", "feature3Copy": "Твоя компанія, твій настрій. Музичні побажання узгодимо особисто.", "menuLabel": "ВИШУКАНИЙ СМАК. ВЕЛИКИЙ ВИБІР.", "menuTitle": "Одне меню.", "menuTitle2": "Безліч можливостей.", "menuLead": "Обери напій, щоб побачити приклад його подачі. Меню та ціни демонстраційні.", "spirits": "Міцні напої", "zero": "Без алкоголю", "menuCollection": "ОБРАНО ДЛЯ ТВОГО ВЕЧОРА",  "occasionLabel": "ДЛЯ ОСОБЛИВИХ МОМЕНТІВ", "occasion1": "Ваше свято.", "occasion2": "Наш улюблений вечір.", "occasionLead": "Деякі моменти заслуговують на більше, ніж листування в чаті. Сплануйте особливий вечір із нами.", "birthday": "Дні народження", "birthdayCopy": "Ваш день. Ваші люди. Напої, кальян і привід відсвяткувати разом.", "bachelor": "Дівич-вечір і парубоцька вечірка", "bachelorCopy": "Розпочніть особливий вечір перед весіллям у Bavaria.", "private": "Приватні свята", "privateCopy": "Річниця, зустріч друзів чи вечір команди. Побажання й можливості узгодимо особисто.", "music": "Музичні побажання", "musicCopy": "У кожного вечора свій саундтрек. Розкажіть, яка музика створить ваш настрій.", "planNow": "Надіслати запит", "galleryLabel": "ПОГЛЯД УСЕРЕДИНУ", "gallery1": "Менше слів.", "gallery2": "Більше вражень.", "socialCopy": "Миті з життя лаунжу. Ще більше фото й актуальних дописів — в Instagram.", "liveSocial": "Нові дописи з підключеного Instagram.", "bookLabel": "ТВІЙ НАСТУПНИЙ ЧУДОВИЙ ВЕЧІР", "book1": "Один столик.", "book2": "Твоя історія.", "bookCopy": "Побачення, велика компанія чи особливий привід — сплануйте свій вечір у Bavaria.", "bookNote": "Столик вважається зарезервованим лише після особистого підтвердження командою Bavaria.", "name": "Ваше ім’я", "contact": "Телефон або email", "date": "Дата", "time": "Час", "guests": "Гостей", "occasion": "Привід", "evening": "Чудовий вечір", "message": "Ваші побажання", "formPrivacy": "Онлайн-запити незабаром будуть доступні. Поки сплануйте свій вечір тут.", "prepareRequest": "Запит на столик", "requestReady": "Запит підготовлено.", "copy": "Копіювати текст", "copied": "Скопійовано", "copyFallback": "Скопіюйте текст вручну.", "openInstagram": "Відкрити Instagram ↗", "findUs": "ЯК НАС ЗНАЙТИ", "contact1": "У серці Хільдесгайма.", "contact2": "У центрі подій.", "directions": "Прокласти маршрут", "addressLabel": "НАША АДРЕСА", "hoursLabel": "ЧЕКАЄМО НА ВАС", "hours": "Понеділок – неділя\nЗ 11:30 · До останнього гостя", "backTop": "НАГОРУ ↑", "draftNote": "Демонстраційне меню · Контакти, остаточне меню та обов’язкові відомості мають бути підтверджені власником закладу.", "galleryPause": "Призупинити галерею", "galleryPlay": "Запустити галерею", "previous": "Назад", "next": "Далі", "close": "Закрити", "effects": "Ефекти диму", "openNav": "Відкрити меню", "closeNav": "Закрити меню", "contactSoon": "Контакт незабаром", "party": "Для компанії", "previewImage": "Ілюстрація подачі", "bookingUnavailable": "Онлайн-запити незабаром будуть доступні. Зараз зв’яжіться з нами через Instagram або телефоном.", "cocktailsTab": "Коктейлі"};
Object.assign(copy.de,{navEvents:'Events',eventsLabel:"WHAT'S ON AT BAVARIA",eventsTitle:'Heute neu.',eventsTitle2:'Demnächst bei uns.',eventsLead:'Nächte, über die man noch am nächsten Morgen spricht.',eventsCopy:'Partys, Karaoke und aktuelle News aus der Lounge — hier siehst du, was im Bavaria als Nächstes passiert.',eventFeatured:'FEATURED EVENT',eventHalloween:'Halloween Karaoke Party',eventHalloweenCopy:'Eine Nacht zwischen goldener Lounge-Atmosphäre und Halloween-Vibes: Karaoke, Cocktails, Shisha und Musik aus verschiedenen Kulturen.',eventMusic:'Ukrainisch · Arabisch · Türkisch · Balkan · Kurdisch',eventTable:'Tisch anfragen',eventInstagram:'Auf Instagram ansehen',eventMultilingual:'FÜR UNSERE COMMUNITY',eventUkrainian:'Афіша українською',eventUkrainianCopy:'Уся інформація про вечірку — також українською мовою.',eventNews:'AKTUELL IM BAVARIA',eventHours:'Öffnungszeiten & News',eventHoursCopy:'Aktuelle Hinweise aus der Lounge und spontane Updates findest du hier und auf Instagram.',eventOpenPoster:'Plakat öffnen'});
Object.assign(copy.en,{navEvents:'Events',eventsLabel:"WHAT'S ON AT BAVARIA",eventsTitle:'Fresh tonight.',eventsTitle2:'Coming up next.',eventsLead:'Nights worth talking about the morning after.',eventsCopy:'Parties, karaoke and the latest lounge news — discover what is happening next at Bavaria.',eventFeatured:'FEATURED EVENT',eventHalloween:'Halloween Karaoke Party',eventHalloweenCopy:'A night of golden lounge atmosphere and Halloween energy: karaoke, cocktails, shisha and music from different cultures.',eventMusic:'Ukrainian · Arabic · Turkish · Balkan · Kurdish',eventTable:'Request a table',eventInstagram:'View on Instagram',eventMultilingual:'FOR OUR COMMUNITY',eventUkrainian:'Poster in Ukrainian',eventUkrainianCopy:'All the party details are also available in Ukrainian.',eventNews:'LATEST FROM BAVARIA',eventHours:'Opening hours & news',eventHoursCopy:'Find current lounge notices and spontaneous updates here and on Instagram.',eventOpenPoster:'Open poster'});
Object.assign(copy.uk,{navEvents:'Події',eventsLabel:'ЩО НОВОГО В BAVARIA',eventsTitle:'Новини сьогодні.',eventsTitle2:'Незабаром у нас.',eventsLead:'Вечори, про які згадують і наступного ранку.',eventsCopy:'Вечірки, караоке та свіжі новини лаунжу — дізнавайтеся, що незабаром відбудеться в Bavaria.',eventFeatured:'ГОЛОВНА ПОДІЯ',eventHalloween:'Halloween Karaoke Party',eventHalloweenCopy:'Ніч золотої атмосфери та Halloween-настрою: караоке, коктейлі, кальян і музика різних культур.',eventMusic:'Українська · Арабська · Турецька · Балканська · Курдська',eventTable:'Запит на столик',eventInstagram:'Переглянути в Instagram',eventMultilingual:'ДЛЯ НАШОЇ СПІЛЬНОТИ',eventUkrainian:'Афіша українською',eventUkrainianCopy:'Уся інформація про вечірку — також українською мовою.',eventNews:'АКТУАЛЬНО В BAVARIA',eventHours:'Графік роботи та новини',eventHoursCopy:'Актуальні оголошення й спонтанні оновлення шукайте тут та в Instagram.',eventOpenPoster:'Відкрити афішу'});
copy.de.cocktailsTab="Cocktails";copy.en.cocktailsTab="Cocktails";
Object.assign(copy.de,{party:'Für die Runde',previewImage:'Serviervorschlag · Illustration',bookingUnavailable:'Online-Reservierungsanfragen sind bald verfügbar. Bis dahin erreichst du uns über Instagram oder telefonisch.',});
Object.assign(copy.en,{party:'For your group',previewImage:'Illustrative serving suggestion',bookingUnavailable:'Online reservation enquiries are coming soon. For now, contact us on Instagram or by phone.',});
Object.assign(copy.de,{expCopy:'Bavaria Lounge ist eine Shisha Bar, ein Café und eine Cocktail Lounge im Zentrum von Hildesheim. Am Angoulêmeplatz 3 erwarten dich Wasserpfeife und Shisha, Cocktails und Mocktails, alkoholfreie Getränke, Kaffee, Milchshakes und Eiscreme. Entspanne bei Musik, triff Freunde oder plane deinen besonderen Abend.',eventsCurrentTitle:'Aktuell im Bavaria.',eventsCurrentTitle2:'News aus der Lounge.',eventsCurrentLead:'Öffnungszeiten, Hinweise und Neuigkeiten auf einen Blick.',eventsCurrentCopy:'Aktuelle Ankündigungen veröffentlichen wir hier und auf unserem offiziellen Instagram-Profil.'});
Object.assign(copy.en,{expCopy:'Bavaria Lounge is a shisha bar, café and cocktail lounge in central Hildesheim. At Angoulêmeplatz 3 you can enjoy hookah, cocktails and mocktails, alcohol-free drinks, coffee, milkshakes and ice cream.',eventsCurrentTitle:'Current at Bavaria.',eventsCurrentTitle2:'News from the lounge.',eventsCurrentLead:'Opening information, notices and updates in one place.',eventsCurrentCopy:'We publish current announcements here and on our official Instagram profile.'});
Object.assign(copy.uk,{expCopy:'Bavaria Lounge — кальян-бар, кафе й коктейльний лаунж у центрі Хільдесгайма. На Angoulêmeplatz 3 є кальян, коктейлі та моктейлі, безалкогольні напої, кава, молочні коктейлі й морозиво.',eventsCurrentTitle:'Актуально в Bavaria.',eventsCurrentTitle2:'Новини лаунжу.',eventsCurrentLead:'Графік, оголошення та новини в одному місці.',eventsCurrentCopy:'Актуальні оголошення ми публікуємо тут і в офіційному Instagram-профілі.'});
function menuName(item){return item.name;}
function menuLanguageIndex(){return language==='de'?0:language==='uk'?2:1;}
const menuImageRegions={"drinks-premium-1.webp": {"width": 1254, "height": 1254, "cells": [[0, 0, 413, 392], [413, 0, 422, 392], [835, 0, 419, 392], [0, 392, 413, 395], [413, 392, 422, 395], [835, 392, 419, 395], [0, 787, 413, 467], [413, 787, 422, 467], [835, 787, 419, 467]]}, "drinks-premium-2.webp": {"width": 1254, "height": 1254, "cells": [[0, 0, 442, 402], [442, 0, 345, 402], [787, 0, 467, 402], [0, 402, 442, 413], [442, 402, 345, 413], [787, 402, 467, 413], [0, 815, 442, 439], [442, 815, 345, 439], [787, 815, 467, 439]]}, "drinks-premium-3.webp": {"width": 1254, "height": 1254, "cells": [[0, 0, 418, 423], [418, 0, 369, 423], [787, 0, 467, 423], [0, 423, 418, 393], [418, 423, 369, 393], [787, 423, 467, 393], [0, 816, 418, 438], [418, 816, 369, 438], [787, 816, 467, 438]]}, "beer-selection.webp": {"width": 1254, "height": 1254, "cells": [[0, 0, 375, 425], [375, 0, 456, 425], [831, 0, 423, 425], [0, 425, 375, 417], [375, 425, 456, 417], [831, 425, 423, 417], [0, 842, 375, 412], [375, 842, 456, 412], [831, 842, 423, 412]]}, "shisha-flavours-1.webp": {"width": 1536, "height": 1024, "cells": [[0, 0, 514, 518], [514, 0, 512, 518], [1026, 0, 510, 518], [0, 518, 514, 506], [514, 518, 512, 506], [1026, 518, 510, 506]]}, "shisha-flavours-2.webp": {"width": 1536, "height": 1024, "cells": [[0, 0, 499, 521], [499, 0, 504, 521], [1003, 0, 533, 521], [0, 521, 499, 503], [499, 521, 504, 503], [1003, 521, 533, 503]]}};
const gallery=[
 {image:'lounge.webp',caption:['Die Lounge','The lounge']},
 {image:'bar.webp',caption:['An der Bar','At the bar']},
 {image:'bavaria-shisha.webp',caption:['The Shisha Ritual','The shisha ritual']},
 {image:'cocktails.webp',caption:['Drinks mit Charakter','Drinks with character']},
 {image:'interior.webp',caption:['Dein Platz im Bavaria','Your place at Bavaria']},
 {image:'bavaria-drink.webp',caption:['Golden Moments','Golden moments']},
 {image:'terrace.webp',caption:['Draußen ankommen','A seat outside']},
 {image:'friends-table.webp',caption:['Zeit für deine Runde','Time for your people']},
 {image:'lounge-night.webp',caption:['After Dark','After dark']}
];
gallery.forEach((item,i)=>item.caption.push(['Лаунж','Біля бару','Кальянний ритуал','Напої з характером','Твоє місце в Bavaria','Золоті миті','Тераса','Час для своєї компанії','Після заходу сонця'][i]));
// Public configuration contains no credentials. Enable only after a real server feed is connected.
const socialConfig=Object.assign({enabled:false,endpoint:'/api/instagram-feed'},window.BAVARIA_SOCIAL_CONFIG||{});
const script=document.currentScript||Array.from(document.scripts).find(s=>s.src.includes('/app.js'));
const assetBase=window.BAVARIA_ASSET_BASE||(script?new URL('.',script.src).href:'./assets/');
function asset(name){return window.BAVARIA_EMBEDDED_ASSETS?.[name]||assetBase+name;}
const supportedLanguages=['de','en','uk','tr','ru','sr','ar','ku'];
let language='de';
try{const saved=localStorage.getItem('bavaria-language');if(supportedLanguages.includes(saved))language=saved;}catch{}
const t=key=>copy[language][key]||copy.de[key]||key;
const $=selector=>document.querySelector(selector);
const $$=selector=>Array.from(document.querySelectorAll(selector));
let category='cocktails',menuPage=0,activeGallery=gallery,liveFeed=false;
Object.assign(copy.de,{contactSoon:'Kontakt folgt',bookCopy:'Date Night, große Runde oder besonderer Anlass — plane deinen nächsten Abend im Bavaria.',formPrivacy:'Online-Anfragen sind bald verfügbar. Plane hier schon deinen Abend.',prepareRequest:'Tisch anfragen'});
Object.assign(copy.en,{contactSoon:'Contact coming soon',bookCopy:'Date night, your whole group or a special occasion — plan your next evening at Bavaria.',formPrivacy:'Online enquiries are coming soon. Start planning your evening here.',prepareRequest:'Request a table'});
Object.assign(copy.de,{formPrivacy:'Deine Anfrage wird an das Bavaria-Team gesendet. Reserviert ist erst nach persönlicher Bestätigung.',bookingLoading:'Anfrage wird gesendet…',bookingSuccess:'Danke! Deine Anfrage wurde gesendet. Das Bavaria-Team muss sie noch persönlich bestätigen.',bookingError:'Die Anfrage konnte nicht gesendet werden. Deine Eingaben bleiben erhalten — bitte versuche es erneut.',bookingRateLimited:'Zu viele Versuche. Bitte warte kurz und versuche es dann erneut.'});
Object.assign(copy.en,{formPrivacy:'Your request is sent to the Bavaria team. It is reserved only after personal confirmation.',bookingLoading:'Sending request…',bookingSuccess:'Thank you! Your request was sent. The Bavaria team still needs to confirm it personally.',bookingError:'The request could not be sent. Your details are still here — please try again.',bookingRateLimited:'Too many attempts. Please wait a moment and try again.'});
Object.assign(copy.uk,{formPrivacy:'Ваш запит буде надіслано команді Bavaria. Бронювання діє лише після особистого підтвердження.',bookingLoading:'Надсилаємо запит…',bookingSuccess:'Дякуємо! Запит надіслано. Команда Bavaria ще має підтвердити його особисто.',bookingError:'Не вдалося надіслати запит. Введені дані збережено — спробуйте ще раз.',bookingRateLimited:'Забагато спроб. Трохи зачекайте й повторіть надсилання.'});
Object.assign(copy.de,{languageLabel:'Sprache auswählen'});Object.assign(copy.en,{languageLabel:'Choose language'});Object.assign(copy.uk,{languageLabel:'Вибрати мову'});
copy.tr=Object.assign({},copy.en,{skip:'İçeriğe geç',navExperience:'Lounge',navEvents:'Etkinlikler',navMenu:'Menü',navOccasions:'Özel geceniz',navGallery:'Galeri',reserve:'Masa talebi',hero1:'Bu gece.',hero2:'Senin hikâyen.',heroLead:'Özel içecekler. Karakterli nargile. Altın anlar. Bir akşamın hatıraya dönüştüğü yere hoş geldiniz.',heroCta:'Geceni planla',exploreMenu:'Menüyü keşfet',hoursShort:'Her gün 11:30’den itibaren · Açık uçlu',scroll:'KEŞFET ↓',experienceLabel:'BAVARIA DENEYİMİ',exp1:'Sadece dışarı çıkmak değil.',exp2:'Kendini evinde hisset.',expLead:'İyi bir içecek. Sevdiğin insanlar. Gitmek için hiçbir neden yok.',expCopy:'Hildesheim’ın kalbinde lounge atmosferi, kokteyller ve nargile kültürü buluşuyor.',feature1:'Senin aroman. Senin ritüelin.',feature1Copy:'Meyvemsi ve ferah seçeneklerden güçlü klasiklere.',feature2:'Karakterli bir kadeh.',feature2Copy:'Klasik kokteyller, güçlü içkiler ve alkolsüz seçenekler.',feature3:'Gecenin müziği.',feature3Copy:'Ekibin, ruh halin ve müzik isteklerin.',eventsLabel:'BAVARIA’DA NELER VAR',eventsTitle:'Bu gece yeni.',eventsTitle2:'Sırada ne var.',eventsLead:'Ertesi sabah da konuşulan geceler.',eventsCopy:'Partiler, karaoke ve lounge’dan en yeni haberler.',eventFeatured:'ÖNE ÇIKAN ETKİNLİK',eventHalloween:'Halloween Karaoke Partisi',eventHalloweenCopy:'Karaoke, kokteyller, nargile ve farklı kültürlerden müziklerle özel bir gece.',eventMusic:'Ukraynaca · Arapça · Türkçe · Balkan · Kürtçe',eventTable:'Masa talebi',eventInstagram:'Instagram’da görüntüle',eventMultilingual:'TOPLULUĞUMUZ İÇİN',eventUkrainian:'Ukraynaca afiş',eventUkrainianCopy:'Parti bilgileri Ukraynaca olarak da mevcut.',eventNews:'BAVARIA’DAN HABERLER',eventHours:'Çalışma saatleri ve haberler',eventHoursCopy:'Güncel duyuruları burada ve Instagram’da bulabilirsiniz.',eventOpenPoster:'Afişi aç',menuLabel:'İYİ LEZZET. HARİKA SEÇİMLER.',menuTitle:'Tek menü.',menuTitle2:'Çok fazla seçenek.',menuLead:'Her zevke uygun favori bir an.',spirits:'İçkiler ve klasikler',zero:'Alkolsüz',menuCollection:'GECEN İÇİN SEÇİLDİ',beer:'Bira',shishaTab:'Nargile',party:'Grup için',cocktailsTab:'Kokteyller',occasionLabel:'ÖZEL BİR GECEYE DÖNÜŞTÜR',occasion1:'Senin özel günün.',occasion2:'Bizim favori gecemiz.',occasionLead:'Bazı anlar bir grup sohbetinden fazlasını hak eder.',birthday:'Doğum günleri',birthdayCopy:'Senin günün, senin insanların ve kutlamak için bir neden.',bachelor:'Bekârlığa veda',bachelorCopy:'Özel gecenize Bavaria’da başlayın.',private:'Özel kutlamalar',privateCopy:'Yıl dönümü, buluşma veya ekip gecesi.',music:'Müzik istekleri',musicCopy:'Her unutulmaz gecenin bir müziği vardır.',planNow:'Şimdi sor',galleryLabel:'İÇERİDEN BİR BAKIŞ',gallery1:'Daha az anlat.',gallery2:'Daha çok yaşa.',socialCopy:'Lounge’dan anlar. Daha fazlası Instagram’da.',bookLabel:'BİR SONRAKİ GÜZEL GECEN',book1:'Bir masa.',book2:'Senin hikâyen.',bookCopy:'Randevu, büyük grup veya özel bir gün — Bavaria geceni planla.',bookNote:'Rezervasyon yalnızca Bavaria ekibinin kişisel onayıyla geçerlidir.',name:'Adınız',contact:'Telefon veya e-posta',date:'Tarih',time:'Saat',guests:'Misafir',occasion:'Etkinlik',evening:'Güzel bir akşam',message:'İstekleriniz',formPrivacy:'Talebiniz Bavaria ekibine gönderilir. Rezervasyon kişisel onaydan sonra geçerlidir.',prepareRequest:'Masa talebi',findUs:'BİZİ BULUN',contact1:'Hildesheim’ın kalbinde.',contact2:'Anın merkezinde.',directions:'Yol tarifi',addressLabel:'ADRESİMİZ',hoursLabel:'SİZİN İÇİN BURADAYIZ',hours:'Pazartesi – Pazar\n11:30’den itibaren · Açık uçlu',backTop:'YUKARI ↑',languageLabel:'Dil seçin',previous:'Önceki',next:'Sonraki',close:'Kapat',openNav:'Menüyü aç',closeNav:'Menüyü kapat'});
copy.ru=Object.assign({},copy.en,{skip:'К содержанию',navExperience:'Лаунж',navEvents:'События',navMenu:'Меню',navOccasions:'Ваш праздник',navGallery:'Галерея',reserve:'Запросить столик',hero1:'Эта ночь.',hero2:'Твоя история.',heroLead:'Изысканные напитки. Кальян с характером. Золотые моменты. Место, где вечер становится воспоминанием.',heroCta:'Спланировать вечер',exploreMenu:'Посмотреть меню',hoursShort:'Ежедневно с 11:30 · До последнего гостя',scroll:'ОТКРЫТЬ ↓',experienceLabel:'АТМОСФЕРА BAVARIA',exp1:'Больше, чем просто выход.',exp2:'Почувствуй себя своим.',expLead:'Хороший напиток. Любимые люди. И никакой причины уходить.',expCopy:'В центре Хильдесхайма встречаются атмосфера лаунжа, коктейли и культура кальяна.',feature1:'Твой вкус. Твой ритуал.',feature1Copy:'От свежих фруктовых сочетаний до насыщенной классики.',feature2:'Бокал с характером.',feature2Copy:'Классические коктейли, крепкие напитки и безалкогольные варианты.',feature3:'Музыка твоего вечера.',feature3Copy:'Твоя компания, настроение и музыкальные пожелания.',eventsLabel:'ЧТО НОВОГО В BAVARIA',eventsTitle:'Новое сегодня.',eventsTitle2:'Скоро у нас.',eventsLead:'Вечера, о которых говорят и на следующее утро.',eventsCopy:'Вечеринки, караоке и свежие новости лаунжа.',eventFeatured:'ГЛАВНОЕ СОБЫТИЕ',eventHalloween:'Halloween Karaoke Party',eventHalloweenCopy:'Караоке, коктейли, кальян и музыка разных культур в атмосфере Halloween.',eventMusic:'Украинская · Арабская · Турецкая · Балканская · Курдская',eventTable:'Запросить столик',eventInstagram:'Смотреть в Instagram',eventMultilingual:'ДЛЯ НАШЕГО СООБЩЕСТВА',eventUkrainian:'Афиша на украинском',eventUkrainianCopy:'Вся информация о вечеринке также доступна на украинском.',eventNews:'АКТУАЛЬНО В BAVARIA',eventHours:'Часы работы и новости',eventHoursCopy:'Актуальные объявления и обновления — здесь и в Instagram.',eventOpenPoster:'Открыть афишу',menuLabel:'ОТЛИЧНЫЙ ВКУС. БОЛЬШОЙ ВЫБОР.',menuTitle:'Одно меню.',menuTitle2:'Много возможностей.',menuLead:'Любимый момент для каждого вкуса.',spirits:'Крепкие напитки',zero:'Без алкоголя',menuCollection:'ВЫБРАНО ДЛЯ ВАШЕГО ВЕЧЕРА',beer:'Пиво',shishaTab:'Кальян',party:'Для компании',cocktailsTab:'Коктейли',occasionLabel:'ОСОБЫЙ ПОВОД',occasion1:'Ваш праздник.',occasion2:'Наш любимый вечер.',occasionLead:'Некоторые моменты заслуживают большего, чем групповой чат.',birthday:'Дни рождения',birthdayCopy:'Ваш день, ваши люди и повод отметить вместе.',bachelor:'Мальчишник и девичник',bachelorCopy:'Начните особенный вечер в Bavaria.',private:'Частные праздники',privateCopy:'Годовщина, встреча друзей или командный вечер.',music:'Музыкальные пожелания',musicCopy:'У каждого незабываемого вечера свой саундтрек.',planNow:'Отправить запрос',galleryLabel:'ВЗГЛЯД ИЗНУТРИ',gallery1:'Меньше слов.',gallery2:'Больше впечатлений.',socialCopy:'Моменты из лаунжа. Больше — в Instagram.',bookLabel:'ВАШ СЛЕДУЮЩИЙ ВЕЧЕР',book1:'Один столик.',book2:'Ваша история.',bookCopy:'Свидание, большая компания или особый повод — спланируйте вечер в Bavaria.',bookNote:'Бронирование действительно только после личного подтверждения команды Bavaria.',name:'Ваше имя',contact:'Телефон или email',date:'Дата',time:'Время',guests:'Гостей',occasion:'Повод',evening:'Прекрасный вечер',message:'Ваши пожелания',formPrivacy:'Ваш запрос будет отправлен команде Bavaria. Бронь действует после личного подтверждения.',prepareRequest:'Запросить столик',findUs:'КАК НАС НАЙТИ',contact1:'В центре Хильдесхайма.',contact2:'В центре событий.',directions:'Проложить маршрут',addressLabel:'НАШ АДРЕС',hoursLabel:'МЫ ЖДЁМ ВАС',hours:'Понедельник – воскресенье\nС 11:30 · До последнего гостя',backTop:'НАВЕРХ ↑',languageLabel:'Выбрать язык',previous:'Назад',next:'Далее',close:'Закрыть',openNav:'Открыть меню',closeNav:'Закрыть меню'});
copy.sr=Object.assign({},copy.en,{skip:'Na sadržaj',navExperience:'Lounge',navEvents:'Događaji',navMenu:'Meni',navOccasions:'Vaša proslava',navGallery:'Galerija',reserve:'Zatraži sto',hero1:'Ova noć.',hero2:'Tvoja priča.',heroLead:'Fina pića. Šiša sa karakterom. Zlatni trenuci. Mesto gde veče postaje uspomena.',heroCta:'Planiraj veče',exploreMenu:'Pogledaj meni',hoursShort:'Svakog dana od 11:30 · Do kraja',scroll:'ISTRAŽI ↓',experienceLabel:'BAVARIA DOŽIVLJAJ',exp1:'Više od izlaska.',exp2:'Osećaj se kao kod kuće.',expLead:'Dobro piće. Omiljeni ljudi. Bez razloga za odlazak.',expCopy:'U srcu Hildesheima spajaju se lounge atmosfera, kokteli i kultura šiše.',feature1:'Tvoj ukus. Tvoj ritual.',feature1Copy:'Od svežih voćnih kombinacija do snažnih klasika.',feature2:'Čaša sa karakterom.',feature2Copy:'Klasični kokteli, jaka pića i bezalkoholni izbor.',feature3:'Zvuk tvoje večeri.',feature3Copy:'Tvoje društvo, raspoloženje i muzičke želje.',eventsLabel:'ŠTA IMA U BAVARIJI',eventsTitle:'Novo večeras.',eventsTitle2:'Uskoro kod nas.',eventsLead:'Noći o kojima se priča i sledećeg jutra.',eventsCopy:'Žurke, karaoke i najnovije vesti iz loungea.',eventFeatured:'ISTAKNUTI DOGAĐAJ',eventHalloween:'Halloween Karaoke Party',eventHalloweenCopy:'Karaoke, kokteli, šiša i muzika različitih kultura u Halloween atmosferi.',eventMusic:'Ukrajinska · Arapska · Turska · Balkanska · Kurdska',eventTable:'Zatraži sto',eventInstagram:'Pogledaj na Instagramu',eventMultilingual:'ZA NAŠU ZAJEDNICU',eventUkrainian:'Plakat na ukrajinskom',eventUkrainianCopy:'Sve informacije o žurci dostupne su i na ukrajinskom.',eventNews:'NOVO U BAVARIJI',eventHours:'Radno vreme i vesti',eventHoursCopy:'Aktuelna obaveštenja pronađite ovde i na Instagramu.',eventOpenPoster:'Otvori plakat',menuLabel:'DOBAR UKUS. ODLIČAN IZBOR.',menuTitle:'Jedan meni.',menuTitle2:'Mnogo mogućnosti.',menuLead:'Omiljeni trenutak za svaki ukus.',spirits:'Žestoka pića',zero:'Bez alkohola',menuCollection:'IZABRANO ZA VAŠE VEČE',beer:'Pivo',shishaTab:'Šiša',party:'Za društvo',cocktailsTab:'Kokteli',occasionLabel:'POSEBNA PRILIKA',occasion1:'Vaša proslava.',occasion2:'Naše omiljeno veče.',occasionLead:'Neki trenuci zaslužuju više od grupnog razgovora.',birthday:'Rođendani',birthdayCopy:'Vaš dan, vaši ljudi i razlog za slavlje.',bachelor:'Momčadarsko i devojačko veče',bachelorCopy:'Počnite posebno veče u Bavariji.',private:'Privatne proslave',privateCopy:'Godišnjica, okupljanje ili timsko veče.',music:'Muzičke želje',musicCopy:'Svako nezaboravno veče ima svoj soundtrack.',planNow:'Pošalji upit',galleryLabel:'POGLED IZNUTRA',gallery1:'Manje priče.',gallery2:'Više doživljaja.',socialCopy:'Trenuci iz loungea. Više na Instagramu.',bookLabel:'VAŠE SLEDEĆE VEČE',book1:'Jedan sto.',book2:'Vaša priča.',bookCopy:'Sastanak, velika grupa ili poseban povod — planirajte veče u Bavariji.',bookNote:'Rezervacija važi tek nakon lične potvrde Bavaria tima.',name:'Vaše ime',contact:'Telefon ili email',date:'Datum',time:'Vreme',guests:'Gosti',occasion:'Povod',evening:'Lepo veče',message:'Vaše želje',formPrivacy:'Vaš upit se šalje Bavaria timu. Rezervacija važi nakon potvrde.',prepareRequest:'Zatraži sto',findUs:'PRONAĐITE NAS',contact1:'U srcu Hildesheima.',contact2:'U centru trenutka.',directions:'Prikaži put',addressLabel:'NAŠA ADRESA',hoursLabel:'TU SMO ZA VAS',hours:'Ponedeljak – nedelja\nOd 11:30 · Do kraja',backTop:'NA VRH ↑',languageLabel:'Izaberite jezik',previous:'Prethodno',next:'Sledeće',close:'Zatvori',openNav:'Otvori meni',closeNav:'Zatvori meni'});
copy.ar=Object.assign({},copy.en,{skip:'انتقل إلى المحتوى',navExperience:'الصالة',navEvents:'الفعاليات',navMenu:'القائمة',navOccasions:'مناسبتك',navGallery:'الصور',reserve:'طلب طاولة',hero1:'هذه الليلة.',hero2:'حكايتك أنت.',heroLead:'مشروبات راقية. شيشة بطابع مميز. لحظات ذهبية. أهلاً بك حيث تتحول الأمسية إلى ذكرى.',heroCta:'خطط لأمسيتك',exploreMenu:'اكتشف القائمة',hoursShort:'يومياً من 11:30 · حتى آخر ضيف',scroll:'اكتشف ↓',experienceLabel:'تجربة BAVARIA',exp1:'أكثر من مجرد خروج.',exp2:'اشعر وكأنك في بيتك.',expLead:'مشروب رائع. أشخاصك المفضلون. ولا سبب للمغادرة.',expCopy:'في قلب هيلدسهايم تلتقي أجواء اللاونج والكوكتيلات وثقافة الشيشة.',feature1:'نكهتك. طقسك.',feature1Copy:'من النكهات الفاكهية المنعشة إلى الكلاسيكيات القوية.',feature2:'كأس بطابع مميز.',feature2Copy:'كوكتيلات كلاسيكية ومشروبات قوية وخيارات بلا كحول.',feature3:'موسيقى ليلتك.',feature3Copy:'رفاقك ومزاجك واختياراتك الموسيقية.',eventsLabel:'ما الجديد في BAVARIA',eventsTitle:'جديد الليلة.',eventsTitle2:'قريباً لدينا.',eventsLead:'ليالٍ نتحدث عنها في الصباح التالي.',eventsCopy:'حفلات وكاريوكي وآخر أخبار الصالة.',eventFeatured:'الفعالية المميزة',eventHalloween:'حفلة هالوين كاريوكي',eventHalloweenCopy:'كاريوكي وكوكتيلات وشيشة وموسيقى من ثقافات متعددة بأجواء الهالوين.',eventMusic:'أوكرانية · عربية · تركية · بلقانية · كردية',eventTable:'طلب طاولة',eventInstagram:'شاهد على Instagram',eventMultilingual:'لمجتمعنا',eventUkrainian:'الملصق بالأوكرانية',eventUkrainianCopy:'جميع معلومات الحفلة متاحة أيضاً بالأوكرانية.',eventNews:'آخر أخبار BAVARIA',eventHours:'ساعات العمل والأخبار',eventHoursCopy:'تابع الإعلانات والتحديثات هنا وعلى Instagram.',eventOpenPoster:'فتح الملصق',menuLabel:'مذاق رائع. خيارات كثيرة.',menuTitle:'قائمة واحدة.',menuTitle2:'إمكانيات كثيرة.',menuLead:'لحظة مفضلة لكل ذوق.',spirits:'مشروبات روحية وكلاسيكية',zero:'بلا كحول',menuCollection:'مختارات لأمسيتك',beer:'بيرة',shishaTab:'شيشة',party:'للمجموعة',cocktailsTab:'كوكتيلات',occasionLabel:'اجعلها مناسبة خاصة',occasion1:'مناسبتك.',occasion2:'أمسيتنا المفضلة.',occasionLead:'بعض اللحظات تستحق أكثر من محادثة جماعية.',birthday:'أعياد الميلاد',birthdayCopy:'يومك وأصدقاؤك وسبب للاحتفال.',bachelor:'حفلات ما قبل الزفاف',bachelorCopy:'ابدأ أمسيتك الخاصة في Bavaria.',private:'احتفالات خاصة',privateCopy:'ذكرى سنوية أو لقاء أصدقاء أو أمسية فريق.',music:'طلبات الموسيقى',musicCopy:'لكل ليلة لا تُنسى موسيقاها.',planNow:'أرسل طلباً',galleryLabel:'نظرة إلى الداخل',gallery1:'كلام أقل.',gallery2:'تجربة أكثر.',socialCopy:'لحظات من الصالة. المزيد على Instagram.',bookLabel:'أمسيتك الجميلة القادمة',book1:'طاولة واحدة.',book2:'قصتك أنت.',bookCopy:'موعد أو مجموعة كبيرة أو مناسبة خاصة — خطط لأمسيتك في Bavaria.',bookNote:'لا يصبح الحجز صالحاً إلا بعد تأكيد شخصي من فريق Bavaria.',name:'اسمك',contact:'الهاتف أو البريد الإلكتروني',date:'التاريخ',time:'الوقت',guests:'الضيوف',occasion:'المناسبة',evening:'أمسية جميلة',message:'طلباتك',formPrivacy:'يُرسل طلبك إلى فريق Bavaria ويصبح الحجز صالحاً بعد التأكيد.',prepareRequest:'طلب طاولة',findUs:'اعثر علينا',contact1:'في قلب هيلدسهايم.',contact2:'في قلب اللحظة.',directions:'الاتجاهات',addressLabel:'عنواننا',hoursLabel:'نحن هنا لأجلك',hours:'الاثنين – الأحد\nمن 11:30 · حتى آخر ضيف',backTop:'إلى الأعلى ↑',languageLabel:'اختر اللغة',previous:'السابق',next:'التالي',close:'إغلاق',openNav:'فتح القائمة',closeNav:'إغلاق القائمة'});
copy.ku=Object.assign({},copy.en,{skip:'Here naverokê',navExperience:'Lounge',navEvents:'Bûyer',navMenu:'Menû',navOccasions:'Şahiya te',navGallery:'Galêrî',reserve:'Mase bixwaze',hero1:'Ev şev.',hero2:'Çîroka te.',heroLead:'Vexwarinên taybet. Nargîleya bi karakter. Demên zêrîn. Bi xêr hatî cihê ku şev dibe bîranîn.',heroCta:'Şeva xwe plan bike',exploreMenu:'Menûyê bibîne',hoursShort:'Her roj ji 11:30 · Heta mêvanê dawî',scroll:'VEDIKE ↓',experienceLabel:'TECRÛBEYA BAVARIA',exp1:'Ji derketinê zêdetir.',exp2:'Wek mala xwe hîs bike.',expLead:'Vexwarinek baş. Kesên te. Tu sedem tune ku biçî.',expCopy:'Li navenda Hildesheimê atmosfera lounge, kokteyl û çanda nargîleyê tên cem hev.',feature1:'Tamê te. Rîtûela te.',feature1Copy:'Ji tamên fêkî yên taze heta klasîkên xurt.',feature2:'Qedehek bi karakter.',feature2Copy:'Kokteylên klasîk, vexwarinên xurt û hilbijartinên bê alkol.',feature3:'Muzîka şeva te.',feature3Copy:'Hevalên te, rewşa te û daxwazên muzîkê.',eventsLabel:'DI BAVARIA DE ÇI HEYE',eventsTitle:'Îşev nû.',eventsTitle2:'Dû re li cem me.',eventsLead:'Şevên ku sibehê jî qala wan tê kirin.',eventsCopy:'Partî, karaoke û nûçeyên herî nû yên lounge.',eventFeatured:'BÛYERA SEREKE',eventHalloween:'Partiya Halloween Karaoke',eventHalloweenCopy:'Karaoke, kokteyl, nargîle û muzîka çandên cuda di atmosfera Halloweenê de.',eventMusic:'Ûkraynî · Erebî · Tirkî · Balkanî · Kurdî',eventTable:'Mase bixwaze',eventInstagram:'Li Instagram bibîne',eventMultilingual:'JI BO CIVAKA ME',eventUkrainian:'Poster bi Ûkraynî',eventUkrainianCopy:'Hemû agahiyên partiyê bi Ûkraynî jî hene.',eventNews:'NÛÇEYÊN BAVARIA',eventHours:'Demên vekirî û nûçe',eventHoursCopy:'Agahiyên nû li vir û li Instagram bibîne.',eventOpenPoster:'Posterê veke',menuLabel:'TAMÊ BAŞ. HILBIJARTINÊN MEZIN.',menuTitle:'Menûyek.',menuTitle2:'Gelek derfet.',menuLead:'Ji bo her tamî demek bijarte.',spirits:'Vexwarinên xurt',zero:'Bê alkol',menuCollection:'JI BO ŞEVA TE HILBIJARTÎ',beer:'Bîra',shishaTab:'Nargîle',party:'Ji bo komê',cocktailsTab:'Kokteyl',occasionLabel:'BÛYEREK TAYBET',occasion1:'Şahiya te.',occasion2:'Şeva me ya bijarte.',occasionLead:'Hin dem ji axaftina komê zêdetir heq dikin.',birthday:'Rojbûn',birthdayCopy:'Roja te, kesên te û sedemek ji bo pîrozbahiyê.',private:'Şahiyên taybet',privateCopy:'Salveger, hevdîtin an şeva tîmê.',music:'Daxwazên muzîkê',musicCopy:'Her şeveke bîranînê muzîka xwe heye.',planNow:'Niha bipirse',galleryLabel:'NÊRÎNEK JI HUNDIR',gallery1:'Gotin kêmtir.',gallery2:'Tecrûbe zêdetir.',socialCopy:'Demên ji lounge. Zêdetir li Instagram.',bookLabel:'ŞEVA TE YA DIN',book1:'Maseyek.',book2:'Çîroka te.',bookCopy:'Hevdîtin, komeke mezin an bûyerek taybet — şeva xwe li Bavaria plan bike.',bookNote:'Rezervasyon piştî pejirandina tîmê Bavaria derbasdar e.',name:'Navê te',contact:'Telefon an email',date:'Dîrok',time:'Dem',guests:'Mêvan',occasion:'Bûyer',evening:'Şevek xweş',message:'Daxwazên te',formPrivacy:'Daxwaza te ji tîmê Bavaria re tê şandin. Rezervasyon piştî pejirandinê derbasdar e.',prepareRequest:'Mase bixwaze',findUs:'ME BIBÎNE',contact1:'Li dilê Hildesheimê.',contact2:'Li navenda demê.',directions:'Rê nîşan bide',addressLabel:'NAVNÎŞANA ME',hoursLabel:'EM LI VIR IN',hours:'Duşem – Yekşem\nJi 11:30 · Heta mêvanê dawî',backTop:'HERE JOR ↑',languageLabel:'Ziman hilbijêre',previous:'Paş',next:'Pêş',close:'Bigire',openNav:'Menûyê veke',closeNav:'Menûyê bigire'});
['tr','ru','sr','ar','ku'].forEach(code=>Object.assign(copy[code],{eventsCurrentTitle:copy[code].eventNews,eventsCurrentTitle2:copy[code].eventHours,eventsCurrentLead:copy[code].eventHoursCopy,eventsCurrentCopy:copy[code].socialCopy}));
Object.assign(copy.tr,{previewImage:'Sunum görseli',contactSoon:'Yakında',draftNote:'Özel tasarım taslağı · İletişim bilgileri ve kesin menü işletme tarafından onaylanmalıdır.'});
Object.assign(copy.ru,{previewImage:'Пример подачи',contactSoon:'Скоро',draftNote:'Частный дизайн-макет · Контакты и окончательное меню должен подтвердить владелец.'});
Object.assign(copy.sr,{previewImage:'Primer serviranja',contactSoon:'Uskoro',draftNote:'Privatni nacrt dizajna · Kontakt i konačni meni mora potvrditi vlasnik.'});
Object.assign(copy.ar,{previewImage:'صورة توضيحية للتقديم',contactSoon:'قريباً',draftNote:'مسودة تصميم خاصة · يجب أن يؤكد المشغّل بيانات الاتصال والقائمة النهائية.'});
Object.assign(copy.ku,{previewImage:'Mînaka pêşkêşkirinê',contactSoon:'Di nêzîk de',draftNote:'Pêşnûmeya sêwiranê · Agahiyên têkiliyê û menûya dawî divê werin pejirandin.'});
Object.assign(copy.de,{"menuLead": "Entdecke unsere Cocktails, Getränke, Shisha und Snacks aus der aktuellen Karte.", "menuDownload": "Die Karte als PDF", "demoMenu": "Zutaten und Allergene bitte vor Ort erfragen. Bilder zeigen Servierbeispiele."});
Object.assign(copy.en,{"menuLead": "Explore the cocktails, drinks, shisha and snacks from our current menu.", "menuDownload": "Download the menu PDF", "demoMenu": "Ask the team about ingredients and allergens. Images are serving illustrations."});
Object.assign(copy.uk,{"menuLead": "Перегляньте коктейлі, напої, кальяни та снеки з актуального меню.", "menuDownload": "Завантажити меню PDF", "demoMenu": "Склад і алергени уточнюйте у закладі. Зображення ілюструють можливу подачу."});
Object.assign(copy.tr,{"menuLead": "Güncel menümüzdeki kokteylleri, içecekleri, nargileleri ve atıştırmalıkları keşfedin.", "menuDownload": "Menüyü PDF indir", "demoMenu": "İçerik ve alerjenleri ekibe sorun. Görseller sunum örneğidir."});
Object.assign(copy.ru,{"menuLead": "Коктейли, напитки, кальяны и снеки из актуального меню.", "menuDownload": "Скачать меню PDF", "demoMenu": "Состав и аллергены уточняйте в заведении. Изображения иллюстрируют подачу."});
Object.assign(copy.sr,{"menuLead": "Otkrijte koktele, pića, šišu i grickalice iz aktuelnog menija.", "menuDownload": "Preuzmi meni PDF", "demoMenu": "Za sastojke i alergene pitajte osoblje. Slike su primeri serviranja."});
Object.assign(copy.ar,{"menuLead": "اكتشف الكوكتيلات والمشروبات والشيشة والوجبات الخفيفة من قائمتنا الحالية.", "menuDownload": "تحميل القائمة PDF", "demoMenu": "اسأل الفريق عن المكونات ومسببات الحساسية. الصور أمثلة للتقديم."});
Object.assign(copy.ku,{"menuLead": "Kokteyl, vexwarin, nargîle û xwarinên sivik ên menûya me bibîne.", "menuDownload": "Menûyê wek PDF daxîne", "demoMenu": "Ji bo pêkhate û alerjenan ji tîmê bipirse. Wêne mînakên pêşkêşkirinê ne."});
Object.assign(copy.de,{instagramLabel:'LIVE FROM INSTAGRAM',instagramTitle:'Bavaria Moments.',instagramTitle2:'Direkt aus der Lounge.',instagramLead:'Aktuelle Stories, Reels und Posts von Bavaria — automatisch synchronisiert.',instagramFollow:'Auf Instagram folgen',instagramStories:'AKTUELLE STORIES',instagramFallbackTitle:'Instagram wird verbunden',instagramFallbackText:'Bis dahin findest du alle aktuellen Momente direkt auf unserem Profil.',instagramPosts:'Beiträge',instagramOpen:'Beitrag auf Instagram öffnen'});
Object.assign(copy.en,{instagramLabel:'LIVE FROM INSTAGRAM',instagramTitle:'Bavaria moments.',instagramTitle2:'Straight from the lounge.',instagramLead:'Current stories, reels and posts from Bavaria — synced automatically.',instagramFollow:'Follow on Instagram',instagramStories:'CURRENT STORIES',instagramFallbackTitle:'Instagram is being connected',instagramFallbackText:'Until then, find every current moment directly on our profile.',instagramPosts:'posts',instagramOpen:'Open post on Instagram'});
Object.assign(copy.uk,{instagramLabel:'НАЖИВО З INSTAGRAM',instagramTitle:'Миті Bavaria.',instagramTitle2:'Просто з лаунжу.',instagramLead:'Актуальні історії, Reels і дописи Bavaria — синхронізуються автоматично.',instagramFollow:'Підписатися в Instagram',instagramStories:'АКТУАЛЬНІ ІСТОРІЇ',instagramFallbackTitle:'Instagram підключається',instagramFallbackText:'Поки що всі актуальні миті можна побачити безпосередньо в нашому профілі.',instagramPosts:'дописів',instagramOpen:'Відкрити допис в Instagram'});
Object.assign(copy.de,{instagramStoryOpen:'Story öffnen',instagramStoryViewer:'Instagram Story',instagramStoryPrevious:'Vorherige Story',instagramStoryNext:'Nächste Story',instagramStoryClose:'Story schließen',instagramStoryPlay:'Video mit Ton abspielen',instagramStoryUnavailable:'Diese Story kann gerade nicht geladen werden.',instagramStorySound:'Ton ist eingeschaltet'});
Object.assign(copy.en,{instagramStoryOpen:'Open story',instagramStoryViewer:'Instagram story',instagramStoryPrevious:'Previous story',instagramStoryNext:'Next story',instagramStoryClose:'Close story',instagramStoryPlay:'Play video with sound',instagramStoryUnavailable:'This story cannot be loaded right now.',instagramStorySound:'Sound is on'});
Object.assign(copy.uk,{instagramStoryOpen:'Відкрити історію',instagramStoryViewer:'Історія Instagram',instagramStoryPrevious:'Попередня історія',instagramStoryNext:'Наступна історія',instagramStoryClose:'Закрити історію',instagramStoryPlay:'Запустити відео зі звуком',instagramStoryUnavailable:'Зараз цю історію неможливо завантажити.',instagramStorySound:'Звук увімкнено'});

Object.assign(copy.de,{instagramLoadMore:'Weitere 3 Beiträge anzeigen',instagramReadMore:'Mehr lesen',instagramReadLess:'Weniger anzeigen',instagramLikes:'Gefällt mir',instagramComments:'Kommentare',instagramReel:'REEL',instagramCarousel:'KARUSSELL',instagramPhoto:'BEITRAG'});
Object.assign(copy.en,{instagramLoadMore:'Show 3 more posts',instagramReadMore:'Read more',instagramReadLess:'Show less',instagramLikes:'Likes',instagramComments:'Comments',instagramReel:'REEL',instagramCarousel:'CAROUSEL',instagramPhoto:'POST'});
Object.assign(copy.uk,{instagramLoadMore:'Показати ще 3 публікації',instagramReadMore:'Читати далі',instagramReadLess:'Згорнути',instagramLikes:'Вподобання',instagramComments:'Коментарі',instagramReel:'REELS',instagramCarousel:'КАРУСЕЛЬ',instagramPhoto:'ДОПИС'});
Object.assign(copy.de,{"eventNewYear": "Silvesterfeier zum Jahreswechsel", "eventNewYearCopy": "Wir haben für euch geöffnet! Feiert gemeinsam mit uns den Jahreswechsel im Bavaria.", "eventNewYearTime": "Donnerstag, ab 11:30 Uhr bis Open End", "eventNewYearMusic": "Alle Musikrichtungen. Wähle deine Musik selbst!"});
Object.assign(copy.en,{"eventNewYear": "New Year’s Eve celebration", "eventNewYearCopy": "We’re open! Join us at Bavaria to celebrate the New Year together.", "eventNewYearTime": "Thursday, from 11:30 until late (open end)", "eventNewYearMusic": "All music genres. Choose your own music!"});
Object.assign(copy.uk,{"eventNewYear": "Святкування Нового року", "eventNewYearCopy": "Ми відкриті для вас! Святкуймо разом Новий рік у Bavaria.", "eventNewYearTime": "Четвер, з 11:30 до останнього гостя", "eventNewYearMusic": "Усі музичні жанри. Обирай музику самостійно!"});
Object.assign(copy.ru,{"eventNewYear": "Новогодняя вечеринка", "eventNewYearCopy": "Мы открыты для вас! Встречайте Новый год вместе с нами в Bavaria.", "eventNewYearTime": "Четверг, с 11:30 до последнего гостя", "eventNewYearMusic": "Все музыкальные жанры. Выбирай музыку сам!"});
Object.assign(copy.tr,{"eventNewYear": "Yılbaşı kutlaması", "eventNewYearCopy": "Sizin için açığız! Yeni yılı Bavaria’da birlikte kutlayalım.", "eventNewYearTime": "Perşembe, 11:30’dan kapanışa kadar", "eventNewYearMusic": "Tüm müzik türleri. Müziğini kendin seç!"});
Object.assign(copy.sr,{"eventNewYear": "Doček Nove godine", "eventNewYearCopy": "Otvoreni smo za vas! Proslavimo Novu godinu zajedno u Bavaria.", "eventNewYearTime": "Četvrtak, od 11:30 do zatvaranja", "eventNewYearMusic": "Svi muzički žanrovi. Izaberi svoju muziku!"});
Object.assign(copy.ar,{"eventNewYear": "احتفال ليلة رأس السنة", "eventNewYearCopy": "نحن مفتوحون لكم! لنحتفل معًا بالعام الجديد في Bavaria.", "eventNewYearTime": "الخميس، من الساعة 11:30 حتى وقت الإغلاق", "eventNewYearMusic": "جميع الأنواع الموسيقية. اختر موسيقاك بنفسك!"});
Object.assign(copy.ku,{"eventNewYear": "Pîrozbahiya sersalê", "eventNewYearCopy": "Em ji bo we vekirî ne! Werin sersalê bi hev re li Bavaria pîroz bikin.", "eventNewYearTime": "Pêncşem, ji 11:30 heta girtinê", "eventNewYearMusic": "Hemû cureyên muzîkê. Muzîka xwe bi xwe hilbijêre!"});
for(const code of supportedLanguages){for(const [key,value] of Object.entries(copy.en)){if(!(key in copy[code]))copy[code][key]=value;}}
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let galleryMotion=null;
function applyLanguage(next){
 language=next;document.documentElement.lang=next;document.documentElement.dir='ltr';document.body.classList.toggle('is-arabic',next==='ar');
 try{localStorage.setItem('bavaria-language',next);}catch{}
 $$('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
 $$('[data-language]').forEach(el=>el.setAttribute('aria-checked',String(el.dataset.language===language)));
 const activeLanguage=$(`[data-language="${language}"]`),currentFlag=$('#language-current-flag'),currentCode=$('#language-current-code'),languageSummary=$('#language-menu summary');if(currentFlag)currentFlag.textContent=activeLanguage?.dataset.flag||'🌐';if(currentCode)currentCode.textContent=activeLanguage?.querySelector('small')?.textContent||language.toUpperCase();if(languageSummary)languageSummary.setAttribute('aria-label',t('languageLabel'));$('#language-menu')?.removeAttribute('open');
 $('.main-nav').setAttribute('aria-label',language==='de'?'Hauptnavigation':'Main navigation');
 $('.mobile-nav').setAttribute('aria-label',language==='de'?'Mobile Navigation':'Mobile navigation');
 $('.nav-toggle').setAttribute('aria-label',t($('.nav-toggle').getAttribute('aria-expanded')==='true'?'closeNav':'openNav'));
 $('#menu-prev').setAttribute('aria-label',t('previous'));$('#menu-next').setAttribute('aria-label',t('next'));
 $('#close-lightbox').setAttribute('aria-label',t('close'));
  $('.hero-image').alt=language==='de'?'Künstlerische Aufnahme: goldene Shisha und Cocktails im Rauch':'Creative hero photograph: a golden hookah and cocktails in smoke';
  $('.lounge-photo img').alt=language==='de'?'Bavaria Lounge mit roten Sesseln und stimmungsvoller Beleuchtung':'Bavaria lounge with red armchairs and atmospheric lighting';
  $('.booking-image img').alt=language==='de'?'Cocktails und Shisha auf einem Tisch der Bavaria Lounge':'Cocktails and shisha on a table in the Bavaria lounge';
  $('.brand').setAttribute('aria-label',language==='de'?'Bavaria Startseite':'Bavaria home');
  $('.menu-tabs').setAttribute('aria-label',language==='de'?'Menükategorien':'Menu categories');
  $('#gallery-track').setAttribute('aria-label',language==='de'?'Bavaria Fotogalerie':'Bavaria photo gallery');
  $('#lightbox').setAttribute('aria-label',language==='de'?'Bavaria Galerie':'Bavaria gallery');

 document.title=language==='de'?'Bavaria Lounge Hildesheim | Shisha Bar, Café & Cocktails':'Bavaria Lounge Hildesheim | Shisha Bar, Café & Cocktails';
 const description=language==='de'?'Entdecke Bavaria Lounge in Hildesheim: Shisha Bar & Café am Angoulêmeplatz 3 mit Cocktails, Mocktails, Kaffee, Eiscreme und entspannter Atmosphäre.':'Discover Bavaria Lounge in Hildesheim: shisha bar, café and cocktail lounge at Angoulêmeplatz 3 with mocktails, coffee, milkshakes and ice cream.';
 $('meta[name="description"]').content=description;
 if(language==='uk'){
 document.title='Bavaria Lounge Хільдесгайм | Кальян, кафе та коктейлі';$('meta[name="description"]').content='Bavaria Lounge у Хільдесгаймі: кальян-бар, кафе й коктейльний лаунж на Angoulêmeplatz 3 з моктейлями, кавою, молочними коктейлями та морозивом.';
 $('.main-nav').setAttribute('aria-label','Головна навігація');$('.mobile-nav').setAttribute('aria-label','Мобільна навігація');$('.menu-tabs').setAttribute('aria-label','Категорії меню');$('#gallery-track').setAttribute('aria-label','Фотогалерея Bavaria');$('.brand').setAttribute('aria-label','Bavaria — головна');$('#lightbox').setAttribute('aria-label','Галерея Bavaria');
 $('.hero-image').alt='Золотий кальян і коктейлі в атмосфері лаунжу';$('.lounge-photo img').alt='Інтер’єр Bavaria';$('.booking-image img').alt='Напої та кальян на столі Bavaria';
 }
 renderMenu();renderGallery();

}
let menuClipId=0;
function paintMenuRegion(root,file,cell){
 const meta=menuImageRegions[file],[left,top,width,height]=meta.cells[cell];
 const ns='http://www.w3.org/2000/svg';
 const make=(tag,attrs)=>{const el=document.createElementNS(ns,tag);for(const [key,value] of Object.entries(attrs))el.setAttribute(key,String(value));return el;};
 const side=Math.max(width,height)*1.08,padX=(side-width)/2,padY=(side-height)/2,clipId=`menu-image-clip-${++menuClipId}`;
 const svg=make('svg',{viewBox:`0 0 ${side} ${side}`,preserveAspectRatio:'xMidYMid meet',class:'menu-art','aria-hidden':'true'});
 const defs=make('defs',{}),clip=make('clipPath',{id:clipId,clipPathUnits:'userSpaceOnUse'});
 clip.append(make('rect',{x:padX,y:padY,width,height}));defs.append(clip);
 const group=make('g',{'clip-path':`url(#${clipId})`});
 group.append(make('image',{href:asset(file),x:padX-left,y:padY-top,width:meta.width,height:meta.height}));
 svg.append(defs,group);root.replaceChildren(svg);
}
function paintMenuArtwork(root,index){
 const data=menu[category],artwork=data.items[index].artwork;
 root.classList.remove('is-party');
 if(artwork){
  if(Number.isInteger(artwork.cell)){paintMenuRegion(root,artwork.file,artwork.cell);return;}
  const generated=document.createElement('img');generated.className='menu-single menu-generated';generated.src=asset(artwork.file);generated.alt='';generated.decoding='async';root.replaceChildren(generated);return;
 }
 const photo=document.createElement('img');photo.className='menu-single';photo.src=asset(data.image);photo.alt='';photo.decoding='async';root.replaceChildren(photo);
}
function showMenuItem(item,index){
 const preview=$('#drink-preview');preview.hidden=false;$('#menu-photo').hidden=true;
 paintMenuArtwork(preview,index);
 preview.setAttribute('aria-label',menuName(item,index)+' — '+t('previewImage'));
 $('#menu-category-title').textContent=menuName(item,index);$('#menu-category-description').textContent=item.description[menuLanguageIndex()];
}
function renderMenu(){
 const data=menu[category],idx=menuLanguageIndex(),total=Math.ceil(data.items.length/5);
 menuPage=Math.min(menuPage,total-1);
 $('#menu-category-title').textContent=data.title[idx];$('#menu-category-description').textContent=data.description[idx];
 $('#menu-photo').src=asset(data.image);$('#menu-photo').alt=data.title[idx];
 const list=$('#menu-items');list.replaceChildren();
 data.items.slice(menuPage*5,menuPage*5+5).forEach(item=>{const itemIndex=data.items.indexOf(item),article=document.createElement('article');article.className='menu-item';article.tabIndex=0;article.setAttribute('role','button');article.setAttribute('aria-pressed','false');article.setAttribute('aria-expanded','false');const thumb=document.createElement('div');thumb.className='menu-item-thumb';thumb.setAttribute('aria-hidden','true');paintMenuArtwork(thumb,itemIndex);const h=document.createElement('h4');h.textContent=menuName(item,itemIndex);const p=document.createElement('p');p.textContent=item.description[menuLanguageIndex()];const expanded=document.createElement('div');expanded.className='mobile-item-preview';expanded.setAttribute('aria-hidden','true');paintMenuArtwork(expanded,itemIndex);article.append(thumb,h,p,expanded);list.append(article);
 const select=()=>{const open=article.getAttribute('aria-expanded')!=='true';list.querySelectorAll('.menu-item').forEach(el=>{el.setAttribute('aria-pressed','false');el.setAttribute('aria-expanded','false');el.querySelector('.mobile-item-preview')?.setAttribute('aria-hidden','true');});if(open){article.setAttribute('aria-pressed','true');article.setAttribute('aria-expanded','true');expanded.setAttribute('aria-hidden','false');showMenuItem(item,itemIndex);}};
 article.addEventListener('click',select);article.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select();}});});
 const first=data.items[menuPage*5];if(first)showMenuItem(first,menuPage*5); $('#menu-page-count').textContent=String(menuPage+1).padStart(2,'0')+' / '+String(total).padStart(2,'0');
 $('#menu-prev').disabled=menuPage===0;$('#menu-next').disabled=menuPage===total-1;
 $('#menu-panel').setAttribute('aria-labelledby','tab-'+category);
 $$('[data-category]').forEach(button=>{const active=button.dataset.category===category;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;button.textContent=menu[button.dataset.category].labels[language]||menu[button.dataset.category].labels.en;});
}
$$('[data-category]').forEach(button=>{button.addEventListener('click',()=>{category=button.dataset.category;menuPage=0;renderMenu();button.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});});button.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const tabs=$$('[data-category]');let i=tabs.indexOf(button);i=event.key==='Home'?0:event.key==='End'?tabs.length-1:(i+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[i].click();tabs[i].focus();});});
$('#menu-prev').addEventListener('click',()=>{if(menuPage>0){menuPage--;renderMenu();}});$('#menu-next').addEventListener('click',()=>{if(menuPage<Math.ceil(menu[category].items.length/5)-1){menuPage++;renderMenu();}});
let touchStart=null;$('#menu-panel').addEventListener('touchstart',event=>{touchStart=[event.changedTouches[0].clientX,event.changedTouches[0].clientY];},{passive:true});$('#menu-panel').addEventListener('touchend',event=>{if(!touchStart)return;const dx=event.changedTouches[0].clientX-touchStart[0],dy=event.changedTouches[0].clientY-touchStart[1];if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)$(dx<0?'#menu-next':'#menu-prev').click();touchStart=null;},{passive:true});
 $$('[data-language]').forEach(button=>button.addEventListener('click',()=>applyLanguage(button.dataset.language)));
 const languageMenu=$('#language-menu');if(languageMenu){document.addEventListener('click',event=>{if(languageMenu.open&&!languageMenu.contains(event.target))languageMenu.removeAttribute('open');});languageMenu.addEventListener('keydown',event=>{if(event.key==='Escape'){languageMenu.removeAttribute('open');languageMenu.querySelector('summary')?.focus();}});}
const navToggle=$('.nav-toggle');
const header=$('.header');
let navScrollY=0;
function lockPageScroll(){
 if(document.body.classList.contains('nav-open'))return;
 navScrollY=window.scrollY;
 document.body.style.top=`-${navScrollY}px`;
 document.body.classList.add('nav-open');
}
function unlockPageScroll(){
 if(!document.body.classList.contains('nav-open'))return;
 document.body.classList.remove('nav-open');
 document.body.style.top='';
 const previousBehavior=document.documentElement.style.scrollBehavior;
 document.documentElement.style.scrollBehavior='auto';
 window.scrollTo(0,navScrollY);
 document.documentElement.style.scrollBehavior=previousBehavior;
}
function closeNav(){
 navToggle.setAttribute('aria-expanded','false');
 navToggle.setAttribute('aria-label',t('openNav'));
 $('#mobile-nav').hidden=true;
 header.classList.remove('menu-open');
 unlockPageScroll();
}
navToggle.addEventListener('click',()=>{
 const open=navToggle.getAttribute('aria-expanded')!=='true';
 navToggle.setAttribute('aria-expanded',String(open));
 navToggle.setAttribute('aria-label',t(open?'closeNav':'openNav'));
 $('#mobile-nav').hidden=!open;
 header.classList.toggle('menu-open',open);
 if(open)lockPageScroll();else unlockPageScroll();
});
$('#mobile-nav').addEventListener('click',e=>{if(e.target.closest('a'))closeNav();});
document.addEventListener('click',e=>{if(!e.target.closest('.header, #mobile-nav'))closeNav();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navToggle.getAttribute('aria-expanded')==='true'){closeNav();navToggle.focus();}});
let headerFrame=0;
function updateHeader(){header.classList.toggle('is-scrolled',window.scrollY>24);headerFrame=0;}
window.addEventListener('scroll',()=>{if(!headerFrame)headerFrame=requestAnimationFrame(updateHeader);},{passive:true});
window.addEventListener('resize',()=>{if(window.innerWidth>1100)closeNav();});
updateHeader();
$$('[data-event]').forEach(link=>link.addEventListener('click',()=>{$('select[name="occasion"]').value=link.dataset.event;}));
function safeUrl(raw,media=false){try{const u=new URL(raw,location.href);if(u.protocol!=='https:')return null;if(!media&&!['www.instagram.com','instagram.com'].includes(u.hostname))return null;return u.href;}catch{return null;}}
const instagramEndpoint=document.querySelector('meta[name="bavaria-instagram-feed-url"]')?.content?.trim()||'/.netlify/functions/instagram-feed';
function instagramImage(item){return safeUrl(item.thumbnail_url||item.media_url,true);}

let instagramVisibleCount = 3;
let instagramPosts = [];
let instagramAccount = 'bavaria_cocktail_lounge';
let instagramMoreButton = null;
let instagramStories = [];
let instagramStoryIndex = -1;
let instagramStoryDialog = null;
let instagramStoryTimer = 0;
let instagramStoryTrigger = null;

function stopInstagramStoryMedia() {
  clearTimeout(instagramStoryTimer);
  instagramStoryTimer = 0;
  const video = instagramStoryDialog?.querySelector('.instagram-story-video');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
}

function instagramStoryProgress(value) {
  if (!instagramStoryDialog) return;
  const bars = Array.from(instagramStoryDialog.querySelectorAll('.instagram-story-progress-bar'));
  bars.forEach((bar, index) => {
    const fill = bar.firstElementChild;
    fill.style.width = index < instagramStoryIndex ? '100%' : index > instagramStoryIndex ? '0%' : `${Math.max(0, Math.min(100, value))}%`;
  });
}

function closeInstagramStory() {
  if (instagramStoryDialog?.open) instagramStoryDialog.close();
}

function showInstagramStory(index) {
  if (!instagramStories.length || !instagramStoryDialog) return;
  stopInstagramStoryMedia();
  instagramStoryIndex = (index + instagramStories.length) % instagramStories.length;
  const story = instagramStories[instagramStoryIndex];
  const image = instagramStoryDialog.querySelector('.instagram-story-image');
  const video = instagramStoryDialog.querySelector('.instagram-story-video');
  const retry = instagramStoryDialog.querySelector('.instagram-story-play');
  const fallback = instagramStoryDialog.querySelector('.instagram-story-unavailable');
  const date = instagramStoryDialog.querySelector('.instagram-story-date');
  const previous = instagramStoryDialog.querySelector('.instagram-story-previous');
  const next = instagramStoryDialog.querySelector('.instagram-story-next');
  const isVideo = String(story.media_type || '').toUpperCase() === 'VIDEO';
  const mediaUrl = safeUrl(story.media_url, true);
  const previewUrl = instagramImage(story);
  image.hidden = true;
  video.hidden = true;
  retry.hidden = true;
  fallback.hidden = true;
  previous.hidden = instagramStories.length < 2;
  next.hidden = instagramStories.length < 2;
  instagramStoryDialog.querySelector('.instagram-story-account').textContent = '@' + instagramAccount;
  instagramStoryDialog.querySelector('.instagram-story-sound').title = t('instagramStorySound');
  instagramStoryDialog.querySelector('.instagram-story-close').setAttribute('aria-label', t('instagramStoryClose'));
  previous.setAttribute('aria-label', t('instagramStoryPrevious'));
  next.setAttribute('aria-label', t('instagramStoryNext'));
  retry.textContent = t('instagramStoryPlay');
  fallback.textContent = t('instagramStoryUnavailable');
  const posted = new Date(story.timestamp);
  date.textContent = Number.isFinite(posted.getTime()) ? new Intl.DateTimeFormat(
    language === 'de' ? 'de-DE' : language === 'uk' ? 'uk-UA' : 'en-US',
    { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }
  ).format(posted) : '';

  const progress = instagramStoryDialog.querySelector('.instagram-story-progress');
  progress.replaceChildren(...instagramStories.map(() => {
    const bar = document.createElement('span');
    bar.className = 'instagram-story-progress-bar';
    bar.append(document.createElement('i'));
    return bar;
  }));
  instagramStoryProgress(0);

  if (isVideo && mediaUrl) {
    video.hidden = false;
    video.poster = previewUrl || '';
    video.src = mediaUrl;
    video.muted = false;
    video.volume = 1;
    video.currentTime = 0;
    const play = () => {
      retry.hidden = true;
      video.play().catch(() => { retry.hidden = false; });
    };
    retry.onclick = play;
    video.ontimeupdate = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) instagramStoryProgress(video.currentTime / video.duration * 100);
    };
    video.onended = () => showInstagramStory(instagramStoryIndex + 1);
    video.onerror = () => { video.hidden = true; retry.hidden = true; fallback.hidden = false; };
    play();
  } else if (previewUrl) {
    image.hidden = false;
    image.src = previewUrl;
    image.alt = `${t('instagramStoryViewer')} ${instagramStoryIndex + 1}`;
    image.onerror = () => { image.hidden = true; fallback.hidden = false; };
    const activeIndex = instagramStoryIndex;
    const started = performance.now();
    const duration = 7000;
    const tick = now => {
      if (!instagramStoryDialog?.open || instagramStoryIndex !== activeIndex) return;
      const elapsed = now - started;
      instagramStoryProgress(elapsed / duration * 100);
      if (elapsed < duration) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    instagramStoryTimer = setTimeout(() => showInstagramStory(instagramStoryIndex + 1), duration);
  } else fallback.hidden = false;
}

function ensureInstagramStoryViewer() {
  if (instagramStoryDialog) return instagramStoryDialog;
  const dialog = document.createElement('dialog');
  dialog.className = 'instagram-story-viewer';
  dialog.setAttribute('aria-label', t('instagramStoryViewer'));
  dialog.innerHTML = `
    <div class="instagram-story-shell">
      <div class="instagram-story-progress" aria-hidden="true"></div>
      <header class="instagram-story-viewer-header">
        <span class="instagram-story-avatar"><img src="${asset('bavaria-royal-crest.webp')}" alt=""></span>
        <span><strong class="instagram-story-account"></strong><small class="instagram-story-date"></small></span>
        <span class="instagram-story-sound" aria-hidden="true">◖))</span>
        <button type="button" class="instagram-story-close">×</button>
      </header>
      <div class="instagram-story-stage">
        <img class="instagram-story-image" alt="" hidden>
        <video class="instagram-story-video" playsinline controls preload="metadata" hidden></video>
        <p class="instagram-story-unavailable" hidden></p>
        <button type="button" class="instagram-story-play" hidden></button>
        <button type="button" class="instagram-story-nav instagram-story-previous">‹</button>
        <button type="button" class="instagram-story-nav instagram-story-next">›</button>
      </div>
    </div>`;
  document.body.append(dialog);
  instagramStoryDialog = dialog;
  dialog.querySelector('.instagram-story-close').addEventListener('click', closeInstagramStory);
  dialog.querySelector('.instagram-story-previous').addEventListener('click', () => showInstagramStory(instagramStoryIndex - 1));
  dialog.querySelector('.instagram-story-next').addEventListener('click', () => showInstagramStory(instagramStoryIndex + 1));
  dialog.addEventListener('click', event => { if (event.target === dialog) closeInstagramStory(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showInstagramStory(instagramStoryIndex - 1);
    if (event.key === 'ArrowRight') showInstagramStory(instagramStoryIndex + 1);
  });
  dialog.addEventListener('close', () => {
    stopInstagramStoryMedia();
    unlockPageScroll();
    instagramStoryTrigger?.focus({ preventScroll: true });
    instagramStoryTrigger = null;
    instagramStoryIndex = -1;
  });
  return dialog;
}

function openInstagramStory(index, trigger) {
  const dialog = ensureInstagramStoryViewer();
  instagramStoryTrigger = trigger;
  lockPageScroll();
  if (!dialog.open && typeof dialog.showModal === 'function') dialog.showModal();
  showInstagramStory(index);
}

function instagramStat(number, label, symbol) {
  if (!Number.isFinite(number) || number < 0) return null;
  const stat = document.createElement('span');
  stat.className = 'instagram-post-stat';
  const icon = document.createElement('span');
  icon.className = 'instagram-post-stat-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = symbol;
  const count = document.createElement('span');
  count.textContent = new Intl.NumberFormat(language === 'de' ? 'de-DE' : language === 'uk' ? 'uk-UA' : 'en-US').format(number);
  stat.append(icon, count);
  stat.setAttribute('aria-label', label + ': ' + number);
  return stat;
}

function instagramCard(post) {
  const card = document.createElement('article');
  card.className = 'instagram-post';
  const link = document.createElement('a');
  link.className = 'instagram-post-media';
  link.href = safeUrl(post.permalink);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', t('instagramOpen'));

  const image = document.createElement('img');
  image.src = instagramImage(post);
  image.alt = String(post.caption || t('instagramOpen')).slice(0, 150);
  image.loading = 'lazy';
  image.decoding = 'async';
  const type = document.createElement('span');
  type.className = 'instagram-post-type';
  const typeKey = post.media_product_type === 'REELS' ? 'instagramReel' :
    post.media_type === 'CAROUSEL_ALBUM' ? 'instagramCarousel' : 'instagramPhoto';
  type.dataset.i18n = typeKey;
  type.textContent = t(typeKey);
  link.append(image, type);

  const details = document.createElement('div');
  details.className = 'instagram-post-details';
  const header = document.createElement('div');
  header.className = 'instagram-post-header';
  const handle = document.createElement('strong');
  handle.textContent = '@' + (post.username || instagramAccount);
  const date = document.createElement('time');
  const posted = new Date(post.timestamp);
  if (Number.isFinite(posted.getTime())) {
    date.dateTime = posted.toISOString();
    date.textContent = new Intl.DateTimeFormat(
      language === 'de' ? 'de-DE' : language === 'uk' ? 'uk-UA' : 'en-US',
      { day: 'numeric', month: 'short', year: 'numeric' }
    ).format(posted);
  }
  header.append(handle, date);
  details.append(header);

  const engagement = document.createElement('div');
  engagement.className = 'instagram-post-engagement';
  const likes = instagramStat(post.like_count, t('instagramLikes'), '♡');
  const comments = instagramStat(post.comments_count, t('instagramComments'), '◌');
  if (likes) engagement.append(likes);
  if (comments) engagement.append(comments);
  if (engagement.childNodes.length) details.append(engagement);

  const captionText = String(post.caption || '').trim();
  if (captionText) {
    const caption = document.createElement('p');
    caption.className = 'instagram-post-caption';
    caption.textContent = captionText;
    details.append(caption);
    if (captionText.length > 145 || captionText.includes('\n')) {
      card.classList.add('has-long-caption');
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'instagram-caption-toggle';
      toggle.dataset.i18n = 'instagramReadMore';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = t('instagramReadMore');
      toggle.addEventListener('click', () => {
        const expanded = card.classList.toggle('is-expanded');
        toggle.setAttribute('aria-expanded', String(expanded));
        toggle.dataset.i18n = expanded ? 'instagramReadLess' : 'instagramReadMore';
        toggle.textContent = t(toggle.dataset.i18n);
      });
      details.append(toggle);
    }
  }

  const open = document.createElement('a');
  open.className = 'instagram-post-open';
  open.href = link.href;
  open.target = '_blank';
  open.rel = 'noopener noreferrer';
  open.dataset.i18n = 'instagramOpen';
  open.textContent = t('instagramOpen');
  details.append(open);
  card.append(link, details);
  return card;
}

function updateInstagramMoreButton() {
  if (!instagramMoreButton) return;
  instagramMoreButton.parentElement.hidden = instagramVisibleCount >= instagramPosts.length;
  instagramMoreButton.textContent = t('instagramLoadMore');
}

function appendInstagramPosts(fromIndex = 0) {
  const grid = $('#instagram-grid');
  instagramPosts.slice(fromIndex, instagramVisibleCount)
    .forEach(post => grid.append(instagramCard(post)));
  updateInstagramMoreButton();
}

function renderInstagram(feed) {
  if (!window.BavariaConsent?.has('externalMedia')) return;
  const grid = $('#instagram-grid'), fallback = $('#instagram-fallback'),
    profile = $('#instagram-profile'), storiesBlock = $('#instagram-stories'),
    storiesRow = $('#instagram-stories-row');
  instagramPosts = (Array.isArray(feed.posts) ? feed.posts : [])
    .filter(item => instagramImage(item) && safeUrl(item.permalink))
    .sort((a,b) => (Date.parse(b.timestamp) || 0) - (Date.parse(a.timestamp) || 0));
  const stories = (Array.isArray(feed.stories) ? feed.stories : [])
    .filter(item => instagramImage(item));
  instagramStories = stories;
  grid.replaceChildren();
  grid.classList.remove('is-loading');
  grid.setAttribute('aria-busy', 'false');

  if (!feed.ok || (!instagramPosts.length && !stories.length)) {
    grid.hidden = true;
    fallback.hidden = false;
    profile.hidden = true;
    storiesBlock.hidden = true;
    if (instagramMoreButton) instagramMoreButton.parentElement.hidden = true;
    return;
  }
  fallback.hidden = true;
  grid.hidden = !instagramPosts.length;
  instagramAccount = String(feed.profile?.username || 'bavaria_cocktail_lounge');
  profile.replaceChildren();
  const avatar = document.createElement('span');
  avatar.className = 'instagram-avatar';
  // Keep the brand crest visible while the real Instagram avatar is loading.
  // The image is delivered through a same-origin Netlify function: no token in the browser,
  // and no broken-image icon if Meta temporarily changes its CDN URL.
  const brandImage = document.createElement('img');
  brandImage.src = asset('bavaria-royal-crest.webp');
  brandImage.alt = '';
  brandImage.dataset.avatarFallback = 'true';
  brandImage.addEventListener('error', () => { avatar.textContent = '◎'; }, { once: true });
  avatar.append(brandImage);
  const instagramAvatar = new Image();
  instagramAvatar.alt = '';
  instagramAvatar.decoding = 'async';
  instagramAvatar.addEventListener('load', () => {
    if (avatar.isConnected) avatar.replaceChildren(instagramAvatar);
  }, { once: true });
  instagramAvatar.addEventListener('error', () => {
    console.warn('Instagram avatar could not be loaded; keeping Bavaria logo');
  }, { once: true });
  instagramAvatar.src = '/.netlify/functions/instagram-avatar';
  const profileText = document.createElement('span');
  const profileName = document.createElement('strong');
  const profileMeta = document.createElement('small');
  profileName.textContent = '@' + instagramAccount;
  profileMeta.textContent = instagramPosts.length + ' ' + t('instagramPosts');
  profileText.append(profileName, profileMeta);
  profile.append(avatar, profileText);
  profile.hidden = false;

  storiesRow.replaceChildren();
  if (stories.length) {
    stories.forEach((story, index) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'instagram-story';
      item.setAttribute('aria-label', `${t('instagramStoryOpen')} ${index + 1}`);
      item.addEventListener('click', () => openInstagramStory(index, item));
      const image = document.createElement('img');
      image.src = instagramImage(story);
      image.alt = '';
      image.loading = 'lazy';
      item.append(image);
      storiesRow.append(item);
    });
    storiesBlock.hidden = false;
  } else storiesBlock.hidden = true;

  if (!instagramMoreButton) {
    const moreWrap = document.createElement('div');
    moreWrap.className = 'instagram-more-wrap';
    instagramMoreButton = document.createElement('button');
    instagramMoreButton.type = 'button';
    instagramMoreButton.className = 'button outline-button instagram-more';
    instagramMoreButton.addEventListener('click', () => {
      const previous = instagramVisibleCount;
      instagramVisibleCount = Math.min(instagramPosts.length, previous + 3);
      appendInstagramPosts(previous);
    });
    moreWrap.append(instagramMoreButton);
    grid.after(moreWrap);
  }
  instagramVisibleCount = Math.min(Math.max(3, instagramVisibleCount), instagramPosts.length);
  appendInstagramPosts(0);
}

let instagramRefreshing = false;
let instagramFeedSignature = null;
async function refreshInstagram(){
 if(instagramRefreshing || document.hidden || instagramStoryDialog?.open || !window.BavariaConsent?.has('externalMedia')) return;
 if(location.protocol==='file:')return renderInstagram({ok:false,posts:[],stories:[]});
 instagramRefreshing=true;
 try{const response=await fetch(instagramEndpoint,{credentials:'omit',signal:AbortSignal.timeout(15000)});if(!response.ok||!response.headers.get('content-type')?.includes('application/json'))throw new Error('Instagram feed HTTP '+response.status);const payload=await response.json();if(!payload.ok)throw new Error('Instagram feed unavailable');const signature=JSON.stringify([payload.posts,payload.stories,payload.profile?.username]);if(!instagramStoryDialog?.open && window.BavariaConsent?.has('externalMedia') && signature!==instagramFeedSignature){renderInstagram(payload);instagramFeedSignature=signature;}}catch(error){console.warn('Instagram feed not available:',error.message);instagramFeedSignature=null;renderInstagram({ok:false,posts:[],stories:[]});}finally{instagramRefreshing=false;}
}
function renderGallery(){
 const track=$('#gallery-track'),progress=galleryMotion?.getProgress()||0;
 galleryMotion?.destroy();track.replaceChildren();
 const belt=document.createElement('div');belt.className='gallery-belt';
 const repeats=Math.max(1,Math.ceil((innerWidth+330)/(Math.max(1,activeGallery.length)*278)));
 let firstGroup;
 for(let pass=0;pass<2;pass++){
  const group=document.createElement('div');group.className='gallery-group';
  if(pass)group.setAttribute('aria-hidden','true');else firstGroup=group;
  for(let repeat=0;repeat<repeats;repeat++)activeGallery.forEach((item,index)=>{
   const card=document.createElement(item.permalink?'a':'button');card.className='gallery-card';
   if(item.permalink){card.href=item.permalink;card.target='_blank';card.rel='noopener noreferrer';}else card.type='button';
   if(pass||repeat){card.tabIndex=-1;card.setAttribute('aria-hidden','true');}
   const img=document.createElement('img');img.src=item.media_url||asset(item.image);img.alt=item.caption[language==='de'?0:language==='uk'?2:1]||item.caption[0];img.loading=pass?'lazy':'eager';img.decoding='async';img.width=680;img.height=510;
   const text=document.createElement('span'),label=document.createElement('span'),icon=document.createElement('i');label.textContent=img.alt;icon.textContent=item.permalink?'↗':'+';icon.setAttribute('aria-hidden','true');text.append(label,icon);card.append(img,text);
   if(!item.permalink)card.addEventListener('click',()=>openLightbox(index,card));group.append(card);
  });
  belt.append(group);
 }
 track.append(belt);galleryMotion=BavariaMotion.createMarquee(track,belt,firstGroup,{speed:22,paused:false,draggable:false,progress});
 $('#social-label').textContent=t(liveFeed?'liveSocial':'socialCopy');
}
 let lightboxTrigger=null;function openLightbox(index,trigger){const item=activeGallery[index],dialog=$('#lightbox');dialog.classList.remove('poster-lightbox');lightboxTrigger=trigger;$('#lightbox-image').src=item.media_url||asset(item.image);$('#lightbox-image').alt=item.caption[language==='de'?0:language==='uk'?2:1]||item.caption[0];$('#lightbox-caption').textContent=item.caption[language==='de'?0:language==='uk'?2:1]||item.caption[0];if(typeof dialog.showModal==='function')dialog.showModal();}
 function openEventPoster(trigger){const dialog=$('#lightbox'),caption=t(trigger.dataset.captionKey);dialog.classList.add('poster-lightbox');lightboxTrigger=trigger;$('#lightbox-image').src=trigger.dataset.poster;$('#lightbox-image').alt=trigger.querySelector('img')?.alt||caption;$('#lightbox-caption').textContent=caption;if(typeof dialog.showModal==='function')dialog.showModal();}
 $$('.event-poster-button').forEach(button=>button.addEventListener('click',()=>openEventPoster(button)));
$('#close-lightbox').addEventListener('click',()=>$('#lightbox').close());$('#lightbox').addEventListener('click',event=>{if(event.target===$('#lightbox'))$('#lightbox').close();});$('#lightbox').addEventListener('close',()=>{lightboxTrigger?.focus({preventScroll:true});});
async function refreshSocial(){
 if(!socialConfig.enabled||document.hidden||location.protocol==='file:')return;
 try{const endpoint=new URL(socialConfig.endpoint,location.href);if(endpoint.protocol!=='https:'&&endpoint.hostname!=='localhost')return;const response=await fetch(endpoint,{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)return;const payload=await response.json();if(!Array.isArray(payload.items))return;const items=payload.items.slice(0,12).map(p=>({media_url:safeUrl(p.thumbnail_url||p.media_url,true),permalink:safeUrl(p.permalink),caption:[String(p.caption||'Bavaria on Instagram').slice(0,90),String(p.caption||'Bavaria on Instagram').slice(0,90)]})).filter(p=>p.media_url&&p.permalink);if(items.length&&window.BavariaConsent?.has('externalMedia')){activeGallery=items;liveFeed=true;renderGallery();}}catch{ /* Keep the real venue gallery on provider failure. */ }
}
const dateInput=$('input[name="date"]');const today=new Date();dateInput.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
const bookingForm=$('#booking-form'),bookingPanel=$('#booking-feedback'),bookingButton=bookingForm.querySelector('button[type="submit"]'),bookingButtonLabel=bookingButton.querySelector('[data-i18n="prepareRequest"]');
const configuredApi=$('meta[name="bavaria-reservation-api"]')?.content||'';
const bookingEndpoint=window.BAVARIA_RESERVATION_API_URL||configuredApi||'/.netlify/functions/reservation';
const bookingSubmit=BavariaBooking.createSubmitHandler({
 readData:()=>{const data=Object.fromEntries(new FormData(bookingForm));data.guests=Number(data.guests);data.language=language;return data;},
 request:data=>BavariaBooking.requestReservation(data,{endpoint:bookingEndpoint}),
 setState:state=>{
  bookingButton.disabled=state==='loading';bookingForm.setAttribute('aria-busy',String(state==='loading'));
  bookingButtonLabel.textContent=t(state==='loading'?'bookingLoading':'prepareRequest');
  if(state!=='loading'){bookingPanel.textContent=t(state==='success'?'bookingSuccess':state==='rateLimited'?'bookingRateLimited':'bookingError');bookingPanel.hidden=false;bookingPanel.focus();}
 },
 onSuccess:()=>bookingForm.reset(),
});
bookingForm.addEventListener('submit',async e=>{e.preventDefault();bookingPanel.hidden=true;try{await bookingSubmit();}catch{/* Localized retry state is rendered above; field values stay intact. */}});

// CSS smoke is present in the authored HTML and starts even if JavaScript is unavailable.
// The optional intro canvas adds detail; CSS owns the reveal and its four-second lifetime.
setTimeout(()=>{$('#entrance').hidden=true;},5600);
applyLanguage(language);
function startOptionalMedia(){refreshInstagram();refreshSocial();}
function stopOptionalMedia(){
 const grid=$('#instagram-grid'),fallback=$('#instagram-fallback');
 closeInstagramStory();instagramStories=[];instagramFeedSignature=null;
 $('#instagram-profile').hidden=true;$('#instagram-stories').hidden=true;grid.replaceChildren();grid.hidden=true;grid.classList.remove('is-loading');grid.setAttribute('aria-busy','false');fallback.hidden=false;
 if(liveFeed){activeGallery=gallery;liveFeed=false;renderGallery();}
}
if(window.BavariaConsent?.has('externalMedia'))startOptionalMedia();
window.addEventListener('bavaria:consent',event=>{if(event.detail?.externalMedia)startOptionalMedia();else stopOptionalMedia();});
setInterval(()=>{if(window.BavariaConsent?.has('externalMedia'))startOptionalMedia();},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden && window.BavariaConsent?.has('externalMedia'))startOptionalMedia();});
function expireEvents(){ $$('[data-event-expires]').forEach(event=>{event.hidden=Date.now()>=Date.parse(event.dataset.eventExpires);}); }
expireEvents();
setInterval(expireEvents,60000);

// Progressive enhancement: content stays visible if observer support is missing.
if('IntersectionObserver' in window&&!reduced.matches){
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('is-revealed');observer.unobserve(entry.target);}}},{threshold:.08,rootMargin:'0px 0px -32px 0px'});
 $$('.section-heading,.section-label,.experience-grid,.menu-book,.menu-tabs,.occasion-card,.gallery-track,.social-footer,.booking-copy,.booking-form,.contact-grid').forEach((el,index)=>{el.classList.add('smoke-reveal');el.style.setProperty('--reveal-delay',(index%3)*80+'ms');observer.observe(el);});
 reduced.addEventListener('change',e=>{if(e.matches){observer.disconnect();$$('.smoke-reveal').forEach(el=>el.classList.add('is-revealed'));}});
}

$$('a[href="#top"]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,left:0,behavior:reduced.matches?'instant':'smooth'});}));




