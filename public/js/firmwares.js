/*
 * Compatibility information snapshot: 2027-01-01
 * Source: ConsoleMods PS4 Exploit Chart and Getting Started guide.
 * This is reference data only. It does not include or execute exploit binaries.
 */
const firmwareData = [
    {
        version: "5.05", status: "stable",
        summary: "إصدار معروف بمسار جيلبريك مستقر نسبيًا.",
        methods: ["متصفح الويب", "Kernel exploit", "GoldHEN"],
        note: "يُعد من الإصدارات المرجعية القديمة ذات الاستقرار الجيد. لا تحدّث الجهاز لمجرد استخدام هذا الموقع."
    },
    {
        version: "5.07", status: "stable",
        summary: "ضمن مجموعة 5.05/5.07 المعروفة بمسار مستقر.",
        methods: ["متصفح الويب", "مسار متوافق مع 5.05", "GoldHEN"],
        note: "تحقق من تعليمات الأداة المحددة قبل الاستخدام؛ لا تفترض أن كل ملف 5.05 يعمل تلقائيًا على كل بناء."
    },
    {
        version: "5.50", status: "limited",
        summary: "مكوّنات استغلال متفرقة؛ السلسلة العامة غير مكتملة أو غير مستقرة.",
        methods: ["WebKit جزئي", "مكوّنات Kernel متفرقة"],
        note: "لا تعرض الصفحة هذا الإصدار كمسار جيلبريك كامل ومستقر."
    },
    {
        version: "5.53", status: "limited",
        summary: "دعم محدود وغير مستقر بحسب جدول التوافق.",
        methods: ["مكوّنات WebKit/Kernel متفرقة"],
        note: "لا توجد هنا توصية بتشغيل حمولة تلقائيًا."
    },
    {
        version: "5.53-01", status: "limited",
        summary: "دعم محدود وغير مستقر بحسب جدول التوافق.",
        methods: ["مكوّنات WebKit/Kernel متفرقة"],
        note: "تحقق من رقم الإصدار الدقيق قبل اتباع أي دليل."
    },
    {
        version: "5.55", status: "limited",
        summary: "السلسلة العامة غير مكتملة أو غير مستقرة.",
        methods: ["مكوّنات WebKit/Kernel متفرقة"],
        note: "لا تعتبر وجود ثغرة منفردة دليلًا على وجود جيلبريك كامل."
    },
    {
        version: "5.56", status: "limited",
        summary: "السلسلة العامة غير مكتملة أو غير مستقرة.",
        methods: ["مكوّنات WebKit/Kernel متفرقة"],
        note: "راجع حالة الإصدار في المصدر قبل أي إجراء."
    },
    {
        version: "6.00", status: "supported",
        summary: "توجد سلسلة استغلال عامة منشورة لهذا النطاق.",
        methods: ["CSSFontFace (WebKit)", "Afterglow (Kernel)"],
        note: "تعتمد النتيجة على إصدار الأداة الدقيق واستقرار الاستغلال على الجهاز."
    },
    {
        version: "6.02", status: "supported",
        summary: "توجد سلسلة استغلال عامة منشورة لهذا النطاق.",
        methods: ["CSSFontFace (WebKit)", "Afterglow (Kernel)"],
        note: "استخدم مواد موثوقة ومطابقة للإصدار الدقيق فقط."
    },
    {
        version: "6.20", status: "supported",
        summary: "توجد سلسلة استغلال عامة منشورة لهذا النطاق.",
        methods: ["CSSFontFace (WebKit)", "Afterglow (Kernel)"],
        note: "قد تختلف الاستقرارية حسب إصدار الاستضافة وطراز الجهاز."
    },
    {
        version: "6.50", status: "supported",
        summary: "توجد سلسلة استغلال عامة منشورة لهذا النطاق.",
        methods: ["CSSFontFace (WebKit)", "Afterglow (Kernel)"],
        note: "تحقق من تعليمات المشروع المستخدم قبل التجربة."
    },
    {
        version: "6.51", status: "supported",
        summary: "توجد سلسلة استغلال عامة منشورة لهذا النطاق.",
        methods: ["CSSFontFace (WebKit)", "Afterglow (Kernel)"],
        note: "تحقق من تعليمات المشروع المستخدم قبل التجربة."
    },
    {
        version: "6.70", status: "supported",
        summary: "توجد سلسلة استغلال عامة معروفة لهذا النطاق.",
        methods: ["WebKit exploit", "Kernel exploit", "GoldHEN"],
        note: "اختر دليلًا يذكر 6.70 صراحة."
    },
    {
        version: "6.71", status: "supported",
        summary: "توجد سلسلة استغلال عامة معروفة لهذا النطاق.",
        methods: ["WebKit exploit", "Kernel exploit", "GoldHEN"],
        note: "اختر دليلًا يذكر 6.71 صراحة."
    },
    {
        version: "6.72", status: "stable",
        summary: "مسار معروف ومستخدم على نطاق واسع.",
        methods: ["WebKit exploit", "Kernel exploit", "GoldHEN"],
        note: "تأكد من مطابقة إصدار GoldHEN والاستضافة مع إصدار النظام."
    },
    {
        version: "7.00", status: "supported",
        summary: "توجد مسارات عامة موثقة لهذا النطاق.",
        methods: ["psFree / WebKit", "Lapse", "PPPwn", "Vue After Free"],
        note: "تختلف المتطلبات بين المسارات؛ بعضها يتطلب جهازًا/اتصالًا إضافيًا."
    },
    {
        version: "7.01", status: "supported",
        summary: "توجد مسارات عامة موثقة لهذا النطاق.",
        methods: ["psFree / WebKit", "Lapse", "PPPwn", "Vue After Free"],
        note: "تختلف المتطلبات بين المسارات؛ راجع الدليل المطابق."
    },
    {
        version: "7.02", status: "supported",
        summary: "توجد مسارات عامة موثقة لهذا النطاق.",
        methods: ["psFree / WebKit", "Lapse", "PPPwn", "Vue After Free"],
        note: "تختلف المتطلبات بين المسارات؛ راجع الدليل المطابق."
    },
    {
        version: "7.50", status: "supported",
        summary: "توجد مسارات عامة موثقة لهذا النطاق.",
        methods: ["psFree / WebKit", "Lapse", "PPPwn", "Vue After Free"],
        note: "استخدم أداة منشورة تدعم 7.50 تحديدًا."
    },
    {
        version: "7.51", status: "supported",
        summary: "توجد مسارات عامة موثقة لهذا النطاق.",
        methods: ["psFree / WebKit", "Lapse", "PPPwn", "Vue After Free"],
        note: "استخدم أداة منشورة تدعم 7.51 تحديدًا."
    },
    {
        version: "7.55", status: "supported",
        summary: "توجد مسارات عامة موثقة لهذا النطاق.",
        methods: ["psFree / WebKit", "Lapse", "PPPwn", "Vue After Free"],
        note: "استخدم أداة منشورة تدعم 7.55 تحديدًا."
    },
    {
        version: "8.00", status: "supported",
        summary: "توجد مسارات عامة موثقة لهذا النطاق.",
        methods: ["psFree / WebKit", "Lapse", "PPPwn", "Vue After Free"],
        note: "استخدم أداة منشورة تدعم 8.00 تحديدًا."
    },
    {
        version: "8.01", status: "supported",
        summary: "توجد مسارات عامة موثقة لهذا النطاق.",
        methods: ["psFree / WebKit", "Lapse", "PPPwn", "Vue After Free"],
        note: "استخدم أداة منشورة تدعم 8.01 تحديدًا."
    },
    {
        version: "8.03", status: "supported",
        summary: "توجد مسارات عامة موثقة لهذا النطاق.",
        methods: ["psFree / WebKit", "Lapse", "PPPwn", "Vue After Free"],
        note: "استخدم أداة منشورة تدعم 8.03 تحديدًا."
    },
    {
        version: "8.50", status: "supported",
        summary: "توجد مسارات عامة موثقة لهذا النطاق.",
        methods: ["psFree / WebKit", "Lapse", "PPPwn", "Vue After Free"],
        note: "استخدم أداة منشورة تدعم 8.50 تحديدًا."
    },
    {
        version: "8.52", status: "supported",
        summary: "توجد مسارات عامة موثقة لهذا النطاق.",
        methods: ["psFree / WebKit", "Lapse", "PPPwn", "Vue After Free"],
        note: "استخدم أداة منشورة تدعم 8.52 تحديدًا."
    },
    {
        version: "9.00", status: "stable",
        summary: "إصدار معروف بتعدد طرق الدخول واستقرار جيد نسبيًا.",
        methods: ["psFree / WebKit", "pOOBs4", "Lapse", "PPPwn", "BD-JB"],
        note: "توجد عدة مسارات؛ تأكد من شروط كل مسار والملفات المطلوبة."
    },
    {
        version: "9.03", status: "needs-review",
        summary: "توجد مسارات منشورة، لكن مستوى التأكيد أقل من الإصدارات الأكثر استقرارًا.",
        methods: ["psFree / WebKit", "Lapse", "Afterglow", "BD-JB"],
        note: "المصدر المرجعي يصف بعض الإصدارات الوسيطة في سلسلة 9.xx بأنها ليست مؤكدة بالكامل."
    },
    {
        version: "9.04", status: "needs-review",
        summary: "توجد مسارات منشورة، لكن مستوى التأكيد أقل من الإصدارات الأكثر استقرارًا.",
        methods: ["psFree / WebKit", "Lapse", "Afterglow", "BD-JB"],
        note: "تحقق من دعم الأداة المحددة للإصدار الدقيق."
    },
    {
        version: "9.50", status: "needs-review",
        summary: "توجد مسارات منشورة، لكن مستوى التأكيد أقل من الإصدارات الأكثر استقرارًا.",
        methods: ["psFree / WebKit", "Lapse", "Afterglow", "BD-JB"],
        note: "تحقق من دعم الأداة المحددة للإصدار الدقيق."
    },
    {
        version: "9.51", status: "needs-review",
        summary: "توجد مسارات منشورة، لكن مستوى التأكيد أقل من الإصدارات الأكثر استقرارًا.",
        methods: ["psFree / WebKit", "Lapse", "Afterglow", "BD-JB"],
        note: "تحقق من دعم الأداة المحددة للإصدار الدقيق."
    },
    {
        version: "9.60", status: "stable",
        summary: "إصدار مدعوم بمسار عام معروف ضمن عائلة 9.xx.",
        methods: ["psFree / WebKit", "Lapse", "Afterglow", "BD-JB"],
        note: "لا يعني ذلك أن أي صفحة استضافة أو أي ملف Payload سيعمل تلقائيًا."
    },
    {
        version: "10.00", status: "supported",
        summary: "توجد مسارات عامة موثقة.",
        methods: ["CSSFontFace / WebKit", "Lapse", "Afterglow", "BD-JB"],
        note: "استخدم بناءً يذكر 10.00 صراحة."
    },
    {
        version: "10.01", status: "supported",
        summary: "توجد مسارات عامة موثقة.",
        methods: ["CSSFontFace / WebKit", "Lapse", "Afterglow", "BD-JB"],
        note: "استخدم بناءً يذكر 10.01 صراحة."
    },
    {
        version: "10.50", status: "supported",
        summary: "توجد مسارات عامة موثقة.",
        methods: ["CSSFontFace / WebKit", "Lapse", "Afterglow", "BD-JB"],
        note: "تحقق من التوافق الدقيق قبل تشغيل أي أداة."
    },
    {
        version: "10.70", status: "supported",
        summary: "توجد مسارات عامة موثقة.",
        methods: ["CSSFontFace / WebKit", "Lapse", "Afterglow", "BD-JB"],
        note: "تحقق من التوافق الدقيق قبل تشغيل أي أداة."
    },
    {
        version: "10.71", status: "supported",
        summary: "توجد مسارات عامة موثقة.",
        methods: ["CSSFontFace / WebKit", "Lapse", "Afterglow", "BD-JB"],
        note: "تحقق من التوافق الدقيق قبل تشغيل أي أداة."
    },
    {
        version: "11.00", status: "stable",
        summary: "إصدار معروف بتوفر مسارات عامة ناضجة نسبيًا.",
        methods: ["WebKit", "Lapse", "PPPwn", "Afterglow", "BD-JB"],
        note: "تتوفر عدة طرق؛ اختر الدليل الذي يطابق إصدار النظام بدقة."
    },
    {
        version: "11.02", status: "supported",
        summary: "توجد مسارات عامة موثقة.",
        methods: ["WebKit", "Lapse", "NetCtrl / Poopsploit", "Afterglow", "BD-JB"],
        note: "قد تختلف طريقة الدخول عن 11.00؛ لا تستخدم ملفات إصدار آخر."
    },
    {
        version: "11.50", status: "supported",
        summary: "توجد مسارات عامة منشورة لهذا الإصدار.",
        methods: ["Slopkit / WebKit", "Wobkot / WebKit", "BD-JB", "Vue After Free"],
        note: "وجود هذه المسارات لا يثبت أن ملفات Slopkit الموجودة في مشروعك مكتملة أو مختبرة على جهازك. هذه الصفحة لا تشغّلها تلقائيًا."
    },
    {
        version: "11.52", status: "supported",
        summary: "توجد مسارات عامة منشورة لهذا الإصدار.",
        methods: ["Slopkit / WebKit", "Wobkot / WebKit", "BD-JB", "Vue After Free"],
        note: "تحقق من ملف البناء المحدد؛ لا تفترض أن ملفات 11.50 و11.52 قابلة للتبادل."
    },
    {
        version: "12.00", status: "supported",
        summary: "توجد مسارات عامة موثقة.",
        methods: ["Slopkit / WebKit", "Wobkot / WebKit", "BD-JB", "Vue After Free"],
        note: "توجد أيضًا بدائل تعتمد على تطبيقات/ملفات حفظ في نطاقات محددة."
    },
    {
        version: "12.02", status: "stable",
        summary: "إصدار مذكور ضمن نطاق عدة مسارات عامة.",
        methods: ["Slopkit / WebKit", "Wobkot / WebKit", "BD-JB", "Lua Loader", "Vue After Free"],
        note: "تأكد من أن أداة HEN المختارة تدعم 12.02."
    },
    {
        version: "12.50", status: "supported",
        summary: "توجد مسارات عامة لكن سلسلة Kernel تختلف عن الإصدارات الأقدم.",
        methods: ["Slopkit / WebKit", "Wobkot / WebKit", "Poopsploit", "Relapse", "Afterglow", "BD-JB"],
        note: "لا تستخدم مسارات Lapse الخاصة بالإصدارات الأقدم على هذا الإصدار."
    },
    {
        version: "12.52", status: "supported",
        summary: "توجد مسارات عامة موثقة مع اختلافات خاصة بالإصدار.",
        methods: ["Slopkit / WebKit", "Wobkot / WebKit", "Poopsploit", "Relapse", "Afterglow", "BD-JB"],
        note: "راجع دليل 12.52 تحديدًا قبل أي تجربة."
    },
    {
        version: "13.00", status: "advanced",
        summary: "توجد مسارات منشورة، وبعضها مصنف كمسار متقدم/بحثي.",
        methods: ["Slopkit / WebKit", "Wobkot / WebKit", "Poopsploit", "Relapse", "Afterglow"],
        note: "لا تعتبر توفر ملف أو ISO وحده إثباتًا لنجاح سلسلة كاملة على كل جهاز."
    },
    {
        version: "13.02", status: "advanced",
        summary: "توجد مسارات منشورة متخصصة وتتطلب مطابقة دقيقة للإصدار.",
        methods: ["Slopkit / WebKit", "Wobkot / WebKit", "Relapse", "Afterglow", "Vue After Free"],
        note: "استخدم مواد الإصدار المحدد فقط؛ لا تستبدلها بملفات 13.00."
    },
    {
        version: "13.04", status: "advanced",
        summary: "توجد مراجع ومسارات خاصة بهذا الإصدار.",
        methods: ["WebKit", "Vue After Free", "Relapse / Afterglow بحسب البناء"],
        note: "راجع جدول المصدر وتفاصيل المشروع قبل اعتبار المسار جاهزًا."
    },
    {
        version: "13.50", status: "advanced",
        summary: "توجد مسارات WebKit منشورة، ومتطلبات Kernel/HEN تعتمد على البناء المحدد.",
        methods: ["Slopkit / WebKit", "Wobkot / WebKit", "مسارات Kernel محددة"],
        note: "لا تستخدم BD-JB أو ملفات إصدارات أقدم على افتراض أنها متوافقة."
    },
    {
        version: "13.52", status: "advanced",
        summary: "توجد مسارات منشورة متخصصة لهذا الإصدار.",
        methods: ["Slopkit / WebKit", "Wobkot / WebKit", "مسارات Kernel محددة"],
        note: "تحتاج مطابقة دقيقة بين إصدار WebKit وKernel وHEN."
    },
    {
        version: "14.00", status: "advanced",
        summary: "توجد مراجع WebKit وBD-JB ومسارات Kernel منشورة، مع متطلبات دقيقة.",
        methods: ["Slopkit / WebKit", "Wobkot / WebKit", "BD-JB", "Prolapse / Bonk / Afterglow بحسب البناء"],
        note: "لا يعني توفر هذه المراجع أن ملفًا عامًا واحدًا سيعمل لكل جهاز أو أن المسار بسيط."
    },
    {
        version: "14.02", status: "advanced",
        summary: "توجد مراجع WebKit ومسار Kernel منشور؛ راجع شروط البناء المحدد.",
        methods: ["Slopkit / WebKit", "Wobkot / WebKit", "Afterglow"],
        note: "لا تستخدم ملفات 14.00 دون أن يذكر المشروع 14.02 صراحة."
    },
    {
        version: "14.04", status: "advanced",
        summary: "يذكر جدول التوافق Slopkit للمتصفح وBlackpool لمسار Kernel.",
        methods: ["Slopkit (WebKit)", "Blackpool (Kernel)"],
        note: "لا يذكر الجدول Wobkot لهذا الإصدار. وجود مكونات استغلال منفصلة لا يثبت أن سلسلة HEN كاملة ستعمل على جهازك."
    },
    {
        version: "14.05", status: "experimental",
        summary: "يذكر الجدول FontCascadeFonts كاستغلال WebKit غير مستقر وتسريب معلومات Kernel باسم TBW.",
        methods: ["FontCascadeFonts UaF (WebKit)", "Routing Socket Information Leak (TBW)"],
        note: "وجود استغلال متصفح وتسريب معلومات Kernel لا يعني توفر سلسلة جيلبريك كاملة أو مستقرة. لا يوجد في هذه الصفحة تشغيل تلقائي."
    }
];

const firmwareSources = [
    {
        label: "جدول PS4 Exploit Chart",
        url: "https://consolemods.org/wiki/PS4:Exploit_Chart"
    },
    {
        label: "دليل PS4 Getting Started",
        url: "https://consolemods.org/wiki/Ps4_getting_started"
    }
];
