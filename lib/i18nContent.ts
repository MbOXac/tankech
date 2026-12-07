// ============================================================
// TANKECH — Localized content overlays for Services, Projects,
// Stages, and Testimonials (FR default + AR / EN / ES overlays)
// ============================================================

import type { Locale } from "@/lib/i18n";
import type { ServiceCategory } from "@/data/servicesData";
import type { Project, ProjectPhoto } from "@/data/projectsData";
import type { Testimonial } from "@/data/testimonialsData";

type ServiceOverlay = {
  title: string;
  badge: string;
  shortDescription: string;
  longDescription: string;
  services: Record<string, { name: string; description: string }>;
};

const SERVICE_OVERLAYS: Record<Exclude<Locale, "fr">, Record<string, ServiceOverlay>> = {
  ar: {
    "gros-oeuvre": {
      title: "الأشغال الكبرى والبناء",
      badge: "ضمان عشري",
      shortDescription:
        "بناء متين ومستدام — الأساسات، البناء، الأسقف الخرسانية، العزل المائي والمزيد.",
      longDescription:
        "ينفذ فريقنا جميع أشغال البناء والأشغال الكبرى بدقة عالية: من الحفر والأساسات المسلحة والجدران الحاملة والأسقف، إلى العزل المائي وبناء المسابح، مع ضمان عشري لراحة بالكم.",
      services: {
        terrassement: { name: "أشغال الحفر والتسوية", description: "تهيئة الأرضية والحفر والردم بدقة." },
        fondations: { name: "الأساسات المسلحة", description: "قواعد وأساسات خرسانية مناسبة لطبيعة التربة." },
        maconnerie: { name: "البناء والياجور", description: "الجدران الحاملة والفواصل الداخلية والخارجية." },
        dalles: { name: "الأسقف والبلاطات", description: "البلاطات الخرسانية والأسقف المسلحة." },
        toiture: { name: "الأسطح والسقوف", description: "الهياكل العلوية وتغطية الأسطح." },
        etancheite: { name: "العزل المائي", description: "عزل الأسطح والشرفات ضد تسربات المياه." },
        piscines: { name: "بناء المسابح", description: "تصميم وبناء المسابح الخرسانية والحديثة." },
        demolition: { name: "الهدم الآمن", description: "هدم آمن وإخلاء شامل لمخلفات البناء." },
      },
    },
    renovation: {
      title: "التجديد والتهيئة",
      badge: "مشروع بالمفتاح",
      shortDescription:
        "تحويل شامل أو جزئي — مطابخ، حمامات، توسعة وواجهات عصرية.",
      longDescription:
        "سواء أردتم تحديث منزلكم أو توسيع مساحتكم أو تجديد الواجهة، نتكفل بكل شيء من الدراسة والتصميم حتى التسليم النهائي بمخاطب واحد ونتيجة مبهرة.",
      services: {
        "renovation-complete": { name: "تجديد شامل", description: "إعادة تهيئة كاملة للعقار من الأرضية إلى السقف." },
        "salle-de-bain": { name: "تجديد الحمامات", description: "إنشاء وتجديد الحمامات العصرية." },
        cuisine: { name: "المطابخ العصرية", description: "تصميم وتجهيز مطابخ حسب الطلب." },
        extension: { name: "التوسعة", description: "توسيع المنازل والشقق وإضافة غرف جديدة." },
        combles: { name: "تهيئة الأسطح العلوية", description: "تحويل المساحات العلوية إلى فضاءات سكنية." },
        facade: { name: "ترميم الواجهات", description: "تنظيف وإصلاح وصباغة الواجهات الخارجية." },
        "open-space": { name: "فضاءات مفتوحة", description: "فتح الجدران لخلق فضاءات مشرقة وواسعة." },
      },
    },
    plomberie: {
      title: "السباكة والتكييف",
      badge: "طوارئ 24/7",
      shortDescription:
        "التركيب والإصلاح والتدخل المستعجل — التسربات، سخانات المياه والتكييف.",
      longDescription:
        "سباكون مؤهلون يتدخلون بسرعة لجميع الأعطال والتركيبات: كشف وإصلاح التسربات، تسليك القنوات، تركيب السخانات، التكييف والتدفئة، متوفرون 24/7 للطوارئ.",
      services: {
        "installation-sanitaire": { name: "التجهيزات الصحية", description: "تركيب الأدوات الصحية والصنابير وقنوات الصرف." },
        fuites: { name: "إصلاح التسربات", description: "كشف وإصلاح جميع تسربات المياه." },
        debouchage: { name: "تسليك القنوات", description: "تسليك المجاري والمراحيض والمغاسل." },
        "chauffe-eau": { name: "سخانات المياه", description: "تركيب واستبدال سخانات المياه الكهربائية والغازية." },
        "clim-chauffage": { name: "التكييف والتدفئة", description: "تركيب وصيانة أنظمة التكييف والتدفئة." },
        "recherche-fuite": { name: "كشف التسرب بدون تكسير", description: "الكشف بالكاميرا الحرارية والمجسات الدقيقة." },
        normes: { name: "المطابقة للمعايير", description: "تحديث وتأمين شبكات المياه والسباكة." },
      },
    },
    electricite: {
      title: "الكهرباء والمنزل الذكي",
      badge: "طوارئ 24/7",
      shortDescription:
        "تمديدات كهربائية جديدة أو مجددة — لوحات، إنارة، منزل ذكي وطوارئ.",
      longDescription:
        "كهربائيون معتمدون لجميع احتياجاتكم: تمديدات البناء الجديد، تحديث اللوحات الكهربائية، الإنارة المعمارية، أنظمة المنزل الذكي، وتدخل مستعجل 24/7.",
      services: {
        "installation-electrique": { name: "تمديدات كهربائية كاملة", description: "تجهيز كهربائي شامل للمباني الجديدة." },
        "tableau-electrique": { name: "اللوحة الكهربائية", description: "تحديث واستبدال وتأمين اللوحات الكهربائية." },
        eclairage: { name: "الإنارة الداخلية والخارجية", description: "إنارة عصرية وديكورية LED." },
        domotique: { name: "المنزل الذكي (Domotique)", description: "حلول التحكم الذكي في الإضاءة والستائر والأمان." },
        prises: { name: "المقابس والمفاتيح", description: "تركيب المقابس والمفاتيح الحديثة." },
        "depannage-electrique": { name: "إصلاح الأعطال الكهربائية", description: "تدخل فوري للأعطال وانقطاعات الكهرباء." },
        "groupes-electrogenes": { name: "المولدات والمحولات", description: "تركيب وصيانة المولدات الكهربائية والعاكسات." },
      },
    },
    peinture: {
      title: "الصباغة والتشطيبات",
      badge: "تشطيب حرفي",
      shortDescription:
        "صباغة داخلية وخارجية، تدلاكت مغربي، صباغة ضد الرطوبة وديكور الجدران.",
      longDescription:
        "حرفيونا يتقنون جميع أنواع الصباغة العصرية والتقليدية: التدلاكت المغربي الأصيل، الصباغة الديكورية، معالجة الرطوبة، ورق الجدران وطلاء الأخشاب بلمسة فنية تدوم طويلاً.",
      services: {
        "peinture-interieure": { name: "الصباغة الداخلية", description: "صباغة الجدران والأسقف والنجارة الداخلية." },
        "peinture-exterieure": { name: "الصباغة الخارجية", description: "صباغة الواجهات المقاومة للعوامل الجوية." },
        tadelakt: { name: "التدلاكت المغربي", description: "تطبيق تقليدي أصيل للتدلاكت الطبيعي." },
        portails: { name: "البوابات والحديد", description: "صباغة ومعالجة البوابات والأسوار المعدنية." },
        "anti-humidite": { name: "علاج الرطوبة", description: "معالجة الجدران وصباغة مقاومة للرطوبة." },
        "papier-peint": { name: "ورق الجدران", description: "تركيب احترافي لورق الجدران والتكسيات." },
        vernis: { name: "طلاء وورنيش الخشب", description: "حماية وتلميع الأخشاب الداخلية والخارجية." },
        "peinture-industrielle": { name: "الصباغة الصناعية (Q2)", description: "طلاءات واقية ضد التآكل وصباغة تقنية للمستودعات والمصانع." },
      },
    },
    bricolage: {
      title: "الصيانة والأشغال اليومية",
      badge: "تدخل سريع",
      shortDescription:
        "أشغال صغيرة وصيانة سريعة — تركيب الأثاث، الجبس، النجارة، الأرضيات والتنظيف.",
      longDescription:
        "لجميع الأشغال اليومية: تركيب الأثاث، الإصلاحات المتنوعة، تركيب الزليج والباركيه، الجبس والأسقف المستعارة، النجارة وتنظيف ما بعد الأشغال بأسعار شفافة.",
      services: {
        "montage-meuble": { name: "تركيب الأثاث", description: "تجميع وتثبيت جميع أنواع الأثاث المنزلي والمكتبي." },
        "petit-bricolage": { name: "إصلاحات متنوعة", description: "صيانة يومية وإصلاحات سريعة حسب الطلب." },
        sols: { name: "تركيب الأرضيات", description: "الزليج، الرخام، الباركيه والفينيل." },
        menuiserie: { name: "النجارة", description: "أعمال النجارة والتفصيل حسب القياس." },
        placo: { name: "الجبس والأسقف المستعارة", description: "فواصل البلاكو والأسقف الديكورية." },
        nettoyage: { name: "تنظيف ما بعد الورش", description: "تنظيف عميق واحترافي بعد انتهاء الأشغال." },
        fixations: { name: "التثبيت الجداري", description: "تثبيت التلفاز والرفوف والمرايا بأمان." },
        vitrerie: { name: "الزجاج والمرايا", description: "استبدال وتركيب الزجاج والمرايا." },
      },
    },
    epoxy: {
      title: "أرضيات راتنج الإيبوكسي",
      badge: "مقاومة عالية",
      shortDescription:
        "أرضيات إيبوكسي ديكورية، ميتاليك، ثلاثية الأبعاد 3D، للمرائب والمصانع.",
      longDescription:
        "تطبيق احترافي لجميع أرضيات راتنج الإيبوكسي في طنجة وشمال المغرب: إيبوكسي ديكوري وميتاليك للفيلات والمحلات، إيبوكسي صناعي للمصانع والمستودعات، وأرضيات مقاومة للانزلاق للمرائب.",
      services: {
        "epoxy-decoratif-metallise": { name: "إيبوكسي ديكوري وميتاليك", description: "تأثيرات رخامية ولامعة فاخرة للفيلات والصالونات." },
        "epoxy-3d": { name: "أرضيات إيبوكسي 3D", description: "تصاميم ثلاثية الأبعاد مقاومة للماء والصدمات." },
        "epoxy-industriel": { name: "إيبوكسي صناعي ذاتي التسوية", description: "أرضيات ملساء بدون فواصل للمصانع والمستودعات." },
        "epoxy-garages-parkings": { name: "إيبوكسي المرائب ومواقف السيارات", description: "مقاوم للزيوت والإطارات وحركة السيارات الكثيفة." },
        "epoxy-quartze-antiderapant": { name: "إيبوكسي مانع للانزلاق", description: "مثالي للمطابخ المهنية والمنحدرات والمناطق الرطبة." },
        "epoxy-preparation-beton": { name: "تحضير وصقل الخرسانة", description: "صقل ميكانيكي ومعالجة الشقوق قبل التطبيق." },
        "epoxy-vernis-marquage": { name: "طبقة الحماية والتخطيط", description: "ورنيش بولي يوريثان مقاوم للأشعة والخدوش مع التخطيط." },
      },
    },
    menuiserie: {
      title: "النجارة والهياكل الخشبية والمعدنية",
      badge: "الصنف 4 · القطاع L",
      shortDescription:
        "نجارة الخشب، الألمنيوم، الحدادة المعدنية، PVC والستائر الكهربائية حسب الطلب.",
      longDescription:
        "بصفتنا مصنفين في الصنف 4 (القطاع L)، ننجز جميع أشغال النجارة: الخشب، الألمنيوم العازل للحرارة، النجارة المعدنية، نوافذ PVC والستائر الكهربائية للمشاريع السكنية والمهنية والصفقات العمومية.",
      services: {
        "menuiserie-bois": { name: "نجارة الخشب (L1)", description: "أبواب داخلية، خزائن، باركيه وسلالم خشبية حسب الطلب." },
        "volets-roulants": { name: "الستائر الكهربائية (L3)", description: "تصنيع وتركيب ومحركات الستائر الأوتوماتيكية ألمنيوم وPVC." },
        "menuiserie-aluminium": { name: "نجارة الألمنيوم (L4)", description: "واجهات زجاجية ونوافذ مزدوجة الزجاج وعازلة للصوت." },
        "menuiserie-metallique": { name: "النجارة المعدنية والحدادة (L5)", description: "بوابات، درابزين، شبكات حماية وهياكل معدنية." },
        "menuiserie-pvc": { name: "نجارة PVC (L6)", description: "نوافذ وأبواب PVC عالية العزل الحراري والصوتي." },
      },
    },
    "etancheite-isolation": {
      title: "العزل المائي والعزل الحراري",
      badge: "الصنف 3 · القطاع N",
      shortDescription:
        "عزل مائي متكامل للأسطح والشرفات والمسابح مع العزل الحراري عالي الأداء.",
      longDescription:
        "مصنفة في الصنف 3 (القطاع N)، تحمي TANKECH مبانيكم من تسربات المياه وتبديد الطاقة عبر أغشية العزل متعددة الطبقات والعزل الحراري للأسطح والواجهات.",
      services: {
        "etancheite-toitures": { name: "عزل الأسطح والشرفات (N1)", description: "تركيب أغشية العزل المائي متعددة الطبقات ومعالجة المنحدرات." },
        "etancheite-salles-eau": { name: "عزل الحمامات والمسابح", description: "أنظمة عزل مائي سائل تحت الزليج للحمامات والمسابح." },
        "isolation-thermique-toiture": { name: "العزل الحراري للأسطح (N3)", description: "ألواح العزل الحراري عالية الكثافة لتقليل استهلاك الطاقة." },
        "isolation-facades": { name: "العزل الحراري للواجهات والجدران", description: "معالجة الجسور الحرارية والعزل الداخلي والخارجي." },
        "diagnostic-infiltrations": { name: "معالجة التسربات والرطوبة", description: "تشخيص وإصلاح العزل المائي التالف وحماية شاملة." },
      },
    },
    "platrerie-artisanat": {
      title: "الجبس، الأسقف المستعارة والصناعة التقليدية",
      badge: "الصنف 3 · القطاعان P و R",
      shortDescription:
        "فواصل الجبس، الأسقف المستعارة العصرية، الجبس المنقوش، الحدادة الفنية والزليج البلدي المغربي.",
      longDescription:
        "بفضل تصنيف الصنف 3 في القطاعين P و R، تجمع TANKECH بين الأسقف المستعارة الحديثة وإبداع المعلمين المغاربة في الجبس المنقوش، الخشب المنحوت، الحدادة التقليدية والزليج الفاسي الأصيل.",
      services: {
        "maconnerie-platre": { name: "البناء بالجبس والفواصل (P1)", description: "فواصل الجبس وتكسية الجدران والعزل الصوتي." },
        "faux-plafonds": { name: "الأسقف المستعارة والإنارة (P2)", description: "أسقف جبس وBA13 عصرية مع تجاويف LED." },
        "platre-sculpte-gebs": { name: "الجبس المغربي المنقوش (R1)", description: "أقواس وقبب وزخارف جبسية تقليدية منحوتة يدوياً." },
        "menuiserie-bois-artisanale": { name: "نجارة الخشب التقليدية (R2)", description: "أسقف الزواق وأبواب خشب الأرز المنقوش." },
        "ferronnerie-traditionnelle": { name: "الحدادة الفنية التقليدية (R3)", description: "شرفات وفوانيس وبوابات حديد مطروق تقليدي." },
        "zellige-artisanal": { name: "الزليج البلدي المغربي (R4)", description: "تركيب تقليدي للزليج الفاسي للأفنية والنوافير والحمامات." },
      },
    },
    "vrd-assainissement": {
      title: "الماء الصالح للشرب والتطهير (VRD)",
      badge: "الصنف 5 · القطاع C",
      shortDescription:
        "شبكات قنوات الماء الصالح للشرب تحت الضغط، شبكات التطهير، البالوعات وتصريف مياه الأمطار.",
      longDescription:
        "مؤهلة في القطاع C (الصنف 5)، تنفذ TANKECH أشغال الشبكات المتنوعة VRD: الحفر، تمديد قنوات الماء الصالح للشرب، شبكات الصرف الصحي والمنشآت الملحقة وفق المعايير التقنية.",
      services: {
        "conduites-pression": { name: "شبكات الماء تحت الضغط (C1)", description: "تمديد قنوات PEHD وPVC تحت الضغط مع اختبارات الإحكام." },
        "ouvrages-annexes-eau": { name: "المنشآت الملحقة والربط (C1)", description: "غرف الصمامات والربط بالشبكة وإعادة تهيئة الطرق." },
        "reseaux-assainissement": { name: "شبكات التطهير السائل (C3)", description: "قنوات الصرف الصحي ومياه الأمطار والربط العمومي." },
        "regards-drainage": { name: "البالوعات وتصريف الأمطار (C3)", description: "بناء غرف التفتيش وقنوات التصريف المائي." },
      },
    },
    "froid-cuisines-pro": {
      title: "غرف التبريد والمطابخ الاحترافية",
      badge: "الصنف 3 · القطاعان T و U",
      shortDescription:
        "العزل التبريدي، غرف التبريد الموجبة والسالبة، تجهيز المطابخ الاحترافية والمغاسل الصناعية.",
      longDescription:
        "مصنفة في الصنف 3 للقطاعين T و U، تواكب TANKECH الفنادق والمطاعم والأسواق الكبرى في إنجاز غرف التبريد المعزولة وتجهيز المطابخ المهنية والمغاسل وفق معايير السلامة والنظافة.",
      services: {
        "isolation-frigorifique": { name: "العزل التبريدي والألواح العازلة (T1)", description: "توريد وتركيب الألواح الحرارية وأبواب التبريد المحكمة." },
        "chambres-froides": { name: "غرف التبريد الموجبة والسالبة (T1)", description: "تصميم وتجهيز غرف التبريد للمطاعم والصناعات الغذائية." },
        "cuisines-professionnelles": { name: "تجهيز المطابخ الاحترافية (U1)", description: "تركيب تجهيزات الإينوكس وأنظمة التهوية وشبكات الغاز والماء." },
        "buanderies-industrielles": { name: "المغاسل الصناعية والفندقية (U1)", description: "تجهيز متكامل لمغاسل الفنادق والمصحات والإقامات." },
      },
    },
  },
  en: {
    "gros-oeuvre": {
      title: "Structural Work",
      badge: "10-Year Warranty",
      shortDescription:
        "Solid, lasting construction — foundations, masonry, slabs, roofing, waterproofing and pools.",
      longDescription:
        "Our team executes every structural building phase with precision: earthworks, reinforced foundations, load-bearing walls, concrete slabs, roofing, waterproofing, and swimming pools — all backed by our 10-year warranty.",
      services: {
        terrassement: { name: "Earthworks & Excavation", description: "Site preparation, trenching, and grading." },
        fondations: { name: "Foundations", description: "Footings, raft slabs, and ground beams adapted to soil." },
        maconnerie: { name: "Masonry", description: "Load-bearing walls, partitions, and concrete blocks." },
        dalles: { name: "Slabs & Floors", description: "Solid slabs, hollow-core floors, and reinforced decks." },
        toiture: { name: "Roofing", description: "Roof framing, covering, and zinc work." },
        etancheite: { name: "Waterproofing", description: "Terrace and flat-roof waterproofing membranes." },
        piscines: { name: "Swimming Pools", description: "In-ground concrete pool construction." },
        demolition: { name: "Demolition", description: "Safe demolition and full rubble removal." },
      },
    },
    renovation: {
      title: "Renovation",
      badge: "Turnkey Project",
      shortDescription:
        "Full or partial remodeling — kitchens, bathrooms, extensions, open spaces and facades.",
      longDescription:
        "Whether you want to modernize an apartment, expand your living space, or restore a facade, our turnkey renovation service handles design, execution, and finishing under one roof.",
      services: {
        "renovation-complete": { name: "Full Renovation", description: "Complete property makeover from floor to ceiling." },
        "salle-de-bain": { name: "Bathroom Remodeling", description: "Modern walk-in showers and bathroom creation." },
        cuisine: { name: "Custom Kitchens", description: "Bespoke fitted kitchen design and installation." },
        extension: { name: "Home Extensions", description: "Expanding houses and apartments seamlessly." },
        combles: { name: "Attic & Roof Conversions", description: "Turning unused upper spaces into living areas." },
        facade: { name: "Facade Restoration", description: "Cleaning, repair, and exterior facade painting." },
        "open-space": { name: "Open Space", description: "Creating bright, open-concept living layouts." },
      },
    },
    plomberie: {
      title: "Plumbing",
      badge: "24/7 Emergency",
      shortDescription:
        "Installation, repair & rapid dispatch — leaks, water heaters, HVAC and compliance.",
      longDescription:
        "Certified plumbers available rapidly for installations or emergencies: leak detection and repair, drain clearing, water heaters, air conditioning, heating, and code upgrades 24/7.",
      services: {
        "installation-sanitaire": { name: "Sanitary Installation", description: "Fixtures, faucets, and drainage piping." },
        fuites: { name: "Leak Repair", description: "Fast detection and repair of all water leaks." },
        debouchage: { name: "Drain Unblocking", description: "Clearing pipes, toilets, and sinks." },
        "chauffe-eau": { name: "Water Heaters", description: "Installation and replacement of water heaters." },
        "clim-chauffage": { name: "AC & Heating", description: "Air conditioning and heating installation & maintenance." },
        "recherche-fuite": { name: "Non-Invasive Leak Detection", description: "Thermal camera and acoustic leak tracing." },
        normes: { name: "Code Compliance", description: "Upgrading plumbing networks to current standards." },
      },
    },
    electricite: {
      title: "Electrical",
      badge: "24/7 Emergency",
      shortDescription:
        "New wiring & upgrades — breaker panels, lighting, smart home automation and repairs.",
      longDescription:
        "Certified electricians for complete new-build wiring, panel upgrades, architectural indoor/outdoor lighting, smart-home domotics, and 24/7 emergency troubleshooting.",
      services: {
        "installation-electrique": { name: "Full Electrical Wiring", description: "Complete installations for new builds." },
        "tableau-electrique": { name: "Electrical Panels", description: "Safety upgrades and distribution panel replacement." },
        eclairage: { name: "Lighting", description: "Indoor, outdoor, and architectural LED lighting." },
        domotique: { name: "Smart Home", description: "Home automation for lighting, blinds, and security." },
        prises: { name: "Outlets & Switches", description: "Modern sockets, USB outlets, and switches." },
        "depannage-electrique": { name: "Emergency Repairs", description: "Rapid intervention for outages and faults." },
        "groupes-electrogenes": { name: "Generators & Inverters", description: "Backup generator and UPS installation & maintenance." },
      },
    },
    peinture: {
      title: "Painting & Finishes",
      badge: "Artisanal Finish",
      shortDescription:
        "Interior & exterior painting, Moroccan tadelakt, anti-humidity treatment and wallpaper.",
      longDescription:
        "Master painters skilled in modern and traditional techniques: classic paint, authentic Moroccan tadelakt, decorative coatings, damp-proofing, wood varnish, and wallpaper.",
      services: {
        "peinture-interieure": { name: "Interior Painting", description: "Walls, ceilings, and interior woodwork." },
        "peinture-exterieure": { name: "Exterior Painting", description: "Weather-resistant facade coatings." },
        tadelakt: { name: "Moroccan Tadelakt", description: "Authentic handcrafted lime-plaster tadelakt." },
        portails: { name: "Gates & Ironwork", description: "Protective painting for metal gates and railings." },
        "anti-humidite": { name: "Anti-Humidity Coating", description: "Damp treatment and waterproof wall paint." },
        "papier-peint": { name: "Wallpaper", description: "Precision wallpaper and wall covering installation." },
        vernis: { name: "Wood Varnish & Stain", description: "Interior and exterior wood protection." },
        "peinture-industrielle": { name: "Industrial Painting (Q2)", description: "Anti-corrosion and heavy-duty technical coatings for warehouses and plants." },
      },
    },
    bricolage: {
      title: "Handyman & Maintenance",
      badge: "Fast Service",
      shortDescription:
        "Small jobs & rapid maintenance — furniture assembly, flooring, drywall, carpentry and cleaning.",
      longDescription:
        "For everyday home and office maintenance: furniture assembly, repairs, tiling & parquet, drywall ceilings, custom carpentry, wall mounting, glass, and post-work deep cleaning.",
      services: {
        "montage-meuble": { name: "Furniture Assembly", description: "Assembly and anchoring of all furniture types." },
        "petit-bricolage": { name: "General Handyman", description: "On-demand repairs and odd jobs." },
        sols: { name: "Flooring Installation", description: "Tile, parquet, vinyl, and laminate flooring." },
        menuiserie: { name: "Carpentry", description: "Custom woodwork and joinery." },
        placo: { name: "Drywall & Ceilings", description: "Plasterboard partitions and false ceilings." },
        nettoyage: { name: "Post-Construction Cleaning", description: "Professional deep clean after works." },
        fixations: { name: "Wall Mounting", description: "Shelves, mirrors, TVs, and heavy fixtures." },
        vitrerie: { name: "Glazing & Mirrors", description: "Glass and mirror installation or replacement." },
      },
    },
    epoxy: {
      title: "Epoxy Resin",
      badge: "Heavy Duty",
      shortDescription:
        "Epoxy resin flooring — metallic decorative, 3D floors, garages, parking lots and industrial sites.",
      longDescription:
        "Professional epoxy resin coatings across Tangier and Northern Morocco: metallic and 3D designer floors for villas and showrooms, seamless self-leveling industrial floors, and anti-slip parking coatings.",
      services: {
        "epoxy-decoratif-metallise": { name: "Decorative & Metallic Epoxy", description: "Marble and gloss custom effects for villas and showrooms." },
        "epoxy-3d": { name: "3D Epoxy Flooring", description: "High-resistance 3D visual floors for bathrooms and lobbies." },
        "epoxy-industriel": { name: "Industrial Self-Leveling Epoxy", description: "Seamless floors for factories and warehouses." },
        "epoxy-garages-parkings": { name: "Garage & Parking Epoxy", description: "Oil-, tire-, and heavy-traffic-resistant coatings." },
        "epoxy-quartze-antiderapant": { name: "Anti-Slip Quartz Epoxy", description: "Safe textured floors for kitchens, ramps, and wet zones." },
        "epoxy-preparation-beton": { name: "Concrete Grinding & Prep", description: "Diamond grinding, crack repair, and priming." },
        "epoxy-vernis-marquage": { name: "Topcoat & Line Marking", description: "UV-resistant matte/gloss polyurethane sealer and striping." },
      },
    },
    menuiserie: {
      title: "Joinery, Aluminum & Metalwork",
      badge: "Class 4 · Sector L",
      shortDescription:
        "Custom wood, aluminum, steel, and PVC joinery plus motorized roller shutters for villas and commercial buildings.",
      longDescription:
        "Classified Class 4 (Sector L), TANKECH fabricates and installs custom woodwork, thermal-break aluminum windows, steel fabrication, PVC frames, and roller shutters for residential, commercial, and public projects.",
      services: {
        "menuiserie-bois": { name: "Wood Joinery (L1)", description: "Custom interior doors, walk-in closets, stairs, and timber cladding." },
        "volets-roulants": { name: "Roller Shutters (L3)", description: "Fabrication, installation, and motorization of aluminum and PVC shutters." },
        "menuiserie-aluminium": { name: "Aluminum Joinery (L4)", description: "Sliding glass doors, double-glazed windows, facades, and verandas." },
        "menuiserie-metallique": { name: "Metal & Steel Joinery (L5)", description: "Gates, railings, security grilles, light steel structures, and locksmithing." },
        "menuiserie-pvc": { name: "PVC Joinery (L6)", description: "High thermal and acoustic insulation PVC windows and doors." },
      },
    },
    "etancheite-isolation": {
      title: "Waterproofing & Thermal Insulation",
      badge: "Class 3 · Sector N",
      shortDescription:
        "Complete waterproofing for roofs, terraces, and pools alongside high-performance thermal insulation.",
      longDescription:
        "Classified Class 3 (Sector N), TANKECH protects your buildings from leaks and thermal loss using SBS bituminous membranes, liquid waterproofing, and roof/facade thermal insulation.",
      services: {
        "etancheite-toitures": { name: "Roof & Terrace Waterproofing (N1)", description: "Multilayer bituminous membranes, screed slopes, and flashing." },
        "etancheite-salles-eau": { name: "Wet-Room & Pool Waterproofing", description: "Under-tile liquid waterproofing for bathrooms, hammams, and pools." },
        "isolation-thermique-toiture": { name: "Roof Thermal Insulation (N3)", description: "High-density extruded polystyrene, polyurethane, and rock-wool panels." },
        "isolation-facades": { name: "Wall & Facade Insulation", description: "Thermal bridge treatment and interior/exterior energy-saving insulation." },
        "diagnostic-infiltrations": { name: "Leak Remediation & Refurbishment", description: "Moisture diagnostics and full replacement of failing waterproofing." },
      },
    },
    "platrerie-artisanat": {
      title: "Plastering, Ceilings & Moroccan Crafts",
      badge: "Class 3 · Sectors P & R",
      shortDescription:
        "Gypsum partitions, acoustic suspended ceilings, carved gebs plaster, wrought iron, and authentic Moroccan Zellige.",
      longDescription:
        "Dual Class 3 accredited (Sectors P & R), TANKECH blends modern drywall/LED suspended ceilings with master Moroccan craftsmanship: hand-carved gebs plaster, artisanal cedar woodwork, wrought iron, and traditional Fez zellige.",
      services: {
        "maconnerie-platre": { name: "Plaster Masonry & Partitions (P1)", description: "Plaster walls, acoustic linings, architectural niches, and smooth skimming." },
        "faux-plafonds": { name: "Suspended & Acoustic Ceilings (P2)", description: "Modern gypsum/BA13 ceilings, modular grids, and recessed LED coves." },
        "platre-sculpte-gebs": { name: "Carved Traditional Plaster — Gebs (R1)", description: "Hand-carved arches, domes, cornices, and traditional Moroccan moldings." },
        "menuiserie-bois-artisanale": { name: "Artisanal Woodwork (R2)", description: "Traditional carved cedar doors, mashrabiyas, and decorated ceilings." },
        "ferronnerie-traditionnelle": { name: "Traditional Wrought Ironwork (R3)", description: "Bespoke forged iron balconies, lanterns, grilles, and heritage gates." },
        "zellige-artisanal": { name: "Authentic Moroccan Zellige (R4)", description: "Traditional hand-cut zellige tiling for courtyards, fountains, and riads." },
      },
    },
    "vrd-assainissement": {
      title: "Water Networks & Sanitation (VRD)",
      badge: "Class 5 · Sector C",
      shortDescription:
        "Pressurized potable water pipelines, utility connections, sewage networks, manholes, and stormwater drainage.",
      longDescription:
        "Accredited in Sector C (Class 5), TANKECH delivers site utility and civil infrastructure works: trenching, HDPE/PVC pressurized water networks, sewage collectors, inspection manholes, and stormwater drainage.",
      services: {
        "conduites-pression": { name: "Pressurized Water Pipelines (C1)", description: "HDPE/PVC pressure piping, valves, and hydrostatic pressure testing." },
        "ouvrages-annexes-eau": { name: "Auxiliary Works & Connections (C1)", description: "Valve chambers, meter vaults, service tie-ins, and road reinstatement." },
        "reseaux-assainissement": { name: "Sewage & Drainage Networks (C3)", description: "Wastewater and stormwater mains and municipal utility connections." },
        "regards-drainage": { name: "Manholes & Stormwater Drainage (C3)", description: "Inspection chambers, catch basins, channels, and site drainage." },
      },
    },
    "froid-cuisines-pro": {
      title: "Cold Rooms & Commercial Kitchens",
      badge: "Class 3 · Sectors T & U",
      shortDescription:
        "Refrigeration insulation, cold-storage rooms, commercial stainless-steel kitchens, and industrial laundries.",
      longDescription:
        "Classified Class 3 across Sectors T and U, TANKECH equips hotels, restaurants, supermarkets, and facilities with insulated positive/negative cold rooms, hygienic commercial kitchens, and turnkey laundries.",
      services: {
        "isolation-frigorifique": { name: "Cold-Room Insulation Panels (T1)", description: "Insulated polyurethane sandwich panels, cold-storage doors, and vapor seals." },
        "chambres-froides": { name: "Positive & Negative Cold Rooms (T1)", description: "Turnkey refrigeration rooms for food processing, hospitality, and logistics." },
        "cuisines-professionnelles": { name: "Commercial Kitchen Fit-Out (U1)", description: "Stainless-steel layouts, exhaust hoods, gas/water lines, and anti-slip floors." },
        "buanderies-industrielles": { name: "Commercial & Hotel Laundries (U1)", description: "Complete laundry room installations for hotels, clinics, and residences." },
      },
    },
  },
  es: {
    "gros-oeuvre": {
      title: "Obra Gruesa",
      badge: "Garantía Decenal",
      shortDescription:
        "Construcción sólida y duradera — cimentación, albañilería, forjados, cubiertas e impermeabilización.",
      longDescription:
        "Ejecutamos todas las fases estructurales con máximo rigor: movimiento de tierras, cimentaciones armadas, muros de carga, forjados, cubiertas, impermeabilización y piscinas con garantía de 10 años.",
      services: {
        terrassement: { name: "Movimiento de Tierras", description: "Excavación, nivelación y preparación del terreno." },
        fondations: { name: "Cimentaciones", description: "Zapatas, losas y vigas adaptadas al suelo." },
        maconnerie: { name: "Albañilería", description: "Muros de carga, tabiques y cerramientos." },
        dalles: { name: "Forjados y Losas", description: "Losas de hormigón armado y forjados." },
        toiture: { name: "Cubiertas", description: "Estructura de tejados y revestimientos." },
        etancheite: { name: "Impermeabilización", description: "Impermeabilización de terrazas y azoteas." },
        piscines: { name: "Piscinas", description: "Construcción de piscinas de obra a medida." },
        demolition: { name: "Demolición", description: "Demolición segura y retirada de escombros." },
      },
    },
    renovation: {
      title: "Reformas",
      badge: "Llave en Mano",
      shortDescription:
        "Transformación total o parcial — cocinas, baños, ampliaciones, espacios abiertos y fachadas.",
      longDescription:
        "Tanto para modernizar tu vivienda como para ampliar espacios o renovar tu fachada, nos encargamos de todo: estudio, diseño, obra y acabados con un solo interlocutor.",
      services: {
        "renovation-complete": { name: "Reforma Integral", description: "Renovación completa del inmueble de suelo a techo." },
        "salle-de-bain": { name: "Baños", description: "Diseño y reforma completa de cuartos de baño." },
        cuisine: { name: "Cocinas", description: "Cocinas modernas y equipadas a medida." },
        extension: { name: "Ampliaciones", description: "Ampliación de viviendas y apartamentos." },
        combles: { name: "Buhardillas y Áticos", description: "Conversión de espacios superiores en zonas habitables." },
        facade: { name: "Rehabilitación de Fachadas", description: "Limpieza, reparación y pintura de fachadas." },
        "open-space": { name: "Espacios Abiertos", description: "Creación de ambientes luminosos y diáfanos." },
      },
    },
    plomberie: {
      title: "Fontanería",
      badge: "Urgencias 24/7",
      shortDescription:
        "Instalación, reparación y urgencias — fugas, calentadores, climatización y normativa.",
      longDescription:
        "Fontaneros cualificados para instalaciones y urgencias 24/7: detección y reparación de fugas, desatascos, calentadores, aire acondicionado, calefacción y puesta en norma.",
      services: {
        "installation-sanitaire": { name: "Instalación Sanitaria", description: "Sanitarios, grifería y redes de desagüe." },
        fuites: { name: "Reparación de Fugas", description: "Localización y arreglo rápido de fugas de agua." },
        debouchage: { name: "Desatascos", description: "Desatasco de tuberías, WC y fregaderos." },
        "chauffe-eau": { name: "Calentadores", description: "Instalación y sustitución de termos y calentadores." },
        "clim-chauffage": { name: "Climatización y Calefacción", description: "Montaje y mantenimiento de aire y calefacción." },
        "recherche-fuite": { name: "Detección sin Obra", description: "Localización con cámara térmica y acústica." },
        normes: { name: "Puesta en Norma", description: "Actualización de instalaciones según normativa." },
      },
    },
    electricite: {
      title: "Electricidad",
      badge: "Urgencias 24/7",
      shortDescription:
        "Instalaciones nuevas o reformas — cuadros eléctricos, iluminación, domótica y averías.",
      longDescription:
        "Electricistas certificados para obra nueva, cuadros eléctricos, iluminación LED interior y exterior, domótica del hogar y asistencia urgente 24/7.",
      services: {
        "installation-electrique": { name: "Instalación Eléctrica", description: "Cableado integral para construcciones nuevas." },
        "tableau-electrique": { name: "Cuadro Eléctrico", description: "Sustitución y adecuación de cuadros eléctricos." },
        eclairage: { name: "Iluminación", description: "Iluminación interior, exterior y arquitectónica." },
        domotique: { name: "Domótica", description: "Soluciones de hogar inteligente y automatización." },
        prises: { name: "Enchufes e Interruptores", description: "Instalación de mecanismos y tomas USB." },
        "depannage-electrique": { name: "Urgencias Eléctricas", description: "Reparación rápida de cortes y averías." },
        "groupes-electrogenes": { name: "Generadores y SAI", description: "Instalación y mantenimiento de grupos electrógenos." },
      },
    },
    peinture: {
      title: "Pintura y Acabados",
      badge: "Acabado Artesanal",
      shortDescription:
        "Pintura interior y exterior, tadelakt marroquí, antihumedad, barnices y papel pintado.",
      longDescription:
        "Nuestros maestros pintores dominan desde la pintura moderna hasta el tadelakt tradicional marroquí, tratamientos antihumedad, papel pintado y barnizado de maderas.",
      services: {
        "peinture-interieure": { name: "Pintura Interior", description: "Paredes, techos y carpintería interior." },
        "peinture-exterieure": { name: "Pintura Exterior", description: "Fachadas y muros con revestimientos duraderos." },
        tadelakt: { name: "Tadelakt Marroquí", description: "Aplicación artesanal tradicional de tadelakt." },
        portails: { name: "Puertas y Cerrajería", description: "Pintura protectora de verjas y portones metálicos." },
        "anti-humidite": { name: "Tratamiento Antihumedad", description: "Saneamiento y pintura impermeabilizante." },
        "papier-peint": { name: "Papel Pintado", description: "Colocación profesional de revestimientos murales." },
        vernis: { name: "Barniz y Lasure", description: "Protección para madera interior y exterior." },
        "peinture-industrielle": { name: "Pintura Industrial (Q2)", description: "Recubrimientos anticorrosivos y pinturas técnicas para naves y fábricas." },
      },
    },
    bricolage: {
      title: "Mantenimiento y Bricolaje",
      badge: "Servicio Rápido",
      shortDescription:
        "Pequeñas obras y mantenimiento — montaje, suelos, pladur, carpintería y limpieza fin de obra.",
      longDescription:
        "Para todas las tareas cotidianas: montaje de muebles, reparaciones, colocación de suelos, carpintería, pladur y falsos techos, cristalería y limpieza profesional tras obra.",
      services: {
        "montage-meuble": { name: "Montaje de Muebles", description: "Ensamblaje y fijación de todo tipo de muebles." },
        "petit-bricolage": { name: "Pequeñas Reparaciones", description: "Arreglos rápidos y mantenimiento bajo demanda." },
        sols: { name: "Colocación de Suelos", description: "Cerámica, parquet, vinilo y tarima flotante." },
        menuiserie: { name: "Carpintería", description: "Trabajos de carpintería a medida." },
        placo: { name: "Pladur y Falsos Techos", description: "Tabiques de yeso laminado y techos decorativos." },
        nettoyage: { name: "Limpieza Fin de Obra", description: "Limpieza profunda tras reformas o construcciones." },
        fixations: { name: "Fijaciones Murales", description: "Colocación de estanterías, espejos y TV." },
        vitrerie: { name: "Cristalería", description: "Instalación y cambio de cristales y espejos." },
      },
    },
    epoxy: {
      title: "Resina Epoxi",
      badge: "Alta Resistencia",
      shortDescription:
        "Pavimentos de resina epoxi — decorativo, metalizado, 3D, garajes, parkings y suelos industriales.",
      longDescription:
        "Aplicadores especializados en Tánger y el Norte de Marruecos: suelos decorativos metalizados o 3D para villas y locales, suelos autonivelantes industriales y pavimentos antideslizantes para garajes.",
      services: {
        "epoxy-decoratif-metallise": { name: "Epoxi Decorativo y Metalizado", description: "Efectos mármol y brillo a medida para villas y locales." },
        "epoxy-3d": { name: "Suelo Epoxi 3D", description: "Pavimentos visuales 3D de alta resistencia." },
        "epoxy-industriel": { name: "Epoxi Autonivelante Industrial", description: "Suelos continuos sin juntas para fábricas y naves." },
        "epoxy-garages-parkings": { name: "Epoxi Garajes y Parkings", description: "Alta resistencia a aceites, neumáticos y tráfico." },
        "epoxy-quartze-antiderapant": { name: "Epoxi Antideslizante", description: "Suelos seguros para cocinas, rampas y zonas húmedas." },
        "epoxy-preparation-beton": { name: "Preparación de Hormigón", description: "Diamantado mecánico, sellado de fisuras e imprimación." },
        "epoxy-vernis-marquage": { name: "Barniz Protector y Señalización", description: "Poliuretano anti-UV/anti-rayaduras y marcaje vial." },
      },
    },
    menuiserie: {
      title: "Carpintería, Aluminio y Metal",
      badge: "Clase 4 · Sector L",
      shortDescription:
        "Carpintería de madera, aluminio, metálica, PVC y persianas enrollables a medida para viviendas y empresas.",
      longDescription:
        "Clasificada en Clase 4 (Sector L), TANKECH fabrica e instala carpintería de madera, aluminio con rotura de puente térmico, carpintería metálica, ventanas de PVC y persianas motorizadas.",
      services: {
        "menuiserie-bois": { name: "Carpintería de Madera (L1)", description: "Puertas interiores, vestidores, escaleras y revestimientos a medida." },
        "volets-roulants": { name: "Persianas Enrollables (L3)", description: "Fabricación, instalación y motorización de persianas de aluminio y PVC." },
        "menuiserie-aluminium": { name: "Carpintería de Aluminio (L4)", description: "Ventanales, doble acristalamiento, fachadas y cerramientos." },
        "menuiserie-metallique": { name: "Carpintería Metálica (L5)", description: "Portones, barandillas, rejas de seguridad y estructuras ligeras." },
        "menuiserie-pvc": { name: "Carpintería de PVC (L6)", description: "Ventanas y puertas de PVC de alto aislamiento térmico y acústico." },
      },
    },
    "etancheite-isolation": {
      title: "Impermeabilización y Aislamiento",
      badge: "Clase 3 · Sector N",
      shortDescription:
        "Impermeabilización integral de cubiertas, terrazas y piscinas junto con aislamiento térmico avanzado.",
      longDescription:
        "Clasificada en Clase 3 (Sector N), TANKECH protege tus edificios contra filtraciones y pérdidas térmicas con láminas bituminosas SBS, resinas líquidas y aislamiento de cubiertas y fachadas.",
      services: {
        "etancheite-toitures": { name: "Impermeabilización de Cubiertas (N1)", description: "Láminas bituminosas multicapa, formación de pendientes y remates." },
        "etancheite-salles-eau": { name: "Impermeabilización de Baños y Piscinas", description: "Sistemas líquidos bajo cerámica para zonas húmedas y piscinas." },
        "isolation-thermique-toiture": { name: "Aislamiento Térmico de Techos (N3)", description: "Paneles de poliestireno extruido, poliuretano y lana de roca." },
        "isolation-facades": { name: "Aislamiento Térmico de Fachadas", description: "Eliminación de puentes térmicos y eficiencia energética." },
        "diagnostic-infiltrations": { name: "Reparación de Filtraciones", description: "Diagnóstico de humedades y renovación de impermeabilizaciones." },
      },
    },
    "platrerie-artisanat": {
      title: "Yesería, Falsos Techos y Artesanía",
      badge: "Clase 3 · Sectores P y R",
      shortDescription:
        "Tabiquería de yeso, falsos techos acústicos, yeso tallado (gebs), forja artística y zellige marroquí.",
      longDescription:
        "Con doble clasificación Clase 3 (Sectores P y R), TANKECH combina falsos techos modernos con la maestría artesanal marroquí: yeso tallado a mano, carpintería tradicional, forja y zellige auténtico.",
      services: {
        "maconnerie-platre": { name: "Albañilería en Yeso y Tabiques (P1)", description: "Tabiques de yeso, trasdosados acústicos y acabados lisos." },
        "faux-plafonds": { name: "Falsos Techos Modernos y Acústicos (P2)", description: "Techos de yeso, pladur BA13 y foseados con iluminación LED." },
        "platre-sculpte-gebs": { name: "Yeso Tallado Tradicional — Gebs (R1)", description: "Arcos, cúpulas y molduras artesanales esculpidas a mano." },
        "menuiserie-bois-artisanale": { name: "Carpintería Artesanal en Madera (R2)", description: "Puertas y techos tradicionales en madera de cedro tallada." },
        "ferronnerie-traditionnelle": { name: "Forja Tradicional Artística (R3)", description: "Balcones, faroles, rejas y portones de hierro forjado a medida." },
        "zellige-artisanal": { name: "Zellige Artesanal Marroquí (R4)", description: "Colocación tradicional de zellige de Fez para patios, fuentes y riads." },
      },
    },
    "vrd-assainissement": {
      title: "Agua Potable y Saneamiento (VRD)",
      badge: "Clase 5 · Sector C",
      shortDescription:
        "Redes de agua potable a presión, conducciones, redes de saneamiento, arquetas y drenaje pluvial.",
      longDescription:
        "Acreditada en el Sector C (Clase 5), TANKECH ejecuta obras de urbanización y redes: zanjas, tuberías de agua a presión PEHD/PVC, colectores de saneamiento y drenaje pluvial.",
      services: {
        "conduites-pression": { name: "Redes de Agua a Presión (C1)", description: "Tuberías PEHD/PVC a presión, válvulas y pruebas hidráulicas." },
        "ouvrages-annexes-eau": { name: "Obras Anexas y Acometidas (C1)", description: "Arquetas de válvulas, acometidas y reposición de pavimentos." },
        "reseaux-assainissement": { name: "Redes de Saneamiento (C3)", description: "Colectores de aguas residuales y pluviales conectados a red." },
        "regards-drainage": { name: "Pozos de Registro y Drenaje (C3)", description: "Construcción de arquetas, imbornales y drenaje de parcelas." },
      },
    },
    "froid-cuisines-pro": {
      title: "Cámaras Frías y Cocinas Profesionales",
      badge: "Clase 3 · Sectores T y U",
      shortDescription:
        "Aislamiento frigorífico, cámaras de refrigeración/congelación, cocinas profesionales y lavanderías.",
      longDescription:
        "Clasificada en Clase 3 para los Sectores T y U, TANKECH equipa hoteles, restaurantes y comercios con cámaras frigoríficas aisladas, cocinas industriales en inox y lavanderías profesionales.",
      services: {
        "isolation-frigorifique": { name: "Aislamiento Frigorífico y Paneles (T1)", description: "Paneles sándwich isotérmicos, puertas frigoríficas y sellado hermético." },
        "chambres-froides": { name: "Cámaras Frías Positivas y Negativas (T1)", description: "Instalación llave en mano para hostelería y logística alimentaria." },
        "cuisines-professionnelles": { name: "Instalación de Cocinas Profesionales (U1)", description: "Equipamiento inox, campanas extractoras y redes de gas/agua." },
        "buanderies-industrielles": { name: "Lavanderías Industriales (U1)", description: "Instalación integral de lavanderías para hoteles, clínicas y residencias." },
      },
    },
  },
};

