/**
 * Plain site content shared by the UI (client components) and the
 * structured data / SEO layer (server). Keep this file free of React
 * so it can be imported from both sides.
 */

export const serviceItems = [
  {
    number: "01",
    title: "التأسيس المالي",
    titleEn: "Financial Setup",
    description:
      "بناء الأنظمة المحاسبية وتأسيس شجرة الحسابات وبناء الإجراءات المالية للمنشأة وتدريب الموظفين على العمل عليها",
    descriptionEn:
      "Building accounting systems, designing the chart of accounts, establishing financial procedures, and training staff on their execution",
  },
  {
    number: "02",
    title: "الزكاة والضريبة",
    titleEn: "Zakat & Tax",
    description:
      "التسجيل وإلغاء التسجيل في هيئة الزكاة والضريبة والجمارك والعمل على إغلاق ورفع الإقرارات الضريبية لكل ربع مالي حسب معايير هيئة الزكاة والدخل، وتقديم الاعتراضات والمتابعة في النزاعات الزكوية والضريبية",
    descriptionEn:
      "Registration and deregistration with ZATCA, filing quarterly returns according to standards, handling objections, and following up on Zakat and tax disputes",
  },
  {
    number: "03",
    title: "مسك دفاتر",
    titleEn: "Bookkeeping",
    description:
      "تسجيل القيود اليومية وأرشفة المستندات المالية ورقياً وإلكترونياً لدى المنشأة على النظام المالي المحدد",
    descriptionEn:
      "Daily journal entries and organized physical and electronic archiving of financial records on your specified accounting system",
  },
  {
    number: "04",
    title: "المراجعة والتدقيق",
    titleEn: "Audit & Assurance",
    description:
      "تقديم خدمات المراجعة الخارجية للتحقق من سلامة البيانات المالية ودقة عرضها، من خلال فحص السجلات والمعاملات وإصدار تقرير مستقل يعزز الثقة في القوائم المالية",
    descriptionEn:
      "Providing independent external audit services to verify the integrity and accuracy of financial statements by examining records and transactions and issuing an independent audit report",
  },
  {
    number: "05",
    title: "التحليل المالي",
    titleEn: "Financial Analysis",
    description:
      "في هذه الخدمة يتم معالجة البيانات المالية للمنشأة بهدف حصولها على معلومات تساعدها في اتخاذ القرارات وتقييم الأداء في الماضي والحاضر والتنبؤ فيما ستكون عليه بالمستقبل",
    descriptionEn:
      "Processing financial data to extract actionable intelligence that aids decision-making, evaluates past and present performance, and forecasts future outcomes",
  },
  {
    number: "06",
    title: "الإشراف المحاسبي",
    titleEn: "Accounting Supervision",
    description:
      "في هذه الخدمة نقوم بالإشراف على المحاسبين الخاصين بالمنشأة ومتابعة أعمالهم وسيرها بالشكل الصحيح لتقديم التقارير خالية من الأخطاء",
    descriptionEn:
      "Supervising the company's in-house accountants, overseeing their workflow to ensure proper execution and error-free reporting",
  },
  {
    number: "07",
    title: "الحوكمة",
    titleEn: "Governance",
    description:
      "تقدم خدمات الحوكمة لبناء أنظمة داخلية فعالة تضمن الشفافية، وضبط الصلاحيات، وتقليل المخاطر التشغيلية. نساعدك في تصميم السياسات والإجراءات الهيكل التنظيمي، وضوابط الامتثال لتأسيس كيان منظم ومستدام",
    descriptionEn:
      "Governance services to establish internal controls ensuring transparency, defining authority, and mitigating operational risks. We help design organizational structures, policies, and compliance controls",
  },
  {
    number: "08",
    title: "الدعم الإداري",
    titleEn: "Administrative Support",
    description:
      "تنظيم المهام والعمليات الإدارية وبناء إجراءات عمل واضحة تدعم كفاءة الفريق، وتساهم في استقرار الأداء المؤسسي ونمو الأعمال بشكل مستدام",
    descriptionEn:
      "Streamlining administrative functions and building clear operational procedures that support business growth, team productivity, and sustainable organization",
  },
] as const

