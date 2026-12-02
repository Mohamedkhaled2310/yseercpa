/**
 * One indexable page per service (/خدماتنا/<slug> and /services/<slug>).
 *
 * Copy is written around the phrases Saudi business owners actually type into Google
 * (ميزانية معتمدة، قوائم مالية مدققة، شهادة الزكاة، رفع الإقرار الضريبي، دفترة، محاسب خارجي …)
 * so each page can rank for its own service instead of competing on one long services page.
 * Plain data only: imported by the UI (client), metadata, sitemap, schema and llms.txt (server).
 */

export type ServiceFaq = { qAr: string; aAr: string; qEn: string; aEn: string }

export type ServicePage = {
  /** Matches `number` in serviceItems (lib/content.ts) */
  number: string
  slug: { ar: string; en: string }
  /** Visible H1 — carries the main search phrase */
  h1: { ar: string; en: string }
  title: { ar: string; en: string }
  description: { ar: string; en: string }
  keywords: { ar: readonly string[]; en: readonly string[] }
  intro: { ar: string; en: string }
  includes: { ar: readonly string[]; en: readonly string[] }
  audience: { ar: readonly string[]; en: readonly string[] }
  faqs: readonly ServiceFaq[]
  image: string
  imageAlt: { ar: string; en: string }
}

export const SERVICES_PARENT = { ar: '/خدماتنا', en: '/en/services' } as const

