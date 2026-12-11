export const heliodorosSources = [
  'https://www.attalus.org/docs/seg/s57_1838.html',
  'https://www.sefaria.org/The_Book_of_Maccabees_II.3.1-40',
];

export const royalLetters = [
  { from:0, to:1, section:'C–E' },
  { from:1, to:2, section:'B' },
  { from:2, to:3, section:'A' },
];

export const heliodorosReadings = [
  {
    date:'MÖ 178 · Seleukos İmparatorluğu',
    people:['IV. Seleukos','Heliodoros','Dorymenes','Diophanes'],
    intro:'Taşa kazınan üç mektup bir kraliyet emrinin kimlerin elinden geçtiğini gösteriyor. Mektup özetlerini okuyup emri kraldan son alıcıya ulaştır.',
    edition:'Yazıt edisyonu',
    headers:['Kraliyet emrini ilet','Hangi belge, hangi iddia?'],
    prompt:'{sender} mektubu kime gönderiyor?',
    letters:[
      'Kral, Heliodoros’a Olympiodoros’un Koile Suriye ve Fenike’deki kutsal alanları gözetmekle görevlendirildiğini bildiriyor.',
      'Heliodoros, Dorymenes’e Olympiodoros hakkında kendisine ulaşan kral emrinin kopyasını gönderiyor.',
      'Dorymenes, Diophanes’e Heliodoros’tan gelen mektubun kopyasını iletiyor ve talimatların uygulanmasını istiyor.',
    ],
    retry:'Seçimini mektubun özetindeki alıcıyla karşılaştır.',
    delivered:'Kopya alıcıya ulaştı.',
    done:'Yazıt, emrin kimler aracılığıyla iletildiğini gösteriyor. Aşağıdaki iki iddiayı kaynaklarına bağla.',
    restart:'Mektupları yeniden sırala',
    evidence:['Heliodoros yazıtı · SEG 57.1838','II. Makabiler 3:1–40'],
    choices:['Heliodoros yazıtı','II. Makabiler'],
    summaries:[
      'Yunanca yazıt, bir kraliyet yazışmasını koruyor. Üç mektup yazıtta son iletimden kraliyet emrine doğru yerleştirilmiş.',
      'Metin, Heliodoros’un Kudüs Tapınağı hazinesine gönderildiğini, Onias’ın itirazını ve anlatıdaki mucizevi müdahaleyi aktarıyor.',
    ],
    claims:[
      'Olympiodoros’a bölgedeki kutsal alanları gözetme görevi verildi.',
      'Heliodoros, Kudüs Tapınağı’ndaki paraya el koymak üzere gönderildi.',
    ],
    answers:[
      'Atama, kralın mektubunda geçiyor. Kraliyet emri yazıttaki C–E bölümlerinde okunabilir.',
      'Hazineye el koyma görevi II. Makabiler 3:7–13’te anlatılıyor. Yazıt bu görevin yerine getirilip getirilmediği sorusunu açık bırakıyor.',
    ],
    correction:'İki kaynak özetini yeniden karşılaştır.',
  },
  {
    date:'178 BCE · Seleucid Empire',
    people:['Seleucus IV','Heliodorus','Dorymenes','Diophanes'],
    intro:'Three letters engraved on stone trace a royal order through the administration. Read the letter summaries and forward the order from the king to the last recipient.',
    edition:'Inscription edition',
    headers:['Forward the royal order','Which record supports each statement?'],
    prompt:'Who receives the letter from {sender}?',
    letters:[
      'The king tells Heliodorus that Olympiodorus has been appointed to oversee sanctuaries in Koile Syria and Phoenicia.',
      'Heliodorus sends Dorymenes the copy of the royal order about Olympiodorus that he received.',
      'Dorymenes forwards the letter he received from Heliodorus to Diophanes and asks him to carry out its instructions.',
    ],
    retry:'Compare your choice with the recipient named in the letter summary.',
    delivered:'The copy reached its recipient.',
    done:'The inscription traces whom the order went through. Match the two statements to their sources.',
    restart:'Start the letter route again',
    evidence:['Heliodorus stele · SEG 57.1838','2 Maccabees 3:1–40'],
    choices:['Heliodorus stele','2 Maccabees'],
    summaries:[
      'The Greek inscription preserves royal correspondence. The three letters are engraved in reverse transmission order, ending with the royal decree.',
      'This account describes Heliodorus being sent to the Jerusalem Temple treasury, the objection of Onias, and a miraculous intervention.',
    ],
    claims:[
      'Olympiodorus was appointed to oversee sanctuaries in the region.',
      'Heliodorus was sent to confiscate money held in the Jerusalem Temple.',
    ],
    answers:[
      'The appointment is in the king’s letter. Read the royal order in sections C–E of the edition.',
      'The treasury mission is narrated in 2 Maccabees 3:7–13. The inscription leaves open whether it was carried out.',
    ],
    correction:'Compare the summaries of the two sources again.',
  },
  {
    date:'178 לפנה״ס · האימפריה הסלאוקית',
    people:['סלאוקוס הרביעי','הליודורוס','דורימנס','דיופאנס'],
    intro:'שלוש איגרות שנחקקו באבן מראות דרך מי עברה הוראת המלך. קראו את תקצירי האיגרות והעבירו את ההוראה מהמלך עד לנמען האחרון.',
    edition:'מהדורת הכתובת',
    headers:['העבירו את הוראת המלך','איזה מקור מתאים לכל טענה?'],
    prompt:'מי מקבל את האיגרת מאת {sender}?',
    letters:[
      'המלך מודיע להליודורוס שאולימפיודורוס מונה לפקח על מקדשים בחילת סוריה ובפיניקיה.',
      'הליודורוס שולח לדורימנס עותק של הוראת המלך שקיבל בעניין אולימפיודורוס.',
      'דורימנס מעביר לדיופאנס את האיגרת שקיבל מהליודורוס ומבקש ממנו לבצע את ההוראות.',
    ],
    retry:'השוו את הבחירה לנמען שמופיע בתקציר האיגרת.',
    delivered:'העותק הגיע לנמען.',
    done:'הכתובת מראה דרך מי עברה ההוראה. התאימו את שתי הטענות למקורות שלהן.',
    restart:'סדרו את האיגרות מחדש',
    evidence:['כתובת הליודורוס · SEG 57.1838','מקבים ב׳, פרק ג׳, פסוקים א׳–מ׳'],
    choices:['כתובת הליודורוס','מקבים ב׳'],
    summaries:[
      'הכתובת היוונית משמרת התכתבות מלכותית. שלוש האיגרות נחקקו בסדר הפוך לסדר מסירתן, והצו המלכותי מופיע אחרון.',
      'החיבור מספר על שליחותו של הליודורוס לאוצר המקדש בירושלים, על התנגדותו של חוניו ועל התערבות נסית.',
    ],
    claims:[
      'אולימפיודורוס מונה לפקח על מקדשים באזור.',
      'הליודורוס נשלח להחרים כספים שהופקדו במקדש בירושלים.',
    ],
    answers:[
      'המינוי מופיע באיגרת המלך. במהדורה אפשר לקרוא את ההוראה בקטעים C–E.',
      'השליחות לאוצר מתוארת במקבים ב׳ ג׳, ז׳–י״ג. הכתובת משאירה פתוחה את השאלה אם היא בוצעה.',
    ],
    correction:'השוו שוב את התקצירים של שני המקורות.',
  },
  {
    date:'E.ə. 178 · Selevkilər imperiyası',
    people:['IV Selevk','Heliodoros','Dorimenes','Diofanes'],
    intro:'Daşa həkk edilmiş üç məktub hökmdar əmrinin kimlər vasitəsilə ötürüldüyünü göstərir. Məktub xülasələrini oxu və əmri hökmdardan son alıcıya çatdır.',
    edition:'Kitabənin nəşri',
    headers:['Hökmdarın əmrini ötür','Hər iddia hansı mənbəyə aiddir?'],
    prompt:'{sender} məktubu kimə göndərir?',
    letters:[
      'Hökmdar Heliodorosa Olimpiodorosun Koyle Suriya və Finikiyadakı müqəddəs məkanlara nəzarət etmək üçün təyin edildiyini bildirir.',
      'Heliodoros Olimpiodoros haqqında aldığı hökmdar əmrinin surətini Dorimenesə göndərir.',
      'Dorimenes Heliodorosdan aldığı məktubu Diofanesə ötürür və göstərişlərin yerinə yetirilməsini istəyir.',
    ],
    retry:'Seçimini məktubun xülasəsində adı çəkilən alıcı ilə müqayisə et.',
    delivered:'Surət alıcıya çatdı.',
    done:'Kitabə əmrin kimlər vasitəsilə ötürüldüyünü göstərir. İki iddianı mənbələri ilə uyğunlaşdır.',
    restart:'Məktubları yenidən sırala',
    evidence:['Heliodoros kitabəsi · SEG 57.1838','II Makkabilər 3:1–40'],
    choices:['Heliodoros kitabəsi','II Makkabilər'],
    summaries:[
      'Yunanca kitabə hökmdar yazışmasını qoruyur. Üç məktub ötürülmə sırasının əksinə həkk olunub və hökmdarın əmri sonuncu gəlir.',
      'Mətn Heliodorosun Yerusəlim məbədinin xəzinəsinə göndərilməsini, Oniasın etirazını və möcüzəvi müdaxiləni nəql edir.',
    ],
    claims:[
      'Olimpiodoros bölgədəki müqəddəs məkanlara nəzarət etmək üçün təyin olundu.',
      'Heliodoros Yerusəlim məbədində saxlanılan vəsaiti müsadirə etmək üçün göndərildi.',
    ],
    answers:[
      'Təyinat hökmdarın məktubunda yer alır. Əmri nəşrin C–E bölmələrində oxumaq olar.',
      'Xəzinə ilə bağlı tapşırıq II Makkabilər 3:7–13-də nəql olunur. Kitabə tapşırığın icra olunub-olunmadığını açıq qoyur.',
    ],
    correction:'İki mənbənin xülasələrini yenidən müqayisə et.',
  },
];