const STAGE_TRANSLATIONS: Record<string, Record<Locale, string>> = {
  "état initial / démolition": {
    fr: "État initial / Démolition",
    ar: "الحالة الأولية / الهدم",
    en: "Initial State / Demolition",
    es: "Estado Inicial / Demolición",
  },
  "début / état initial": {
    fr: "Début / État initial",
    ar: "البداية / الحالة الأولية",
    en: "Start / Initial State",
    es: "Inicio / Estado Inicial",
  },
  "fondations / gros œuvre": {
    fr: "Fondations / Gros œuvre",
    ar: "الأساسات / الأشغال الكبرى",
    en: "Foundations / Structural",
    es: "Cimentación / Obra Gruesa",
  },
  "second œuvre": {
    fr: "Second œuvre",
    ar: "الأشغال الثانوية والتجهيزات",
    en: "MEP & Interior Systems",
    es: "Instalaciones y Tabiquería",
  },
  finitions: {
    fr: "Finitions",
    ar: "التشطيبات النهائية",
    en: "Finishes",
    es: "Acabados",
  },
  "livraison finale": {
    fr: "Livraison finale",
    ar: "التسليم النهائي",
    en: "Final Handover",
    es: "Entrega Final",
  },
};

const PROJECT_OVERLAYS: Record<
  Exclude<Locale, "fr">,
  Record<
    string,
    {
      title: string;
      category: string;
      location: string;
      duration?: string;
      materials?: string[];
      description: string;
      galleryCaptions?: Record<string, { caption: string; date: string }>;
    }
  >
