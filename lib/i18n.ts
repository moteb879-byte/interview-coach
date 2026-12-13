import type { Pair } from "./questions";
export const translate = (english: boolean) => (a: string, b: string) =>
  english ? b : a;
export const pages: Pair[] = [
  ["الرئيسية", "Dashboard"],
  ["التدريب والممارسة", "Practice"],
  ["بنك الأسئلة", "Question bank"],
  ["السجل والتقدم", "History & progress"],
  ["مكتبة التعلم", "Learning library"],
  ["الإعدادات", "Settings"],
  ["جلسة المقابلة", "Mock interview"],
  ["مراجعة الإجابات", "Review answers"],
  ["نتيجة المقابلة", "Practice results"],
];
export const rubric: Pair[] = [
  ["الصلة بالسؤال", "Relevance"],
  ["الوضوح والتنظيم", "Clarity & structure"],
  ["مثال داعم", "Supporting example"],
  ["الاكتمال", "Completeness"],
];
export const advice: Pair[] = [
  [
    "ابدأ بجملة تجيب مباشرة عن السؤال واربطها بمتطلبات الدور.",
    "Open with a direct answer and connect it to the role.",
  ],
  [
    "رتب فكرتك في مقدمة وخطوات قصيرة وخلاصة واضحة.",
    "Organize your point into an opening, short steps and a conclusion.",
  ],
  [
    "اذكر موقفاً محدداً وما فعلته بنفسك وأثراً يمكن ملاحظته.",
    "Give a specific situation, your own action and an observable outcome.",
  ],
  [
    "راجع كل جزء من السؤال واختم بالنتيجة أو الدرس المستفاد.",
    "Check every part of the question and close with a result or lesson.",
  ],
];
export const star: Pair = [
  "صف الموقف والمهمة ثم ما فعلته والنتيجة.",
  "Describe the situation, task, action and result.",
];
export const privacy: Pair = [
  "تُحفظ التفضيلات والمفضلة وملخصات الجلسات على هذا المتصفح فقط. تبقى الإجابات والتسجيلات في الذاكرة دون رفع أو تحليل، وتُفقد عند مغادرة الجلسة أو إعادة التحميل. تجنب البيانات الشخصية.",
  "Only preferences, favorites and summaries are saved in this browser. Answers and recordings stay in memory without upload or analysis and disappear on leaving the session or reloading. Avoid personal details.",
];
export const learn: Pair[][] = [
  [
    ["طريقة STAR", "The STAR method"],
    star,
    [
      "مثال تدريبي: تأخر مشروع دراسي، فتوليت تنسيق التسليم، وقسمت المهام وتابعت الإنجاز يومياً، فسلمنا في الموعد.",
      "Practice example: A class project fell behind. I took responsibility for delivery, split up tasks and checked progress daily. We submitted on time.",
    ],
  ],
  [
    ["أخطاء شائعة", "Common mistakes"],
    [
      "تجنب سرد سيرتك كاملة. اختر تجربة مرتبطة بالسؤال وحدد دورك بدلاً من الاكتفاء بقول «نحن».",
      "Avoid reciting your entire résumé. Pick one relevant experience and explain your contribution instead of saying only “we”.",
    ],
    [
      "لا تحفظ نصاً حرفياً أو تخترع أرقاماً. استخدم نقاطاً قصيرة ونتيجة صادقة.",
      "Avoid memorized scripts and invented numbers. Use brief notes and an honest outcome.",
    ],
  ],
  [
    ["خطة التحسين", "Practice plan"],
    [
      "اليوم: أجب عن خمسة أسئلة ثم اختر أضعف معيار. غداً: أعد صياغة إجابة واحدة وفق إرشادات المراجعة.",
      "Today, answer five questions and identify your weakest criterion. Tomorrow, rewrite one answer using the review tips.",
    ],
    [
      "بعد أسبوع: كرر التدريب بنفس المستوى وقارن التغطية والنتائج في السجل.",
      "In a week, repeat at the same level and compare coverage and scores in history.",
    ],
  ],
];
export const checklist: Pair[] = [
  [
    "راجعت وصف الوظيفة وحددت أهم مهارتين",
    "Read the role description and identify two key skills",
  ],
  [
    "جهزت مثالين من الدراسة أو العمل",
    "Prepare two examples from study or work",
  ],
  ["اختبرت الصوت والمكان والتوقيت", "Check sound, surroundings and time"],
  ["أعددت سؤالاً للفريق", "Prepare a question for the team"],
];
