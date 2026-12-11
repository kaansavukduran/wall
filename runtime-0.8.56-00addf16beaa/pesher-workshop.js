export const pesherSources = [
  'https://www.sefaria.org/Habakkuk.2.2',
  'https://www.posenlibrary.com/entry/pesher-habakkuk',
];

export const pesherLabels = [
  {
    date:'Kumran · Nüsha MÖ 1. yüzyıl',
    intro:'Kumran’dan 1QpHab, önce Habakkuk’tan bir parça aktarır, sonra o parçayı yorumlar. İki parçayı incele ve her birinin ne yaptığını seç.',
    tabs:['Levhalara yazma buyruğu','Sözlerin açıklanması'],
    texts:[
      'Habakkuk’a görüyü yazıp levhalarda anlaşılır kılması söylenir.',
      'Tomarın yorumcusu, peygamberin sözlerinin anlamının Doğruluk Öğretmeni’ne bildirildiğini anlatır.',
    ],
    types:['Alıntı','Yorum'],
    prompt:'Bu parça ne yapıyor?',
    sources:['Tanah · Habakkuk 2:2','Kumran · 1QpHab, sütun VII'],
    feedback:[
      'Bu parça Habakkuk’taki buyruğu aktarır. Aynı buyruğu Habakkuk 2:2’de bulabilirsin.',
      'Bu parça peygamberin sözlerine yeni bir açıklama getirir. Doğruluk Öğretmeni, Habakkuk 2:2’deki buyruğun içinde geçmez.',
    ],
    retry:'Parçanın bir sözü aktarıp aktarmadığına veya ona açıklama ekleyip eklemediğine bak.',
    inference:'İki parçayı ayırdın. Tomar, yorumcunun metni nasıl okuduğunu gösterir. Doğruluk Öğretmeni’nin kimliği araştırma sorusu olarak kalır.',
  },
  {
    date:'Qumran · First-century BCE manuscript',
    intro:'The Qumran scroll 1QpHab quotes a passage of Habakkuk and then interprets it. Examine the two passages and decide what each one does.',
    tabs:['The command to write','The explanation of the words'],
    texts:[
      'Habakkuk is told to write down the vision and make it clear on tablets.',
      'The scroll’s interpreter says that the meaning of the prophet’s words was revealed to the Teacher of Righteousness.',
    ],
    types:['Quotation','Commentary'],
    prompt:'What is this passage doing?',
    sources:['Hebrew Bible · Habakkuk 2:2','Qumran · 1QpHab, column VII'],
    feedback:[
      'The passage quotes a command from Habakkuk. You can find the same command in Habakkuk 2:2.',
      'The passage adds an explanation of the prophet’s words. The command in Habakkuk 2:2 does not mention the Teacher of Righteousness.',
    ],
    retry:'Check whether the passage quotes words or adds an explanation.',
    inference:'You identified both layers. The scroll shows how its interpreter read the text. The identity of the Teacher of Righteousness remains a research question.',
  },
  {
    date:'קומראן · כתב יד מן המאה הראשונה לפנה״ס',
    intro:'המגילה 1QpHab מקומראן מצטטת קטע מספר חבקוק ומפרשת אותו. קראו את שני הקטעים ובחרו מה כל אחד עושה.',
    tabs:['הציווי לכתוב','ביאור הדברים'],
    texts:[
      'חבקוק מצטווה לכתוב את החזון ולבאר אותו על הלוחות.',
      'הפרשן במגילה אומר שמשמעות דברי הנביא נגלתה למורה הצדק.',
    ],
    types:['ציטוט','פירוש'],
    prompt:'מה הקטע הזה עושה?',
    sources:['תנ״ך · חבקוק ב׳, ב׳','קומראן · 1QpHab, טור ז׳'],
    feedback:[
      'הקטע מצטט את הציווי שבספר חבקוק. אותו ציווי מופיע בחבקוק ב׳, ב׳.',
      'הקטע מוסיף ביאור לדברי הנביא. הציווי בחבקוק ב׳, ב׳ אינו מזכיר את מורה הצדק.',
    ],
    retry:'בדקו אם הקטע מצטט דברים או מוסיף להם ביאור.',
    inference:'זיהיתם את שתי השכבות. המגילה מראה כיצד הפרשן קרא את הטקסט. זהותו של מורה הצדק עדיין פתוחה למחקר.',
  },
  {
    date:'Qumran · E.ə. I əsr əlyazması',
    intro:'Qumrandan 1QpHab tumarı əvvəl Habakkukdan bir parça gətirir, sonra onu şərh edir. İki parçaya bax və hər birinin nə etdiyini seç.',
    tabs:['Lövhələrə yazmaq əmri','Sözlərin açıqlanması'],
    texts:[
      'Habakkuka görüntünü yazmaq və onu lövhələrdə aydın ifadə etmək tapşırılır.',
      'Tumarın şərhçisi peyğəmbərin sözlərinin mənasının Haqq Müəlliminə bildirildiyini deyir.',
    ],
    types:['Sitat','Şərh'],
    prompt:'Bu parça nə edir?',
    sources:['Tanax · Habakkuk 2:2','Qumran · 1QpHab, VII sütun'],
    feedback:[
      'Parça Habakkuk kitabındakı əmri sitat gətirir. Eyni əmr Habakkuk 2:2-dədir.',
      'Parça peyğəmbərin sözlərinə bir izah əlavə edir. Habakkuk 2:2-dəki əmrdə Haqq Müəlliminin adı çəkilmir.',
    ],
    retry:'Parçanın sözləri sitat gətirdiyinə və ya onlara izah əlavə etdiyinə bax.',
    inference:'Hər iki qatı müəyyən etdin. Tumar şərhçinin mətni necə oxuduğunu göstərir. Haqq Müəlliminin kimliyi açıq tədqiqat sualıdır.',
  },
];

export function mountPesherWorkshop(panel, locale, view) {
  const copy = pesherLabels[locale];
  const fragment = document.getElementById('pesher-workshop-template').content.cloneNode(true);
  const [date, intro, picker, record, exercise, inference] = fragment.children;
  const [phrase, description, citation] = record.children;
  const [question, options, feedback] = exercise.children;
  const cards = [...picker.children];
  const buttons = [...options.children];
  date.textContent = copy.date;
  intro.textContent = copy.intro;
  question.textContent = copy.prompt;

  function render() {
    const index = view.selected;
    const answer = view.answers[index];
    for (const [id, button] of cards.entries()) button.setAttribute('aria-pressed',String(index === id));
    for (const [id, button] of buttons.entries()) button.setAttribute('aria-pressed',String(answer === id));
    phrase.hidden = index !== 0;
    description.textContent = copy.texts[index];
    citation.hidden = answer !== index;
    citation.href = pesherSources[index];
    citation.textContent = copy.sources[index];
    feedback.textContent = answer === null ? '' : answer === index ? copy.feedback[index] : copy.retry;
    inference.textContent = view.answers.every((choice, id) => choice === id) ? copy.inference : '';
  }

  for (const [index, button] of cards.entries()) {
    button.textContent = copy.tabs[index];
    button.addEventListener('click', () => {
      view.selected = index;
      render();
    });
  }
  for (const [index, button] of buttons.entries()) {
    button.textContent = copy.types[index];
    button.addEventListener('click', () => {
      view.answers[view.selected] = index;
      render();
    });
  }
  render();
  panel.replaceChildren(fragment);
}