export function mountHeliodorosDesk(panel, locale, view) {
  const copy = heliodorosReadings[locale];
  const fragment = document.getElementById('heliodoros-desk-template').content.cloneNode(true);
  const [record, route, evidence] = fragment.children;
  const [date, intro, trail] = record.children;
  const [routeTitle, letter, source, recipients, delivery, restart] = route.children;
  const edition = source.firstElementChild;
  const [evidenceTitle, records, ...exercises] = evidence.children;
  const recipientButtons = [...recipients.children];

  date.textContent = copy.date;
  intro.textContent = copy.intro;
  routeTitle.textContent = copy.headers[0];
  restart.textContent = copy.restart;
  evidenceTitle.textContent = copy.headers[1];

  function renderRoute() {
    const step = royalLetters[view.delivered];
    recipients.hidden = !step;
    source.hidden = !step;
    restart.hidden = !!step;
    routeTitle.textContent = step
      ? copy.prompt.replace('{sender}', copy.people[step.from])
      : copy.headers[0];
    letter.textContent = step ? copy.letters[view.delivered] : copy.done;
    if (step) {
      edition.href = heliodorosSources[0] + '#' + step.section[0];
      const section = document.createElement('bdi');
      section.dir = 'ltr';
      section.textContent = step.section;
      edition.replaceChildren(copy.edition + ' · ', section);
    }
    delivery.textContent = view.retry ? copy.retry : step && view.delivered ? copy.delivered : '';
    trail.replaceChildren(...copy.people.slice(0, view.delivered + 1).map(name => {
      const person = document.createElement('li');
      person.textContent = name;
      return person;
    }));
  }

  for (const [index, button] of recipientButtons.entries()) {
    button.textContent = copy.people[index + 1];
    button.addEventListener('click', () => {
      const step = royalLetters[view.delivered];
      if (!step) return;
      view.retry = index + 1 !== step.to;
      if (!view.retry) view.delivered++;
      renderRoute();
      if (view.delivered === royalLetters.length) restart.focus();
    });
  }
  restart.addEventListener('click', () => {
    view.delivered = 0;
    view.retry = false;
    renderRoute();
    recipientButtons[0].focus();
  });

  for (const [index, entry] of [...records.children].entries()) {
    const [term, summary] = entry.children;
    const name = term.firstElementChild;
    name.href = heliodorosSources[index];
    name.textContent = copy.evidence[index];
    summary.textContent = copy.summaries[index];
  }

  for (const [index, exercise] of exercises.entries()) {
    const [claim, answers, feedback] = exercise.children;
    const buttons = [...answers.children];
    claim.textContent = copy.claims[index];
    function renderAnswer() {
      const selected = view.answers[index];
      for (const [option, button] of buttons.entries()) {
        button.setAttribute('aria-pressed', String(option === selected));
      }
      feedback.textContent = selected === null ? '' : selected === index ? copy.answers[index] : copy.correction;
    }
    for (const [choice, button] of buttons.entries()) {
      button.textContent = copy.choices[choice];
      button.addEventListener('click', () => {
        view.answers[index] = choice;
        renderAnswer();
      });
    }
    renderAnswer();
  }

  renderRoute();
  panel.replaceChildren(fragment);
}