export const servicePages: readonly ServicePage[] = [
  {
    number: '01',
    slug: { ar: 'تأسيس-نظام-محاسبي', en: 'financial-setup' },
    h1: { ar: 'تأسيس النظام المحاسبي والمالي للمنشآت', en: 'Accounting System & Financial Setup' },
    title: {
      ar: 'تأسيس نظام محاسبي وشجرة حسابات للمنشآت | يسير بريدة',
      en: 'Accounting System Setup & Chart of Accounts | Yseer KSA',
    },
    description: {
      ar: 'نؤسس لمنشأتك نظامًا محاسبيًا متكاملًا: شجرة حسابات، سياسات وإجراءات مالية، اختيار وتهيئة البرنامج المحاسبي وتدريب موظفيك. خدمة للمنشآت في بريدة والقصيم والمملكة.',
      en: 'We set up a complete accounting system for your business: chart of accounts, financial policies and procedures, accounting software setup and staff training across Saudi Arabia.',
    },
    keywords: {
      ar: ['تأسيس نظام محاسبي', 'شجرة حسابات', 'تأسيس حسابات شركة جديدة', 'سياسات وإجراءات مالية', 'دليل الإجراءات المالية', 'تهيئة برنامج محاسبي', 'تطبيق نظام محاسبي للمؤسسة', 'محاسب لتأسيس شركة'],
      en: ['accounting system setup Saudi Arabia', 'chart of accounts', 'financial policies and procedures', 'accounting software implementation KSA', 'new company accounting setup'],
    },
    intro: {
      ar: 'البداية الصحيحة توفّر عليك سنوات من التصحيح. في خدمة التأسيس المالي نبني لمنشأتك الأساس الذي تقوم عليه كل الأرقام: شجرة حسابات تناسب نشاطك، ودورة مستندية واضحة، وسياسات وإجراءات مالية مكتوبة، ونظام محاسبي مهيأ ومتوافق مع متطلبات هيئة الزكاة والضريبة والجمارك والفوترة الإلكترونية، ثم ندرّب فريقك على العمل عليه باحتراف.',
      en: 'Starting right saves years of corrections. Our financial setup service builds the foundation every number in your business relies on: a chart of accounts designed for your activity, a clear document cycle, written financial policies and procedures, and an accounting system configured for ZATCA and e-invoicing requirements — then we train your team to run it confidently.',
    },
    includes: {
      ar: [
        'تصميم شجرة حسابات مخصصة لطبيعة نشاط المنشأة',
        'إعداد دليل السياسات والإجراءات المالية والدورة المستندية',
        'اختيار البرنامج المحاسبي المناسب وتهيئته وربطه بالفوترة الإلكترونية',
        'إدخال الأرصدة الافتتاحية وإعداد مراكز التكلفة',
        'تصميم نماذج التقارير المالية الشهرية للإدارة',
        'تدريب الموظفين على تشغيل النظام والإجراءات الجديدة',
      ],
      en: [
        'A chart of accounts designed for your business activity',
        'Financial policies, procedures and document-cycle manual',
        'Selecting, configuring and e-invoicing-enabling your accounting software',
        'Opening balances and cost-center setup',
        'Monthly management reporting templates',
        'Hands-on training for your staff on the system and procedures',
      ],
    },
    audience: {
      ar: ['الشركات والمؤسسات الجديدة في بداية نشاطها', 'المنشآت التي تعمل بدون نظام محاسبي أو بجداول إكسل', 'المنشآت التي تنتقل إلى برنامج محاسبي جديد', 'الشركات العائلية التي تريد فصل حسابات النشاط وتنظيمها'],
      en: ['New companies and establishments starting operations', 'Businesses running without a proper accounting system or on spreadsheets', 'Companies migrating to new accounting software', 'Family businesses that need organized, separated accounts'],
    },
    faqs: [
      {
        qAr: 'متى تحتاج منشأتي إلى تأسيس نظام محاسبي؟',
        aAr: 'يفضّل تأسيس النظام المحاسبي من أول يوم لبدء النشاط، أو فور ملاحظة صعوبة في معرفة الأرباح الفعلية، أو تأخر في رفع الإقرارات، أو اعتماد المنشأة على جداول يدوية لا تعطي صورة دقيقة عن وضعها المالي',
        qEn: 'When does my business need an accounting system setup?',
        aEn: 'Ideally from day one of operations, or as soon as you struggle to know your real profit, file returns late, or rely on manual spreadsheets that do not give an accurate financial picture',
      },
      {
        qAr: 'هل تساعدون في اختيار البرنامج المحاسبي المتوافق مع الفوترة الإلكترونية؟',
        aAr: 'نعم، نقيّم احتياج المنشأة وحجم عملياتها ونرشّح البرنامج المناسب المعتمد للربط مع منصة فاتورة، ثم نتولى تهيئته وإعداد الحسابات والتقارير عليه',
        qEn: 'Do you help choose e-invoicing compliant accounting software?',
        aEn: 'Yes. We assess your needs and transaction volume, recommend software approved for integration with ZATCA’s FATOORA platform, then configure accounts and reports on it',
      },
      {
        qAr: 'كم يستغرق تأسيس النظام المحاسبي؟',
        aAr: 'تختلف المدة حسب حجم المنشأة وعدد فروعها وطبيعة نشاطها، وغالبًا ما تُنجز المنشآت الصغيرة والمتوسطة خلال أسابيع قليلة، ونحدد جدولًا زمنيًا واضحًا في عرض السعر',
        qEn: 'How long does an accounting system setup take?',
        aEn: 'It depends on company size, branches and activity. Small and medium businesses are usually completed within a few weeks, and we set a clear timeline in our proposal',
      },
    ],
    image: '/brand/consultant-desk.webp',
    imageAlt: { ar: 'مستشار مالي من يسير يعمل على تأسيس نظام محاسبي لمنشأة', en: 'Yseer financial consultant setting up an accounting system' },
  },
  {
    number: '02',
    slug: { ar: 'الزكاة-والضريبة', en: 'zakat-tax' },
    h1: { ar: 'خدمات الزكاة وضريبة القيمة المضافة والفوترة الإلكترونية', en: 'Zakat, VAT & E-Invoicing Services' },
    title: {
      ar: 'الإقرار الزكوي والضريبي وضريبة القيمة المضافة | يسير',
      en: 'Zakat Returns, VAT Filing & ZATCA Services | Yseer',
    },
    description: {
      ar: 'تسجيل في هيئة الزكاة والضريبة والجمارك، رفع إقرارات ضريبة القيمة المضافة والإقرار الزكوي، الاعتراض على الربط الزكوي، شهادة الزكاة والفوترة الإلكترونية. بريدة والقصيم.',
      en: 'ZATCA registration, VAT and Zakat return filing, Zakat assessment objections, Zakat certificate and e-invoicing compliance for Saudi businesses.',
    },
    keywords: {
      ar: ['الإقرار الزكوي', 'رفع الإقرار الضريبي', 'ضريبة القيمة المضافة', 'التسجيل في ضريبة القيمة المضافة', 'شهادة الزكاة', 'الاعتراض على الربط الزكوي', 'غرامات ضريبة القيمة المضافة', 'هيئة الزكاة والضريبة والجمارك', 'الفوترة الإلكترونية المرحلة الثانية', 'محاسب زكاة وضريبة بريدة', 'مستشار ضريبي القصيم'],
      en: ['Zakat return Saudi Arabia', 'VAT filing KSA', 'VAT registration Saudi Arabia', 'ZATCA objection', 'Zakat certificate', 'tax consultant Buraydah', 'ZATCA e-invoicing phase 2'],
    },
    intro: {
      ar: 'نتولى عنك كل ما يتعلق بهيئة الزكاة والضريبة والجمارك من البداية للنهاية: التسجيل أو إلغاء التسجيل في ضريبة القيمة المضافة، ومراجعة الفواتير ورفع الإقرارات الضريبية في مواعيدها، وإعداد الإقرار الزكوي السنوي واستخراج شهادة الزكاة، والاعتراض على الربوط والمتابعة في النزاعات حتى إغلاقها، مع التأكد من جاهزية فواتيرك لمتطلبات الفوترة الإلكترونية. هدفنا أن تبقى منشأتك ملتزمة وبعيدة عن الغرامات.',
      en: 'We handle everything related to the Zakat, Tax and Customs Authority (ZATCA) end to end: VAT registration or deregistration, reviewing invoices and filing VAT returns on time, preparing the annual Zakat return and obtaining your Zakat certificate, objecting to assessments and following disputes to closure, and making sure your invoicing meets e-invoicing requirements. Our goal is to keep your business compliant and free of penalties.',
    },
    includes: {
      ar: [
        'التسجيل وإلغاء التسجيل في ضريبة القيمة المضافة',
        'مراجعة الفواتير والمطابقة ورفع إقرارات ضريبة القيمة المضافة شهريًا أو ربع سنويًا',
        'إعداد الإقرار الزكوي السنوي ورفعه واستخراج شهادة الزكاة',
        'الاعتراض على الربط الزكوي والضريبي ومتابعة النزاعات',
        'دراسة جاهزية المنشأة للفوترة الإلكترونية (فاتورة) بمرحلتيها',
        'استشارات ضريبية وقائية لتجنب الغرامات وفروقات الفحص',
      ],
      en: [
        'VAT registration and deregistration',
        'Invoice review, reconciliation and monthly or quarterly VAT returns',
        'Annual Zakat return filing and Zakat certificate',
        'Objections to Zakat and tax assessments and dispute follow-up',
        'E-invoicing (FATOORA) readiness review for both phases',
        'Preventive tax advisory to avoid penalties and inspection variances',
      ],
    },
    audience: {
      ar: ['المنشآت الملزمة أو الراغبة في التسجيل في ضريبة القيمة المضافة', 'الشركات والمؤسسات المطالبة بتقديم الإقرار الزكوي سنويًا', 'المنشآت التي وصلها ربط أو غرامة من الهيئة وتحتاج للاعتراض', 'المنشآت التي تحتاج شهادة زكاة للمناقصات والعقود الحكومية'],
      en: ['Businesses required or wishing to register for VAT', 'Companies that must file an annual Zakat return', 'Businesses that received a ZATCA assessment or penalty and need to object', 'Businesses that need a Zakat certificate for tenders and government contracts'],
    },
    faqs: [
      {
        qAr: 'متى يلزمني التسجيل في ضريبة القيمة المضافة؟',
        aAr: 'يكون التسجيل إلزاميًا إذا تجاوزت قيمة توريداتك الخاضعة للضريبة 375,000 ريال خلال 12 شهرًا، ويحق لك التسجيل اختياريًا إذا تجاوزت 187,500 ريال. نساعدك في تقييم وضعك وإتمام التسجيل بشكل صحيح',
        qEn: 'When must I register for VAT in Saudi Arabia?',
        aEn: 'Registration is mandatory when your taxable supplies exceed SAR 375,000 over 12 months, and optional above SAR 187,500. We assess your position and complete the registration correctly',
      },
      {
        qAr: 'ما آخر موعد لتقديم الإقرار الزكوي؟',
        aAr: 'يُقدَّم الإقرار الزكوي خلال 120 يومًا من نهاية السنة المالية للمنشأة، والتأخير قد يترتب عليه غرامات ويؤخر حصولك على شهادة الزكاة. نجهز الإقرار مبكرًا لتجنب أي تأخير',
        qEn: 'What is the deadline for filing the Zakat return?',
        aEn: 'The Zakat return is due within 120 days of your financial year-end. Delays can lead to penalties and hold up your Zakat certificate, so we prepare it early',
      },
      {
        qAr: 'هل يمكن الاعتراض على الربط الزكوي أو غرامة ضريبية من الهيئة؟',
        aAr: 'نعم، يحق للمنشأة الاعتراض خلال المدة النظامية المحددة من تاريخ الإخطار. ندرس الربط ونجهز مذكرة الاعتراض والمستندات المؤيدة ونتابعها مع الهيئة ولجان الفصل حتى صدور القرار',
        qEn: 'Can I object to a Zakat assessment or VAT penalty?',
        aEn: 'Yes, within the statutory period from the notification date. We study the assessment, prepare the objection memo and supporting documents, and follow it up with ZATCA and the dispute committees until a decision is issued',
      },
    ],
    image: '/brand/contract-signing.webp',
    imageAlt: { ar: 'إعداد الإقرار الزكوي والضريبي مع مستشار يسير', en: 'Preparing Zakat and VAT returns with a Yseer advisor' },
  },
  {
    number: '03',
    slug: { ar: 'مسك-الدفاتر', en: 'bookkeeping' },
    h1: { ar: 'مسك الدفاتر والقيود المحاسبية للمنشآت', en: 'Bookkeeping Services for Saudi Businesses' },
    title: {
      ar: 'مسك الدفاتر ومحاسب خارجي للمؤسسات والشركات | يسير',
      en: 'Bookkeeping & Outsourced Accountant in Saudi Arabia | Yseer',
    },
    description: {
      ar: 'محاسب خارجي لمنشأتك بدل التوظيف: تسجيل القيود اليومية، التسويات البنكية، أرشفة المستندات وإعداد التقارير الشهرية على برنامجك المحاسبي. للمؤسسات والشركات في القصيم والمملكة.',
      en: 'An outsourced accountant instead of a full-time hire: daily journal entries, bank reconciliations, document archiving and monthly reports on your accounting software.',
    },
    keywords: {
      ar: ['مسك دفاتر', 'مسك الدفاتر المحاسبية', 'محاسب خارجي', 'محاسب عن بعد', 'محاسب بدوام جزئي للمؤسسة', 'دفترة', 'تسجيل القيود اليومية', 'تسوية بنكية', 'خدمات محاسبية للمؤسسات الصغيرة', 'مكتب محاسبة بريدة'],
      en: ['bookkeeping services Saudi Arabia', 'outsourced accountant KSA', 'remote accountant Saudi', 'bank reconciliation', 'monthly bookkeeping Buraydah'],
    },
    intro: {
      ar: 'بدل ما تتحمل تكلفة توظيف محاسب بدوام كامل، نكون نحن قسم المحاسبة لمنشأتك. نسجّل القيود اليومية ونطابق الحسابات البنكية ونؤرشف المستندات ورقيًا وإلكترونيًا على البرنامج المحاسبي الذي تستخدمه، ونسلّمك تقارير شهرية واضحة تعرف منها أرباحك ومصاريفك ووضع السيولة، وتكون دفاترك جاهزة دائمًا للإقرارات الضريبية والزكوية والمراجعة.',
      en: 'Instead of carrying the cost of a full-time accountant, we become your accounting department. We record daily entries, reconcile bank accounts and archive documents physically and electronically on the accounting software you use, then deliver clear monthly reports on profit, expenses and cash — keeping your books always ready for tax and Zakat returns and audit.',
    },
    includes: {
      ar: [
        'تسجيل القيود اليومية للمبيعات والمشتريات والمصروفات',
        'التسويات البنكية الشهرية ومطابقة حسابات العملاء والموردين',
        'أرشفة المستندات المالية ورقيًا وإلكترونيًا',
        'إعداد ميزان المراجعة والتقارير المالية الشهرية',
        'متابعة الرواتب والعهد والمخزون حسب احتياج المنشأة',
        'تجهيز الدفاتر للإقرار الضريبي والزكوي وللمراجع الخارجي',
      ],
      en: [
        'Daily entries for sales, purchases and expenses',
        'Monthly bank reconciliations and customer / supplier account matching',
        'Physical and electronic archiving of financial documents',
        'Trial balance and monthly financial reports',
        'Payroll, petty cash and inventory tracking as needed',
        'Books prepared for VAT, Zakat and external audit',
      ],
    },
    audience: {
      ar: ['المؤسسات والشركات الصغيرة والمتوسطة التي لا تحتاج محاسبًا متفرغًا', 'أصحاب المحلات والمطاعم والمقاهي والمتاجر الإلكترونية', 'المنشآت التي تراكمت عليها قيود سنوات سابقة وتحتاج لتسويتها', 'المنشآت التي تريد تقارير شهرية دقيقة لاتخاذ القرار'],
      en: ['Small and medium businesses that do not need a full-time accountant', 'Shops, restaurants, cafés and e-commerce stores', 'Businesses with backlogged entries from previous years', 'Owners who want accurate monthly reports for decisions'],
    },
    faqs: [
      {
        qAr: 'هل المحاسب الخارجي أوفر من توظيف محاسب في المنشأة؟',
        aAr: 'في أغلب المنشآت الصغيرة والمتوسطة نعم؛ فأنت تدفع مقابل الخدمة فقط دون تكاليف التوظيف والتأمينات والإجازات، وتحصل على فريق متخصص بدل شخص واحد مع إشراف ومراجعة مستمرة',
        qEn: 'Is an outsourced accountant cheaper than hiring one?',
        aEn: 'For most small and medium businesses, yes. You pay only for the service, without hiring, GOSI and leave costs, and you get a specialized team with continuous review instead of one person',
      },
      {
        qAr: 'على أي برنامج محاسبي تعملون؟',
        aAr: 'نعمل على البرنامج المحاسبي الذي تستخدمه منشأتك حاليًا، وإذا لم يكن لديك برنامج نرشّح لك برنامجًا مناسبًا ومتوافقًا مع الفوترة الإلكترونية ونتولى تهيئته',
        qEn: 'Which accounting software do you work on?',
        aEn: 'We work on the software your business already uses. If you have none, we recommend a suitable e-invoicing compliant system and set it up for you',
      },
      {
        qAr: 'هل يمكنكم تسوية دفاتر السنوات السابقة المتأخرة؟',
        aAr: 'نعم، نعيد بناء الحسابات المتأخرة من المستندات المتاحة ونطابقها مع كشوف البنك والإقرارات المقدمة سابقًا حتى تصبح الدفاتر محدثة وجاهزة للمراجعة',
        qEn: 'Can you catch up on backlogged books from previous years?',
        aEn: 'Yes. We rebuild backlogged accounts from available documents and reconcile them with bank statements and previously filed returns until your books are up to date and audit-ready',
      },
    ],
    image: '/brand/team-laptops.webp',
    imageAlt: { ar: 'فريق محاسبين من يسير يعمل على مسك الدفاتر وتسجيل القيود', en: 'Yseer accountants working on bookkeeping and journal entries' },
  },
  {
    number: '04',
    slug: { ar: 'مراجعة-وتدقيق-الحسابات', en: 'audit-assurance' },
    h1: { ar: 'مراجعة الحسابات وتدقيق القوائم المالية', en: 'External Audit & Audited Financial Statements' },
    title: {
      ar: 'مراجع حسابات وقوائم مالية معتمدة في بريدة | يسير',
      en: 'External Audit & Audited Financial Statements | Yseer',
    },
    description: {
      ar: 'مراجعة خارجية مستقلة وإصدار قوائم مالية مدققة (ميزانية معتمدة) للبنوك والتمويل والمناقصات والإقرار الزكوي ووزارة التجارة. مراجع حسابات قانوني في بريدة والقصيم.',
      en: 'Independent external audit and audited financial statements for banks, financing, tenders, Zakat filing and the Ministry of Commerce. Auditors in Buraydah, Al Qassim.',
    },
    keywords: {
      ar: ['مراجع حسابات', 'مراجع قانوني', 'محاسب قانوني بريدة', 'قوائم مالية معتمدة', 'ميزانية معتمدة', 'ميزانية مدققة', 'اعتماد القوائم المالية', 'تدقيق القوائم المالية', 'قوائم مالية للبنك', 'قوائم مالية للتمويل', 'مكتب مراجعة حسابات القصيم', 'تقرير مراجع الحسابات'],
      en: ['external auditor Saudi Arabia', 'audited financial statements KSA', 'chartered accountant Buraydah', 'audit firm Al Qassim', 'financial statement audit', 'auditor report'],
    },
    intro: {
      ar: 'تحتاج قوائم مالية معتمدة للبنك أو لجهة تمويل أو لمناقصة أو لرفعها على قوائم وزارة التجارة والإقرار الزكوي؟ نقدّم مراجعة خارجية مستقلة وفق معايير المراجعة المعتمدة في المملكة، نفحص فيها السجلات والمعاملات ونتحقق من سلامة القوائم المالية وعدالة عرضها وفق المعايير الدولية للتقرير المالي (IFRS) المعتمدة، ثم نصدر تقرير المراجع المستقل الذي يمنح أرقامك ثقة الجهات الرسمية والممولين والشركاء.',
      en: 'Need audited financial statements for a bank, financing, a tender, or for the Ministry of Commerce and your Zakat return? We perform an independent external audit under auditing standards endorsed in Saudi Arabia, examining records and transactions and verifying that your statements are fairly presented under IFRS as endorsed in the Kingdom — then issue an independent auditor’s report that gives your numbers the trust of regulators, lenders and partners.',
    },
    includes: {
      ar: [
        'المراجعة الخارجية السنوية للقوائم المالية',
        'إصدار تقرير المراجع المستقل والقوائم المالية المدققة',
        'قوائم مالية معتمدة للبنوك وجهات التمويل والمناقصات',
        'رفع القوائم المالية على منصة قوائم بوزارة التجارة',
        'خطاب الإدارة بالملاحظات وتوصيات تحسين الرقابة الداخلية',
        'مهام الفحص المحدود والإجراءات المتفق عليها عند الحاجة',
      ],
      en: [
        'Annual external audit of financial statements',
        'Independent auditor’s report and audited statements',
        'Audited statements for banks, financing bodies and tenders',
        'Uploading statements to the Ministry of Commerce Qawaem platform',
        'Management letter with internal control recommendations',
        'Review engagements and agreed-upon procedures when needed',
      ],
    },
    audience: {
      ar: ['الشركات الملزمة نظامًا بتعيين مراجع حسابات', 'المنشآت التي تطلب تمويلًا من البنوك أو الصناديق', 'المنشآت المتقدمة للمناقصات والمنافسات الحكومية', 'الجمعيات والمؤسسات غير الربحية والشركات العائلية'],
      en: ['Companies legally required to appoint an auditor', 'Businesses applying for bank or fund financing', 'Businesses bidding for government tenders', 'Non-profits, associations and family companies'],
    },
    faqs: [
      {
        qAr: 'ما الفرق بين القوائم المالية المعتمدة وغير المعتمدة؟',
        aAr: 'القوائم المعتمدة (المدققة) هي التي فحصها مراجع حسابات مستقل وأصدر عليها تقريره، وهي المطلوبة من البنوك والجهات الحكومية ووزارة التجارة، أما غير المعتمدة فهي قوائم تعدها الإدارة أو محاسبها دون فحص مستقل',
        qEn: 'What is the difference between audited and unaudited financial statements?',
        aEn: 'Audited statements have been examined by an independent auditor who issued a report on them — this is what banks, government entities and the Ministry of Commerce require. Unaudited statements are prepared by management or its accountant without independent examination',
      },
      {
        qAr: 'كم تستغرق مراجعة القوائم المالية وإصدار التقرير؟',
        aAr: 'تعتمد المدة على حجم المنشأة وجاهزية دفاترها، وعادةً ما تُنجز مراجعة المنشآت الصغيرة والمتوسطة خلال أسابيع قليلة من استلام المستندات كاملة، ونلتزم بالمواعيد النظامية للإقرار الزكوي ووزارة التجارة',
        qEn: 'How long does an audit take?',
        aEn: 'It depends on company size and how ready the books are. Small and medium business audits are usually completed within a few weeks of receiving complete documents, and we keep to Zakat and Ministry of Commerce deadlines',
      },
      {
        qAr: 'كم سعر اعتماد القوائم المالية؟',
        aAr: 'تُحدد أتعاب المراجعة حسب حجم المنشأة وعدد عملياتها ونشاطها وجاهزية دفاترها. تواصل معنا وسنرسل لك عرض سعر واضحًا ومخصصًا خلال يوم عمل واحد',
        qEn: 'How much does an audit cost?',
        aEn: 'Audit fees depend on company size, transaction volume, activity and how ready the books are. Contact us and we will send a clear, tailored quote within one business day',
      },
    ],
    image: '/brand/hero-finance.webp',
    imageAlt: { ar: 'مراجعة وتدقيق القوائم المالية لدى يسير محاسبون قانونيون', en: 'Audit and review of financial statements at Yseer' },
  },
  {
    number: '05',
    slug: { ar: 'التحليل-المالي', en: 'financial-analysis' },
    h1: { ar: 'التحليل المالي ودراسة الأداء والتنبؤ', en: 'Financial Analysis & Performance Insights' },
    title: {
      ar: 'التحليل المالي وتقارير الأداء ودراسات الجدوى | يسير',
      en: 'Financial Analysis & Performance Reporting | Yseer KSA',
    },
    description: {
      ar: 'نحلل قوائمك المالية ونحوّل أرقامك إلى مؤشرات أداء وتقارير واضحة: الربحية، السيولة، التكاليف، الموازنات التقديرية والتنبؤ المالي لاتخاذ قرارات أدق.',
      en: 'We analyze your financial statements and turn numbers into clear KPIs and reports: profitability, liquidity, costs, budgets and forecasts for better decisions.',
    },
    keywords: {
      ar: ['التحليل المالي', 'تحليل القوائم المالية', 'النسب المالية', 'تقارير مالية للإدارة', 'موازنة تقديرية', 'تحليل التكاليف', 'تنبؤ مالي', 'مستشار مالي بريدة', 'استشارات مالية للشركات'],
      en: ['financial analysis Saudi Arabia', 'financial statement analysis', 'budgeting and forecasting', 'management reporting', 'financial advisor Buraydah'],
    },
    intro: {
      ar: 'الأرقام وحدها لا تكفي؛ المهم ماذا تخبرك. في خدمة التحليل المالي نعالج بيانات منشأتك المالية ونحوّلها إلى مؤشرات واضحة عن الربحية والسيولة والتكاليف وكفاءة التشغيل، نقيّم أداءك في الماضي والحاضر ونبني موازنات وتوقعات للمستقبل، لتتخذ قرارات التوسع والتسعير والتمويل وأنت ترى الصورة كاملة.',
      en: 'Numbers alone are not enough — what matters is what they tell you. Our financial analysis service processes your financial data into clear indicators on profitability, liquidity, costs and operating efficiency, evaluates past and present performance, and builds budgets and forecasts, so you make expansion, pricing and financing decisions with the full picture.',
    },
    includes: {
      ar: [
        'تحليل القوائم المالية والنسب المالية الأساسية',
        'تحليل الربحية حسب المنتج أو الفرع أو العميل',
        'تحليل التكاليف ونقطة التعادل',
        'إعداد الموازنات التقديرية ومتابعة الانحرافات',
        'التنبؤ بالتدفقات النقدية والسيولة',
        'لوحات وتقارير أداء دورية للإدارة والشركاء',
      ],
      en: [
        'Financial statement and key ratio analysis',
        'Profitability by product, branch or customer',
        'Cost and break-even analysis',
        'Budget preparation and variance tracking',
        'Cash-flow and liquidity forecasting',
        'Periodic performance dashboards for management and partners',
      ],
    },
    audience: {
      ar: ['أصحاب المنشآت الذين يريدون فهم أين تذهب أرباحهم', 'الشركات التي تخطط للتوسع أو فتح فروع جديدة', 'المنشآت التي تستعد لطلب تمويل أو دخول شريك', 'مجالس الإدارة والشركاء الذين يحتاجون تقارير أداء دورية'],
      en: ['Owners who want to understand where their profit goes', 'Companies planning expansion or new branches', 'Businesses preparing for financing or a new partner', 'Boards and partners who need periodic performance reports'],
    },
    faqs: [
      {
        qAr: 'ما الفائدة من التحليل المالي لمنشأة صغيرة؟',
        aAr: 'يكشف التحليل المالي المنتجات أو الفروع الخاسرة والمصروفات غير الضرورية ومشاكل السيولة مبكرًا، ويساعدك على التسعير الصحيح والتخطيط للنمو بدل الاعتماد على التقدير الشخصي',
        qEn: 'Why does a small business need financial analysis?',
        aEn: 'It reveals loss-making products or branches, unnecessary expenses and cash problems early, and helps you price correctly and plan growth instead of relying on guesswork',
      },
      {
        qAr: 'هل تعدّون موازنات تقديرية وتوقعات مالية؟',
        aAr: 'نعم، نبني موازنة تقديرية سنوية وتوقعات للتدفقات النقدية مبنية على بيانات منشأتك الفعلية، ونتابع الانحرافات معك بشكل دوري',
        qEn: 'Do you prepare budgets and financial forecasts?',
        aEn: 'Yes. We build an annual budget and cash-flow forecasts based on your actual data, and review variances with you periodically',
      },
    ],
    image: '/brand/office-lounge.webp',
    imageAlt: { ar: 'جلسة تحليل مالي وتقارير أداء مع فريق يسير', en: 'Financial analysis and performance review session with Yseer' },
  },
  {
    number: '06',
    slug: { ar: 'الإشراف-المحاسبي', en: 'accounting-supervision' },
    h1: { ar: 'الإشراف المحاسبي ومتابعة محاسبي المنشأة', en: 'Accounting Supervision & Oversight' },
    title: {
      ar: 'الإشراف المحاسبي ومراجعة عمل المحاسبين | يسير',
      en: 'Accounting Supervision & Review of In-House Accountants | Yseer',
    },
    description: {
      ar: 'إشراف محاسبي دوري على محاسبي منشأتك: مراجعة القيود والتسويات، ضبط الإقفال الشهري، وتقارير خالية من الأخطاء جاهزة للإقرارات والمراجعة.',
      en: 'Periodic supervision of your in-house accountants: reviewing entries and reconciliations, controlling month-end close, and error-free reports ready for returns and audit.',
    },
    keywords: {
      ar: ['الإشراف المحاسبي', 'مراجعة داخلية', 'مراجعة عمل المحاسب', 'مدير مالي بدوام جزئي', 'الإقفال الشهري', 'ضبط الحسابات', 'رقابة مالية'],
      en: ['accounting supervision', 'part-time finance manager Saudi Arabia', 'month-end close review', 'outsourced CFO KSA'],
    },
    intro: {
      ar: 'لديك محاسب في المنشأة لكن لست متأكدًا من دقة عمله؟ في خدمة الإشراف المحاسبي نكون بمثابة مدير مالي بدوام جزئي: نراجع القيود والتسويات بشكل دوري، ونضبط الإقفال الشهري، ونوجّه المحاسبين ونطوّر طريقة عملهم، لتصلك تقارير خالية من الأخطاء وتكون دفاترك جاهزة دائمًا للإقرارات والمراجعة الخارجية.',
      en: 'Have an in-house accountant but unsure about the accuracy of their work? Our accounting supervision acts like a part-time finance manager: we review entries and reconciliations periodically, control the month-end close, and guide and develop your accountants — so you receive error-free reports and books that are always ready for returns and external audit.',
    },
    includes: {
      ar: [
        'مراجعة دورية للقيود والتسويات البنكية والحسابات',
        'ضبط إجراءات الإقفال الشهري والسنوي',
        'متابعة التزام المحاسبين بالسياسات والإجراءات',
        'تصحيح الأخطاء المحاسبية وتوجيه الفريق',
        'مراجعة الإقرارات الضريبية قبل رفعها',
        'تقرير إشرافي دوري للإدارة بالملاحظات والتوصيات',
      ],
      en: [
        'Periodic review of entries, bank reconciliations and accounts',
        'Month-end and year-end close procedures',
        'Monitoring accountants’ compliance with policies',
        'Correcting accounting errors and coaching the team',
        'Reviewing tax returns before filing',
        'Periodic supervision report with findings for management',
      ],
    },
    audience: {
      ar: ['المنشآت التي لديها محاسب أو فريق محاسبة داخلي', 'الشركات التي تحتاج مديرًا ماليًا دون تكلفة التفرغ', 'المنشآت التي تكررت فيها أخطاء التقارير أو الإقرارات'],
      en: ['Businesses with an in-house accountant or team', 'Companies that need a finance manager without full-time cost', 'Businesses with recurring reporting or filing errors'],
    },
    faqs: [
      {
        qAr: 'ما الفرق بين الإشراف المحاسبي ومسك الدفاتر؟',
        aAr: 'في مسك الدفاتر نقوم نحن بالعمل المحاسبي كاملًا، أما في الإشراف المحاسبي فيبقى العمل لدى محاسبي منشأتك ونتولى نحن مراجعته وتوجيهه وضمان دقته',
        qEn: 'How is accounting supervision different from bookkeeping?',
        aEn: 'With bookkeeping we do the accounting work ourselves. With supervision your own accountants keep doing the work, and we review, guide and ensure its accuracy',
      },
      {
        qAr: 'كم مرة تتم زيارة أو مراجعة عمل المحاسبين؟',
        aAr: 'نحدد دورية الإشراف (أسبوعيًا أو شهريًا) حسب حجم العمليات واحتياج المنشأة، ويمكن أن يكون الإشراف ميدانيًا أو عن بعد',
        qEn: 'How often do you review the accountants’ work?',
        aEn: 'We agree on weekly or monthly supervision depending on transaction volume and needs, either on site or remotely',
      },
    ],
    image: '/brand/meeting-women.webp',
    imageAlt: { ar: 'اجتماع إشراف محاسبي ومراجعة أعمال المحاسبين في يسير', en: 'Accounting supervision meeting at Yseer' },
  },
  {
    number: '07',
    slug: { ar: 'حوكمة-الشركات', en: 'governance' },
    h1: { ar: 'حوكمة الشركات والشركات العائلية', en: 'Corporate & Family Business Governance' },
    title: {
      ar: 'حوكمة الشركات العائلية والرقابة الداخلية | يسير',
      en: 'Corporate Governance & Internal Controls in KSA | Yseer',
    },
    description: {
      ar: 'نبني أنظمة حوكمة ورقابة داخلية لشركتك: الهيكل التنظيمي، مصفوفة الصلاحيات، السياسات والإجراءات، دستور الشركة العائلية وضوابط الامتثال لتقليل المخاطر.',
      en: 'We build governance and internal control systems: organizational structure, authority matrix, policies and procedures, family charters and compliance controls.',
    },
    keywords: {
      ar: ['حوكمة الشركات', 'حوكمة الشركات العائلية', 'دستور العائلة', 'الرقابة الداخلية', 'مصفوفة الصلاحيات', 'الهيكل التنظيمي', 'لائحة الحوكمة', 'السياسات والإجراءات', 'إدارة المخاطر'],
      en: ['corporate governance Saudi Arabia', 'family business governance KSA', 'internal controls', 'delegation of authority matrix', 'policies and procedures'],
    },
    intro: {
      ar: 'نمو الشركة بدون حوكمة يعني تداخل الصلاحيات وضعف الرقابة وارتفاع المخاطر، خاصة في الشركات العائلية. نساعدك في بناء منظومة حوكمة عملية تضمن الشفافية وتضبط الصلاحيات: هيكل تنظيمي واضح، ومصفوفة صلاحيات، وسياسات وإجراءات مكتوبة، وضوابط رقابة داخلية وامتثال، لتؤسس كيانًا منظمًا ومستدامًا قادرًا على الانتقال بين الأجيال.',
      en: 'Growing without governance means overlapping authority, weak controls and higher risk — especially in family businesses. We help you build a practical governance framework that ensures transparency and controls authority: a clear organizational structure, an authority matrix, written policies and procedures, and internal control and compliance measures, for a well-organized, sustainable entity.',
    },
    includes: {
      ar: [
        'تصميم الهيكل التنظيمي والوصف الوظيفي',
        'إعداد مصفوفة الصلاحيات المالية والإدارية',
        'كتابة السياسات والإجراءات وضوابط الرقابة الداخلية',
        'إعداد لائحة الحوكمة ودستور الشركة العائلية',
        'تقييم المخاطر التشغيلية وخطط معالجتها',
        'متابعة الامتثال للأنظمة واللوائح المعمول بها',
      ],
      en: [
        'Organizational structure and job descriptions',
        'Financial and administrative authority matrix',
        'Policies, procedures and internal controls',
        'Governance regulations and family business charter',
        'Operational risk assessment and mitigation plans',
        'Compliance monitoring with applicable regulations',
      ],
    },
    audience: {
      ar: ['الشركات العائلية في مرحلة النمو أو انتقال الإدارة', 'الشركات التي تستعد لدخول مستثمرين أو التحول لشركة مساهمة', 'المنشآت التي تعاني من تداخل الصلاحيات وضعف الرقابة', 'الجمعيات والمؤسسات غير الربحية'],
      en: ['Family businesses growing or passing to the next generation', 'Companies preparing for investors or conversion to a joint-stock company', 'Businesses with overlapping authority and weak controls', 'Non-profits and associations'],
    },
    faqs: [
      {
        qAr: 'لماذا تحتاج الشركات العائلية إلى الحوكمة؟',
        aAr: 'تحمي الحوكمة الشركة العائلية من النزاعات وتفصل بين الملكية والإدارة، وتحدد آليات اتخاذ القرار وتوزيع الأرباح وانتقال الإدارة بين الأجيال، مما يضمن استمرار الشركة ونموها',
        qEn: 'Why do family businesses need governance?',
        aEn: 'Governance protects family businesses from disputes, separates ownership from management, and defines decision-making, profit distribution and succession — ensuring the business continues and grows',
      },
      {
        qAr: 'ما هي مصفوفة الصلاحيات؟',
        aAr: 'هي وثيقة تحدد من يملك صلاحية اعتماد كل نوع من القرارات والمصروفات وحدودها المالية، وتعد من أهم أدوات الرقابة الداخلية لتقليل الأخطاء ومنع التجاوزات',
        qEn: 'What is an authority matrix?',
        aEn: 'A document that defines who can approve each type of decision and expense, and up to what amount. It is one of the most important internal control tools for reducing errors and preventing abuse',
      },
    ],
    image: '/brand/handshake-office.webp',
    imageAlt: { ar: 'اتفاق على تطبيق الحوكمة في شركة بالتعاون مع يسير', en: 'Agreeing a governance framework with Yseer' },
  },
  {
    number: '08',
    slug: { ar: 'الدعم-الإداري', en: 'administrative-support' },
    h1: { ar: 'الدعم الإداري وتنظيم العمليات', en: 'Administrative Support & Process Design' },
    title: {
      ar: 'الدعم الإداري وتنظيم إجراءات العمل للمنشآت | يسير',
      en: 'Administrative Support & Business Process Design | Yseer',
    },
    description: {
      ar: 'ننظم المهام والعمليات الإدارية في منشأتك ونبني إجراءات عمل واضحة ترفع كفاءة الفريق وتدعم استقرار الأداء ونمو الأعمال في القصيم والمملكة.',
      en: 'We organize your administrative tasks and operations and build clear procedures that raise team efficiency and support stable growth.',
    },
    keywords: {
      ar: ['الدعم الإداري', 'تنظيم العمليات الإدارية', 'إجراءات العمل', 'تطوير الأعمال', 'استشارات إدارية', 'تنظيم المنشآت الصغيرة'],
      en: ['administrative support Saudi Arabia', 'business process design', 'operational procedures', 'management consulting KSA'],
    },
    intro: {
      ar: 'كثير من المنشآت تتعثر بسبب الفوضى الإدارية لا بسبب السوق. نساعدك على تنظيم المهام والعمليات الإدارية وتوزيع المسؤوليات وبناء إجراءات عمل واضحة ومكتوبة، بما يرفع كفاءة فريقك ويقلل الاعتماد على الأشخاص، ويهيئ منشأتك للنمو المستدام.',
      en: 'Many businesses stumble because of administrative chaos rather than the market. We help organize tasks and operations, assign responsibilities and build clear written procedures — raising team efficiency, reducing dependence on individuals and preparing your business for sustainable growth.',
    },
    includes: {
      ar: [
        'تحليل العمليات الإدارية الحالية وتحديد نقاط الضعف',
        'بناء إجراءات عمل مكتوبة ونماذج موحدة',
        'توزيع المهام والمسؤوليات بين الفريق',
        'تنظيم الأرشفة والمراسلات والملفات',
        'مؤشرات أداء لمتابعة كفاءة العمليات',
      ],
      en: [
        'Analysis of current administrative processes and gaps',
        'Written procedures and standardized forms',
        'Clear allocation of tasks and responsibilities',
        'Organized archiving, correspondence and filing',
        'KPIs to monitor operational efficiency',
      ],
    },
    audience: {
      ar: ['المنشآت الصغيرة والمتوسطة في مرحلة النمو', 'المنشآت التي تعتمد على شخص واحد في إدارة كل شيء', 'الشركات التي تفتح فروعًا جديدة وتحتاج توحيد الإجراءات'],
      en: ['Growing small and medium businesses', 'Businesses that depend on one person for everything', 'Companies opening new branches that need standard procedures'],
    },
    faqs: [
      {
        qAr: 'ما الذي يشمله الدعم الإداري من يسير؟',
        aAr: 'يشمل تحليل طريقة العمل الحالية، وبناء إجراءات ونماذج مكتوبة، وتوزيع المسؤوليات، وتنظيم الأرشفة، ووضع مؤشرات لمتابعة الأداء، بما يتناسب مع حجم منشأتك ونشاطها',
        qEn: 'What does Yseer’s administrative support include?',
        aEn: 'Analyzing how work is done today, writing procedures and forms, allocating responsibilities, organizing archives and setting KPIs — scaled to your business size and activity',
      },
      {
        qAr: 'هل يمكن الجمع بين الدعم الإداري والخدمات المحاسبية؟',
        aAr: 'نعم، كثير من عملائنا يجمعون بين مسك الدفاتر أو الإشراف المحاسبي والدعم الإداري للحصول على منظومة متكاملة بتكلفة أقل وجهة واحدة للمتابعة',
        qEn: 'Can administrative support be combined with accounting services?',
        aEn: 'Yes. Many clients combine bookkeeping or accounting supervision with administrative support to get an integrated setup with lower cost and a single point of contact',
      },
    ],
    image: '/brand/team-office.webp',
    imageAlt: { ar: 'فريق يسير يقدم الدعم الإداري وتنظيم إجراءات العمل', en: 'Yseer team providing administrative support' },
  },
]

export function servicePath(service: ServicePage, language: 'ar' | 'en') {
  return `${SERVICES_PARENT[language]}/${service.slug[language]}`
}

export function getServiceBySlug(slug: string, language: 'ar' | 'en') {
  let decoded = slug
  try {
    decoded = decodeURIComponent(slug)
  } catch {}
  return servicePages.find((service) => service.slug[language] === decoded)
}

export function getServiceByNumber(number: string) {
  return servicePages.find((service) => service.number === number)
}
