import {objectSprite} from './object-sprite.js';

export const archSources = [
  'https://hadashot.iaa.org.il/Report_Detail_Eng.aspx?id=25662',
  'https://doi.org/10.1371/journal.pone.0233307',
];

const copy = [
  {
    introduction:'Wilson Kemeri, Tapınak platformuna uzanan bir köprünün doğu ucundaydı. Kazı ekibi yapım evrelerini tarihlendirmek için yanmış organik parçaları inceledi.',
    question:'Kemerin yapımını tarihlendirmek için hangi örneği seçersin?',
    samples:['Taşların arasındaki yapım harcında yanmış tohum','Taş aralarına sonradan dolmuş toprakta kömür'],
    feedback:[
      'Tohum kısa ömürlüdür ve yapım harcının içinde kalmıştır. Bu bağlam, sonucu yapım evresiyle ilişkilendirmek için güçlü bir ipucu verir.',
      'Kömür, taşların arasına sonradan biriken toprakta bulundu. Kendi yaşını ölçebilirsin. Kemerin yapımını tarihlendirmek için harç içindeki örneği incele.',
    ],
    comparison:'Kemerin iki yapım evresini aç',
    phases:['Önce kuzey kesimi','Güneye genişleme'],
    reading:[
      'Şema ilk, daha dar kesimi gösteriyor. 2020 çalışması, kuzey kemeri ile kuzey kanalını bir arada modelledi. MÖ 22–11 için %20, MÖ 3–MS 20 için %49 olasılık hesapladı. Araştırmacılar ilk evreyi Hirodes’in başlattığı yapı programıyla ilişkilendiriyor.',
      'Şemada köprü güneye doğru genişliyor. Kazıda eski kuzey ayağının yanına yapılan güney ayağı görüldü. Radyokarbon modeli genişlemeyi Roma valileri döneminde MS 30–60 aralığına yerleştiriyor. Aralık, birden çok valinin görev yıllarını kapsıyor.',
    ],
    sources:['2019 kazı ön raporu · Tabaka 7','2020 radyokarbon çalışması · Tabaka 7'],
  },
  {
    introduction:'Wilson’s Arch was at the eastern end of a bridge to the Temple Mount platform. Excavators examined charred organic material to date its building phases.',
    question:'Which sample would you choose to date the construction of the arch?',
    samples:['A charred seed in the construction mortar between stones','Charcoal in soil that later collected between stones'],
    feedback:[
      'The short-lived seed was enclosed in construction mortar. Its context gives a strong basis for linking its date to a construction phase.',
      'The charcoal came from soil that accumulated later. You can date the charcoal itself. For a sample linked to construction, try the one in the mortar.',
    ],
    comparison:'Open the two building phases',
    phases:['Earlier northern section','Expansion to the south'],
    reading:[
      'The drawing shows the earlier, narrower section. The 2020 study modeled the northern arch together with the northern drain. It gives a 20% likelihood for 22–11 BCE and a 49% likelihood for 3 BCE–20 CE. The authors associate the first phase with Herod’s building program.',
      'The bridge widens southward in the drawing. Excavators found the southern pier beside the earlier northern one. The radiocarbon model places the expansion in 30–60 CE under the Roman prefects and procurators. The range spans several administrations.',
    ],
    sources:['2019 preliminary excavation report · Stratum 7','2020 radiocarbon study · Stratum 7'],
  },
  {
    introduction:'קשת וילסון הייתה בקצה המזרחי של גשר שהוביל למתחם הר הבית. החופרים בדקו חומר אורגני מפוחם כדי לתארך את שלבי הבנייה.',
    question:'באיזו דגימה תבחרו כדי לתארך את בניית הקשת?',
    samples:['זרע מפוחם בטיט הבנייה שבין האבנים','פחם באדמה שהצטברה בין האבנים מאוחר יותר'],
    feedback:[
      'הזרע שייך לצמח קצר חיים ונמצא בתוך טיט הבנייה. מקום הימצאו נותן בסיס מוצק לקישור התאריך לשלב הבנייה.',
      'הפחם נמצא בעפר שהצטבר מאוחר יותר. אפשר לתארך את הפחם עצמו. כדי לבחון את מועד הבנייה, בדקו את הדגימה שבתוך הטיט.',
    ],
    comparison:'פתחו את שני שלבי הבנייה',
    phases:['החלק הצפוני הקדום','ההרחבה לדרום'],
    reading:[
      'התרשים מציג את החלק הקדום והצר יותר. במחקר משנת 2020 נבנה מודל משותף לקשת הצפונית ולתעלת הניקוז הצפונית. הטווח 22–11 לפנה״ס קיבל הסתברות של 20%, והטווח מ־3 לפנה״ס עד 20 לספירה קיבל 49%. החוקרים קושרים את השלב הראשון למפעל הבנייה של הורדוס.',
      'בתרשים הגשר מתרחב דרומה. החופרים מצאו אומנה דרומית לצד האומנה הצפונית הקדומה. מודל פחמן 14 מתארך את ההרחבה לשנים 30–60 לספירה, בתקופת הנציבים הרומיים. טווח זה חופף לשנות כהונתם של כמה נציבים.',
    ],
    sources:['דוח החפירה המקדמי מ־2019 · שכבה 7','מחקר פחמן 14 מ־2020 · שכבה 7'],
  },
  {
    introduction:'Vilson tağı Məbəd dağı platformasına gedən körpünün şərq ucunda idi. Qazıntı qrupu tikinti mərhələlərini tarixləndirmək üçün yanmış üzvi qalıqları araşdırdı.',
    question:'Tağın tikinti vaxtını müəyyənləşdirmək üçün hansı nümunəni seçərdin?',
    samples:['Daşların arasındakı tikinti məhlulunda yanmış toxum','Daşların arasına sonradan yığılmış torpaqda kömür'],
    feedback:[
      'Qısaömürlü toxum tikinti məhlulunun içində qalıb. Belə bir nümunənin yaşı tikinti mərhələsinə daha yaxın ola bilər.',
      'Kömür sonradan yığılan torpaqda tapılıb. Kömürün öz yaşını ölçmək olar. Tikinti ilə əlaqəli nümunəni məhlulun içində axtar.',
    ],
    comparison:'İki tikinti mərhələsini aç',
    phases:['Əvvəlki şimal hissəsi','Cənuba genişlənmə'],
    reading:[
      'Sxem əvvəlki, daha dar hissəni göstərir. 2020-ci il tədqiqatı şimal tağını və şimal su axıdıcı kanalını birlikdə modelləşdirib. E.ə. 22–11 aralığı üçün 20%, e.ə. 3-cü ildən eramızın 20-ci ilinə qədər olan aralıq üçün 49% ehtimal hesablanıb. Tədqiqatçılar ilk mərhələni Hirodun tikinti proqramı ilə əlaqələndirirlər.',
      'Sxemdə körpü cənuba doğru genişlənir. Qazıntıda əvvəlki şimal dayağının yanında tikilmiş cənub dayağı aşkar edilib. Radiokarbon modeli genişlənməni Roma canişinləri dövrünə, eramızın 30–60-cı illərinə aid edir. Aralıq bir neçə canişinin vəzifə illərini əhatə edir.',
    ],
    sources:['2019-cu ilin ilkin qazıntı hesabatı · 7-ci təbəqə','2020-ci ilin radiokarbon tədqiqatı · 7-ci təbəqə'],
  },
];

