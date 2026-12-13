export type Pair = readonly [string, string];
export const tracks: Pair[] = [
  ["عام", "General"],
  ["سلوكي", "Behavioral"],
  ["خدمة العملاء", "Customer service"],
  ["تقنية المعلومات", "Entry-level IT"],
  ["الكيمياء الصناعية وجودة المختبر", "Industrial chemistry & lab quality"],
];
export const categories: Pair[] = [
  ["عامة", "General"],
  ["سلوكية", "Behavioral"],
  ["تخصصية", "Specialty"],
  ["تقنية", "Technical"],
];
export const levels: Pair[] = [
  ["أساسي", "Foundation"],
  ["متقدم", "Advanced"],
];
export type Question = {
  id: string;
  track: number;
  category: number;
  level: number;
  q: Pair;
  hint: Pair;
};
export const bank: Question[] = [
  `G01|حدثنا عن نفسك بإيجاز.|Tell us about yourself.|تخصصك ثم مشروع تفتخر به وصلته بالوظيفة|Your field, one proud project and its link to this role
G02|ما الذي جذبك إلى هذا الدور؟|What attracted you to this role?|مهمة محددة ومهارة لديك وكيف ستستخدمها|One responsibility, a matching skill and how you would apply it
G03|ما المهارة التي تعمل على تطويرها؟|Which skill are you improving?|فجوة وخطة تدريب ودليل تقدم|A gap, a practice plan and evidence of progress
G04|كيف تستعد لأول يوم عمل؟|How would you prepare for day one?|قراءة التعليمات وتجهيز أسئلة وتحديد هدف|Review instructions, prepare questions and set a goal
G05|ما أقوى مهاراتك في العمل؟|What is your strongest workplace skill?|سمّ المهارة وصف متى أفادت فريقك|Name the skill and show when it helped a team
G06|ماذا تود أن تسأل مدير الفريق؟|What would you ask the team leader?|اسأل عن أولويات الفريق وكيف يقيس النجاح|Ask about team priorities and how success is measured
G07|كيف تحدد النجاح في أول ثلاثة أشهر؟|How would you define success in your first quarter?|هدف تعلم ومخرج قابل للقياس وموعد مراجعة|A learning goal, a measurable deliverable and a review date
G08|كيف تختار بين فرصتي تعلم متزامنتين؟|How would you choose between competing learning opportunities?|قارن الأثر والوقت واحتياجات الفريق|Compare impact, time and team needs
G09|كيف تثبت جاهزيتك دون خبرة مباشرة؟|How can you demonstrate readiness without direct experience?|اربط تجربة دراسية بمهارة مطلوبة واشرح حدودها|Map coursework to a required skill and acknowledge its limits
G10|كيف تتأكد من ملاءمة بيئة العمل لك؟|How would you assess a work environment for fit?|اذكر أسلوب تعاون يناسبك وسؤالاً يكشفه|Describe a collaboration style and a question that reveals it
G11|متى تطلب دعماً في مهمة جديدة؟|When would you seek help on a new task?|حدد ما جربته وحد الوقت وصغ سؤالاً دقيقاً|Outline prior attempts, a time limit and a focused question
G12|كيف تقترح تحسيناً في أسبوعك الأول؟|How would you propose an improvement in week one?|افهم السبب الحالي واقترح تجربة صغيرة ومقياساً|Understand current practice, propose a small trial and a metric`,
  `B01|صف موقفاً ساعدت فيه زميلاً.|Describe a time you helped a teammate.|حدد العائق ونوع دعمك وأثره على استقلال زميلك|Identify the obstacle, your support and its effect on their independence
B02|حدثنا عن خطأ تعلمت منه.|Tell us about a mistake you learned from.|تحمل المسؤولية واشرح التصحيح ومنع التكرار|Own the error, explain the correction and prevent recurrence
B03|متى أنجزت مهمة تحت ضغط الوقت؟|When did you deliver under time pressure?|اذكر الموعد وما قدمته أولاً وكيف راجعت الجودة|State the deadline, your priorities and a quality check
B04|صف تجربة تلقيت فيها نقداً مفيداً.|Describe receiving useful criticism.|لخص الملاحظة والتغيير والفرق بعده|Summarize the advice, your change and the difference
B05|متى بادرت دون تكليف؟|When did you take initiative without being asked?|الحاجة وموافقة المعنيين والأثر|The need, stakeholder agreement and impact
B06|كيف شرحت فكرة صعبة لمبتدئ؟|How did you explain a difficult idea to a beginner?|اذكر تشبيهاً وكيف تحققت من الفهم|Give an analogy and how you checked understanding
B07|صف خلافاً حول قرار جماعي وكيف عالجته.|Describe how you handled disagreement over a team decision.|اعرض الرأيين ومعياراً مشتركاً والاتفاق|Show both views, a shared criterion and agreement
B08|متى اضطررت لتغيير خطة في منتصف المشروع؟|When did you change a plan mid-project?|اشرح المستجد وتعديل الموارد وإبلاغ الفريق|Explain the trigger, resource changes and team updates
B09|حدثنا عن قرار اتخذته بمعلومات ناقصة.|Tell us about a decision made with incomplete information.|افصل الافتراضات عن الحقائق واذكر نقطة مراجعة|Separate assumptions from facts and describe a checkpoint
B10|كيف استعدت ثقة فريق بعد تأخير؟|How did you rebuild trust after a delay?|صارح الفريق وقدم خطة تعافٍ ونتيجة|Describe disclosure, recovery milestones and outcome
B11|صف موقفاً دافعت فيه عن الجودة رغم الاستعجال.|Describe defending quality against pressure to rush.|وضح الخطر والبديل والتسوية الآمنة|Show the risk, alternative and safe compromise
B12|متى قدت فريقاً دون سلطة رسمية؟|When did you lead without formal authority?|هدف مشترك وتوزيع طوعي للأدوار ومتابعة|Shared goal, voluntary roles and follow-up`,
  `C01|كيف تستقبل عميلاً غاضباً؟|How would you greet an upset customer?|استمع وأقر بالأثر ولخص الطلب|Listen, acknowledge impact and restate the request
C02|ماذا تفعل إذا جهلت إجابة العميل؟|What if you do not know the answer to a customer query?|تحقق من مصدر موثوق وحدد موعد الرد|Check a trusted source and agree on a reply time
C03|كيف تنهي مكالمة دعم؟|How do you close a support call?|لخص الحل وتأكد من الرضا وحدد المتابعة|Recap the fix, confirm satisfaction and outline follow-up
C04|كيف تشرح سياسة إرجاع معقدة؟|How would you explain a complex return policy?|بسّط الشروط وقدم مثالاً وخطوة تالية|Simplify conditions, give an example and next step
C05|كيف توثق طلب خدمة؟|How do you document a service request?|سجل الحد الأدنى من التفاصيل وحالة الطلب والمسؤول|Record minimal details, status and owner
C06|كيف تتعامل مع انتظار طويل؟|How would you handle a long customer wait?|اعترف بالتأخير وقدم تقديراً واقعياً وبدائل|Acknowledge delay, offer a realistic estimate and options
C07|كيف ترفض طلباً يخالف السياسة؟|How would you refuse a request outside policy?|اشرح الحد باحترام واعرض بديلاً مصرحاً|Explain the limit respectfully and offer an authorized alternative
C08|كيف ترتب عدة شكاوى متزامنة؟|How would you prioritize simultaneous complaints?|قارن الأثر والاستعجال وأبلغ الجميع بالترتيب|Compare impact and urgency and communicate the queue
C09|كيف تحيل مشكلة بين قسمين دون تكرار الشرح؟|How would you transfer a case without making the customer repeat it?|لخص السياق بأمان وأكد استلام المسؤول الجديد|Pass context securely and confirm the new owner accepts it
C10|كيف تقيس أثر تغيير في خدمة العملاء؟|How would you measure a service change?|قارن زمن الحل ورضا العملاء قبل التغيير وبعده|Compare resolution time and satisfaction before and after
C11|ما خطتك لشكوى تتكرر أسبوعياً؟|How would you address a weekly recurring complaint?|حلل الأنماط واقترح علاج السبب وتابع التكرار|Group patterns, address the cause and monitor recurrence
C12|كيف تصحح وعداً غير واقعي قدمه زميل؟|How would you correct an unrealistic promise by a colleague?|تحقق واعتذر دون لوم واتفق على التزام ممكن|Verify, apologize without blame and agree on a feasible commitment`,
  `T01|كيف تشرح الفرق بين الواجهة والخادم؟|How would you explain frontend versus backend?|تتبع طلباً من زر إلى معالجة ثم عرض النتيجة|Trace a button click through processing to display
T02|لماذا يستخدم الفريق نظام إدارة الإصدارات؟|Why does a team use version control?|اربط سجل التغييرات بالمراجعة واستعادة نسخة|Connect change history to review and restoring a version
T03|ما الذي يجعل تقرير خلل مفيداً؟|What makes a bug report useful?|البيئة وخطوات التكرار والمتوقع والفعلي|Environment, reproduction, expected and actual behavior
T04|كيف تختبر نموذج تسجيل بسيطاً؟|How would you test a basic registration form?|جرّب مدخلات صحيحة وفارغة وحدود الطول|Try valid values, empty fields and length boundaries
T05|ما الفرق بين قائمة وجدول بيانات علائقي؟|How does a list differ from a relational table?|قارن البنية والمفاتيح بمثال فهرس كتب|Compare structure and keys using a book catalog
T06|كيف تجعل صفحة أسهل لمستخدمي لوحة المفاتيح؟|How would you improve keyboard access on a page?|عناصر أصلية وترتيب منطقي ومؤشر تركيز|Native elements, logical order and visible focus
T07|كيف تدرس بطء صفحة بعد تحديث؟|How would you investigate a slower page after an update?|قارن القياسات واعزل التغيير ثم أعد القياس|Compare timings, isolate the change and measure again
T08|كيف تختار بين مكتبة جاهزة وحل داخلي؟|How do you choose a library versus an internal solution?|وازن التوافق والصيانة والحجم والوقت|Weigh compatibility, upkeep, size and time
T09|كيف تراجع تغييراً برمجياً لزميل؟|How do you review a teammate’s code change?|افهم الهدف وراجع الاختبارات وقدم ملاحظة محددة|Check intent, inspect tests and give specific feedback
T10|كيف تتعامل مع انقطاع الاتصال أثناء حفظ نموذج؟|How would you handle loss of connectivity during form save?|احفظ المدخلات مؤقتاً ووضح الحالة وتجنب التكرار|Keep input temporarily, show status and avoid duplicate saves
T11|كيف تعالج اختباراً ينجح أحياناً فقط؟|How would you approach an intermittent test failure?|اعزل التوقيت والحالة المشتركة وثبت المدخلات|Isolate timing and shared state and fix test inputs
T12|كيف تخطط لإضافة العربية إلى تطبيق؟|How would you plan Arabic localization?|افصل النصوص واعكس الاتجاه واختبر التواريخ والطول|Extract strings, mirror layout and test dates and text length`,
  `L01|ما معنى ثقافة السلامة في المختبر؟|What does laboratory safety culture mean?|اربط الإبلاغ المبكر بالمسؤولية المشتركة والتعلم|Connect early reporting with shared responsibility and learning
L02|لماذا تحتاج كل عينة إلى معرف فريد؟|Why does each sample need a unique identifier?|تتبع الاستلام والنتيجة ومنع الالتباس|Trace receipt to result and prevent mix-ups
L03|ما المعلومات اللازمة عند استلام عينة؟|What records matter at sample receipt?|المعرف والوقت والحالة والمسؤول حسب الإجراء|ID, time, condition and custodian per procedure
L04|كيف تشرح نزاهة البيانات لمتدرب؟|How would you explain data integrity to a trainee?|سجل أصلي مؤرخ يمكن نسبه لصاحبه ومراجعته|An original dated record with attribution and traceability
L05|ما دور إجراءات العمل المعتمدة؟|What is the role of approved procedures?|اتساق العمل وضبط النسخ وتدريب العاملين|Consistency, version control and staff training
L06|ما الفرق بين ضمان الجودة وضبطها؟|How do quality assurance and quality control differ?|قارن الوقاية على مستوى النظام بمراجعة النتائج|Contrast process prevention with checking results
L07|ماذا تفعل عند تعارض ملصق العينة مع السجل؟|What if a sample label conflicts with the register?|أوقف الاعتماد ووثق التعارض وأحله للمسؤول|Hold approval, document the discrepancy and escalate
L08|كيف تتعامل مع نتيجة خارج المواصفات؟|How would you handle an out-of-specification result?|احتفظ بالأصل وأبلغ الجودة واتبع التحقيق المعتمد|Preserve the original, notify quality and follow approved investigation
L09|كيف تصحح خطأ في سجل معتمد؟|How would you correct an approved record?|حافظ على أثر التعديل والسبب والتاريخ والموافقة|Maintain the audit trail, reason, date and approval
L10|كيف تقيّم فاعلية إجراء تصحيحي؟|How do you evaluate a corrective action?|حدد مؤشراً وفترة متابعة وراجع تكرار الانحراف|Define a metric and review window and monitor recurrence
L11|كيف تستعد لمراجعة سلسلة حيازة عينة؟|How would you prepare for a sample custody audit?|طابق التحويلات والتواقيع والأوقات وحدد الفجوات|Reconcile transfers, signatures and times and flag gaps
L12|كيف ترد على ضغط لاعتماد بيانات غير مكتملة؟|How would you respond to pressure to approve incomplete data?|اشرح المخاطر وامتنع عن الاعتماد واطلب مراجعة رسمية|Explain risk, withhold approval and request formal review`,
].flatMap((group, track) =>
  group.split("\n").map((line, i) => {
    const [id, a, b, c, d] = line.split("|");
    return {
      id,
      track,
      category: [0, 1, 2, 3, 2][track],
      level: +(i >= 6),
      q: [a, b],
      hint: [c, d],
    } as Question;
  }),
);
export function select(
  track: number,
  level: number,
  count: number,
  random = Math.random,
) {
  const pool = bank.filter(
    (q) => q.track === track && (level === -1 || level === q.level),
  );
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}
