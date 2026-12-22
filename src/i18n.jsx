import React from 'react';

// Translate presentation only; IDs, scores, input values and referee data stay intact.
const entries = `
Dashboard|لوحة التحكم
Teams & Roster|الفرق واللاعبون
Games (5)|الألعاب (٥)
Game Arena|ساحة اللعب
AI Referee Studio|استوديو الحكم الذكي
Leaderboard|لوحة النتائج
Teams|الفرق
Games|الألعاب
Arena|الساحة
AI Referee|الحكم الذكي
Scores|النتائج
FAMILY ARENA AI|ساحة العائلة الذكية
ADU GAME DAY|يوم الألعاب بجامعة أبوظبي
AI-Powered Family Gaming & Referee System|نظام ألعاب وتحكيم عائلي بالذكاء الاصطناعي
Toggle Sound Effects|تشغيل المؤثرات الصوتية أو إيقافها
Load Demo|تحميل العرض التجريبي
Abu Dhabi University — AI Game Day Tournament|جامعة أبوظبي — بطولة يوم الألعاب بالذكاء الاصطناعي
Where Families Play.|حيث تلعب العائلات.
AI Decides.|ويحكم الذكاء الاصطناعي.
The ultimate futuristic family esports experience. Compete in real-life interactive mini-games while our vision multimodal AI acts as host, tracker, and official tournament referee.|تجربة ألعاب عائلية مستقبلية. تنافسوا في ألعاب تفاعلية واقعية، بينما يتولى الذكاء الاصطناعي البصري تقديم البطولة وتتبع اللعب والتحكيم الرسمي.
Create Tournament|إنشاء بطولة
How It Works|كيف تعمل
Quick Demo Launch|بدء عرض تجريبي سريع
Team Alpha|فريق ألفا
Team Omega|فريق أوميغا
Team Cyan • Roster: Zayed, Rashid|الفريق السماوي • اللاعبون: زايد، راشد
Team Purple • Roster: Maryam, Fatima|الفريق البنفسجي • اللاعبون: مريم، فاطمة
PTS|نقاط
Featured AI Tournament Games|ألعاب البطولة المميزة
View All 5 Games|عرض الألعاب الخمس
Family & Team Setup|إعداد العائلة والفرق
Register players, configure avatars, and balance team rosters.|سجّل اللاعبين واختر صورهم ووزّعهم بالتساوي بين الفرق.
Proceed to Games →|الانتقال إلى الألعاب ←
Family Unit Name|اسم العائلة
(Cyan)|(السماوي)
(Purple)|(البنفسجي)
Players|لاعبين
ID:|المعرّف:
Switch to Omega →|الانتقال إلى أوميغا ←
← Switch to Alpha|→ الانتقال إلى ألفا
Select AI Tournament Game|اختر لعبة البطولة
Select any of the 5 original vision-enabled games to enter the arena.|اختر إحدى الألعاب الخمس المدعومة بالرؤية الحاسوبية لدخول الساحة.
Time Limit:|الوقت المحدد:
Award Score:|نقاط الفوز:
CV Target:|مقياس الرؤية الحاسوبية:
Launch Arena Mode →|بدء اللعب في الساحة ←
ROUND|الجولة
Match Countdown|العد التنازلي للمباراة
Start Timer|بدء المؤقت
Pause Timer|إيقاف المؤقت مؤقتًا
Reset Timer|إعادة ضبط المؤقت
Arena Game Protocol|قواعد اللعبة
Mandatory AI Referee Rule:|قاعدة الحكم الذكي الإلزامية:
Capture or record gameplay footage. AI will track evidence, player motion, and score automatically.|التقط صورة أو سجّل اللعب ليتتبع الذكاء الاصطناعي الأدلة وحركة اللاعبين والنتيجة تلقائيًا.
Live Gameplay Capture / Upload Footage|التقاط اللعب مباشرة أو رفع تسجيل
Snap Frame|التقاط صورة
Gameplay Snapshot|صورة من اللعب
Upload gameplay video or photo|ارفع فيديو أو صورة من اللعب
Supports MP4, MOV, PNG, JPG (Max 50MB)|يدعم MP4 وMOV وPNG وJPG (بحد أقصى ٥٠ ميغابايت)
Select File|اختيار ملف
Live Webcam|الكاميرا المباشرة
Close Camera|إغلاق الكاميرا
Send to AI Referee Studio →|إرسال إلى استوديو الحكم الذكي ←
MULTIMODAL AI JUDGE|حكم ذكي متعدد الوسائط
• Gemini Vision + HTML5 CV Engine|• رؤية Gemini ومحرك الرؤية الحاسوبية HTML5
AI Referee Analysis Studio|استوديو تحليل الحكم الذكي
Paste Gemini API Key (Optional)...|ألصق مفتاح Gemini API (اختياري)...
Without a Gemini key, the app shows preset example decisions, not computer vision analysis.|بدون مفتاح Gemini، يعرض التطبيق قرارات تجريبية معدّة مسبقًا بدلًا من تحليل بصري فعلي.
🔑 Gemini configured|🔑 تم إعداد Gemini
⚙️ Demo mode|⚙️ الوضع التجريبي
Computer Vision Frame Slice & Bounding Boxes|الصورة الملتقطة ومربعات التحديد
DEMO • Sample output|تجريبي • نتيجة نموذجية
Captured Frame|الصورة الملتقطة
No video frame captured yet.|لم يتم التقاط صورة بعد.
Return to Arena & Capture Footage|العودة إلى الساحة والتقاط اللعب
Run AI Referee Analysis|تشغيل تحليل الحكم الذكي
AI Referee Evidence & Score|أدلة الحكم الذكي والنتيجة
Extracting keyframe metrics & vector calculations...|جارٍ استخراج مقاييس الصور وحساب المتجهات...
Match Winner|الفريق الفائز
MVP:|أفضل لاعب:
Possession Control Breakdown|تفاصيل الاستحواذ
AI Reasoning & Evidence:|تفسير الذكاء الاصطناعي والأدلة:
Demo mode: predefined example; no actual visual detection was performed.|الوضع التجريبي: مثال معدّ مسبقًا؛ لم يتم إجراء كشف بصري فعلي.
Approve Decision & Update Leaderboard|اعتماد القرار وتحديث لوحة النتائج
Click "Run AI Referee Analysis" to generate evidence and decision.|اضغط «تشغيل تحليل الحكم الذكي» لإنشاء الأدلة والقرار.
Official Tournament Leaderboard|لوحة نتائج البطولة الرسمية
Real-time team rankings, individual MVP scores, and match receipts.|ترتيب الفرق ونقاط أفضل اللاعبين وسجل المباريات مباشرة.
Reset Tournament|إعادة ضبط البطولة
Team Cyan • Active Roster|الفريق السماوي • اللاعبون المشاركون
Team Purple • Active Roster|الفريق البنفسجي • اللاعبون المشاركون
TOTAL PTS|مجموع النقاط
Individual MVP Player Standings|ترتيب أفضل اللاعبين
Team:|الفريق:
ALPHA|ألفا
OMEGA|أوميغا
• MVPs Awarded:|• جوائز أفضل لاعب:
Verified Match Decision Log|سجل قرارات المباريات المعتمدة
Winner:|الفائز:
No completed match receipts yet.|لا توجد مباريات مكتملة بعد.
FAMILY ARENA AI — Abu Dhabi University AI Game Day • Advanced Track|ساحة العائلة الذكية — يوم ألعاب الذكاء الاصطناعي بجامعة أبوظبي • المسار المتقدم
How Family Arena AI Works|كيف تعمل ساحة العائلة الذكية
Register & Team Up:|التسجيل وتشكيل الفرق:
Add players (P1-P4+) and divide into Team Alpha (Cyan) vs Team Omega (Purple).|أضف اللاعبين (P1–P4 وغيرهم) ووزّعهم بين فريق ألفا (السماوي) وفريق أوميغا (البنفسجي).
Choose Games:|اختيار الألعاب:
Play Football Possession Battle (Mandatory) or any of the 4 spatial/gestural games.|العب معركة الاستحواذ على الكرة (إلزامية) أو إحدى ألعاب الأنماط والإيماءات الأربع.
Record & Analyze:|التسجيل والتحليل:
Upload video or snap live webcam pictures in the Arena.|ارفع فيديو أو التقط صورًا مباشرة بالكاميرا في الساحة.
Referee:|التحكيم:
Gemini can analyze a captured frame when configured. Otherwise, the app displays clearly labeled sample decisions for demonstration.|يمكن لـGemini تحليل صورة ملتقطة بعد إعداده. وإلا يعرض التطبيق قرارات نموذجية موضّحة بأنها تجريبية.
Got It|فهمت
MATCH DECISION CONFIRMED!|تم اعتماد نتيجة المباراة!
Scores updated in official tournament leaderboard.|تم تحديث النقاط في لوحة نتائج البطولة الرسمية.
Football Possession Battle|معركة الاستحواذ على الكرة
Pattern Flash|ومضة الأنماط
Color Quest|تحدي الألوان
Gesture Genius|عبقري الإيماءات
Build & Match|ابنِ وطابق
Advanced CV Track|مسار الرؤية الحاسوبية المتقدم
Spatial CV|الرؤية المكانية
Chromatic CV|رؤية الألوان
Pose & Gesture CV|رؤية الوضعيات والإيماءات
Structural 3D CV|الرؤية الهيكلية ثلاثية الأبعاد
MANDATORY (+4 PTS)|إلزامية (+٤ نقاط)
SPATIAL (+2 PTS)|مكانية (+نقطتين)
CHROMATIC (+2 PTS)|ألوان (+نقطتين)
POSE CV (+2 PTS)|إيماءات (+نقطتين)
PHYSICAL 3D (+3 PTS)|بناء ثلاثي الأبعاد (+٣ نقاط)
Tracks ball position, computes precise possession seconds per player, evaluates min/max time, and awards MVP.|يتتبع موقع الكرة ويحسب ثواني استحواذ كل لاعب ويقارن أقل وأعلى مدة ويختار أفضل لاعب.
Players replicate complex geometric grid layouts. AI analyzes contour shapes & coordinate alignment.|يعيد اللاعبون تشكيل أنماط هندسية معقدة، ويحلل الذكاء الاصطناعي الأشكال ومحاذاة الإحداثيات.
Arrange physical colored items in strict target sequence. AI extracts dominant hex values.|رتّب عناصر ملوّنة بالتسلسل المطلوب ليحلل الذكاء الاصطناعي الألوان السائدة.
Perform series of quick hand gestures (Peace, Victory, Thumbs Up). AI measures speed & pose counts.|نفّذ إيماءات يد سريعة مثل السلام والنصر والإبهام المرفوع لقياس السرعة وعدد الإيماءات.
Recreate a 3D block tower structure. AI checks vertical balance, block count, and structural symmetry.|أعد بناء برج ثلاثي الأبعاد ليتحقق الذكاء الاصطناعي من التوازن وعدد المكعبات والتماثل.
Record 10-30s of football gameplay with players in team colors.|سجّل ١٠–٣٠ ثانية من لعب كرة القدم مع ارتداء ألوان الفرق.
AI tracks ball motion and player proximity frame-by-frame.|يتتبع الذكاء الاصطناعي حركة الكرة وقرب اللاعبين صورةً بصورة.
Player with highest possession earns +4 match bonus points.|يحصل اللاعب صاحب أعلى استحواذ على ٤ نقاط إضافية.
AI detects bounds & possession transitions.|يرصد الذكاء الاصطناعي حدود الملعب وانتقالات الاستحواذ.
Memorize the reference target pattern shown in the arena.|احفظ النمط المرجعي المعروض في الساحة.
Arrange spatial blocks or cards within 45 seconds.|رتّب المكعبات أو البطاقات خلال ٤٥ ثانية.
Submit image to AI Judge for pixel geometry overlap score.|أرسل صورة إلى الحكم الذكي لحساب تطابق الأشكال.
Extract sequence: Red -> Blue -> Yellow -> Green -> Red.|اتبع التسلسل: أحمر ← أزرق ← أصفر ← أخضر ← أحمر.
Place colored items on a bright flat surface.|ضع العناصر الملوّنة على سطح مستوٍ ومضاء.
AI computes sequence similarity matrix & exact order.|يحسب الذكاء الاصطناعي تشابه التسلسل وصحة الترتيب.
Stand facing camera clearly.|قف مقابل الكاميرا بوضوح.
Perform target sequence: Thumbs Up -> Peace -> Open Palm.|نفّذ التسلسل: إبهام مرفوع ← علامة السلام ← كف مفتوح.
AI counts distinct completed gesture frames.|يحسب الذكاء الاصطناعي الإيماءات المكتملة والمميزة.
Construct reference structure using physical blocks/cups.|ابنِ الشكل المرجعي باستخدام المكعبات أو الأكواب.
AI checks symmetry, balance height, and block count.|يتحقق الذكاء الاصطناعي من التماثل والتوازن والارتفاع وعدد المكعبات.
Higher difficulty towers earn multiplier bonuses.|تحصل الأبراج الأصعب على نقاط مضاعفة.
Ball Control % & Player Proximity|نسبة التحكم بالكرة وقرب اللاعبين
Grid Accuracy & Shape Placement|دقة الشبكة ومواضع الأشكال
Color Hex Order & Hue Separation|ترتيب الألوان وتمييز درجاتها
Gesture Sequence Match Count|عدد الإيماءات المطابقة للتسلسل
Height, Symmetry & Contour Integrity|الارتفاع والتماثل وسلامة الشكل
Zayed (Dad)|زايد (الأب)
Maryam (Mom)|مريم (الأم)
Rashid (P3)|راشد (P3)
Fatima (P4)|فاطمة (P4)
Zayed (P1)|زايد (P1)
Maryam (P2)|مريم (P2)
10 mins ago|قبل ١٠ دقائق
Sampled 24 frame intervals using RGB contrast edge tracking.|تم أخذ عينات من ٢٤ فترة باستخدام تتبع الحواف وتباين الألوان.
Ball velocity detected between coordinates [X: 140-380, Y: 210-410].|رُصدت سرعة الكرة بين الإحداثيات [X: 140-380, Y: 210-410].
Maximum sustained proximity detected for Player P3 (Cyan kit).|رُصد أعلى قرب مستمر للاعب P3 (بالزي السماوي).
Rashid (P3) demonstrated dominant ball control (17.4s max possession). Min possession: Zayed (5.4s). Team Alpha awarded +4 points.|حقق راشد (P3) أعلى استحواذ (١٧٫٤ ثانية). أقل استحواذ: زايد (٥٫٤ ثانية). حصل فريق ألفا على ٤ نقاط.
Rashid controlled ball for 18.4s out of 30.0s total frame duration.|استحوذ راشد على الكرة لمدة ١٨٫٤ ثانية من أصل ٣٠ ثانية.
Ball Track|مسار الكرة
Pattern Grid|شبكة الأنماط
Extracted spatial contour matrix from uploaded snapshot.|تم استخراج مصفوفة الأشكال المكانية من الصورة المرفوعة.
Reconstructed pattern match: 91.5% overlap against target baseline.|تطابق النمط المعاد بناؤه: ٩١٫٥٪ مع النموذج المرجعي.
Fatima (P4) assembled pattern with 91.5% geometric alignment within time limit.|أكملت فاطمة (P4) النمط بتطابق هندسي ٩١٫٥٪ ضمن الوقت المحدد.
Extracted dominant hex color buckets: #EF4444, #3B82F6, #EAB308, #22C55E.|تم استخراج الألوان السائدة: #EF4444 و#3B82F6 و#EAB308 و#22C55E.
Sequence accuracy evaluated as 100% exact order match.|بلغت دقة ترتيب التسلسل ١٠٠٪.
Sequence matched target chromatic order without penalty. +2 Points to Team Alpha.|طابق التسلسل ترتيب الألوان المطلوب دون عقوبة. نقطتان لفريق ألفا.
Color Block 1 (Red)|العنصر ١ (أحمر)
Color Block 2 (Blue)|العنصر ٢ (أزرق)
Color Block 3 (Yellow)|العنصر ٣ (أصفر)
Detected key skeletal hand landmarks and pose vectors.|تم رصد نقاط اليد الأساسية ومتجهات الوضعية.
Successfully counted 8 completed gesture cycles.|تم عدّ ٨ دورات إيماءات مكتملة.
Team Omega completed 8 valid gesture transformations in 20 seconds.|أكمل فريق أوميغا ٨ إيماءات صحيحة خلال ٢٠ ثانية.
Hand Pose Vector|متجه وضعية اليد
Unable to access webcam. Please upload a video/photo instead.|تعذّر الوصول إلى الكاميرا. يرجى رفع فيديو أو صورة.
This is a DEMO result, not verified AI analysis. Add its sample score to the leaderboard?|هذه نتيجة تجريبية وليست تحليلًا موثّقًا بالذكاء الاصطناعي. هل تريد إضافة نقاطها النموذجية إلى لوحة النتائج؟
`;
const translations = Object.fromEntries(entries.trim().split('\n').map(line => line.split('|')));
export function translate(value) {
  const normalized = value.replace(/\s+/g, ' ').trim();
  if (translations[normalized]) return value.replace(value.trim(), translations[normalized]);
  return value
    .replace(/Analyzing Frames \((\d+)%\)\.\.\./g, 'جارٍ تحليل الصور ($1٪)...')
    .replace(/Model-reported confidence: (\d+)%/g, 'الثقة وفق النموذج: $1٪')
    .replace(/\[DEMO RESULT\] /g, '[نتيجة تجريبية] ')
    .replace(/\[GEMINI RESULT\] /g, '[نتيجة Gemini] ')
    .replace(/^(\d+(?:\.\d+)?)s$/, '$1 ثانية')
    .replace(/^s$/, ' ثانية')
    .replace(/PTS/g, 'نقاط')
    .replace(/MVP:/g, 'أفضل لاعب:');
}

export function localizeTree(node, language) {
  if (language !== 'ar') return node;
  if (typeof node === 'string') return translate(node);
  if (Array.isArray(node)) return node.map(child => localizeTree(child, language));
  if (!React.isValidElement(node)) return node;
  const props = {};
  for (const key of ['title', 'placeholder', 'alt', 'aria-label']) {
    if (typeof node.props[key] === 'string') props[key] = translate(node.props[key]);
  }
  if (node.props.children !== undefined) props.children = localizeTree(node.props.children, language);
  return React.cloneElement(node, props);
}
