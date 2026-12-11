export const elephantineRecords = [
  {
    inventory:'P. 13495 · TAD A4.7',
    museum:'https://search.smb.museum/object/obj-823546',
    edition:'https://deaps.osu.edu/text_objects/12278',
    image:new URL('./assets/elephantine-p13495.jpg', import.meta.url),
    width:600, height:465,
    offerings:[[0,'ומחתא'],[1,'ולבונתא'],[2,'ועלותא']],
  },
  {
    inventory:'P. 13497 · TAD A4.9',
    museum:'https://search.smb.museum/object/obj-1388693',
    edition:'https://deaps.osu.edu/text_objects/12281',
    image:new URL('./assets/elephantine-p13497.jpg', import.meta.url),
    width:307, height:600,
    offerings:[[0,'ומנחתא'],[1,'ולבונתא']],
  },
];

const copy = [
  {
    documents:'Yerel tapınakla ilgili iki belge',
    titles:['Yeniden yapım dilekçesi','Bagohi ve Delaya’nın sözlerini kaydeden not'],
    dates:['25 Kasım MÖ 407 · Dilekçenin tarihi','Pers dönemi · MÖ 5. yüzyıl'],
    readings:[
      'Yedanya ve diğer rahipler, Yahuda valisi Bagohi’den Elefantin’deki Yaho Tapınağı’nın eski yerinde yeniden yapılması için bir yazı göndermesini ister. Dilekçe, sunuların yeniden yapılacağını söyler.',
      'Not, Bagohi ve Delaya’nın Mısır’daki Arşam’a iletilmesini istediği sözleri aktarır. Sunak yapısının eski yerinde yeniden kurulmasından ve orada yapılabilecek sunulardan söz eder.',
    ],
    lines:['25. satırdan · Aramice sözler ve anlamları','9. satırdan · Aramice sözler ve anlamları'],
    offerings:['Tahıl sunusu','Tütsü','Yakmalık sunu'],
    museum:'Berlin müze kaydı', editions:['Aramice edisyon · 25–26. satırlar','Aramice edisyon · 8–11. satırlar'],
    photos:['Dilekçenin arka yüzü','Notun ön yüzü'],
    alt:['Yıpranmış geniş papirüs üzerinde yatay Aramice yazı satırları.','Dar ve uzun bir papirüs parçasında Aramice yazı satırları.'],
    question:'Dilekçenin listesinde olup notun listesinde bulunmayan sunu hangisi?',
    retry:'Bu sunu iki metinde de geçiyor. Dilekçedeki üçüncü sunuya bak.',
    matched:'Yakmalık sunu dilekçenin listesinde geçiyor. İki metin tahıl sunusu ve tütsüyü de sayıyor. Belgeler, tapınağın yeniden yapılıp yapılmadığını açık bırakıyor.',
  },
  {
    documents:'Two records about the local temple',
    titles:['Rebuilding petition','Memorandum of what Bagohi and Delaiah said'],
    dates:['25 November 407 BCE · Petition date','Persian period · Fifth century BCE'],
    readings:[
      'Yedanyah and his fellow priests ask Bagohi, governor of Judah, to send a letter so that the temple of Yaho at Elephantine can be rebuilt in its old place. The petition says the offerings would resume.',
      'The memorandum records what Bagohi and Delaiah wanted conveyed to Arsames in Egypt. It refers to rebuilding the altar-house in its old place and to offerings that may be made there.',
    ],
    lines:['From line 25 · Aramaic words and meanings','From line 9 · Aramaic words and meanings'],
    offerings:['Grain offering','Incense','Burnt offering'],
    museum:'Berlin museum record', editions:['Aramaic edition · Lines 25–26','Aramaic edition · Lines 8–11'],
    photos:['Back of the petition','Front of the memorandum'],
    alt:['Horizontal rows of Aramaic writing on a wide, damaged papyrus.','Rows of Aramaic writing on a long, narrow scrap of papyrus.'],
    question:'The petition lists one offering that the memorandum leaves out. Which one?',
    retry:'Both records mention this offering. Look for the third offering in the petition.',
    matched:'The petition lists a burnt offering. Both records mention grain and incense. The documents leave open whether the temple was actually rebuilt.',
  },
  {
    documents:'שני מסמכים על המקדש המקומי',
    titles:['הבקשה לבנייה מחדש','תזכיר על דברי בגוהי ודליה'],
    dates:['25 בנובמבר 407 לפנה״ס · תאריך הבקשה','התקופה הפרסית · המאה החמישית לפנה״ס'],
    readings:[
      'ידניה והכוהנים שלצדו מבקשים מבגוהי, מושל יהודה, לשלוח מכתב כדי שיוכלו לבנות מחדש את מקדש יהו באלפנטינה במקומו הקודם. בבקשה נאמר שהקרבת הקורבנות תתחדש.',
      'התזכיר מתעד את הדברים שבגוהי ודליה ביקשו למסור לארשם במצרים. הוא מזכיר את הקמת בית המזבח מחדש במקומו הקודם ואת הקורבנות שאפשר להקריב עליו.',
    ],
    lines:['משורה 25 · מילים בארמית ופירושן','משורה 9 · מילים בארמית ופירושן'],
    offerings:['מנחת דגן','קטורת','קורבן עולה'],
    museum:'רשומת המוזיאון בברלין', editions:['מהדורה בארמית · שורות 25–26','מהדורה בארמית · שורות 8–11'],
    photos:['גב הבקשה','חזית התזכיר'],
    alt:['שורות אופקיות של כתב ארמי על פפירוס רחב ופגום.','שורות של כתב ארמי על פיסת פפירוס ארוכה וצרה.'],
    question:'איזה קורבן מופיע ברשימת הבקשה ואינו מופיע ברשימת התזכיר?',
    retry:'הקורבן הזה מוזכר בשני המסמכים. חפשו את הפריט השלישי ברשימת הבקשה.',
    matched:'קורבן העולה מופיע ברשימת הבקשה. שני המסמכים מזכירים מנחה וקטורת. השאלה אם המקדש אכן הוקם מחדש נשארת פתוחה.',
  },
  {
    documents:'Yerli məbəd haqqında iki sənəd',
    titles:['Yenidənqurma müraciəti','Baqohi və Delayanın sözlərini qeyd edən sənəd'],
    dates:['25 noyabr e.ə. 407 · Müraciətin tarixi','Fars dövrü · E.ə. V əsr'],
    readings:[
      'Yedanya və digər kahinlər Yəhuda valisi Baqohidən məktub göndərməsini istəyirlər ki, Elefantindəki Yaho məbədi əvvəlki yerində yenidən tikilsin. Müraciətdə təqdimələrin bərpa olunacağı bildirilir.',
      'Qeyd Baqohi və Delayanın Misirdəki Arşama çatdırmaq istədikləri sözləri saxlayır. Orada qurbangah tikilisinin əvvəlki yerində qurulmasından və edilə biləcək təqdimələrdən bəhs olunur.',
    ],
    lines:['25-ci sətirdən · Arami sözləri və mənaları','9-cu sətirdən · Arami sözləri və mənaları'],
    offerings:['Taxıl təqdiməsi','Buxur','Yandırma qurbanı'],
    museum:'Berlin muzeyinin qeydi', editions:['Aramicə nəşr · 25–26-cı sətirlər','Aramicə nəşr · 8–11-ci sətirlər'],
    photos:['Müraciətin arxa üzü','Qeydin ön üzü'],
    alt:['Zədələnmiş enli papirusda üfüqi Arami yazısı sətirləri.','Uzun və dar papirus parçasında Arami yazısı sətirləri.'],
    question:'Müraciətin siyahısında olub qeydin siyahısında yer almayan təqdimə hansıdır?',
    retry:'Bu təqdimə hər iki sənəddə qeyd olunur. Müraciətdə üçüncü təqdiməyə bax.',
    matched:'Yandırma qurbanı müraciətin siyahısında göstərilir. Hər iki sənəddə taxıl təqdiməsi və buxur qeyd olunur. Məbədin həqiqətən yenidən tikilib-tikilmədiyi açıq qalır.',
  },
];

