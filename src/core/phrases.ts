export const languages: Record<string, string> = {
  ar: 'Arabic',
  az: 'Azerbaijani',
  bg: 'Bulgarian',
  zh: 'Chinese',
  hr: 'Croatian',
  cs: 'Czech',
  da: 'Danish',
  nl: 'Dutch',
  en: 'English',
  et: 'Estonian',
  fi: 'Finnish',
  fr: 'French',
  de: 'German',
  el: 'Greek',
  he: 'Hebrew',
  hi: 'Hindi',
  hu: 'Hungarian',
  id: 'Indonesian',
  it: 'Italian',
  ja: 'Japanese',
  ko: 'Korean',
  lv: 'Latvian',
  lt: 'Lithuanian',
  no: 'Norwegian',
  pl: 'Polish',
  pt: 'Portuguese',
  ro: 'Romanian',
  ru: 'Russian',
  sk: 'Slovak',
  sl: 'Slovenian',
  es: 'Spanish',
  sv: 'Swedish',
  tr: 'Turkish',
  uk: 'Ukrainian',
  vi: 'Vietnamese',
}

export const phraseLanguages = ['en', 'de', 'az', 'tr', 'es', 'fr', 'ru', 'pl']
// Complete expressions only. Never return a mixture of unmatched fragments and translated words.
export const phrases = `Hello|Hallo|Salam|Merhaba|Hola|Bonjour|Здравствуйте|Dzień dobry
Hello world|Hallo Welt|Salam dünya|Merhaba dünya|Hola mundo|Bonjour le monde|Привет мир|Witaj świecie
Hi|Hi|Salam|Selam|Hola|Salut|Привет|Cześć
Good morning|Guten Morgen|Sabahınız xeyir|Günaydın|Buenos días|Bonjour|Доброе утро|Dzień dobry
Good afternoon|Guten Tag|Günortanız xeyir|İyi günler|Buenas tardes|Bon après-midi|Добрый день|Dzień dobry
Good evening|Guten Abend|Axşamınız xeyir|İyi akşamlar|Buenas noches|Bonsoir|Добрый вечер|Dobry wieczór
Good night|Gute Nacht|Gecəniz xeyrə qalsın|İyi geceler|Buenas noches|Bonne nuit|Спокойной ночи|Dobranoc
Welcome|Willkommen|Xoş gəlmisiniz|Hoş geldiniz|Bienvenido|Bienvenue|Добро пожаловать|Witamy
How are you?|Wie geht es dir?|Necəsən?|Nasılsın?|¿Cómo estás?|Comment vas-tu ?|Как дела?|Jak się masz?
I am fine|Mir geht es gut|Yaxşıyam|İyiyim|Estoy bien|Je vais bien|У меня всё хорошо|Mam się dobrze
What is your name?|Wie heißt du?|Adın nədir?|Adın ne?|¿Cómo te llamas?|Comment t’appelles-tu ?|Как тебя зовут?|Jak masz na imię?
Nice to meet you|Freut mich, dich kennenzulernen|Tanış olduğuma şadam|Tanıştığıma memnun oldum|Mucho gusto|Enchanté|Приятно познакомиться|Miło cię poznać
Thank you|Danke|Təşəkkür edirəm|Teşekkür ederim|Gracias|Merci|Спасибо|Dziękuję
Thank you very much|Vielen Dank|Çox sağ olun|Çok teşekkür ederim|Muchas gracias|Merci beaucoup|Большое спасибо|Bardzo dziękuję
Thanks|Danke schön|Sağ ol|Teşekkürler|Gracias|Merci|Спасибо|Dzięki
You're welcome|Gern geschehen|Dəyməz|Rica ederim|De nada|De rien|Пожалуйста|Nie ma za co
Please|Bitte|Zəhmət olmasa|Lütfen|Por favor|S’il vous plaît|Пожалуйста|Proszę
Yes|Ja|Bəli|Evet|Sí|Oui|Да|Tak
No|Nein|Xeyr|Hayır|No|Non|Нет|Nie
Excuse me|Entschuldigung|Bağışlayın|Affedersiniz|Disculpe|Excusez-moi|Извините|Przepraszam
I don't understand|Ich verstehe nicht|Başa düşmürəm|Anlamıyorum|No entiendo|Je ne comprends pas|Я не понимаю|Nie rozumiem
Can you help me?|Können Sie mir helfen?|Mənə kömək edə bilərsiniz?|Bana yardım edebilir misiniz?|¿Puede ayudarme?|Pouvez-vous m’aider ?|Вы можете мне помочь?|Czy może mi pan pomóc?
Please speak slowly|Bitte sprechen Sie langsam|Zəhmət olmasa, yavaş danışın|Lütfen yavaş konuşun|Hable despacio, por favor|Parlez lentement, s’il vous plaît|Пожалуйста, говорите медленно|Proszę mówić powoli
How much does it cost?|Wie viel kostet das?|Bu neçəyədir?|Bu ne kadar?|¿Cuánto cuesta?|Combien ça coûte ?|Сколько это стоит?|Ile to kosztuje?
Where is the station?|Wo ist der Bahnhof?|Vağzal haradadır?|Tren istasyonu nerede?|¿Dónde está la estación?|Où est la gare ?|Где вокзал?|Gdzie jest dworzec?
Where is the airport?|Wo ist der Flughafen?|Hava limanı haradadır?|Havalimanı nerede?|¿Dónde está el aeropuerto?|Où est l’aéroport ?|Где аэропорт?|Gdzie jest lotnisko?
Where is the bathroom?|Wo ist die Toilette?|Tualet haradadır?|Tuvalet nerede?|¿Dónde está el baño?|Où sont les toilettes ?|Где туалет?|Gdzie jest toaleta?
Have a nice day|Schönen Tag noch|Gününüz xoş keçsin|İyi günler|Que tenga un buen día|Bonne journée|Хорошего дня|Miłego dnia
Goodbye|Auf Wiedersehen|Sağ olun|Hoşça kalın|Adiós|Au revoir|До свидания|Do widzenia
See you tomorrow|Bis morgen|Sabah görüşərik|Yarın görüşürüz|Hasta mañana|À demain|До завтра|Do zobaczenia jutro
See you soon|Bis bald|Tezliklə görüşərik|Yakında görüşürüz|Hasta pronto|À bientôt|До скорого|Do zobaczenia wkrótce
I love you|Ich liebe dich|Səni sevirəm|Seni seviyorum|Te quiero|Je t’aime|Я тебя люблю|Kocham cię
Happy birthday|Alles Gute zum Geburtstag|Ad günün mübarək|Doğum günün kutlu olsun|Feliz cumpleaños|Joyeux anniversaire|С днём рождения|Wszystkiego najlepszego z okazji urodzin
Happy New Year|Frohes neues Jahr|Yeni iliniz mübarək|Mutlu yıllar|Feliz año nuevo|Bonne année|С Новым годом|Szczęśliwego Nowego Roku
Can you repeat that?|Können Sie das wiederholen?|Bunu təkrar edə bilərsiniz?|Bunu tekrar edebilir misiniz?|¿Puede repetirlo?|Pouvez-vous répéter ?|Можете повторить?|Czy może pan to powtórzyć?
I need help|Ich brauche Hilfe|Mənə kömək lazımdır|Yardıma ihtiyacım var|Necesito ayuda|J’ai besoin d’aide|Мне нужна помощь|Potrzebuję pomocy
One moment, please|Einen Moment, bitte|Zəhmət olmasa, bir dəqiqə gözləyin|Bir dakika lütfen|Un momento, por favor|Un instant, s’il vous plaît|Одну минуту, пожалуйста|Chwileczkę, proszę
I will be there soon|Ich bin gleich da|Tezliklə orada olacağam|Birazdan orada olacağım|Llegaré pronto|J’arrive bientôt|Я скоро буду там|Wkrótce tam będę
I am on my way|Ich bin unterwegs|Yoldayam|Yoldayım|Estoy en camino|Je suis en route|Я в пути|Jestem w drodze
What time is it?|Wie spät ist es?|Saat neçədir?|Saat kaç?|¿Qué hora es?|Quelle heure est-il ?|Который час?|Która jest godzina?
Where is the exit?|Wo ist der Ausgang?|Çıxış haradadır?|Çıkış nerede?|¿Dónde está la salida?|Où est la sortie ?|Где выход?|Gdzie jest wyjście?
Where is the bus stop?|Wo ist die Bushaltestelle?|Avtobus dayanacağı haradadır?|Otobüs durağı nerede?|¿Dónde está la parada de autobús?|Où est l’arrêt de bus ?|Где автобусная остановка?|Gdzie jest przystanek autobusowy?
Is this seat free?|Ist dieser Platz frei?|Bu yer boşdur?|Bu yer boş mu?|¿Está libre este asiento?|Cette place est-elle libre ?|Это место свободно?|Czy to miejsce jest wolne?
Can I pay by card?|Kann ich mit Karte bezahlen?|Kartla ödəyə bilərəm?|Kartla ödeyebilir miyim?|¿Puedo pagar con tarjeta?|Puis-je payer par carte ?|Можно оплатить картой?|Czy mogę zapłacić kartą?
The bill, please|Die Rechnung, bitte|Zəhmət olmasa, hesabı gətirin|Hesap lütfen|La cuenta, por favor|L’addition, s’il vous plaît|Счёт, пожалуйста|Poproszę rachunek
Is delivery included?|Ist die Lieferung inbegriffen?|Çatdırılma qiymətə daxildirmi?|Teslimat fiyata dahil mi?|¿Está incluida la entrega?|La livraison est-elle comprise ?|Доставка включена в стоимость?|Czy dostawa jest wliczona w cenę?
When will my order arrive?|Wann kommt meine Bestellung an?|Sifarişim nə vaxt çatacaq?|Siparişim ne zaman gelecek?|¿Cuándo llegará mi pedido?|Quand ma commande arrivera-t-elle ?|Когда придёт мой заказ?|Kiedy dotrze moje zamówienie?
Please send me the invoice|Bitte schicken Sie mir die Rechnung|Zəhmət olmasa, hesab-fakturanı mənə göndərin|Lütfen faturayı bana gönderin|Por favor, envíeme la factura|Veuillez m’envoyer la facture|Пожалуйста, пришлите мне счёт|Proszę przesłać mi fakturę
I have a question|Ich habe eine Frage|Sualım var|Bir sorum var|Tengo una pregunta|J’ai une question|У меня есть вопрос|Mam pytanie
I will call you back|Ich rufe Sie zurück|Sizə yenidən zəng edəcəyəm|Sizi tekrar arayacağım|Le devolveré la llamada|Je vous rappellerai|Я вам перезвоню|Oddzwonię
See you later|Bis später|Sonra görüşərik|Sonra görüşürüz|Hasta luego|À plus tard|Увидимся позже|Do zobaczenia później
Have a good trip|Gute Reise|Yaxşı yol|İyi yolculuklar|Buen viaje|Bon voyage|Счастливого пути|Szerokiej drogi
Train ticket|Zugfahrkarte|Qatar bileti|Tren bileti|Billete de tren|Billet de train|Билет на поезд|Bilet na pociąg
Boarding pass|Bordkarte|Minik talonu|Biniş kartı|Tarjeta de embarque|Carte d’embarquement|Посадочный талон|Karta pokładowa
Hand luggage|Handgepäck|Əl yükü|El bagajı|Equipaje de mano|Bagage à main|Ручная кладь|Bagaż podręczny
Night shift|Nachtschicht|Gecə növbəsi|Gece vardiyası|Turno de noche|Équipe de nuit|Ночная смена|Nocna zmiana
Lunch break|Mittagspause|Nahar fasiləsi|Öğle molası|Pausa para comer|Pause déjeuner|Обеденный перерыв|Przerwa obiadowa
Tracking number|Sendungsnummer|İzləmə nömrəsi|Takip numarası|Número de seguimiento|Numéro de suivi|Номер отслеживания|Numer przesyłki
Delivery date|Lieferdatum|Çatdırılma tarixi|Teslimat tarihi|Fecha de entrega|Date de livraison|Дата доставки|Data dostawy
Today|Heute|Bu gün|Bugün|Hoy|Aujourd’hui|Сегодня|Dzisiaj
Tomorrow|Morgen|Sabah|Yarın|Mañana|Demain|Завтра|Jutro
Water|Wasser|Su|Su|Agua|Eau|Вода|Woda
Food|Essen|Yemək|Yemek|Comida|Nourriture|Еда|Jedzenie
Coffee|Kaffee|Qəhvə|Kahve|Café|Café|Кофе|Kawa
Tea|Tee|Çay|Çay|Té|Thé|Чай|Herbata
Bread|Brot|Çörək|Ekmek|Pan|Pain|Хлеб|Chleb
Book|Buch|Kitab|Kitap|Libro|Livre|Книга|Książka
House|Haus|Ev|Ev|Casa|Maison|Дом|Dom
Friend|Freund|Dost|Arkadaş|Amigo|Ami|Друг|Przyjaciel
Family|Familie|Ailə|Aile|Familia|Famille|Семья|Rodzina
Work|Arbeit|İş|İş|Trabajo|Travail|Работа|Praca
Meeting|Besprechung|İclas|Toplantı|Reunión|Réunion|Совещание|Spotkanie
Invoice|Rechnung|Hesab-faktura|Fatura|Factura|Facture|Счёт|Faktura
Delivery|Lieferung|Çatdırılma|Teslimat|Entrega|Livraison|Доставка|Dostawa
Warehouse|Lager|Anbar|Depo|Almacén|Entrepôt|Склад|Magazyn
Password|Passwort|Şifrə|Şifre|Contraseña|Mot de passe|Пароль|Hasło
Language|Sprache|Dil|Dil|Idioma|Langue|Язык|Język
Translation|Übersetzung|Tərcümə|Çeviri|Traducción|Traduction|Перевод|Tłumaczenie
Forest|Wald|Meşə|Orman|Bosque|Forêt|Лес|Las
Trees|Bäume|Ağaclar|Ağaçlar|Árboles|Arbres|Деревья|Drzewa
Rain|Regen|Yağış|Yağmur|Lluvia|Pluie|Дождь|Deszcz
Clouds|Wolken|Buludlar|Bulutlar|Nubes|Nuages|Облака|Chmury
Where can I buy a ticket?|Wo kann ich eine Fahrkarte kaufen?|Bileti haradan ala bilərəm?|Nereden bilet alabilirim?|¿Dónde puedo comprar un billete?|Où puis-je acheter un billet ?|Где можно купить билет?|Gdzie mogę kupić bilet?
Which platform?|Welches Gleis?|Hansı platforma?|Hangi peron?|¿Qué andén?|Quel quai ?|Какая платформа?|Który peron?
Is the train delayed?|Hat der Zug Verspätung?|Qatar gecikir?|Tren gecikti mi?|¿El tren lleva retraso?|Le train a-t-il du retard ?|Поезд опаздывает?|Czy pociąg jest opóźniony?
I have a reservation.|Ich habe eine Reservierung.|Rezervasiyam var.|Rezervasyonum var.|Tengo una reserva.|J’ai une réservation.|У меня есть бронь.|Mam rezerwację.
Where is the entrance?|Wo ist der Eingang?|Giriş haradadır?|Giriş nerede?|¿Dónde está la entrada?|Où est l’entrée ?|Где вход?|Gdzie jest wejście?
Is there a direct train?|Gibt es einen direkten Zug?|Birbaşa qatar var?|Direkt tren var mı?|¿Hay un tren directo?|Y a-t-il un train direct ?|Есть прямой поезд?|Czy jest bezpośredni pociąg?
Can we reschedule?|Können wir den Termin verschieben?|Görüşün vaxtını dəyişə bilərik?|Görüşmenin saatini değiştirebilir miyiz?|¿Podemos cambiar la fecha de la cita?|Pouvons-nous reporter le rendez-vous ?|Можем перенести встречу?|Czy możemy przełożyć spotkanie?
I will be late.|Ich werde mich verspäten.|Gecikəcəyəm.|Geç kalacağım.|Llegaré tarde.|Je serai en retard.|Я опоздаю.|Spóźnię się.
What time does the meeting start?|Um wie viel Uhr beginnt die Besprechung?|İclas saat neçədə başlayır?|Toplantı saat kaçta başlıyor?|¿A qué hora empieza la reunión?|À quelle heure commence la réunion ?|Во сколько начинается совещание?|O której zaczyna się spotkanie?
Please write it down.|Bitte schreiben Sie es auf.|Zəhmət olmasa, bunu yazın.|Lütfen bunu yazın.|Por favor, escríbalo.|Veuillez le noter.|Пожалуйста, запишите это.|Proszę to zapisać.
Please send me the address.|Bitte schicken Sie mir die Adresse.|Zəhmət olmasa, ünvanı mənə göndərin.|Lütfen adresi bana gönderin.|Por favor, envíeme la dirección.|Veuillez m’envoyer l’adresse.|Пришлите мне адрес, пожалуйста.|Proszę przesłać mi adres.
Thank you for your help.|Vielen Dank für Ihre Hilfe.|Köməyinizə görə təşəkkür edirəm.|Yardımınız için teşekkür ederim.|Gracias por su ayuda.|Merci pour votre aide.|Спасибо за помощь.|Dziękuję za pomoc.
Opening hours|Öffnungszeiten|İş saatları|Çalışma saatleri|Horario de apertura|Horaires d’ouverture|Часы работы|Godziny otwarcia
Return policy|Rückgabebedingungen|Qaytarma şərtləri|İade koşulları|Política de devoluciones|Conditions de retour|Условия возврата|Zasady zwrotu
Order confirmation|Bestellbestätigung|Sifarişin təsdiqi|Sipariş onayı|Confirmación del pedido|Confirmation de commande|Подтверждение заказа|Potwierdzenie zamówienia
Shipping costs|Versandkosten|Çatdırılma xərcləri|Kargo ücreti|Gastos de envío|Frais de livraison|Стоимость доставки|Koszty wysyłki
Through a process known as transpiration, trees release water vapor into the atmosphere.|Durch einen Prozess namens Transpiration geben Bäume Wasserdampf an die Atmosphäre ab.|Transpirasiya adlanan proses zamanı ağaclar atmosferə su buxarı buraxır.|Ağaçlar, terleme adı verilen bir süreçle atmosfere su buharı salar.|Mediante un proceso llamado transpiración, los árboles liberan vapor de agua a la atmósfera.|Par un processus appelé transpiration, les arbres libèrent de la vapeur d’eau dans l’atmosphère.|В ходе процесса, известного как транспирация, деревья выделяют водяной пар в атмосферу.|W procesie zwanym transpiracją drzewa uwalniają parę wodną do atmosfery.
This additional moisture can contribute to the formation of clouds and increase the likelihood of rainfall.|Diese zusätzliche Feuchtigkeit kann zur Wolkenbildung beitragen und die Wahrscheinlichkeit von Regen erhöhen.|Bu əlavə rütubət buludların əmələ gəlməsinə kömək edə və yağış ehtimalını artıra bilər.|Bu ek nem, bulut oluşumuna katkıda bulunabilir ve yağmur olasılığını artırabilir.|Esta humedad adicional puede contribuir a la formación de nubes y aumentar la probabilidad de lluvia.|Cette humidité supplémentaire peut contribuer à la formation de nuages et augmenter la probabilité de pluie.|Эта дополнительная влага может способствовать образованию облаков и повышать вероятность дождя.|Ta dodatkowa wilgoć może sprzyjać powstawaniu chmur i zwiększać prawdopodobieństwo deszczu.`
  .split('\n')
  .map((line) => line.split('|'))

