# أعلى أو أقل

لعبة عربية ثابتة من 257 عنصرًا و3819 مقارنة مختلفة في المستوى العادي. لا تحتاج مفتاحًا أو خادم تطبيقات. جميع موارد التشغيل محلية.

## التشغيل والنشر

من مجلد المشروع شغّل `python3 -m http.server 3000` ثم افتح `http://localhost:3000/`. يحتاج تحميل JSON اتصال HTTP محليًا، أو HTTPS عند النشر.

1. ارفع محتويات هذا المجلد إلى جذر فرع main في مستودع GitHub عام.
2. افتح Settings ثم Pages واختر Deploy from a branch.
3. اختر main ومجلد / (root) واضغط Save ثم افتح رابط Pages بعد النشر.

يمكن أيضًا رفع الحزمة مباشرة من خيار Direct Upload في Cloudflare Pages.

## تعديل البيانات

انسخ كائنًا من data.json داخل المصفوفة، وافصل الكائنات بفواصل. اجعل id فريدًا، واكتب value رقمًا، وعدّل title وsubtitle وnote وsource. حافظ على category وmetricGroup وdisplayUnit إذا بقي المقياس نفسه.

| category | metricGroup | displayUnit |
|---|---|---|
| football | club | م |
| cars | launch | م |
| history | event | م |
| tv | premiere | م |
| tv | seasons | مواسم |
| creators | subsOct26 | مليون مشترك |
| creators | subsDec26 | مليون مشترك |
| creators | channelYear | م |
| nostalgia | debut | م |

تضم فئة يوتيوبرز 82 قناة، وتضم كل فئة أخرى 35 عنصرًا. تعني سنة الذكريات أول إصدار أو بث أصلي للعنصر المذكور. استخدم قيمة عددية بالملايين مثل 24.1 مع `"approximate": true` لأعداد المشتركين. عند إضافة بيانات من سنة أخرى، أنشئ مقياسًا مستقلًا لها كي تبقى المقارنة ضمن السنة نفسها.

## صور البطاقات

يضم مجلد `assets/images/brands/` شعارات محلية لبطاقات الأندية والسيارات والذكريات. حقل imageSource يسجّل مصدر الملف من [Football Crests](https://github.com/football-logos/football-crests) و[Car Logos Dataset](https://github.com/filippofilip95/car-logos-dataset) و[Simple Icons](https://github.com/simple-icons/simple-icons). استُخدمت الشعارات للتعريف بأصحابها وتظل حقوق العلامات لأصحابها. شارات القنوات في `assets/images/channels/` مصممة من حروف الأسماء ولا تمثّل شعارات رسمية.

توجد رسومات SVG مشتركة في `assets/images/` للبطاقات الأخرى. استبدل أي ملف بالاسم نفسه لتحديث جميع البطاقات التي تستخدمه، ثم أعد تحميل الصفحة.

| الملفات | الاستخدام |
|---|---|
| tv.svg، football.svg، cars.svg | تلفاز وكرة قدم وسيارة |
| history.svg، creators.svg، nostalgia.svg | قصر ومشغّل فيديو وشريط كاسيت |
| phone.svg، pad.svg، chat.svg، screen.svg | هاتف ويد تحكم ومحادثة وشاشة |

لتخصيص بطاقة واحدة، ضع صورة تملك حق استخدامها في المجلد، ثم عدّل حقليها في data.json وفق المثال المناسب.

| العنصر | image | imageType |
|---|---|---|
| الهلال | assets/images/al-hilal.png | logo |
| نوكيا 3310 | assets/images/nokia-3310.webp | photo |
| بندريتا | assets/images/banderita.webp | photo |
| بلايستيشن 1 | assets/images/ps1.png | logo |

أسماء الصور الأربع أمثلة لملفات تضيفها بنفسك. يُعرض الشعار كاملًا وتُقصّ الصورة لتملأ البطاقة. يمكن حذف حقل image لاستخدام أيقونة الفئة تلقائيًا. عند تعذّر تحميل الصورة تبقى الأيقونة ظاهرة.

إذا أضفت مقياسًا جديدًا، أضف اسمه إلى metrics في game.js وأدرج مجموعة كافية من العناصر لتفادي التكرار. تتطلب جولتان متتاليتان أربع بطاقات مختلفة على الأقل، ويفضّل استخدام عشر بطاقات أو أكثر مع قيم متنوعة.

يختار العشوائي الفئة أولًا ثم المقياس. يحتفظ كل مقياس بمخزون مستقل لكل مستوى طوال الجلسة. السهل يستخدم أكبر 40٪ من الفروق، والصعب أصغر 40٪، والعادي كل الأزواج. ترتيب البطاقتين لا يغيّر هوية السؤال. تُحفظ الإعدادات والأرقام القياسية في المتصفح، ويبدأ مخزون جديد عند إعادة تحميل الصفحة.

## المراجع

- [جدول 18 أكتوبر 2026](https://github.com/cynthiaobiora687-max/top_uk_youtubers_2026/blob/386d2e23e461b2435ca35cc4c969550a5d7da400/assets/datasets/Youtube_data_uk.csv) يزوّد 35 بطاقة بقيم total_subscribers. التاريخ يخص نشر الملف، ويوم جمع كل رقم غير مذكور.
- [جدول 18 ديسمبر 2026](https://github.com/marco97pa/MostSubYTMusicChannels/blob/717be24041fb6bbf59411fa356270ee91066c810/channels.csv) يزوّد 19 قناة موسيقية بقيم subs. تُقسم الأعداد على مليون وتُعرض كتقديرات ثابتة داخل جدولها فقط.
- [سنة إنشاء القناة](https://github.com/saidivya-07/Global_Youtube_Statistics/blob/HEAD/M_Global_YouTube_Statistics.csv) مأخوذة من created_year لعدد 28 قناة، منها القنوات السعودية والعربية. لا تُستخدم أعداد المشتركين القديمة.
- سنوات فئة الذكريات من معلومات الإصدار المعروفة، ولم تُراجع جميعها من مصادر أولية.

- قورنت تواريخ الأندية بحقل founded في [football-origins](https://github.com/Tristan-Hotham/football-origins/blob/HEAD/data/clubs.csv) المبني على ويكي بيانات. يحمل كل سجل رابط العنصر.
- قورنت سنوات السيارات بحقل year_start في [vehicle-makes-models](https://github.com/gor3a/vehicle-makes-models/blob/HEAD/data/csv/makes-models.csv). تدل على بداية طرح الطراز وقد يختلف عام الموديل أو البيع المحلي.
- قورنت أعداد المواسم في المسلسلات المختارة بحقل duration في [نسخة من فهرس نتفليكس](https://github.com/MadoDoctor/EDA-Project-Netflix/blob/HEAD/netflix_titles.csv). تخص المسلسل المذكور وحده.
- تشير عبارة «مرجع للمراجعة» إلى مراجع مقترحة لسنوات عرض المسلسلات العربية وأحداث التاريخ السعودي. لم تُفحص صفحاتها مباشرة. لم تُراجع جميع الملاحظات التعريفية من مصادر أولية.
- الخط المضمّن Readex Pro بترخيص OFL المرفق. حُوّلت حروف الشعار من Cairo إلى مسارات SVG. رسمة الأفق والأيقونات داخل المشروع.