export const faqItems = [
  {
    qAr: "متى تكون المنشأة ملزمة نظامًا بتعيين مراجع حسابات قانوني؟",
    qEn: "When is a company legally required to appoint a certified auditor?",
    aAr: "وفقًا لنظام الشركات واللوائح المعمول بها في المملكة، تلتزم الشركات المساهمة، والشركات ذات المسؤولية المحدودة التي تتجاوز المعايير النظامية (مثل حجم رأس المال أو الإيرادات السنوية أو عدد العاملين)، وكذلك المنشآت التي تتطلب جهات التمويل أو المناقصات الحكومية فحص قوائمها، بتعيين مراجع حسابات قانوني مرخص ومستقل لإصدار القوائم المالية المدققة",
    aEn: "Under the Saudi Companies Law and regulatory frameworks, joint-stock companies, LLCs exceeding statutory thresholds (in capital, revenue, or headcount), and entities seeking bank financing or government tenders are legally required to appoint an independent certified public accountant (CPA) to audit and issue audited financial statements",
  },
  {
    qAr: "ما الفرق الأساسي بين مسك الدفاتر والمراجعة والتدقيق المالي؟",
    qEn: "What is the key difference between bookkeeping and statutory auditing?",
    aAr: "مسك الدفاتر يركز على التسجيل اليومي للمعاملات المالية، والقيود المحاسبية، ومطابقة الحسابات البنكية، وإعداد موازين المراجعة الدورية. أما المراجعة والتدقيق القانوني فهي عملية فحص وتحقق مستقلة ومحايدة لتلك القوائم للتأكد من عدالتها وخلوها من الأخطاء الجوهرية ومطابقتها لمعايير المحاسبة الدولية (IFRS)",
    aEn: "Bookkeeping focuses on day-to-day transaction recording, journal entries, bank reconciliations, and periodic trial balances. Statutory auditing, on the other hand, is an independent, objective evaluation of these financial statements to verify fairness, compliance with IFRS, and absence of material misstatements",
  },
  {
    qAr: "كيف تسهم يسير في حماية منشأتي من الغرامات الزكوية والضريبية؟",
    qEn: "How does Yseer protect my business from Zakat and Tax penalties?",
    aAr: "نقوم بإجراء فحص ومطابقة شاملة لكافة الفواتير والمستندات قبل رفع الإقرارات لضمان سلامة العمليات المحاسبية، مع الالتزام الصارم بالمواعيد النظامية المحددة من هيئة الزكاة والضريبة والجمارك (ZATCA)، وتقديم المشورة الوقائية لتجنب أي فروقات فحص أو غرامات تأخير أو تعديل",
    aEn: "We conduct a thorough pre-audit reconciliation of invoices and records before submission to ensure complete tax accuracy. By strictly adhering to ZATCA deadlines and providing proactive advisory, we help prevent late-filing fines, inspection variances, and unexpected assessments",
  },
  {
    qAr: "هل تقدم يسير الدعم لمرحلة الربط والتكامل في الفوترة الإلكترونية (ZATCA)؟",
    qEn: "Do you support ZATCA E-Invoicing Phase 2 (Integration & Linking)?",
    aAr: "نعم، نقدم استشارات متخصصة لمراجعة مدى جاهزية الأنظمة والبرامج المحاسبية لدى المنشأة للربط المباشر مع منصة 'فاتورة' التابعة للهيئة، والتحقق من استيفاء المتطلبات الفنية والضريبية وقوالب الفواتير (XML/CSID) وتدريب فريقك المالي لضمان استمرارية الأعمال دون عوائق",
    aEn: "Yes, we provide specialized advisory to assess your accounting software's readiness for direct API integration with ZATCA's FATOORA platform, verifying technical compliance, XML/CSID specifications, and training your financial team for smooth, uninterrupted operations",
  },
  {
    qAr: "هل تقدم يسير خدماتها في كافة مدن ومناطق المملكة أم في القصيم فقط؟",
    qEn: "Does Yseer serve clients across all Saudi regions or only Al Qassim?",
    aAr: "مقرنا الرئيسي في القصيم (بريدة)، ولكننا نخدم منشآت وشركات في جميع مناطق ومدن المملكة، بما في ذلك الرياض، جدة، الدمام، والمدينة المنورة. نعتمد منظومة عمل رقمية آمنة تتيح التواصل ومشاركة المستندات بسلاسة مع إمكانية الزيارات الميدانية عند الحاجة",
    aEn: "While our headquarters is in Al Qassim (Buraydah), we proudly serve businesses across the entire Kingdom, including Riyadh, Jeddah, Dammam, and Madinah, via secure digital cloud collaboration, complemented by on-site field visits whenever required",
  },
  {
    qAr: "هل تصدرون قوائم مالية معتمدة (ميزانية مدققة) للبنوك والجهات الحكومية؟",
    qEn: "Do you issue audited financial statements for banks and government entities?",
    aAr: "نعم، نقدم خدمة المراجعة الخارجية المستقلة ونصدر تقرير المراجع والقوائم المالية المدققة التي تطلبها البنوك وجهات التمويل والمناقصات الحكومية ووزارة التجارة وهيئة الزكاة والضريبة والجمارك، مع الالتزام بالمواعيد النظامية",
    aEn: "Yes. We perform independent external audits and issue the auditor’s report and audited financial statements required by banks, financing bodies, government tenders, the Ministry of Commerce and ZATCA, on time for statutory deadlines",
  },
  {
    qAr: "هل أحتاج محاسبًا متفرغًا أم يكفي محاسب خارجي لمنشأتي؟",
    qEn: "Do I need a full-time accountant or is an outsourced accountant enough?",
    aAr: "أغلب المؤسسات والشركات الصغيرة والمتوسطة يكفيها محاسب خارجي؛ نتولى مسك الدفاتر والقيود والتسويات ورفع الإقرارات بتكلفة أقل من التوظيف، مع فريق متخصص ومراجعة مستمرة بدل الاعتماد على شخص واحد",
    aEn: "Most small and medium businesses are well served by an outsourced accountant: we handle bookkeeping, entries, reconciliations and returns at a lower cost than hiring, with a specialized team and continuous review instead of relying on one person",
  },
  {
    qAr: "كيف يمكننا بدء التعاقد أو الحصول على استشارة وعرض سعر مخصص؟",
    qEn: "How can we get started or request a tailored consultation and quote?",
    aAr: "بكل بساطة يمكنك الضغط على زر 'اطلب عرض سعر' أو التواصل معنا مباشرة عبر الواتساب أو الهاتف (920031899). سيتواصل معك أحد مستشارينا الماليين لفهم حجم ونشاط منشأتك بدقة وتقديم خطة عمل وعرض سعر مخصص يلبي احتياجك خلال يوم عمل واحد",
    aEn: "Simply click 'Request a Quote' or contact us directly via WhatsApp or phone (920031899). One of our senior advisors will connect with you to review your company's scope and provide a tailored proposal and transparent quotation within one business day",
  },
] as const