export function mountArchDating(panel, locale, view) {
  const lesson = copy[locale];
  const fragment = document.getElementById('arch-dating-template').content.cloneNode(true);
  const [introduction, samples, results, references] = fragment.children;
  const [question, sampleControls, feedback] = samples.children;
  const [legend, phaseControls, figure] = results.children;
  const [canvas, caption] = figure.children;
  let showFrame;
  introduction.textContent = lesson.introduction;
  question.textContent = lesson.question;
  legend.textContent = lesson.comparison;

  function explainSample() {
    for (const [index, button] of Array.from(sampleControls.children).entries()) {
      button.setAttribute('aria-pressed',String(index === view.sample));
    }
    feedback.textContent = lesson.feedback[view.sample] ?? '';
    results.hidden = view.sample !== 0;
    if (!results.hidden) showPhase();
  }

  function showPhase() {
    for (const [index, button] of Array.from(phaseControls.children).entries()) {
      button.setAttribute('aria-pressed',String(index === view.phase));
    }
    caption.textContent = lesson.reading[view.phase];
    showFrame ??= objectSprite(canvas,new URL('./assets/arch-dating.png',import.meta.url),2);
    showFrame(view.phase);
  }

  for (const [index, button] of Array.from(sampleControls.children).entries()) {
    button.textContent = lesson.samples[index];
    button.addEventListener('click',() => {
      view.sample = index;
      explainSample();
    });
  }
  for (const [index, button] of Array.from(phaseControls.children).entries()) {
    button.textContent = lesson.phases[index];
    button.addEventListener('click',() => {
      if (view.phase === index) return;
      view.phase = index;
      showPhase();
    });
  }
  for (const [index, item] of Array.from(references.children).entries()) {
    const link = item.firstElementChild;
    link.href = archSources[index];
    link.textContent = lesson.sources[index];
  }
  explainSample();
  panel.replaceChildren(fragment);
}
