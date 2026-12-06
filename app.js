/* ==========================================================================
   نَفَس — ١٠٠ يوم حتى يطلع النهار
   Vanilla JS · no dependencies · state → render → motion
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- config */
  const KEY = 'nafas.v2';
  const OLD_KEYS = ['nafas_data_v15', 'nafas_preferences', 'nafas_pro_data', 'nafas_pro_prefs'];
  const WEB3FORMS = 'b5758428-ad23-4c5c-9f07-d4da8838141c';
  const PLAN_DAYS = 100;

  const QUOTES = [
    'لا تنسى ليه بدأت.',
    'الرغبة موجة.. بتعلى وبتنزل، وإنت واقف.',
    'كل نفس جديد انتصار صغير.',
    'اللي عدّى أول ٣ أيام، يقدر يعدّي الباقي.',
    'مش عايز سيجارة، إنت عايز تهدى.. فيه فرق.',
    'جسمك بيشكرك من غير ما يتكلم.',
    'يوم واحد صعب أحسن من سنة ندم.',
    'الفلوس اللي بتوفرها كل يوم بتتبني.',
    'إنت مش بتضحّي، إنت بتاخد حياتك.',
    'لو رجعت، هتبدأ من تاني — بس متبدأش من الصفر.',
    'الصبر مش قوة، الصبر عادة.',
    'الهوا النضيف طعمه بيفرق.'
  ];

  const TIPS = [
    'اشرب كوباية ميّة باردة أول ما تحس بالرغبة — بتمسك دقيقة كاملة من الموجة.',
    'غيّر مكانك: قوم امشي ١٠ دقايق، الموجة بتضعف وانت بتتحرك.',
    'الرغبة بتعيش ٥ لـ ١٠ دقايق. عدّيها بالعدّاد مش بالإرادة.',
    'قلل القهوة أول أسبوع — القهوة والتدخين مربوطين عند المخ.',
    'نضّف المكان: رمي الولاعة والطفاية بيقلل الإغراء ٥٠٪.',
    'خلي في جيبك لبان أو مكسرات، مش سيجارة.',
    'نام ٧ ساعات — قلة النوم بتضاعف الرغبة.',
    'قول لحد قريب إنك بطّلت، الدعم الاجتماعي بيفرق فعلاً.',
    'قلل السجائر بالتدريج: سيجارة أقل كل يومين أسهل من قطع مفاجئ.',
    'الرياضة ٢٠ دقيقة بتقلل التوتر وتفرز إندورفين بدل النيكوتين.',
    'لو عندك موعد مع صحاب مدخنين، خلّي معاك حاجة تشغل إيدك.',
    'الاستحمام بميّة دافية بيهدي الجهاز العصبي في لحظة ضعف.',
    'اكتب أسبابك في ورقة وعلّقها في مكان تشوفه كل صباح.',
    'اشرب عصير ليمون أو برتقال — فيتامين سي بيساعد على طرد النيكوتين.',
    'ابدأ يومك بحاجة إنت بتحبها، مش بأول سيجارة.',
    'الرغبة مش جوع: لو جربت تكلّم نفسك بصوت عالي، بتهدى أسرع.',
    'خد ١٠ أنفاس عميقة قبل أي قرار — بتفرق في المزاج.',
    'الفراغ أخطر من التوتر. املأ ساعة الفراغ بحاجة مخططة.',
    'قلل الأماكن اللي فيها دخان أول شهر.',
    'الميّة والرياضة بيقللوا أعراض الانسحاب زي الصداع والتوتر.',
    'لما تفكر في سيجارة، عدّ ٢٠ نفس بطيء قبل ما تتحرك.',
    'احسب فلوسك الموفرة كل أسبوع، الرقم نفسه بيحفز.',
    'استخدم بدائل النيكوتين لو الأعراض جامدة، استشر صيدلي.',
    'الانتكاسة مش فشل، هي معلومة: إيه اللي وقعك؟ اتعلم منه.'
  ];

  const CHALLENGES = [
    'امشي ١٠ دقايق النهاردة من غير موبايل.',
    'اشرب ٨ كوبايات ميّة قبل ما تنام.',
    'اكتب ٣ أسباب بتخليك تكمّل.',
    'قوم بدري ٣٠ دقيقة وابدأ يومك بهدوء.',
    'جرب وجبة فطار من غير قهوة.',
    'كلّم صاحبك وقوله إنك بطّلت.',
    'خد جلسة تنفّس واحدة قبل النوم.',
    'امسح كل الولاعات من البيت.',
    'ماتقعدش في مكان التدخين النهاردة خالص.',
    'اعمل ٢٠ سكوات كل ما تحس برغبة.',
    'اشرب عصير برتقال طبيعي.',
    'اقرا مقال واحد من المكتبة.',
    'احسب كم وفرت لحد النهاردة وقوله لنفسك بصوت عالي.',
    'غيّر روتين الصبح: اشرب ميّة قبل أي حاجة.',
    'امشي بعد الغدا ١٥ دقيقة.',
    'اكتب رسالة لنفسك بعد سنة.',
    'قلل سيجارة واحدة زيادة عن هدفك.',
    'نضّف أوضتك من أي حاجة ليها ريحة دخان.',
    'خد دش دافي لما تحس بتوتر.',
    'قول "لأ" لموقف واحد كان هيعرضك للتدخين.'
  ];

  const MILESTONES = [
    { d: 1, name: 'أول نهار', gift: 'اكتب أسبابك في ورقة وعلّقها قدامك' },
    { d: 3, name: 'عدّيت ٧٢ ساعة', gift: 'أصعب جزء عدّى — ادّي نفسك ساعة لنفسك' },
    { d: 7, name: 'أسبوع كامل', gift: 'مكافأة صغيرة من فلوسك الموفرة' },
    { d: 14, name: 'أسبوعين', gift: 'اطلع مشوار بتحبه بدل ما تقعد مكان التدخين' },
    { d: 21, name: '٢١ يوم', gift: 'العادة بتبدأ تتكوّن — اشترِ حاجة للرياضة' },
    { d: 30, name: 'شهر كامل', gift: 'احتفل: عشاء بتحبه من الفلوس اللي وفرتها', party: true },
    { d: 45, name: 'شهر ونص', gift: 'غيّر حاجة في شكل جسمك: قصة شعر أو هدوم جديدة' },
    { d: 60, name: 'شهرين', gift: 'رحلة يوم واحد أو خروجة مع حد بتحبه' },
    { d: 75, name: '٣ أرباع الطريق', gift: 'اشترِ حاجة كنت مؤجلها من زمان' },
    { d: 90, name: '٣ شهور', gift: 'قيس صحتك: تحليل بسيط واطمن' },
    { d: 100, name: 'المية يوم', gift: 'الاحتفال الكبير: حدد هدف كبير بالفلوس الموفرة', party: true }
  ];

  const ACHIEVEMENTS = [
    { id: 'first_day', name: 'أول يوم', desc: 'يوم كامل بلا دخان', pts: 10, icon: 'sun' },
    { id: 'three_days', name: '٣ أيام', desc: 'عدّيت أصعب ٧٢ ساعة', pts: 25, icon: 'flame' },
    { id: 'week_1', name: 'أسبوع', desc: '٧ أيام متواصلة', pts: 50, icon: 'leaf' },
    { id: 'two_weeks', name: 'أسبوعين', desc: '١٤ يوم', pts: 80, icon: 'star' },
    { id: 'month_1', name: 'شهر', desc: '٣٠ يوم كاملة', pts: 150, icon: 'trophy' },
    { id: 'three_months', name: '٣ شهور', desc: '٩٠ يوم', pts: 300, icon: 'shield' },
    { id: 'saver', name: 'موفّر', desc: 'وفّرت أكثر من ١٠٠٠ جنيه', pts: 75, icon: 'coin' },
    { id: 'heart', name: 'بطل القلب', desc: 'أنقذت ١٠ آلاف نبضة', pts: 100, icon: 'heart' },
    { id: 'fighter', name: 'مقاوم', desc: 'سجّلت ٥ لحظات رغبة وعدّيتها', pts: 60, icon: 'activity' },
    { id: 'perfect_week', name: 'أسبوع مثالي', desc: '٧ أيام كلها مكتملة', pts: 90, icon: 'check' },
    { id: 'challenge_5', name: 'منجز', desc: '٥ تحديات يومية', pts: 40, icon: 'target' },
    { id: 'hundred', name: 'مية يوم', desc: 'وصلت لنهاية الخطة', pts: 1000, icon: 'spark' }
  ];

  const LEVELS = [
    { d: 0, name: 'بداية' }, { d: 3, name: 'صامد' }, { d: 7, name: 'منتظم' },
    { d: 14, name: 'مقاوم' }, { d: 30, name: 'متمرّس' }, { d: 60, name: 'قوي' },
    { d: 90, name: 'حرّ' }, { d: 100, name: 'نفس جديد' }
  ];

  const RECOVERY = [
    { t: '٢٠ دقيقة', d: 'ضغط الدم ونبضات القلب بيرجعوا لطبيعتها.', h: 0.014 },
    { t: '٨ ساعات', d: 'أول أكسيد الكربون في الدم بيقل والأكسجين بيزيد.', h: 0.33 },
    { t: '٢٤ ساعة', d: 'خطر الأزمة القلبية بيقل بشكل ملحوظ.', h: 1 },
    { t: '٤٨ ساعة', d: 'حاستي الشم والتذوق بيبدأوا يرجعوا.', h: 2 },
    { t: '٧٢ ساعة', d: 'الشعب الهوائية بترتخي والتنفس بيبقى أسهل.', h: 3 },
    { t: '٢-١٢ أسبوع', d: 'الدورة الدموية بتتحسن وقدرة الرئة بتزيد.', h: 30 },
    { t: '١-٩ شهور', d: 'الكحة وضيق النفس بيقلوا ووظائف الرئة بتتحسن لحد ١٠٪.', h: 180 },
    { t: 'سنة', d: 'خطر أمراض القلب التاجية بيقل للنص.', h: 365 },
    { t: '٥ سنين', d: 'خطر الجلطة الدماغية بيقرب لمستوى غير المدخن.', h: 1825 },
    { t: '١٠ سنين', d: 'خطر سرطان الرئة بيقل للنص.', h: 3650 }
  ];

  const PLAN = [
    { t: 'استعد نفسياً وخطط', items: [
      ['حدد يوم الإقلاع', 'اختار تاريخ قريب وحوّله لبداية عهد جديد.'],
      ['اكتب أسبابك', 'صحتك، فلوسك، أهلك. اقراها كل ما تحس بضعف.'],
      ['شيل المحفزات', 'ارمي السجائر والولاعات والطفايات من البيت والعربية.']
    ] },
    { t: 'واجه الرغبة (استراتيجية 4Ds)', items: [
      ['أجّل (Delay)', 'استنى ١٠ دقايق، غالباً الرغبة هتخفت.'],
      ['اتنفّس (Deep breathing)', 'شهيق من الأنف وزفير من الفم ببطء.'],
      ['اشرب ميّة (Drink water)', 'كوباية ميّة ببطء بديل لحركة اليد والفم.'],
      ['شغّل نفسك (Do something)', 'قوم امشي أو اعمل أي حاجة تشغل عقلك.']
    ] },
    { t: 'غيّر العادات والروابط', items: [
      ['اكسر الروتين', 'لو بتدخن مع القهوة، بدّلها بشاي أخضر أو غيّر مكانك.'],
      ['اشغل فمك وإيدك', 'لبان بدون سكر، مكسرات، خضار طازة.'],
      ['ابعد عن أماكن الدخان', 'أول أسابيع على الأقل.']
    ] },
    { t: 'فرّغ طاقتك في الرياضة', items: [
      ['مشي ثم جري', 'الرياضة بتفرز إندورفين وبتقلل أعراض الانسحاب.'],
      ['٢٠ دقيقة كفاية', 'مش لازم جيم، المشي بيفرق.']
    ] },
    { t: 'اطلب دعم طبي واجتماعي', items: [
      ['قول للمقربين', 'اطلب منهم ما يعرضوش عليك سيجارة.'],
      ['استشر طبيب أو صيدلي', 'بدائل النيكوتين الآمنة بتسهّل الأعراض.']
    ] }
  ];

  const WHY = [
    { t: 'صحة فورية ومستقبلية', p: 'من أول ٢٠ دقيقة الجسم بيبدأ يتعافى. على المدى الطويل خطر الأزمات القلبية والجلطات والسرطان بيقل بنسب كبيرة مقارنة بالمدخن.' },
    { t: 'طاقة ولياقة', p: 'بدون النيكوتين والقطران الدم بيشيل أكسجين أكتر، فطاقتك وقدرتك على المجهود بتزيد، والاستشفاء العضلي بيبقى أسرع.' },
    { t: 'حواس ومظهر', p: 'الشم والتذوق بيرجعوا، ريحة الدخان بتختفي من هدومك ونفسك، والبشرة والأسنان بيرجعوا أنضف.' },
    { t: 'حرية نفسية', p: 'بتبطل تفكر "فين وامتى هدخن"، وترجع تتحكم في مزاجك ويومك بدل ما مادة كيميائية تتحكم فيك.' },
    { t: 'فلوس حقيقية', p: 'احسب اللي بترميه كل شهر وسنة. الفلوس دي بتتحول لحاجة بتنفعك بدل ما تروح مع الدخان.' }
  ];

  const ARTICLES = {
    recovery: { title: 'إيه اللي بيحصل في جسمك أول ٢٠ دقيقة', body: `
      <p>التعافي مش بيبدأ بعد أسابيع. بيبدأ <b>من أول دقيقة</b> بعد آخر سيجارة، والجسم بيمشي في جدول معروف.</p>
      <h3>أول ساعات</h3>
      <ul>
        <li><b>٢٠ دقيقة:</b> ضغط الدم ونبض القلب بيرجعوا للمستوى الطبيعي، ودرجة حرارة الأطراف بترتفع.</li>
        <li><b>٨ ساعات:</b> أول أكسيد الكربون السام في الدم بيقل للنص، والأكسجين بيوصل للخلايا تاني.</li>
        <li><b>٢٤ ساعة:</b> خطر الأزمة القلبية بيقل بشكل ملحوظ.</li>
      </ul>
      <h3>أول أسابيع</h3>
      <ul>
        <li><b>٤٨ ساعة:</b> النهايات العصبية بتبدأ تتجدد، والشم والتذوق بيرجعوا.</li>
        <li><b>٧٢ ساعة:</b> الشعب الهوائية بترتخي، والتنفس بيبقى أسهل.</li>
        <li><b>٢-١٢ أسبوع:</b> الدورة الدموية بتتحسن وقدرة الرئة بتزيد.</li>
      </ul>
      <p class="hl">الجسم بيعمل ده لوحده. إنت اللي بتديه الفرصة بس — يوم ورا يوم.</p>
      <h3>على المدى الطويل</h3>
      <p>بعد سنة خطر أمراض القلب التاجية بيقل للنص. بعد ٥ سنين خطر الجلطة الدماغية بيقرب لمستوى غير المدخن. بعد ١٠ سنين خطر سرطان الرئة بيقل للنص.</p>
    ` },
    craving: { title: 'الرغبة بتعيش ٥ دقايق وبتموت', body: `
      <p>الرغبة الجامدة بتبان كأنها هتفضل للأبد، لكنها في الحقيقة <b>موجة</b>: بتعلى في أول دقيقتين، بتوصل لقمة، وبعدها بتنزل لوحدها.</p>
      <h3>إزاي تعدّي الموجة</h3>
      <ul>
        <li><b>سمّها:</b> قول لنفسك "دي رغبة، مش حاجة لازم أعملها". التسمية بتقلل حدتها.</li>
        <li><b>عدّيها بالوقت:</b> شغّل عدّاد ١٠ دقايق. طول ما العدّاد شغال، إنت مش بتقرر — إنت بتستنى.</li>
        <li><b>اتنفّس ٤-٧-٨:</b> شهيق ٤، حبس ٧، زفير ٨. تلات دورات كفاية لتهدئة الجهاز العصبي.</li>
        <li><b>غيّر المكان:</b> قوم من مكانك. الموجة مرتبطة بالمكان اللي إنت فيه.</li>
        <li><b>اشرب ميّة:</b> حركة اليد والفم بديل جزئي لإشارة السيجارة.</li>
      </ul>
      <p class="hl">كل مرة تعدّي موجة، الموجة اللي بعدها بتبقى أضعف. ده مش كلام تحفيزي — ده تعلم عصبي.</p>
      <h3>إمتى تطلب مساعدة</h3>
      <p>لو الأعراض جامدة (توتر شديد، صداع، عدم قدرة على النوم) لأكتر من أسبوع، استشر طبيب أو صيدلي بخصوص بدائل النيكوتين. مفيش حاجة تكسره لوحدك.</p>
    ` },
    money: { title: 'الفلوس اللي كنت بتحرقها', body: `
      <p>التدخين مش بس صحة — هو مصروف شهري ثابت بيتحوّل لدخان. الحسبة بسيطة وبتوجع:</p>
      <ul>
        <li>علبة بـ ٤٠ جنيه كل يوم = <b>١٢٠٠ جنيه في الشهر</b>.</li>
        <li>= <b>١٤٤٠٠ جنيه في السنة</b>.</li>
        <li>في ١٠ سنين = <b>١٤٤ ألف جنيه</b>.</li>
      </ul>
      <p>الرقم ده مش للتخويف، هو عشان تشوف إن كل يوم بتعدّيه في التطبيق ده بيساوي فلوس حقيقية رجعتلك.</p>
      <h3>إزاي تحوّلها لمكسب</h3>
      <ul>
        <li><b>حوّل التوفير لحساب منفصل</b> كل أسبوع، وشوف الرقم بيكبر.</li>
        <li><b>حدد هدف من الأول:</b> موبايل، كورس، رحلة، أو حاجة لأهلك.</li>
        <li><b>صرف مكافأة عند كل محطة</b> من محطات الخطة — المكافأة جزء من النظام مش رفاهية.</li>
      </ul>
      <p class="hl">أول مكافأة حقيقية من فلوس الدخان هي أقوى دليل إن القرار ده كسبان.</p>
    ` },
    ahmed: { title: 'أحمد بطّل بعد ١٥ سنة', body: `
      <p>أحمد كان بيدخن علبة ونص في اليوم لمدة ١٥ سنة، وحاول يبطّل ٦ مرات وفشل. المحاولة السابعة كانت مختلفة — مش لأن إرادته بقت أقوى، لكن لأنه غيّر الطريقة.</p>
      <h3>لحظة القرار</h3>
      <p>الأطباء قالوله إن رئته بدأت تظهر عليها علامات تلف مبكر. "الخوف على عيلتي كان الدافع الأقوى"، قال كده بنفسه.</p>
      <h3>التخطيط بدل الحماس</h3>
      <p>حدد يوم، بلّغ أهله وأصحابه، وكتب قايمة طويلة بأسباب الإقلاع وعلّقها في أوضته. الحماس بيخلص في يومين، الورقة اللي على الحيطة بتفضل.</p>
      <h3>أصعب ٣ أيام</h3>
      <p>"التلات أيام الأولى كانت جحيم. كنت عصبي وبفكر في السيجارة كل ثانية." اللي نجّاه إنه كان مستعد للأيام دي، مش متفاجئ بيها.</p>
      <h3>الرياضة كمنقذ</h3>
      <p>بدأ بالمشي، بعدين الجري. "الرياضة غيّرت كل حاجة. كانت بتفرز هرمونات السعادة وتخليني أحس إني كسبت نفسي."</p>
      <h3>النتيجة</h3>
      <p>بعد ٦ شهور بقى يجري ٥ كيلومتر من غير توقف. "حسيت إني اتولدت من جديد. صحتي اتحسنت، فلوسي اتوفرت، ونفسيتي بقت أحسن بكتير."</p>
      <p class="hl">"الإقلاع مش مستحيل. الفشل في محاولة مش النهاية. ابدأ النهاردة، وماتستسلمش."</p>
    ` }
  };

  /* ------------------------------------------------------------------ utils */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const pad2 = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  const today = () => iso(new Date());
  const parseISO = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const daysBetween = (a, b) => Math.round((parseISO(b) - parseISO(a)) / 86400000);
  const nf = new Intl.NumberFormat('en-US');
  const fmt = n => nf.format(Math.round(n));
  const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  const toAr = s => String(s).replace(/\d/g, d => AR_DIGITS[+d]);

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ------------------------------------------------------------------ state */
  const DEFAULTS = {
    v: 2, name: '', pricePerPack: 40, cigsPerDay: 20, targetPerDay: 20,
    startDate: null, log: {}, cravings: [], points: 0, achievements: [],
    posts: [], celebrated: [], challengeDone: {}, challengesDone: 0,
    prefs: { theme: 'auto', font: 'cairo', notif: false, motion: false }
  };

  let S = load();

  function load() {
    let data = { ...DEFAULTS, log: {}, cravings: [], achievements: [], posts: [], celebrated: [], challengeDone: {} };
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return Object.assign(data, JSON.parse(raw), { prefs: { ...DEFAULTS.prefs, ...(JSON.parse(raw).prefs || {}) } });
      return migrate(data);
    } catch (e) { return data; }
  }

  function migrate(base) {
    // carry over progress from the previous single-file version (NFC)
    try {
      const old = JSON.parse(localStorage.getItem('nafas_data_v15') || 'null');
      const prefs = JSON.parse(localStorage.getItem('nafas_preferences') || 'null');
      if (!old) return base;
      base.name = old.name || '';
      base.pricePerPack = +old.pricePerPack || 40;
      base.cigsPerDay = +old.cigsPerDay || 20;
      base.targetPerDay = +old.currentCigsTarget || base.cigsPerDay;
      base.startDate = old.startDate || null;
      base.points = 0;
      const cal = old.calendar || {};
      Object.keys(cal).forEach(k => {
        const v = cal[k];
        if (v === 'success' || v === 'ok' || v === true) base.log[k] = { s: 'ok', t: { reduce: true, breath: true, sub: true } };
        else if (v === 'fail' || v === 'slip') base.log[k] = { s: 'slip', t: {} };
      });
      (old.emergencyLog || []).forEach(e => {
        const ts = e.ts || e.date || Date.now();
        base.cravings.push({ ts: typeof ts === 'number' ? ts : new Date(ts).getTime(), reason: e.reason || e.text || '—' });
      });
      if (prefs && typeof prefs.darkMode === 'boolean') base.prefs.theme = prefs.darkMode ? 'night' : 'sky';
      if (old.onboardingDone && !base.startDate) base.startDate = today();
    } catch (e) { /* ignore */ }
    return base;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('المتصفح رافض يحفظ البيانات'); }
  }

  /* ----------------------------------------------------------------- engine */
  const E = {
    started() { return !!S.startDate; },
    day() {
      if (!S.startDate) return 0;
      return clamp(daysBetween(S.startDate, today()) + 1, 1, 9999);
    },
    planDay() { return clamp(this.day(), 0, PLAN_DAYS); },
    logOf(d = today()) { return S.log[d] || null; },
    entries() { return Object.keys(S.log).sort(); },
    okDays() { return this.entries().filter(d => S.log[d].s === 'ok').length; },
    slipDays() { return this.entries().filter(d => S.log[d].s === 'slip').length; },
    commitment() {
      const t = this.okDays() + this.slipDays();
      return t ? Math.round(this.okDays() / t * 100) : 0;
    },
    streak() {
      let n = 0, d = new Date();
      for (let i = 0; i < 400; i++) {
        const k = iso(d);
        const e = S.log[k];
        if (e && e.s === 'ok') n++;
        else if (i === 0) { /* today may not be closed yet */ }
        else break;
        d.setDate(d.getDate() - 1);
      }
      return n;
    },
    bestStreak() {
      const keys = this.entries().filter(k => S.log[k].s === 'ok').sort();
      let best = 0, run = 0, prev = null;
      keys.forEach(k => {
        if (prev && daysBetween(prev, k) === 1) run++; else run = 1;
        prev = k; best = Math.max(best, run);
      });
      return best;
    },
    stats() {
      const d = this.day();
      const cigs = S.cigsPerDay * d;
      const perCig = S.pricePerPack / 20;
      return {
        days: d,
        money: cigs * perCig,
        cigs,
        beats: cigs * 120,
        oxygen: Math.min(94, 68 + d * 0.5),
        bp: Math.max(100, 120 - d * 0.08),
        hr: Math.max(60, 72 - d * 0.06),
        lung: Math.min(95, 60 + d * 0.3),
        cortisol: Math.max(30, 70 - d * 0.2),
        months: d / 30
      };
    },
    stage() {
      const d = this.day();
      if (d >= 75) return 4;
      if (d >= 50) return 3;
      if (d >= 25) return 2;
      if (d >= 7) return 1;
      return 0;
    },
    stageName() {
      return ['ليلة أولى', 'قبل الفجر', 'الفجر بيلمّح', 'الشمس بتطلع', 'النهار بقى'][this.stage()];
    },
    level() {
      const d = this.day();
      let i = 0;
      LEVELS.forEach((l, idx) => { if (d >= l.d) i = idx; });
      return { i, ...LEVELS[i], next: LEVELS[i + 1] || null };
    },
    nextMilestone() {
      const d = this.day();
      return MILESTONES.find(m => m.d > d) || null;
    },
    lastMilestone() {
      const d = this.day();
      return MILESTONES.filter(m => m.d <= d).pop() || null;
    }
  };

  /* ------------------------------------------------------------------ theme */
  function resolveTheme() {
    const p = (S.prefs && S.prefs.theme) || 'auto';
    if (p !== 'auto') return p;
    const h = new Date().getHours();
    return (h >= 6 && h < 18) ? 'day' : 'night';
  }

  function applyPrefs() {
    const p = S.prefs || {};
    const html = document.documentElement;
    const theme = resolveTheme();
    html.dataset.theme = theme;
    html.dataset.font = p.font || 'cairo';
    html.dataset.stage = E.started() ? String(E.stage()) : '0';
    document.body.classList.toggle('no-motion', !!p.motion);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'day' ? '#E8F0FF' : theme === 'paper' ? '#F4E9D5' : '#070B18');
    $$('#themeGrid .swatch').forEach(b => b.classList.toggle('is-on', b.dataset.themeSet === (p.theme || 'auto')));
    $$('#fontGrid .font-chip').forEach(b => b.classList.toggle('is-on', b.dataset.fontSet === (p.font || 'cairo')));
    const n = $('#setNotif'); if (n) n.setAttribute('aria-checked', String(!!p.notif));
    const m = $('#setMotion'); if (m) m.setAttribute('aria-checked', String(!!p.motion));
  }

  /* auto theme: re-check on load, focus, return and once a minute */
  function watchClockTheme() {
    const tick = () => { if (((S.prefs && S.prefs.theme) || 'auto') === 'auto') applyPrefs(); };
    setInterval(tick, 60000);
    document.addEventListener('visibilitychange', () => {
      document.documentElement.classList.toggle('anim-paused', document.hidden);
      if (!document.hidden) tick();
    });
    window.addEventListener('focus', tick);
  }

  function makeStars() {
    const box = $('#stars');
    if (!box || box.childElementCount) return;
    const n = window.innerWidth < 600 ? 18 : 32;
    let html = '';
    for (let i = 0; i < n; i++) {
      const x = (Math.random() * 100).toFixed(2), y = (Math.random() * 70).toFixed(2);
      const d = (Math.random() * 6 + 3).toFixed(1), dl = (Math.random() * 6).toFixed(1);
      const s = Math.random() > .82 ? 2.6 : 1.8;
      html += `<span class="star" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-duration:${d}s;animation-delay:-${dl}s"></span>`;
    }
    box.innerHTML = html;
  }

  /* ----------------------------------------------------------------- render */
  function renderAll() {
    applyPrefs();
    if (!renderAll.watched) { renderAll.watched = true; watchClockTheme(); }
    if (!E.started()) return;
    renderHome(); renderJourney(); renderHealth(); renderCommunity();
  }

  function countUp(el, to) {
    if (!el) return;
    const from = parseFloat(String(el.dataset.v || 0)) || 0;
    el.dataset.v = to;
    if (S.prefs.motion) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 700;
    const step = t => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function renderHome() {
    const st = E.stats(), d = E.day();
    $('#todayLabel').textContent = new Date().toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
    $('#helloName').textContent = S.name ? 'يا ' + S.name : 'يا صاحبي';
    $('#stageLine').textContent = d < 7
      ? 'أول أسبوع هو الأصعب، وإنت فيه. كل يوم بتعدّيه شمسك بتطلع شوية.'
      : d < 25 ? 'النجوم لسه بتقل والفجر بقى قريب. كمّل زي ما إنت.'
      : d < 50 ? 'الفجر بان. جسمك حاسس بالفرق قبل ما تشوفه.'
      : d < 75 ? 'الشمس طالعة. اللي كان صعب بقى عادة.'
      : 'النهار كامل. إنت بطلت تدخين، وبقيت إنسان تاني.';

    $('#daysBig').textContent = fmt(d);
    $('#orbitDay').textContent = fmt(E.planDay());
    $('#stageChip').innerHTML = `<svg><use href="#i-${E.stage() > 2 ? 'sun' : 'moon'}"/></svg> ${E.stageName()}`;
    const left = Math.max(0, PLAN_DAYS - E.planDay());
    $('#leftChip').textContent = left ? `${fmt(left)} يوم باقية` : 'خلصت الخطة';

    const pct = clamp(E.planDay() / PLAN_DAYS * 100, 0, 100);
    $('#dayBar').style.width = pct + '%';
    $('#dayMark').style.insetInlineStart = `calc(${pct}% - 1px)`;

    countUp($('#figMoney'), st.money);
    countUp($('#figCigs'), st.cigs);
    countUp($('#figBeats'), st.beats);
    $('#figOxy').innerHTML = fmt(st.oxygen) + '<em>%</em>';

    const t = today(), entry = S.log[t] || { s: null, t: {} }, tasks = entry.t || {};
    $$('#checkList .check').forEach(li => {
      const on = !!tasks[li.dataset.task];
      li.classList.toggle('done', on);
      li.setAttribute('aria-checked', String(on));
    });
    $('#taskTally').textContent = `${toAr(Object.values(tasks).filter(Boolean).length)} / ٣`;
    $('#targetSub').textContent = `هدفك النهاردة: ${fmt(S.targetPerDay || S.cigsPerDay)} سيجارة`;

    const ci = dayIndex() % CHALLENGES.length;
    $('#challengeText').textContent = CHALLENGES[ci];
    const cdone = !!S.challengeDone[t];
    $('#challengeBtn').disabled = cdone;
    $('#challengeBtn').innerHTML = `<svg><use href="#i-check"/></svg><span>${cdone ? 'اتعمل' : 'عملته'}</span>`;

    $('#quoteText').textContent = QUOTES[dayIndex() % QUOTES.length];
    $('#tipText').textContent = TIPS[dayIndex() % TIPS.length];
    $('#streakNum').textContent = fmt(E.streak());
    $('#commitLine').textContent = `التزامك: ${E.commitment()}%`;
    $('#bestLine').textContent = `أطول سلسلة: ${fmt(E.bestStreak())} يوم`;
    drawSkyline();
  }

  function dayIndex() { return E.started() ? Math.max(0, daysBetween(S.startDate, today())) : 0; }

  function drawSkyline() {
    const svg = $('#skyline');
    if (!svg) return;
    const W = 720, H = 190, pad = 10;
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const dt = new Date(); dt.setDate(dt.getDate() - i);
      const k = iso(dt);
      days.push({ k, e: S.log[k] || null });
    }
    let cum = 0;
    const total = days.reduce((a, x) => a + (x.e && x.e.s === 'ok' ? 1 : 0), 0) || 1;
    const pts = days.map((x, i) => {
      if (x.e && x.e.s === 'ok') cum++;
      return {
        px: pad + (i / (days.length - 1)) * (W - pad * 2),
        py: H - 26 - (cum / total) * (H - 62),
        slip: !!(x.e && x.e.s === 'slip'),
        ok: !!(x.e && x.e.s === 'ok')
      };
    });
    let dLine = '';
    pts.forEach((p, i) => { dLine += (i ? ' L' : 'M') + p.px.toFixed(1) + ' ' + p.py.toFixed(1); });
    const area = dLine + ` L${pts[pts.length - 1].px.toFixed(1)} ${H - 14} L${pts[0].px.toFixed(1)} ${H - 14} Z`;
    let dots = '';
    pts.forEach(p => {
      if (p.slip) dots += `<circle cx="${p.px.toFixed(1)}" cy="${H - 20}" r="4" fill="#FF6B5B" opacity=".9"/>`;
      else if (p.ok) dots += `<circle cx="${p.px.toFixed(1)}" cy="${p.py.toFixed(1)}" r="2.6" fill="#FFC46B"/>`;
    });
    svg.innerHTML = `<defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFC46B" stop-opacity=".38"/><stop offset="100%" stop-color="#FFC46B" stop-opacity="0"/></linearGradient>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#7FB2FF"/><stop offset="100%" stop-color="#FFC46B"/></linearGradient>
      </defs>
      <line x1="0" y1="${H - 20}" x2="${W}" y2="${H - 20}" stroke="rgba(255,255,255,.12)" stroke-width="1"/>
      <path d="${area}" fill="url(#skyGrad)"/>
      <path d="${dLine}" fill="none" stroke="url(#lineGrad)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${dots}`;
  }

  function renderJourney() {
    const d = E.day();
    const rail = $('#rail100');
    if (rail && !rail.childElementCount) {
      rail.innerHTML = MILESTONES.map(m => {
        const state = d >= m.d ? 'done' : (E.nextMilestone() && E.nextMilestone().d === m.d ? 'now' : 'locked');
        return `<article class="mile ${state}">
          <span class="mile-day">${fmt(m.d)}</span>
          <span class="mile-name">${m.name}</span>
          <span class="mile-gift">${m.gift}</span>
          <span class="mile-state"><svg><use href="#i-${state === 'done' ? 'check' : state === 'now' ? 'sun' : 'clock'}"/></svg>${state === 'done' ? 'وصلتها' : state === 'now' ? 'المحطة الجاية' : 'لسه'}</span>
        </article>`;
      }).join('');
    }
    $('#commitPct').textContent = E.commitment() + '%';
    $('#commitBar').style.width = E.commitment() + '%';
    $('#qStreak').textContent = fmt(E.streak());
    $('#qBest').textContent = fmt(E.bestStreak());
    $('#qSlips').textContent = fmt(E.slipDays());
    $('#qPoints').textContent = fmt(S.points);

    const nm = E.nextMilestone();
    $('#nextGiftDay').textContent = nm ? `يوم ${fmt(nm.d)}` : 'خلصت';
    $('#nextGiftTitle').textContent = nm ? nm.name : 'وصلت لنهاية الخطة';
    $('#nextGiftDesc').textContent = nm ? nm.gift : 'مبروك، إنت حرّ.';
    $('#giftMoney').textContent = nm
      ? `هتكون وفرت ${fmt(S.cigsPerDay * (S.pricePerPack / 20) * nm.d)} جنيه لحد المحطة دي`
      : `وفّرت ${fmt(E.stats().money)} جنيه`;

    renderCalendar(); renderAchievements(); renderCravings();
  }

  let calOffset = 0;
  function renderCalendar() {
    const grid = $('#calGrid');
    if (!grid) return;
    const base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + calOffset);
    const y = base.getFullYear(), m = base.getMonth();
    $('#calTitle').textContent = base.toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' });
    const startDow = new Date(y, m, 1).getDay();
    const dim = new Date(y, m + 1, 0).getDate();
    let html = '';
    for (let i = 0; i < startDow; i++) html += '<span class="cell blank"></span>';
    for (let day = 1; day <= dim; day++) {
      const k = `${y}-${pad2(m + 1)}-${pad2(day)}`, e = S.log[k];
      const cls = e ? (e.s === 'ok' ? 'ok' : 'bad') : (k > today() ? 'future' : '');
      html += `<span class="cell ${cls}${k === today() ? ' today' : ''}">${day}</span>`;
    }
    grid.innerHTML = html;
  }

  function renderAchievements() {
    const grid = $('#achGrid');
    if (!grid) return;
    const have = new Set(S.achievements || []);
    grid.innerHTML = ACHIEVEMENTS.map(a => `<article class="ach ${have.has(a.id) ? 'on' : ''}">
        <span class="ach-ico"><svg><use href="#i-${a.icon}"/></svg></span><b>${a.name}</b><small>${a.desc}</small></article>`).join('');
    $('#achCount').textContent = `${have.size} / ${ACHIEVEMENTS.length}`;
  }

  function renderCravings() {
    const list = $('#craveList');
    if (!list) return;
    const items = (S.cravings || []).slice(-30).reverse();
    $('#craveCount').textContent = fmt((S.cravings || []).length);
    if (!items.length) { list.innerHTML = '<li class="empty">مفيش رغبات مسجلة. لما تضغط زر الطوارئ هنحفظ السبب هنا.</li>'; return; }
    list.innerHTML = items.map(c => {
      const dt = new Date(c.ts).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });
      return `<li class="crave"><span class="ci"><svg><use href="#i-alert"/></svg></span><div><b>${esc(c.reason || 'بدون سبب مكتوب')}</b><small>${dt}</small></div></li>`;
    }).join('');
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  function renderHealth() {
    const st = E.stats();
    const vit = [
      { k: 'الأكسجين في الدم', v: st.oxygen.toFixed(0) + '%', p: clamp((st.oxygen - 60) / 40 * 100, 0, 100), i: 'drop', s: 'بيتحسن كل يوم' },
      { k: 'ضغط الدم', v: st.bp.toFixed(0), p: clamp((140 - st.bp) / 40 * 100, 0, 100), i: 'activity', s: 'المستوى المثالي ١٢٠' },
      { k: 'نبضات القلب', v: st.hr.toFixed(0), p: clamp((90 - st.hr) / 30 * 100, 0, 100), i: 'heart', s: 'كل ما قل، القلب ارتاح' },
      { k: 'سعة الرئة', v: st.lung.toFixed(0) + '%', p: clamp((st.lung - 55) / 45 * 100, 0, 100), i: 'lungs', s: 'بترجع بالتدريج' },
      { k: 'هرمون التوتر', v: st.cortisol.toFixed(0), p: clamp((80 - st.cortisol) / 50 * 100, 0, 100), i: 'spark', s: 'بيقل مع الهدوء' }
    ];
    $('#vitals').innerHTML = vit.map(v => `<article class="vital">
        <span class="vital-ico"><svg><use href="#i-${v.i}"/></svg></span>
        <div class="vital-body">
          <div class="vital-top"><b>${v.k}</b><span>${v.v}</span></div>
          <div class="vital-bar"><span style="width:${v.p.toFixed(1)}%"></span></div>
          <small>${v.s}</small>
        </div></article>`).join('');

    const hours = E.day() * 24;
    $('#recoveryNow').textContent = hours < 24 ? `ساعة ${fmt(hours)}` : `يوم ${fmt(E.day())}`;
    $('#recovery').innerHTML = RECOVERY.map(r => `<li class="${hours >= r.h ? 'hit' : ''}">
        <span class="rv-dot"><svg><use href="#i-${hours >= r.h ? 'check' : 'clock'}"/></svg></span>
        <span class="rv-body"><b>${r.t}</b><span>${r.d}</span></span></li>`).join('');
  }

  function renderCommunity() {
    const list = $('#postList');
    if (!list) return;
    const posts = (S.posts || []).slice().reverse();
    $('#postCount').textContent = fmt(posts.length);
    if (!posts.length) { list.innerHTML = '<li class="empty">لسه مفيش تجربة اتبعتت من الجهاز ده.</li>'; return; }
    list.innerHTML = posts.map(p => {
      const dt = new Date(p.ts).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });
      return `<li class="post"><b>${esc(p.name)}</b><p>${esc(p.text)}</p><small>${dt}</small></li>`;
    }).join('');
  }

  function buildStatic() {
    const plan = $('#planList');
    if (plan) plan.innerHTML = PLAN.map((s, i) => `<li class="step"><header><span class="n">${toAr(i + 1)}</span><h3>${s.t}</h3></header>
        <ul>${s.items.map(it => `<li><b>${it[0]}:</b> ${it[1]}</li>`).join('')}</ul></li>`).join('');
    const why = $('#whyList');
    if (why) why.innerHTML = WHY.map((w, i) => `<li><h3><span class="bn">${toAr(i + 1)}</span>${w.t}</h3><p>${w.p}</p></li>`).join('');
  }

  /* --------------------------------------------------------------- routing */
  const SCENES = ['home', 'journey', 'health', 'library', 'community'];
  function go(scene) {
    if (!SCENES.includes(scene)) scene = 'home';
    SCENES.forEach(s => { const el = $('#scene-' + s); if (el) el.hidden = s !== scene; });
    $$('.rail-link').forEach(b => b.classList.toggle('is-on', b.dataset.goto === scene));
    $$('.dock-btn').forEach(b => b.classList.toggle('is-on', b.dataset.goto === scene));
    $$('.rail-link').forEach(b => b.dataset.goto === scene ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
    if (location.hash.slice(1) !== scene) history.replaceState(null, '', '#' + scene);
    window.scrollTo({ top: 0, behavior: S.prefs.motion ? 'auto' : 'smooth' });
    revealScan();
  }

  /* ---------------------------------------------------------------- sheets */
  let lastFocus = null;
  function openSheet(id) {
    const el = document.getElementById(id);
    if (!el) return;
    lastFocus = document.activeElement;
    el.hidden = false;
    const f = el.querySelector('button, input, textarea');
    if (f) setTimeout(() => f.focus({ preventScroll: true }), 60);
  }
  function closeSheet(el) {
    if (!el) return;
    el.hidden = true;
    if (lastFocus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
    if (el.id === 'shBreath') stopBreath();
    if (el.id === 'shTimer') stopTimer(true);
    if (el.id === 'shEmergency') stopEmBreath();
  }
  function closeAllSheets() { $$('.sheet').forEach(s => { if (!s.hidden) closeSheet(s); }); }

  /* ------------------------------------------------------------- onboarding */
  const onb = { step: 0, edit: false, data: {} };
  const ONB_STEPS = [
    { k: 'name', q: 'اسمك إيه؟', hint: 'هنستخدمه في الترحيب بس', type: 'text', ph: 'اكتب اسمك' },
    { k: 'pricePerPack', q: 'سعر علبة السجاير كام؟', hint: 'بالجنيه المصري', type: 'number', ph: 'مثال: 40' },
    { k: 'cigsPerDay', q: 'بتدخن كام سيجارة في اليوم؟', hint: 'هنحسب عليها توفيرك وتعافيك', type: 'number', ph: 'مثال: 20' },
    { k: 'startDate', q: 'إمتى بدأت / هتبدأ؟', hint: 'لو لسه هتبدأ اختار النهاردة', type: 'date' }
  ];
  function openOnboard(edit) {
    onb.edit = !!edit; onb.step = 0;
    onb.data = edit ? { name: S.name, pricePerPack: S.pricePerPack, cigsPerDay: S.cigsPerDay, startDate: S.startDate || today() } : { startDate: today() };
    paintOnb();
    openSheet('shOnboard');
  }
  function paintOnb() {
    const st = ONB_STEPS[onb.step];
    const val = onb.data[st.k] != null ? onb.data[st.k] : '';
    $('#onbStage').innerHTML = `<p class="onb-q">${st.q}</p>
      <input class="onb-in" id="onbInput" type="${st.type}" placeholder="${st.ph || ''}" value="${val}" ${st.type === 'number' ? 'inputmode="numeric" min="1"' : ''}>
      <p class="onb-hint">${st.hint}</p>`;
    $('#onbBar').style.width = ((onb.step + 1) / ONB_STEPS.length * 100) + '%';
    $('#onbStep').textContent = `${toAr(onb.step + 1)} من ${toAr(ONB_STEPS.length)}`;
    $('#onbNext').querySelector('span').textContent = onb.step === ONB_STEPS.length - 1 ? (onb.edit ? 'احفظ' : 'ابدأ رحلتي') : 'يلا';
    const inp = $('#onbInput');
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); onbNext(); } });
    setTimeout(() => inp.focus({ preventScroll: true }), 80);
  }
  function onbNext() {
    const st = ONB_STEPS[onb.step], inp = $('#onbInput');
    let v = (inp.value || '').trim();
    if (st.type === 'number') { v = Number(v.replace(/[^\d.]/g, '')); if (!v || v <= 0) { inp.focus(); toast('اكتب رقم صحيح'); return; } }
    if (st.type === 'text' && !v) { inp.focus(); toast('اكتب اسمك'); return; }
    if (st.type === 'date' && !v) v = today();
    onb.data[st.k] = v;
    if (onb.step < ONB_STEPS.length - 1) { onb.step++; paintOnb(); return; }
    finishOnboard();
  }
  function finishOnboard() {
    S.name = onb.data.name || S.name || '';
    S.pricePerPack = +onb.data.pricePerPack || 40;
    S.cigsPerDay = +onb.data.cigsPerDay || 20;
    S.targetPerDay = S.targetPerDay || S.cigsPerDay;
    S.startDate = onb.data.startDate || today();
    save();
    closeSheet($('#shOnboard'));
    renderAll();
    if (!onb.edit) {
      toast('رحلتك بدأت. شمسك طلعت أول شعاع.');
      go('home');
      setTimeout(checkCelebrations, 900);
    } else toast('المعلومات اتحدثت');
  }

  /* ------------------------------------------------------------------ tasks */
  function toggleTask(key) {
    const t = today();
    if (!S.log[t]) S.log[t] = { s: null, t: {} };
    const e = S.log[t];
    e.t = e.t || {};
    e.t[key] = !e.t[key];
    if (e.t[key]) S.points += 5;
    if (e.t.reduceCigarettes && e.t.breathingSession && e.t.substituteHabit && e.s !== 'ok') e.s = 'ok';
    save(); renderHome(); renderJourney(); checkAchievements();
  }

  function closeDay() {
    const t = today();
    const e = S.log[t] || { t: {} };
    if (!(e.t && e.t.reduceCigarettes && e.t.breathingSession && e.t.substituteHabit)) {
      toast('كمّل التلات مهام الأول'); return;
    }
    if (e.s === 'ok') { toast('اليوم ده محسوب خلاص'); return; }
    e.s = 'ok'; S.log[t] = e; S.points += 20;
    S.targetPerDay = Math.max(1, (S.targetPerDay || S.cigsPerDay) - 1);
    save(); renderAll(); checkAchievements(); checkCelebrations();
    toast('يوم كامل لصالحك. هدف بكرة أقل سيجارة.');
  }

  function challengeDone() {
    const t = today();
    if (S.challengeDone[t]) return;
    S.challengeDone[t] = true; S.points += 10; S.challengesDone = (S.challengesDone || 0) + 1;
    save(); renderHome(); checkAchievements();
    toast('+١٠ نقطة. تحدي النهاردة اتعمل.');
  }

  /* ------------------------------------------------------------ achievements */
  function checkAchievements() {
    const st = E.stats(), d = E.day();
    const have = new Set(S.achievements || []);
    const add = id => { if (!have.has(id)) { have.add(id); S.achievements = Array.from(have); const a = ACHIEVEMENTS.find(x => x.id === id); S.points += a.pts; toast('إنجاز جديد: ' + a.name + ' +' + a.pts + ' نقطة'); } };
    if (E.okDays() >= 1 || d >= 1) add('first_day');
    if (d >= 3) add('three_days');
    if (d >= 7) add('week_1');
    if (d >= 14) add('two_weeks');
    if (d >= 30) add('month_1');
    if (d >= 90) add('three_months');
    if (st.money >= 1000) add('saver');
    if (st.beats >= 10000) add('heart');
    if ((S.cravings || []).length >= 5) add('fighter');
    if (E.bestStreak() >= 7) add('perfect_week');
    if ((S.challengesDone || 0) >= 5) add('challenge_5');
    if (d >= 100) add('hundred');
    save();
  }

  /* ------------------------------------------------------------ celebrations */
  function checkCelebrations() {
    const d = E.day();
    const hit = MILESTONES.filter(m => m.party && d >= m.d && !(S.celebrated || []).includes(String(m.d)));
    if (!hit.length) return;
    const m = hit[0];
    S.celebrated = (S.celebrated || []).concat(String(m.d));
    S.points += 100; save();
    $('#partyKicker').textContent = m.d === 100 ? 'نهاية الخطة' : 'شهر كامل';
    $('#partyTitle').textContent = m.d === 100 ? 'مية يوم.. وطلع النهار' : 'شهر كامل عدّى';
    $('#partyText').textContent = m.d === 100
      ? 'وصلت لآخر محطة في الخطة. جسمك اتعافى، فلوسك اتوفرت، وإنت بقيت شخص تاني. احتفل بجد — إنت عملتها.'
      : 'تلاتين يوم كاملة من غير سيجارة. ده مش حظ، ده التزام. خد مكافأتك واستمر.';
    $('#partyGift').textContent = m.gift;
    openSheet('shParty');
    confetti();
    renderAll();
  }

  function confetti() {
    const cv = $('#confetti');
    if (!cv || S.prefs.motion) return;
    const ctx = cv.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = cv.clientWidth, H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
    const colors = ['#FFC46B', '#FF8F7A', '#7FB2FF', '#8FE3A8', '#FFFFFF'];
    const parts = Array.from({ length: 90 }, () => ({
      x: W / 2 + (Math.random() - .5) * 60, y: H * .28,
      vx: (Math.random() - .5) * 7, vy: Math.random() * -7 - 2,
      s: Math.random() * 5 + 3, c: colors[(Math.random() * colors.length) | 0],
      r: Math.random() * Math.PI, vr: (Math.random() - .5) * .25, life: 1
    }));
    let raf, t0 = performance.now();
    const frame = t => {
      const dt = Math.min(32, t - t0); t0 = t;
      ctx.clearRect(0, 0, W, H);
      parts.forEach(p => {
        p.vy += .16; p.x += p.vx * dt / 16; p.y += p.vy * dt / 16; p.r += p.vr; p.life -= .006;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
      });
      if (parts.some(p => p.life > 0 && p.y < H + 40)) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    setTimeout(() => cancelAnimationFrame(raf), 5200);
  }

  /* --------------------------------------------------------------- emergency */
  let emTimer = null;
  function openEmergency() {
    $('#emQuote').textContent = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    $('#emReason').value = '';
    openSheet('shEmergency');
    startEmBreath();
  }
  function startEmBreath() {
    stopEmBreath();
    const orb = $('#emOrb'), ph = $('#emPhase'), cnt = $('#emCount');
    const seq = [['in', 'شهيق', 4], ['hold', 'احبس', 7], ['out', 'زفير', 8]];
    let i = 0, n = 0;
    const tick = () => {
      const [cls, label, secs] = seq[i];
      orb.className = 'em-orb ' + cls; ph.textContent = label; n = secs; cnt.textContent = toAr(n);
      const iv = setInterval(() => {
        n--; cnt.textContent = toAr(Math.max(0, n));
        if (n <= 0) { clearInterval(iv); i = (i + 1) % seq.length; if (i === 0) { if (++cycles >= 2) { stopEmBreath(); ph.textContent = 'تم'; cnt.textContent = '✓'; return; } } tick(); }
      }, 1000);
      emTimer = iv;
    };
    let cycles = 0;
    tick();
  }
  function stopEmBreath() { if (emTimer) clearInterval(emTimer); emTimer = null; }
  function saveCraving() {
    const reason = ($('#emReason').value || '').trim();
    S.cravings.push({ ts: Date.now(), reason: reason || '' });
    S.points += 15;
    save(); stopEmBreath(); closeSheet($('#shEmergency'));
    renderJourney(); checkAchievements();
    toast('عدّيتها. اتسجلت في سجل الرغبات.');
  }

  /* ----------------------------------------------------------------- breathing */
  const TECHS = {
    '478': { name: '٤-٧-٨', seq: [['in', 'شهيق', 4], ['hold', 'احبس', 7], ['out', 'زفير', 8]], cycles: 4, desc: 'شهيق ٤ · حبس ٧ · زفير ٨ — الأقوى وقت الرغبة.' },
    box: { name: 'المربع', seq: [['in', 'شهيق', 4], ['hold', 'احبس', 4], ['out', 'زفير', 4], ['hold', 'احبس', 4]], cycles: 5, desc: '٤-٤-٤-٤ — بيرجّع تركيزك ويهدي نبضك.' },
    coherent: { name: 'المتناغم', seq: [['in', 'شهيق', 5], ['out', 'زفير', 5]], cycles: 6, desc: 'شهيق ٥ وزفير ٥ — أسهل تقنية للمبتدئين وقبل النوم.' }
  };
  let breath = { tech: '478', running: false, iv: null, cycle: 0, phase: 0, left: 0, total: 0 };
  function setTech(k) {
    breath.tech = k; stopBreath();
    $$('#techTabs .tech').forEach(b => b.classList.toggle('is-on', b.dataset.tech === k));
    const T = TECHS[k];
    $('#techDesc').textContent = T.desc;
    $('#cycleGoal').textContent = toAr(T.cycles);
    $('#cycleNum').textContent = '٠';
    const secs = T.seq.reduce((a, s) => a + s[2], 0) * T.cycles;
    $('#breathClock').textContent = `${Math.floor(secs / 60)}:${pad2(secs % 60)}`;
    const orb = $('#breathOrb'); orb.className = 'breath-orb'; $('#breathPhase').textContent = 'جاهز'; $('#breathCount').textContent = '—';
  }
  function startBreath() {
    const T = TECHS[breath.tech];
    if (breath.running) { stopBreath(); return; }
    breath.running = true; breath.cycle = 0; breath.phase = 0;
    const total = T.seq.reduce((a, s) => a + s[2], 0) * T.cycles;
    breath.total = total; breath.left = total;
    $('#breathGo').querySelector('span').textContent = 'إيقاف';
    breath.iv = setInterval(() => {
      breath.left--;
      $('#breathClock').textContent = `${Math.floor(Math.max(0, breath.left) / 60)}:${pad2(Math.max(0, breath.left) % 60)}`;
      if (breath.left <= 0) { stopBreath(); toast('خلصت الجلسة. جسمك اهدى.'); S.points += 15; save(); checkAchievements(); }
    }, 1000);
    runPhase();
  }
  function runPhase() {
    if (!breath.running) return;
    const T = TECHS[breath.tech], [cls, label, secs] = T.seq[breath.phase];
    const orb = $('#breathOrb');
    orb.className = 'breath-orb ' + cls;
    $('#breathPhase').textContent = label;
    let n = secs;
    $('#breathCount').textContent = toAr(n);
    breath.phaseTimer = setInterval(() => {
      n--; $('#breathCount').textContent = toAr(Math.max(0, n));
      if (n <= 0) {
        clearInterval(breath.phaseTimer);
        breath.phase++;
        if (breath.phase >= T.seq.length) {
          breath.phase = 0; breath.cycle++;
          $('#cycleNum').textContent = toAr(breath.cycle);
          if (breath.cycle >= T.cycles) { stopBreath(); toast('خلصت ' + toAr(T.cycles) + ' دورات. تمام.'); S.points += 15; save(); checkAchievements(); return; }
        }
        runPhase();
      }
    }, 1000);
  }
  function stopBreath() {
    breath.running = false;
    clearInterval(breath.iv); clearInterval(breath.phaseTimer);
    breath.iv = breath.phaseTimer = null;
    const go = $('#breathGo'); if (go) go.querySelector('span').textContent = 'ابدأ';
  }

  /* -------------------------------------------------------------------- timer */
  const timer = { total: 600, left: 600, iv: null, running: false };
  function buildSpiral() {
    const path = $('#spiralPath');
    if (!path) return;
    const cx = 150, cy = 150, turns = 4.2, r0 = 26, r1 = 138, steps = 340;
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, a = t * turns * Math.PI * 2 - Math.PI / 2, r = r0 + (r1 - r0) * t;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      d += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    path.setAttribute('d', d);
    const len = path.getTotalLength ? path.getTotalLength() : 1200;
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = 0;
    path.dataset.len = len;
  }
  function paintTimer() {
    const mm = Math.floor(timer.left / 60), ss = timer.left % 60;
    $('#timerDigits').textContent = `${mm}:${pad2(ss)}`;
    const path = $('#spiralPath');
    if (path && path.dataset.len) {
      const len = +path.dataset.len;
      const k = timer.total ? timer.left / timer.total : 0;
      path.style.strokeDashoffset = (len * (1 - k)).toFixed(1);
    }
  }
  function startTimer() {
    if (timer.running) { stopTimer(false); return; }
    if (timer.left <= 0) timer.left = timer.total;
    timer.running = true;
    $('#timerGo').querySelector('span').textContent = 'إيقاف مؤقت';
    $('#shTimer .timer-card').classList.add('running');
    timer.iv = setInterval(() => {
      timer.left--;
      paintTimer();
      if (timer.left <= 0) { finishTimer(); }
    }, 1000);
  }
  function stopTimer(reset) {
    timer.running = false;
    clearInterval(timer.iv); timer.iv = null;
    const card = $('#shTimer .timer-card');
    if (card) card.classList.remove('running');
    const go = $('#timerGo');
    if (go) go.querySelector('span').textContent = timer.left === timer.total ? 'ابدأ العدّ' : 'كمّل';
    if (reset) { timer.left = timer.total; paintTimer(); }
  }
  function finishTimer() {
    stopTimer(false);
    const card = $('#shTimer .timer-card');
    if (card) { card.classList.add('ringing'); setTimeout(() => card.classList.remove('ringing'), 4000); }
    timer.left = timer.total; paintTimer();
    S.points += 25; save(); checkAchievements();
    toast('خلص العدّاد. عدّيت الموجة.');
    if (navigator.vibrate) { try { navigator.vibrate([120, 60, 120]); } catch (e) {} }
  }
  function setPreset(min) {
    $$('#timerPresets .tech').forEach(b => b.classList.toggle('is-on', +b.dataset.min === min));
    timer.total = min * 60; timer.left = timer.total; stopTimer(false); paintTimer();
    $('#timerHint').textContent = `دقايق تركيز`;
  }

  /* ------------------------------------------------------------------ settings */
  function setTheme(t) { S.prefs.theme = t; save(); applyPrefs(); }
  function setFont(f) {
    S.prefs.font = f; save(); applyPrefs();
    if (f === 'almarai') { document.fonts && document.fonts.load('700 16px Almarai'); }
  }
  function togglePref(k) {
    if (k === 'notif') {
      if (!S.prefs.notif && 'Notification' in window) {
        Notification.requestPermission().then(p => {
          S.prefs.notif = p === 'granted'; save(); applyPrefs();
          if (S.prefs.notif) { try { new Notification('نَفَس', { body: 'تمام، هنفكّرك برحلتك كل يوم.' }); } catch (e) {} }
          else toast('المتصفح رفض الإشعارات');
        });
        return;
      }
      S.prefs.notif = !S.prefs.notif;
    } else { S.prefs[k] = !S.prefs[k]; }
    save(); applyPrefs();
  }
  function exportReport() {
    const st = E.stats(), d = E.day();
    const txt = [
      'تقرير نَفَس',
      '====================',
      `الاسم: ${S.name || '—'}`,
      `التاريخ: ${new Date().toLocaleDateString('ar-EG')}`,
      `اليوم: ${d} من 100`,
      '',
      `أيام بلا دخان: ${d}`,
      `أيام مكتملة: ${E.okDays()}`,
      `أيام تعثّر: ${E.slipDays()}`,
      `نسبة الالتزام: ${E.commitment()}%`,
      `أطول سلسلة: ${E.bestStreak()} يوم`,
      `المال الموفر: ${fmt(st.money)} جنيه`,
      `سجائر تجنبتها: ${fmt(st.cigs)}`,
      `نبضات أنقذتها: ${fmt(st.beats)}`,
      `الأكسجين: ${st.oxygen.toFixed(0)}%`,
      `النقاط: ${S.points}`,
      `الإنجازات: ${(S.achievements || []).length} / ${ACHIEVEMENTS.length}`,
      '',
      'أسباب الرغبات المسجلة:',
      ...(S.cravings || []).slice(-10).map(c => `- ${new Date(c.ts).toLocaleDateString('ar-EG')}: ${c.reason || '—'}`)
    ].join('\n');
    download('nafas-report.txt', txt, 'text/plain;charset=utf-8');
    download('nafas-backup.json', JSON.stringify(S, null, 2), 'application/json');
    toast('التقرير والنسخة الاحتياطية اتنزلوا');
  }
  function download(name, content, type) {
    const blob = new Blob([content], { type });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800);
  }
  function restart() {
    if (!confirm('متأكد؟ كل بياناتك هتتمسح من الجهاز.')) return;
    try { localStorage.removeItem(KEY); } catch (e) {}
    S = load(); S.startDate = null; save();
    closeAllSheets(); renderAll(); openOnboard(false);
  }

  /* ----------------------------------------------------------------- community */
  function submitCommunity(e) {
    e.preventDefault();
    const name = ($('#commName').value || '').trim();
    const text = ($('#commText').value || '').trim();
    if (!name || text.length < 10) { toast('اكتب اسمك وتجربة أطول شوية'); return; }
    const btn = $('#commSend');
    btn.disabled = true; btn.querySelector('span').textContent = 'بيبعت...';
    S.posts.push({ name, text, ts: Date.now() }); save(); renderCommunity();
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS,
        subject: 'تجربة جديدة - موقع نَفَس',
        from_name: 'نَفَس',
        message: `الاسم: ${name}\n\nالتجربة:\n${text}\n\nالتاريخ: ${new Date().toLocaleString('ar-EG')}`
      })
    }).catch(() => {}).finally(() => {
      btn.disabled = false; btn.querySelector('span').textContent = 'ابعت التجربة';
      $('#commText').value = ''; $('#commCount').textContent = '٠ / ٦٠٠';
      S.points += 20; save(); checkAchievements();
      toast('وصلتنا تجربتك، شكراً.');
    });
  }

  /* ------------------------------------------------------------------- library */
  function openArticle(key) {
    const a = ARTICLES[key];
    if (!a) return;
    $('#readTitle').textContent = a.title;
    $('#readBody').innerHTML = a.body;
    openSheet('shRead');
  }
  function setLib(k) {
    ['articles', 'plan', 'stories', 'why'].forEach(x => { const el = $('#lib' + x[0].toUpperCase() + x.slice(1)); if (el) el.hidden = x !== k; });
    $$('.tabs .tab').forEach(b => {
      const on = b.dataset.lib === k;
      b.classList.toggle('is-on', on); b.setAttribute('aria-selected', String(on));
    });
  }

  /* -------------------------------------------------------------------- motion */
  let io = null;
  function revealScan() {
    if (!io) {
      io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { threshold: .08, rootMargin: '0px 0px -40px 0px' });
    }
    $$('.panel, .hero, .figures, .quote, .read-card, .step, .vital, .mile, .scene-head').forEach(el => {
      if (!el.classList.contains('reveal')) { el.classList.add('reveal'); io.observe(el); }
    });
  }

  /* ---------------------------------------------------------------------- init */
  function init() {
    buildStatic(); makeStars(); buildSpiral(); paintTimer();
    renderAll(); revealScan();
    const hash = location.hash.slice(1);
    go(SCENES.includes(hash) ? hash : 'home');
    if (!E.started()) openOnboard(false);

    document.addEventListener('click', e => {
      const t = e.target.closest('[data-goto],[data-action],[data-close],[data-theme-set],[data-font-set],[data-tech],[data-lib],[data-article],[data-cal],[data-min]');
      if (!t) {
        const sheet = e.target.closest('.sheet');
        if (sheet && e.target === sheet) closeSheet(sheet);
        return;
      }
      if (t.dataset.close !== undefined) { closeSheet(t.closest('.sheet')); return; }
      if (t.dataset.goto) { go(t.dataset.goto); return; }
      if (t.dataset.themeSet) { setTheme(t.dataset.themeSet); return; }
      if (t.dataset.fontSet) { setFont(t.dataset.fontSet); return; }
      if (t.dataset.tech) { setTech(t.dataset.tech); return; }
      if (t.dataset.min) { setPreset(+t.dataset.min); return; }
      if (t.dataset.lib) { setLib(t.dataset.lib); return; }
      if (t.dataset.article) { openArticle(t.dataset.article); return; }
      if (t.dataset.cal) { calOffset += +t.dataset.cal; renderCalendar(); return; }
      switch (t.dataset.action) {
        case 'emergency': openEmergency(); break;
        case 'breath': setTech(breath.tech); openSheet('shBreath'); break;
        case 'timer': openSheet('shTimer'); break;
        case 'settings': openSheet('shSettings'); break;
        case 'theme': {
          const order = ['auto', 'day', 'night', 'sky', 'paper'];
          const i = order.indexOf(S.prefs.theme || 'auto');
          setTheme(order[(i + 1) % order.length]);
          toast('المظهر: ' + ({ auto: 'تلقائي', sky: 'سماء', night: 'ليل', day: 'نهار', paper: 'ورق' })[S.prefs.theme]);
          break;
        }
        case 'quote-next': {
          const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
          $('#quoteText').textContent = q; break;
        }
        case 'close-day': closeDay(); break;
        case 'challenge-done': challengeDone(); break;
        case 'export': exportReport(); break;
        case 'edit': closeSheet($('#shSettings')); openOnboard(true); break;
        case 'restart': restart(); break;
      }
    });

    $('#checkList').addEventListener('click', e => {
      const li = e.target.closest('.check'); if (li) toggleTask(li.dataset.task);
    });
    $('#checkList').addEventListener('keydown', e => {
      const li = e.target.closest('.check');
      if (li && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleTask(li.dataset.task); }
    });
    $('#onbNext').addEventListener('click', onbNext);
    $('#emSave').addEventListener('click', saveCraving);
    $('#emSkip').addEventListener('click', () => { stopEmBreath(); closeSheet($('#shEmergency')); });
    $('#breathGo').addEventListener('click', startBreath);
    $('#breathReset').addEventListener('click', () => { stopBreath(); setTech(breath.tech); });
    $('#timerGo').addEventListener('click', startTimer);
    $('#timerStop').addEventListener('click', () => { stopTimer(true); });
    $('#setNotif').addEventListener('click', () => togglePref('notif'));
    $('#setMotion').addEventListener('click', () => togglePref('motion'));
    $('#commForm').addEventListener('submit', submitCommunity);
    $('#commText').addEventListener('input', e => { $('#commCount').textContent = `${toAr(e.target.value.length)} / ٦٠٠`; });
    $('#partyClose').addEventListener('click', () => closeSheet($('#shParty')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAllSheets(); });
    window.addEventListener('hashchange', () => go(location.hash.slice(1) || 'home'));
    window.addEventListener('resize', () => { if (window.innerWidth > 900) revealScan(); });
    setTimeout(() => { if (E.started()) { checkAchievements(); checkCelebrations(); } }, 1200);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && E.started()) renderAll(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