const key = (s: string) =>
  s
    .normalize('NFC')
    .trim()
    .replace(/[’]/g, "'")
    .replace(/^[¿¡]|[.?!。！？]+$/gu, '')
    .replace(/\s+/gu, ' ')
    .trim()
    .toLowerCase()
    .replace(/i\u0307/g, 'i')
const indexes = phraseLanguages.map((_, i) => {
  const table = new Map<string, string[]>()
  for (const row of phrases) if (!table.has(key(row[i]))) table.set(key(row[i]), row)
  return table
})

export function phraseLookup(text: string, from: string, to: string) {
  const target = phraseLanguages.indexOf(to)
  if (target < 0 || text.length > 3000) return null
  // Preserve hard breaks, including blank lines, without translating fragments.
  const parts = text.trim().split(/(?<=\S)(\s*\n\s*|(?<=[.!?。！？])\s+)/u)
  for (const [i, index] of indexes.entries()) {
    const source = phraseLanguages[i]
    if (from !== 'auto' && from !== source) continue
    const translated: string[] = []
    for (const [n, part] of parts.entries()) {
      if (n % 2) {
        translated.push(part.includes('\n') ? part : ' ')
        continue
      }
      const row = index.get(key(part))
      if (!row) break
      const value = row[target]
      const punctuation = part.match(/[?!.]+$/u)?.[0]
      translated.push(punctuation && !/[.!?]$/.test(value) ? value + punctuation : value)
    }
    if (translated.length === parts.length) return { source, translation: translated.join('') }
  }
  return null
}

// Tolerant search is separate from exact translation to avoid guessing between words.
function fold(value: string) {
  return key(value)
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/ı/g, 'i')
    .replace(/ə/g, 'e')
    .replace(/ß/g, 'ss')
    .replace(/ł/g, 'l')
}
const searchIndex = phrases.map((row) => row.map(fold))
export function findPhrases(query: string, preferred: string) {
  const q = fold(query)
  return phrases
    .flatMap((row, i) => {
      const cells = searchIndex[i]
      let at = cells.findIndex((cell) => cell === q)
      if (at < 0) at = cells.findIndex((cell) => cell.startsWith(q))
      if (at < 0) at = cells.findIndex((cell) => cell.includes(q))
      if (at < 0) return []
      const source = phraseLanguages[at]
      const target =
        preferred !== source && phraseLanguages.includes(preferred)
          ? preferred
          : source === 'en'
            ? 'de'
            : 'en'
      return [
        {
          id: row[0],
          source,
          target,
          original: row[at],
          translation: row[phraseLanguages.indexOf(target)],
          rank: cells[at] === q ? 0 : cells[at].startsWith(q) ? 1 : 2,
        },
      ]
    })
    .sort((a, b) => a.rank - b.rank)
}