> = {
  ar: {
    "villa-malabata": {
      title: "فيلا مالاباطا",
      category: "الأشغال الكبرى والبناء",
      location: "طنجة، مالاباطا",
      duration: "8 أشهر",
      materials: ["خرسانة مسلحة C30", "عزل مائي SBS", "نجارة ألمنيوم"],
      description:
        "بناء كامل لفيلا عصرية بمساحة 350 م² مع مسبح، أساسات عميقة بالخرسانة المسلحة، عزل مائي متكامل وتشطيبات فاخرة مطلة على خليج طنجة.",
      galleryCaptions: {
        "malabata-1": { caption: "أشغال الحفر، تسليح الأساسات وبناء الهيكل الخرساني الكامل.", date: "الشهر 1 – 3" },
        "malabata-2": { caption: "تمديد شبكات السباكة والكهرباء وتجهيزات التكييف المركزي.", date: "الشهر 4 – 5" },
        "malabata-3": { caption: "تطبيق الصباغة الديكورية، الأسقف المستعارة بإنارة LED وتركيب الأرضيات.", date: "الشهر 6 – 7" },
        "malabata-4": { caption: "فحص الجودة النهائي، التنظيف الشامل وتسليم المفاتيح للمالك.", date: "الشهر 8" },
      },
    },
    "appartement-centre": {
      title: "تجديد شقة وسط المدينة",
      category: "التجديد والتهيئة",
      location: "طنجة، وسط المدينة",
      duration: "6 أسابيع",
      materials: ["زليج 120×60", "جبس BA13", "سباكة متعددة الطبقات"],
      description:
        "تجديد شامل لشقة بمساحة 120 م²: فتح الفضاء الداخلي، مطبخ عصري مفتوح، حمام إيطالي وتحديث كامل للكهرباء والأرضيات.",
      galleryCaptions: {
        "centre-1": { caption: "إزالة الجدران القديمة وإخلاء المخلفات وتجهيز الأسطح.", date: "الأسبوع 1" },
        "centre-2": { caption: "تحديث اللوحة الكهربائية وتمديدات السباكة الصحية بالكامل.", date: "الأسبوع 2 – 3" },
        "centre-3": { caption: "تركيب الزليج كبير الحجم وتطبيق الصباغة اللامعة القابلة للغسل.", date: "الأسبوع 4 – 5" },
        "centre-4": { caption: "شقة مشرقة مسلّمة بالمفتاح وجاهزة للسكن.", date: "الأسبوع 6" },
      },
    },
    "riad-medina": {
      title: "ترميم رياض بالمدينة القديمة",
      category: "الصباغة والتشطيبات",
      location: "طنجة، المدينة القديمة",
      duration: "3 أشهر",
      materials: ["تدلاكت طبيعي", "زليج تقليدي", "خشب الأرز"],
      description:
        "ترميم أصيل لرياض تاريخي مع معالجة الرطوبة، التدلاكت المغربي، الزليج التقليدي وخشب الأرز.",
      galleryCaptions: {
        "medina-1": { caption: "تدعيم الجدران القديمة وإزالة الطلاء المتضرر ومعالجة الرطوبة.", date: "الشهر 1" },
        "medina-2": { caption: "تسوية الأرضيات وتركيب الزليج التقليدي وتحديث الشبكات.", date: "الشهر 2" },
        "medina-3": { caption: "تطبيق التدلاكت التقليدي وتشطيب خشب الأرز والتسليم النهائي.", date: "الشهر 3" },
      },
    },
    "bureau-guerrab": {
      title: "تهيئة مكاتب الكراب",
      category: "الكهرباء والمنزل الذكي",
      location: "طنجة، الكراب",
      duration: "5 أسابيع",
      materials: ["لوحة ثلاثية الطور", "إنارة LED", "منزل ذكي"],
      description:
        "تحويل محل تجاري إلى مكاتب حديثة مع تمديدات كهربائية ثلاثية الطور، إنارة LED معمارية، تكييف ومنزل ذكي.",
      galleryCaptions: {
        "guerrab-1": { caption: "الدراسة التقنية وتخطيط مسارات الكهرباء والشبكة.", date: "الأسبوع 1" },
        "guerrab-2": { caption: "الأسلاك الكهربائية، اللوحة الآمنة ودمج أنظمة التحكم الذكي.", date: "الأسبوع 2 – 4" },
        "guerrab-3": { caption: "اختبارات السلامة وتشغيل الإنارة وتسليم المكاتب جاهزة.", date: "الأسبوع 5" },
      },
    },
    "maison-iondi": {
      title: "بناء منزل إيوندّي",
      category: "الأشغال الكبرى والبناء",
      location: "طنجة، إيوندّي",
      duration: "7 أشهر",
      materials: ["أسقف هوردي", "عزل السطح", "ألمنيوم حراري"],
      description:
        "بناء منزل عائلي R+2 بمساحة 250 م² مع سطح بانورامي وعزل مائي وتشطيبات متقنة.",
      galleryCaptions: {
        "iondi-1": { caption: "الأساسات المسلحة وبناء الطوابق الكاملة R+2.", date: "الشهر 1 – 4" },
        "iondi-2": { caption: "تمديدات السباكة والكهرباء وعزل السطح البانورامي.", date: "الشهر 5 – 6" },
        "iondi-3": { caption: "صباغة الواجهة وتركيب الألمنيوم والتسليم الرسمي.", date: "الشهر 7" },
      },
    },
    "plomb-charf": {
      title: "تحديث السباكة حي الشرف",
      category: "السباكة والتكييف",
      location: "طنجة، الشرف",
      duration: "4 أيام",
      materials: ["أنابيب متعددة الطبقات", "موزعات نحاسية", "كشف حراري"],
      description:
        "تدخل سريع لتسرب مخفي مهم — كشف حراري بدون تكسير عشوائي واستبدال كامل للأنابيب وإعادة تهيئة الجدران.",
      galleryCaptions: {
        "charf-1": { caption: "تحديد موقع التسرب بدقة واستبدال القنوات واختبار الضغط.", date: "اليوم 1 – 2" },
        "charf-2": { caption: "إصلاح الجدران والصباغة والتسليم النهائي.", date: "اليوم 3 – 4" },
      },
    },
  },
  en: {
    "villa-malabata": {
      title: "Villa Malabata",
      category: "Structural Work",
      location: "Tangier, Malabata",
      duration: "8 months",
      materials: ["C30 Reinforced Concrete", "SBS Waterproofing", "Aluminum Joinery"],
      description:
        "Full construction of a 350 m² contemporary villa with swimming pool, deep reinforced foundations, complete waterproofing, and high-end finishes overlooking Tangier Bay.",
      galleryCaptions: {
        "malabata-1": { caption: "Earthworks, foundation rebar, and full R+1 reinforced concrete structure.", date: "Months 1 – 3" },
        "malabata-2": { caption: "Multilayer plumbing networks, electrical conduits, and HVAC pre-installation.", date: "Months 4 – 5" },
        "malabata-3": { caption: "Decorative plastering, recessed LED false ceilings, and flooring installation.", date: "Months 6 – 7" },
        "malabata-4": { caption: "Final quality inspection, deep site cleanup, and key handover.", date: "Month 8" },
      },
    },
    "appartement-centre": {
      title: "City Center Apartment Renovation",
      category: "Renovation",
      location: "Tangier, City Center",
      duration: "6 weeks",
      materials: ["120×60 Porcelain Tile", "BA13 Drywall", "Multilayer Plumbing"],
      description:
        "Full renovation of a 120 m² apartment: bright open-plan living room, custom fitted kitchen, walk-in Italian bathroom, electrical upgrade, and new flooring.",
      galleryCaptions: {
        "centre-1": { caption: "Partition removal, rubble evacuation, and full wall/floor preparation.", date: "Week 1" },
        "centre-2": { caption: "New electrical panel, concealed wiring, and complete bathroom plumbing.", date: "Weeks 2 – 3" },
        "centre-3": { caption: "Large-format tiling, smooth skimming, and washable satin paint throughout.", date: "Weeks 4 – 5" },
        "centre-4": { caption: "Bright turnkey apartment delivered ready to move in.", date: "Week 6" },
      },
    },
    "riad-medina": {
      title: "Medina Riad Restoration",
      category: "Painting & Finishes",
      location: "Tangier, Medina",
      duration: "3 months",
      materials: ["Natural Tadelakt", "Artisanal Zellige", "Treated Cedar Wood"],
      description:
        "Authentic restoration of a historic riad featuring damp-proofing, traditional Moroccan tadelakt, handcrafted zellige, and cedar woodwork.",
      galleryCaptions: {
        "medina-1": { caption: "Consolidating historic masonry, stripping old plaster, and anti-humidity treatment.", date: "Month 1" },
        "medina-2": { caption: "Floor leveling, artisanal zellige tiling, and discreet utility upgrades.", date: "Month 2" },
        "medina-3": { caption: "Traditional tadelakt finish, cedar woodwork restoration, and handover.", date: "Month 3" },
      },
    },
    "bureau-guerrab": {
      title: "Guerrab Office Fit-Out",
      category: "Electrical",
      location: "Tangier, Guerrab",
      duration: "5 weeks",
      materials: ["3-Phase Panel", "Architectural LED", "Smart Home"],
      description:
        "Conversion of a commercial unit into modern offices with three-phase power, architectural LED lighting, data cabling, HVAC, and smart automation.",
      galleryCaptions: {
        "guerrab-1": { caption: "Technical workstation layout and full circuit & partition marking.", date: "Week 1" },
        "guerrab-2": { caption: "Electrical cabling, modular breaker panel, network racks, and domotics.", date: "Weeks 2 – 4" },
        "guerrab-3": { caption: "Compliance testing, lighting commissioning, and turnkey office handover.", date: "Week 5" },
      },
    },
    "maison-iondi": {
      title: "Iondi Family House Build",
      category: "Structural Work",
      location: "Tangier, Iondi",
      duration: "7 months",
      materials: ["Hollow-Core Slabs", "Roof Waterproofing", "Thermal Aluminum"],
      description:
        "Construction of a 250 m² three-story family home with panoramic rooftop terrace, multilayer waterproofing, modern facade, and crisp interior finishes.",
      galleryCaptions: {
        "iondi-1": { caption: "Reinforced foundations, slabs, and complete R+2 structural elevation.", date: "Months 1 – 4" },
        "iondi-2": { caption: "Plumbing, electrical systems, and panoramic terrace waterproofing.", date: "Months 5 – 6" },
        "iondi-3": { caption: "Facade painting, aluminum windows, and official handover.", date: "Month 7" },
      },
    },
    "plomb-charf": {
      title: "Charf Plumbing Upgrade",
      category: "Plumbing",
      location: "Tangier, Charf",
      duration: "4 days",
      materials: ["Multilayer Piping", "Brass Manifolds", "Thermal Leak Detection"],
      description:
        "Rapid response for a major concealed leak — non-invasive thermal detection, complete multilayer pipe replacement, and wall restoration.",
      galleryCaptions: {
        "charf-1": { caption: "Pinpoint leak detection, manifold replacement, and pressure testing.", date: "Days 1 – 2" },
        "charf-2": { caption: "Plastering, tile/paint restoration, and final client sign-off.", date: "Days 3 – 4" },
      },
    },
  },
  es: {
    "villa-malabata": {
      title: "Villa Malabata",
      category: "Obra Gruesa",
      location: "Tánger, Malabata",
      duration: "8 meses",
      materials: ["Hormigón Armado C30", "Impermeabilización SBS", "Carpintería Aluminio"],
      description:
        "Construcción integral de una villa contemporánea de 350 m² con piscina, cimentación profunda en hormigón armado, impermeabilización completa y acabados de lujo frente a la bahía de Tánger.",
      galleryCaptions: {
        "malabata-1": { caption: "Excavación, armado de zapatas y estructura completa en hormigón armado R+1.", date: "Mes 1 – 3" },
        "malabata-2": { caption: "Instalación de fontanería multicapa, electricidad y preinstalación de climatización.", date: "Mes 4 – 5" },
        "malabata-3": { caption: "Revestimientos decorativos, falsos techos con LED integrado y pavimentación.", date: "Mes 6 – 7" },
        "malabata-4": { caption: "Control de calidad final, limpieza integral y entrega de llaves.", date: "Mes 8" },
      },
    },
    "appartement-centre": {
      title: "Reforma Apartamento Centro",
      category: "Reformas",
      location: "Tánger, Centro",
      duration: "6 semanas",
      materials: ["Porcelánico 120×60", "Pladur BA13", "Fontanería Multicapa"],
      description:
        "Reforma integral de un apartamento de 120 m²: salón abierto y luminoso, cocina equipada moderna, baño italiano, electricidad nueva y pavimentos.",
      galleryCaptions: {
        "centre-1": { caption: "Demolición de tabiques, retirada de escombros y preparación de soportes.", date: "Semana 1" },
        "centre-2": { caption: "Cuadro eléctrico nuevo, canalizaciones empotradas y fontanería completa.", date: "Semanas 2 – 3" },
        "centre-3": { caption: "Colocación de porcelánico gran formato y pintura satinada lavable.", date: "Semanas 4 – 5" },
        "centre-4": { caption: "Apartamento luminoso entregado llave en mano, listo para entrar a vivir.", date: "Semana 6" },
      },
    },
    "riad-medina": {
      title: "Restauración Riad Medina",
      category: "Pintura y Acabados",
      location: "Tánger, Medina",
      duration: "3 meses",
      materials: ["Tadelakt Natural", "Zellige Artesanal", "Madera de Cedro"],
      description:
        "Restauración auténtica de un riad histórico con tratamiento antihumedad, tadelakt artesanal, zellige tradicional y madera de cedro.",
      galleryCaptions: {
        "medina-1": { caption: "Consolidación de muros antiguos, picado de revocos y tratamiento antihumedad.", date: "Mes 1" },
        "medina-2": { caption: "Nivelación de suelos, colocación de zellige artesanal y redes ocultas.", date: "Mes 2" },
        "medina-3": { caption: "Aplicación de tadelakt tradicional, carpintería de cedro y entrega final.", date: "Mes 3" },
      },
    },
    "bureau-guerrab": {
      title: "Acondicionamiento Oficinas Guerrab",
      category: "Electricidad",
      location: "Tánger, Guerrab",
      duration: "5 semanas",
      materials: ["Cuadro Trifásico", "Iluminación LED", "Domótica"],
      description:
        "Transformación de un local comercial en oficinas modernas con electricidad trifásica, iluminación LED arquitectónica, red de datos, clima y domótica.",
      galleryCaptions: {
        "guerrab-1": { caption: "Estudio técnico de puestos y replanteo de tabiques y circuitos.", date: "Semana 1" },
        "guerrab-2": { caption: "Cableado eléctrico, cuadro modular seguro, rack de datos y domótica.", date: "Semanas 2 – 4" },
        "guerrab-3": { caption: "Pruebas de conformidad, puesta en marcha y entrega llave en mano.", date: "Semana 5" },
      },
    },
    "maison-iondi": {
      title: "Construcción Casa Iondi",
      category: "Obra Gruesa",
      location: "Tánger, Iondi",
      duration: "7 meses",
      materials: ["Forjados Aligerados", "Impermeabilización Terraza", "Aluminio Térmico"],
      description:
        "Construcción de una vivienda familiar R+2 de 250 m² con terraza panorámica, impermeabilización multicapa y acabados interiores cuidados.",
      galleryCaptions: {
        "iondi-1": { caption: "Cimentación armada, forjados y elevación completa de niveles R+2.", date: "Mes 1 – 4" },
        "iondi-2": { caption: "Fontanería, electricidad e impermeabilización de la terraza panorámica.", date: "Mes 5 – 6" },
        "iondi-3": { caption: "Pintura de fachada, carpintería de aluminio y entrega oficial.", date: "Mes 7" },
      },
    },
    "plomb-charf": {
      title: "Renovación Fontanería Charf",
      category: "Fontanería",
      location: "Tánger, Charf",
      duration: "4 días",
      materials: ["Tubería Multicapa", "Colectores Latón", "Detección Térmica"],
      description:
        "Intervención rápida por fuga oculta importante — detección térmica sin obras innecesarias, cambio completo de tuberías multicapa y restauración.",
      galleryCaptions: {
        "charf-1": { caption: "Localización exacta de la fuga, cambio de colectores y prueba de presión.", date: "Días 1 – 2" },
        "charf-2": { caption: "Albañilería, reposición de pintura/azulejo y validación final.", date: "Días 3 – 4" },
      },
    },
  },
};