export function mountElephantineDesk(panel, locale, view) {
  const lesson = copy[locale];
  const fragment = document.getElementById('elephantine-desk-template').content.cloneNode(true);
  const [documentPicker, reading, exercise, photograph] = fragment.children;
  const [documentPrompt, documentChoices] = documentPicker.children;
  const [inventory, date, description, linePrompt, offerings, links] = reading.children;
  const [museum, edition] = links.children;
  const [question, answers, feedback] = exercise.children;
  const [photoLabel, figure] = photograph.children;

  documentPrompt.textContent = lesson.documents;
  question.textContent = lesson.question;
  museum.textContent = lesson.museum;
  photograph.open = view.photoOpen;

  function showPhoto() {
    if (!photograph.open) return;
    const selected = view.selected;
    const {width, height, image:source} = elephantineRecords[selected];
    const currentImage = figure.firstElementChild;
    if (currentImage.src === source.href) return;
    const image = document.createElement('img');
    image.decoding = 'async';
    image.width = width;
    image.height = height;
    image.alt = lesson.alt[selected];
    currentImage.replaceWith(image);
    image.src = source.href;
  }

  function showDocument() {
    const selected = view.selected;
    const record = elephantineRecords[selected];
    for (const [index, button] of Array.from(documentChoices.children).entries()) {
      button.setAttribute('aria-pressed',String(index === selected));
    }
    inventory.textContent = record.inventory;
    date.textContent = lesson.dates[selected];
    description.textContent = lesson.readings[selected];
    linePrompt.textContent = lesson.lines[selected];
    offerings.replaceChildren(...record.offerings.map(([key, word]) => {
      const row = document.createElement('li');
      const aramaic = document.createElement('bdi');
      aramaic.lang = 'arc-Hebr';
      aramaic.dir = 'rtl';
      aramaic.textContent = word;
      row.append(aramaic, ' · ', lesson.offerings[key]);
      return row;
    }));
    museum.href = record.museum;
    edition.href = record.edition;
    edition.textContent = lesson.editions[selected];
    photoLabel.textContent = lesson.photos[selected];
    showPhoto();
  }

  function showFeedback() {
    for (const [index, button] of Array.from(answers.children).entries()) {
      button.setAttribute('aria-pressed',String(view.answer === index));
    }
    feedback.textContent = view.answer === null ? '' : view.answer === 2 ? lesson.matched : lesson.retry;
  }

  for (const [index, button] of Array.from(documentChoices.children).entries()) {
    button.textContent = lesson.titles[index];
    button.addEventListener('click', () => {
      if (index === view.selected) return;
      view.selected = index;
      showDocument();
    });
  }
  for (const [index, button] of Array.from(answers.children).entries()) {
    button.textContent = lesson.offerings[index];
    button.addEventListener('click', () => {
      view.answer = index;
      showFeedback();
    });
  }
  photograph.addEventListener('toggle', () => {
    if (!photograph.isConnected) return;
    view.photoOpen = photograph.open;
    showPhoto();
  });
  showDocument();
  showFeedback();
  panel.replaceChildren(fragment);
}