const TESTIMONIAL_OVERLAYS: Record<
  Exclude<Locale, "fr">,
  Record<string, { role: string; location: string; text: string; service: string }>
> = {
  ar: {
    t1: {
      role: "مالك فيلا",
      location: "مالاباطا، طنجة",
      service: "الأشغال الكبرى والبناء",
      text: "أنجزت TANKECH بناء فيلتنا من الألف إلى الياء. التزام تام بالمواعيد، متابعة يومية وتشطيبات عالية المستوى. أنصح بهم بكل ثقة!",
    },
    t2: {
      role: "مالكة شقة",
      location: "وسط المدينة، طنجة",
      service: "التجديد والتهيئة",
      text: "تجديد شامل لشقتنا: المطبخ والحمام والصالون. فريق محترف، نظيف ودقيق في العمل. النتيجة فاقت كل توقعاتنا!",
    },
    t3: {
      role: "صاحب مطعم",
      location: "مارشان، طنجة",
      service: "السباكة والتكييف",
      text: "حالة تسرب مستعجلة في الساعة الحادية عشرة ليلاً بمطعمي. وصل فريق TANKECH خلال 45 دقيقة وحل المشكل بكفاءة عالية.",
    },
    t4: {
      role: "مدير تجاري",
      location: "المنطقة الحرة، طنجة",
      service: "أرضيات الإيبوكسي الصناعية",
      text: "تركيب أرضية إيبوكسي عالية المقاومة في صالة العرض والمستودع بمساحة 400 متر مربع. تسليم في الوقت المحدد وبجودة لامعة ومقاومة للاحتكاك.",
    },
    t5: {
      role: "مالكة رياض",
      location: "المدينة القديمة، طنجة",
      service: "الصباغة والتشطيبات",
      text: "التدلاكت الذي أنجزه حرفيو TANKECH في رياضنا تحفة فنية حقيقية. إتقان وحب للتفاصيل!",
    },
    t6: {
      role: "مهندس",
      location: "إيوندي، طنجة",
      service: "الكهرباء والمنزل الذكي",
      text: "تمديدات كهربائية كاملة مع نظام المنزل الذكي. فريق محترف ومنظم ولوحة كهربائية مطابقة تماماً للمعايير.",
    },
  },
  en: {
    t1: {
      role: "Villa Owner",
      location: "Malabata, Tangier",
      service: "Structural Work",
      text: "TANKECH built our villa from A to Z. Deadlines respected, daily tracking, and flawless finishes. I recommend them with my eyes closed!",
    },
    t2: {
      role: "Apartment Owner",
      location: "City Center, Tangier",
      service: "Renovation",
      text: "Complete renovation of our apartment: kitchen, bathroom, and living room. Clean, punctual, professional crew. The result exceeded our expectations!",
    },
    t3: {
      role: "Restaurant Owner",
      location: "Marshan, Tangier",
      service: "Plumbing",
      text: "Major leak emergency at 11 PM in my restaurant. TANKECH arrived in 45 minutes and fixed everything cleanly. True lifesavers!",
    },
    t4: {
      role: "Commercial Director",
      location: "Free Zone, Tangier",
      service: "Epoxy & Industrial Floors",
      text: "High-resistance epoxy resin flooring installed across our 400 m² showroom and warehouse. Delivered on schedule with a glossy, slip-resistant finish.",
    },
    t5: {
      role: "Riad Owner",
      location: "Medina, Tangier",
      service: "Painting & Finishes",
      text: "The Moroccan tadelakt applied by TANKECH's artisans in our riad is a true work of art. Genuine craftsmanship!",
    },
    t6: {
      role: "Engineer",
      location: "Iondi, Tangier",
      service: "Electrical & Smart Home",
      text: "Complete electrical installation with smart-home automation. Clean, code-compliant panel and very knowledgeable team.",
    },
  },
  es: {
    t1: {
      role: "Propietario de Villa",
      location: "Malabata, Tánger",
      service: "Obra Gruesa",
      text: "TANKECH construyó nuestra villa de principio a fin. Plazos cumplidos, seguimiento diario y acabados impecables. ¡Los recomiendo con los ojos cerrados!",
    },
    t2: {
      role: "Propietaria de Piso",
      location: "Centro, Tánger",
      service: "Reformas",
      text: "Reforma integral de nuestro apartamento: cocina, baño y salón. Equipo limpio, puntual y muy profesional. ¡El resultado superó nuestras expectativas!",
    },
    t3: {
      role: "Restaurador",
      location: "Marshán, Tánger",
      service: "Fontanería",
      text: "Fuga urgente a las 23h en mi restaurante. El equipo de TANKECH llegó en 45 minutos y lo solucionó al instante. ¡Un servicio impecable!",
    },
    t4: {
      role: "Director Comercial",
      location: "Zona Franca, Tánger",
      service: "Resina Epoxi y Suelos",
      text: "Aplicación de suelo de resina epoxi de alta resistencia en nuestro showroom y almacén de 400 m². Entregado a tiempo con un acabado brillante y antideslizante.",
    },
    t5: {
      role: "Propietaria de Riad",
      location: "Medina, Tánger",
      service: "Pintura y Acabados",
      text: "El tadelakt realizado por los artesanos de TANKECH en nuestro riad es una auténtica obra de arte. ¡Maestría tradicional!",
    },
    t6: {
      role: "Ingeniero",
      location: "Iondi, Tánger",
      service: "Electricidad y Domótica",
      text: "Instalación eléctrica completa con domótica. Equipo limpio, competente y cuadro eléctrico impecable conforme a normativa.",
    },
  },
};

export function localizeStage(stage: string, locale: Locale): string {
  const key = stage.trim().toLowerCase();
  const match = STAGE_TRANSLATIONS[key];
  return match ? match[locale] : stage;
}

export function localizeService(
  cat: ServiceCategory,
  locale: Locale
): ServiceCategory {
  if (locale === "fr") return cat;
  const overlay = SERVICE_OVERLAYS[locale]?.[cat.slug];
  if (!overlay) return cat;

  return {
    ...cat,
    title: overlay.title,
    badge: overlay.badge,
    shortDescription: overlay.shortDescription,
    longDescription: overlay.longDescription,
    services: cat.services.map((s) => {
      const sub = overlay.services[s.id];
      return sub ? { ...s, name: sub.name, description: sub.description } : s;
    }),
  };
}

export function localizeServices(
  services: ServiceCategory[],
  locale: Locale
): ServiceCategory[] {
  if (locale === "fr") return services;
  return services.map((cat) => localizeService(cat, locale));
}

export function localizeProject(project: Project, locale: Locale): Project {
  if (locale === "fr") return project;
  const overlay = PROJECT_OVERLAYS[locale]?.[project.id];
  const serviceOverlay = SERVICE_OVERLAYS[locale]?.[project.categorySlug];

  const localizeGalleryItem = (photo: ProjectPhoto): ProjectPhoto => {
    const captionOverlay = overlay?.galleryCaptions?.[photo.id];
    return {
      ...photo,
      stage: localizeStage(photo.stage, locale),
      caption: captionOverlay ? captionOverlay.caption : photo.caption,
      date: captionOverlay ? captionOverlay.date : photo.date,
    };
  };

  return {
    ...project,
    title: overlay?.title ?? project.title,
    category: overlay?.category ?? serviceOverlay?.title ?? project.category,
    location: overlay?.location ?? project.location,
    duration: overlay?.duration ?? project.duration,
    materials: overlay?.materials ?? project.materials,
    description: overlay?.description ?? project.description,
    gallery: project.gallery?.map(localizeGalleryItem),
  };
}

export function localizeProjects(
  projects: Project[],
  locale: Locale
): Project[] {
  if (locale === "fr") return projects;
  return projects.map((p) => localizeProject(p, locale));
}

export function localizeTestimonial(
  t: Testimonial,
  locale: Locale
): Testimonial {
  if (locale === "fr") return t;
  const overlay = TESTIMONIAL_OVERLAYS[locale]?.[t.id];
  if (!overlay) return t;
  return {
    ...t,
    role: overlay.role,
    location: overlay.location,
    text: overlay.text,
    service: overlay.service,
  };
}

export function localizeTestimonials(
  items: Testimonial[],
  locale: Locale
): Testimonial[] {
  if (locale === "fr") return items;
  return items.map((t) => localizeTestimonial(t, locale));
}
