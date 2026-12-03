/**
 * ==========================================================================
 * RAWAN FARGHALY | UI/UX DESIGNER PORTFOLIO
 * Bilingual Localization Module (English & Arabic + RTL Support)
 * ==========================================================================
 */

(function () {
  const STORAGE_KEY = 'rawan_portfolio_lang';

  const TRANSLATIONS = {
    en: {
      meta: {
        title: 'Rawan Farghaly | UI/UX Designer Portfolio',
        description:
          'Portfolio of Rawan Farghaly, a Junior UI/UX Designer creating intuitive, user-centered digital experiences for mobile apps and websites.'
      },
      a11y: {
        skipLink: 'Skip to main content',
        switchLangLabel: 'Switch language to Arabic'
      },
      preloader: {
        text: 'Rawan Farghaly | UI/UX Designer'
      },
      brand: {
        name: 'Rawan Farghaly'
      },
      nav: {
        home: 'Home',
        about: 'About',
        education: 'Education',
        experience: 'Experience',
        skills: 'Skills',
        projects: 'Projects',
        testimonials: 'Feedback',
        pricing: 'Pricing',
        services: 'Services',
        contact: 'Contact',
        downloadCv: 'Download CV'
      },
      hero: {
        level: 'Junior UI/UX Designer',
        role: 'UI/UX Designer',
        typingPhrases: [
          'User-Centered Experiences',
          'Intuitive Interfaces',
          'Accessible Digital Products'
        ],
        tagline:
          '"Designing intuitive digital experiences that connect people and technology."',
        ctaPrimary: "Let's Work Together",
        ctaSecondary: 'Explore My Work',
        pillar1: 'User-Centered Thinking',
        pillar2: 'Wireframes to Prototypes',
        pillar3: 'Accessible Interfaces',
        photoCaption: 'Replaceable personal photo placeholder for Rawan Farghaly',
        floatFocusLabel: 'Design Focus',
        floatFocusValue: 'UI & UX Craft',
        floatPalette: 'Human-First Systems',
        scroll: 'Scroll Down'
      },
      about: {
        eyebrow: 'About Me',
        title: 'Designing With Empathy, Structure, and Purpose',
        p1: 'I am Rawan Farghaly, a Junior UI/UX Designer driven by curiosity about how people think, interact, and feel when using digital products. My focus is on translating real user needs into clear, intuitive, and accessible interfaces.',
        p2: 'My journey has been shaped through structured UI/UX design training, hands-on experience as a Junior UI/UX Designer Trainee, early freelance projects, and self-initiated concept work. Each project strengthens my dedication to user research, thoughtful information architecture, and clean visual craft.',
        p3: 'I believe great design reduces friction and respects every user. I continuously refine my design thinking, prototyping workflow, and design systems knowledge to grow with every challenge.',
        badgeTitle: 'UI/UX Philosophy',
        badgeSub: 'Empathy • Clarity • Usability',
        h1Title: 'User-Centered Approach',
        h1Desc: 'Every layout and flow starts with understanding real user goals and pain points.',
        h2Title: 'Accessible & Intuitive',
        h2Desc: 'Clear hierarchy, readable typography, and inclusive interaction patterns.',
        h3Title: 'Continuous Growth',
        h3Desc: 'Committed to ongoing learning through training, feedback, and hands-on practice.'
      },
      education: {
        eyebrow: 'Academic & Training Background',
        title: 'Education & Professional Training',
        subtitle:
          'Academic foundation in technology paired with dedicated UI/UX design training programs.',
        uniGroupTitle: 'University Education',
        uniName: 'Mansoura University',
        uniFaculty: 'Faculty of Computers and Information Systems',
        uniYear: 'Graduation Year: 2023',
        uniGrade: 'Overall Grade: Very Good',
        trainGroupTitle: 'Professional Training',
        trainingBadge: 'Professional Training',
        fwdTitle: 'FWD',
        ntiTitle: 'NTI',
        trainingFocus: 'UI/UX Design Training'
      },
      experience: {
        eyebrow: 'Practical Journey',
        title: 'Experience',
        subtitle:
          'Hands-on UI/UX practice across structured company training, freelance work, and personal design explorations.',
        c1Cat: 'Company Training',
        c1Role: 'Junior UI/UX Designer Trainee',
        c1Desc:
          'Structured practical training in a professional work environment focused on applying UI/UX design principles, workflows, and user-centered problem solving.',
        c1Pill: 'UI/UX Design Training',
        c2Cat: 'Freelance Experience',
        c2Role: 'UI/UX Freelance Projects',
        c2Desc:
          'Collaborating on freelance UI/UX design projects to craft clean, usable digital interfaces aligned with user and project goals.',
        c2Pill: 'Duration: Less than 6 months',
        c3Cat: 'Personal Projects',
        c3Role: 'Independent UI/UX Design Projects',
        c3Desc:
          'Independent UI/UX design projects focused on user experience and interface design, exploring real-world user journeys and mobile app concepts.',
        c3Pill: 'UX & UI Exploration'
      },
      skills: {
        eyebrow: 'Capabilities & Toolkit',
        title: 'Skills & Design Tools',
        subtitle:
          'Core user experience methods, user interface craft, and industry-standard design tools.',
        uxTitle: 'UX Design',
        ux1: 'User Research',
        ux2: 'User Personas',
        ux3: 'Empathy Maps',
        ux4: 'User Journey Mapping',
        ux5: 'Information Architecture',
        ux6: 'Usability Testing',
        uiTitle: 'UI Design',
        ui1: 'Wireframing',
        ui2: 'Prototyping',
        ui3: 'Design Systems',
        ui4: 'Responsive Design',
        toolsTitle: 'Design Tools'
      },
      projects: {
        eyebrow: 'Selected Case Studies',
        title: 'Featured Projects',
        subtitle:
          'Concept and mobile design case studies crafted with attention to user journeys and visual clarity.',
        viewProject: 'View Project',
        toolsLabel: 'Tools (Editable):',
        placeholderLinkNote: 'Placeholder link — update in js/projects.js'
      },
      testimonials: {
        eyebrow: 'Feedback & Endorsements',
        title: 'Client & Colleague Feedback',
        subtitle:
          'Editable feedback placeholders prepared for verified client, mentor, or teammate testimonials.',
        placeholderBadge: 'Editable Placeholder',
        t1Text:
          '[Editable Placeholder] Add a real testimonial from a client, mentor, or colleague describing collaboration, UX problem-solving, and UI delivery.',
        t1Name: 'Client or Colleague Name',
        t1Role: 'Role / Organization (Editable)',
        t2Text:
          '[Editable Placeholder] Reserve this space for authentic feedback highlighting communication, attention to detail, and usability improvements.',
        t2Name: 'Mentor or Lead Name',
        t2Role: 'Position / Team (Editable)',
        t3Text:
          '[Editable Placeholder] Future freelance or project partner endorsement can be inserted here once shared and approved.',
        t3Name: 'Project Partner Name',
        t3Role: 'Title / Company (Editable)'
      },
      pricing: {
        eyebrow: 'Flexible Packages',
        title: 'Pricing Packages',
        subtitle:
          'Tailored collaboration tiers depending on scope, timeline, and design deliverables.',
        contactForPricing: 'Contact for Pricing',
        popularTag: 'Recommended Scope',
        cta: 'Contact',
        basicName: 'Basic',
        basicDesc: 'For small design projects.',
        basicD1: 'Editable deliverable: Focused screen or landing page UI',
        basicD2: 'Editable deliverable: Wireframe structure & layout',
        basicD3: 'Editable deliverable: Responsive visual adaptations',
        basicD4: 'Editable deliverable: Organized Figma source file',
        stdName: 'Standard',
        stdDesc: 'For more comprehensive design needs.',
        stdD1: 'Editable deliverable: User flow & information architecture',
        stdD2: 'Editable deliverable: Multi-screen web or mobile UI design',
        stdD3: 'Editable deliverable: Interactive clickable prototype',
        stdD4: 'Editable deliverable: Core UI style guide & components',
        premName: 'Premium',
        premDesc: 'For complete UI/UX solutions.',
        premD1: 'Editable deliverable: UX research, personas & journey mapping',
        premD2: 'Editable deliverable: End-to-end wireframing & usability testing',
        premD3: 'Editable deliverable: Full responsive UI & interactive prototype',
        premD4: 'Editable deliverable: Scalable design system & handoff assets'
      },
      services: {
        eyebrow: 'What I Offer',
        title: 'Design Services',
        subtitle:
          'Dedicated UI/UX solutions tailored to turn ideas into clear, engaging digital products.',
        s1Title: 'Mobile App UI Design',
        s1Desc:
          'Clean, intuitive mobile interfaces designed for seamless touch interactions on iOS and Android.',
        s2Title: 'Website UI Design',
        s2Desc:
          'Visually balanced web interfaces with clear hierarchy, modern typography, and strong usability.',
        s3Title: 'UX Research',
        s3Desc:
          'Exploring user behaviors, personas, and journeys to ground design decisions in real insights.',
        s4Title: 'Wireframing & Prototyping',
        s4Desc:
          'Translating concepts into structured low-to-high fidelity flows and interactive prototypes.',
        s5Title: 'Responsive Web Design',
        s5Desc:
          'Consistent, adaptive layouts engineered to look and work smoothly across desktop, tablet, and mobile.',
        s6Title: 'Landing Page Design',
        s6Desc:
          'Focused landing pages structured to communicate value clearly and guide visitors toward action.',
        s7Title: 'Redesigning Existing Interfaces',
        s7Desc:
          'Refreshing outdated screens to improve visual appeal, navigation clarity, and overall usability.',
        s8Title: 'Design Systems',
        s8Desc:
          'Reusable color tokens, typography rules, and UI component libraries for consistent product scaling.'
      },
      contact: {
        eyebrow: "Let's Connect",
        title: 'Get in Touch',
        subtitle:
          'Have a UI/UX project, collaboration idea, or internship opportunity? I would love to hear from you.',
        infoBadge: 'Direct Channels',
        infoHeading: 'Start a Conversation',
        infoDesc:
          'Reach out directly by email or connect through LinkedIn and Behance to explore design collaborations.',
        emailLabel: 'Email',
        linkedinLabel: 'LinkedIn',
        behanceLabel: 'Behance',
        nameLabel: 'Full Name',
        namePlaceholder: 'Enter your full name',
        emailFieldLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Project inquiry or collaboration',
        messageLabel: 'Message',
        messagePlaceholder: 'Tell me about your project, goals, and timeline...',
        submitBtn: 'Submit Message',
        sendingBtn: 'Sending...',
        packageSubjectPrefix: 'Inquiry: ',
        validation: {
          nameRequired: 'Please enter your full name (at least 2 characters).',
          emailRequired: 'Please enter a valid email address.',
          subjectRequired: 'Please enter a subject for your message.',
          messageRequired: 'Please enter a message (at least 10 characters).'
        },
        status: {
          sentSuccess:
            'Thank you! Your message has been sent successfully. I will reply as soon as possible.',
          sendError:
            'Unable to send right now. Please try again or email rawanfarghaly20@gmail.com directly.',
          unconfiguredPrefix:
            'Form validated! Live email delivery requires configuring your Formspree ID or EmailJS keys in js/contact.js.',
          unconfiguredAction: 'Open in your email app instead'
        }
      },
      footer: {
        closing:
          'Designing intuitive, user-centered digital experiences with clarity, empathy, and care.',
        navTitle: 'Quick Links',
        connectTitle: 'Connect',
        copyright: '© <span id="currentYear">2026</span> Rawan Farghaly. All rights reserved.',
        backToTop: 'Back to Top'
      },
      cv: {
        missingToast:
          'CV file not found yet. Add Rawan-Farghaly-CV.pdf inside assets/cv/ to enable direct download.'
      }
    },

    ar: {
      meta: {
        title: 'روان فرغلي | معرض أعمال مصممة UI/UX',
        description:
          'الموقع الشخصي ومعرض أعمال روان فرغلي، مصممة واجهات وتجربة المستخدم (Junior UI/UX Designer) المتخصصة في تصميم تجارب رقمية بديهية.'
      },
      a11y: {
        skipLink: 'الانتقال إلى المحتوى الرئيسي',
        switchLangLabel: 'التبديل إلى اللغة الإنجليزية'
      },
      preloader: {
        text: 'روان فرغلي | مصممة واجهات وتجربة المستخدم'
      },
      brand: {
        name: 'روان فرغلي'
      },
      nav: {
        home: 'الرئيسية',
        about: 'نبذة عني',
        education: 'التعليم',
        experience: 'الخبرات',
        skills: 'المهارات',
        projects: 'المشاريع',
        testimonials: 'الآراء',
        pricing: 'الباقات',
        services: 'الخدمات',
        contact: 'تواصل معي',
        downloadCv: 'تحميل السيرة الذاتية'
      },
      hero: {
        level: 'مصممة واجهات وتجربة مستخدم مبتدئة (Junior UI/UX)',
        role: 'مصممة UI/UX',
        typingPhrases: [
          'تجارب تتمحور حول المستخدم',
          'واجهات واضحة وبديهية',
          'تصميمات رقمية سهلة الوصول'
        ],
        tagline:
          '«تصميم تجارب رقمية بديهية تربط بين الإنسان والتكنولوجيا.»',
        ctaPrimary: 'لنعمل معاً',
        ctaSecondary: 'استكشف أعمالي',
        pillar1: 'تفكير متمحور حول المستخدم',
        pillar2: 'من التخطيط إلى النماذج التفاعلية',
        pillar3: 'واجهات سهلة الوصول',
        photoCaption: 'مساحة مخصصة لصورة شخصية قابلة للاستبدال لروان فرغلي',
        floatFocusLabel: 'مجال التركيز',
        floatFocusValue: 'تصميم UI & UX',
        floatPalette: 'تصميم يبدأ بالإنسان',
        scroll: 'اسحب للأسفل'
      },
      about: {
        eyebrow: 'نبذة عني',
        title: 'تصميم يجمع بين التعاطف والوضوح والهدف',
        p1: 'أنا روان فرغلي، مصممة واجهات وتجربة مستخدم مبتدئة (Junior UI/UX Designer) يجمعني شغف كبير بفهم طريقة تفكير المستخدمين وتفاعلهم مع المنتجات الرقمية، وأركز على تحويل احتياجاتهم الحقيقية إلى واجهات بديهية وسهلة الاستخدام والوصول.',
        p2: 'تشكّلت خبرتي من خلال التدريب المتخصص في تصميم UI/UX، والتدريب العملي في شركة بصفة متدربة تصميم UI/UX مبتدئة، إلى جانب مشاريع عمل حر ومشاريع تصميم شخصية ساعدتني على صقل مهاراتي في أبحاث المستخدمين وهيكلة المعلومات وبناء الواجهات.',
        p3: 'أؤمن بأن التصميم الجيد يزيل التعقيد ويحترم كل مستخدم، وأحرص دائماً على التعلم المستمر وتطوير أدواتي وأسلوبي في التفكير التصميمي وبناء النماذج التفاعلية.',
        badgeTitle: 'فلسفة التصميم',
        badgeSub: 'التعاطف • الوضوح • سهولة الاستخدام',
        h1Title: 'منهجية متمحورة حول المستخدم',
        h1Desc: 'كل شاشة ومسار يبدأ بفهم أهداف المستخدم والتحديات التي يواجهها.',
        h2Title: 'واجهات بديهية وسهلة الوصول',
        h2Desc: 'تسلسل بصري واضح وخطوط مقروءة وتجارب استخدام شاملة للجميع.',
        h3Title: 'تطور وتعلم مستمر',
        h3Desc: 'التزام دائم بتطوير المهارات من خلال التدريب والتطبيق العملي وتلقي الملاحظات.'
      },
      education: {
        eyebrow: 'التحصيل العلمي والتدريب',
        title: 'التعليم والتدريب المهني',
        subtitle:
          'أساس أكاديمي في الحاسبات والمعلومات إلى جانب برامج تدريبية متخصصة في تصميم UI/UX.',
        uniGroupTitle: 'التعليم الجامعي',
        uniName: 'جامعة المنصورة',
        uniFaculty: 'كلية الحاسبات والمعلومات',
        uniYear: 'سنة التخرج: 2023',
        uniGrade: 'التقدير العام: جيد جداً',
        trainGroupTitle: 'التدريب المهني',
        trainingBadge: 'تدريب مهني',
        fwdTitle: 'FWD',
        ntiTitle: 'NTI',
        trainingFocus: 'تدريب تصميم UI/UX'
      },
      experience: {
        eyebrow: 'المسار العملي',
        title: 'الخبرات',
        subtitle:
          'تطبيق عملي لتصميم تجربة وواجهات المستخدم عبر التدريب، العمل الحر، والمشاريع المستقلة.',
        c1Cat: 'تدريب في شركة',
        c1Role: 'متدربة تصميم UI/UX مبتدئة',
        c1Desc:
          'تدريب عملي منظم في بيئة عمل احترافية يركز على تطبيق مبادئ تصميم UI/UX وسير العمل وحل المشكلات المتمحورة حول المستخدم.',
        c1Pill: 'تدريب تصميم UI/UX',
        c2Cat: 'العمل الحر',
        c2Role: 'مشاريع UI/UX حرة',
        c2Desc:
          'تنفيذ مشاريع عمل حر في تصميم واجهات وتجربة المستخدم لتقديم واجهات واضحة وعملية تلبي أهداف المستخدم والمشروع.',
        c2Pill: 'المدة: أقل من 6 أشهر',
        c3Cat: 'مشاريع شخصية',
        c3Role: 'مشاريع تصميم UI/UX مستقلة',
        c3Desc:
          'مشاريع تصميم شخصية مستقلة تركز على تجربة المستخدم وتصميم الواجهات واستكشاف مسارات المستخدم ومفاهيم تطبيقات الهواتف.',
        c3Pill: 'استكشاف UX و UI'
      },
      skills: {
        eyebrow: 'القدرات والأدوات',
        title: 'المهارات وأدوات التصميم',
        subtitle:
          'منهجيات تجربة المستخدم، ومهارات تصميم الواجهات، وأبرز أدوات التصميم المعتمدة.',
        uxTitle: 'تصميم تجربة المستخدم (UX)',
        ux1: 'أبحاث المستخدمين',
        ux2: 'شخصيات المستخدمين (Personas)',
        ux3: 'خرائط التعاطف',
        ux4: 'رسم رحلة المستخدم',
        ux5: 'هيكلة المعلومات',
        ux6: 'اختبار قابلية الاستخدام',
        uiTitle: 'تصميم واجهات المستخدم (UI)',
        ui1: 'رسم الإطارات السلكية (Wireframing)',
        ui2: 'النماذج الأولية (Prototyping)',
        ui3: 'أنظمة التصميم (Design Systems)',
        ui4: 'التصميم المتجاوب',
        toolsTitle: 'أدوات التصميم'
      },
      projects: {
        eyebrow: 'نماذج مختارة',
        title: 'المشاريع',
        subtitle:
          'دراسات حالة ومفاهيم لتطبيقات مصممة بعناية لتجربة المستخدم ووضوح الواجهة.',
        viewProject: 'عرض المشروع',
        toolsLabel: 'الأدوات (قابلة للتعديل):',
        placeholderLinkNote: 'رابط مؤقت — يمكن تحديثه من js/projects.js'
      },
      testimonials: {
        eyebrow: 'آراء وتوصيات',
        title: 'آراء العملاء والزملاء',
        subtitle:
          'نماذج قابلة للتعديل مخصصة لإضافة آراء حقيقية وموثقة من العملاء أو المشرفين أو الزملاء.',
        placeholderBadge: 'نموذج قابل للتعديل',
        t1Text:
          '[نموذج قابل للتعديل] أضف هنا تقييماً حقيقياً من عميل أو مشرف أو زميل يصف جودة التعاون وحل مشكلات تجربة المستخدم وتسليم الواجهات.',
        t1Name: 'اسم العميل أو الزميل',
        t1Role: 'المسمى الوظيفي / الجهة (قابل للتعديل)',
        t2Text:
          '[نموذج قابل للتعديل] مساحة مخصصة لإضافة رأي موثق يبرز التواصل والاهتمام بالتفاصيل وتحسينات سهولة الاستخدام.',
        t2Name: 'اسم المشرف أو قائد الفريق',
        t2Role: 'المنصب / الفريق (قابل للتعديل)',
        t3Text:
          '[نموذج قابل للتعديل] يمكن إضافة توصية مستقبلية من شريك مشروع أو عميل عمل حر فور مشاركتها والموافقة عليها.',
        t3Name: 'اسم شريك المشروع',
        t3Role: 'الصفة / الشركة (قابل للتعديل)'
      },
      pricing: {
        eyebrow: 'باقات مرنة',
        title: 'باقات الأسعار',
        subtitle:
          'باقات تعاون مرنة تُحدد تفاصيلها وفق نطاق المشروع والجدول الزمني والمخرجات المطلوبة.',
        contactForPricing: 'تواصل لمعرفة السعر',
        popularTag: 'النطاق الموصى به',
        cta: 'تواصل الآن',
        basicName: 'الباقة الأساسية (Basic)',
        basicDesc: 'لمشاريع التصميم الصغيرة.',
        basicD1: 'مخرج قابل للتعديل: تصميم شاشة محددة أو صفحة هبوط',
        basicD2: 'مخرج قابل للتعديل: الإطارات السلكية وهيكلة التخطيط',
        basicD3: 'مخرج قابل للتعديل: تكييف التصميم بشكل متجاوب',
        basicD4: 'مخرج قابل للتعديل: ملف مصدر منظم على Figma',
        stdName: 'الباقة القياسية (Standard)',
        stdDesc: 'لاحتياجات التصميم الأكثر شمولاً.',
        stdD1: 'مخرج قابل للتعديل: مسار المستخدم وهيكلة المعلومات',
        stdD2: 'مخرج قابل للتعديل: تصميم واجهات متعددة لموقع أو تطبيق',
        stdD3: 'مخرج قابل للتعديل: نموذج أولي تفاعلي قابل للنقر',
        stdD4: 'مخرج قابل للتعديل: دليل أسلوب أساسي ومكونات واجهة',
        premName: 'الباقة المتقدمة (Premium)',
        premDesc: 'لحلول UI/UX المتكاملة.',
        premD1: 'مخرج قابل للتعديل: أبحاث المستخدمين والشخصيات وخرائط الرحلة',
        premD2: 'مخرج قابل للتعديل: إطارات سلكية شاملة واختبار قابلية الاستخدام',
        premD3: 'مخرج قابل للتعديل: واجهات متجاوبة كاملة ونموذج تفاعلي',
        premD4: 'مخرج قابل للتعديل: نظام تصميم قابل للتوسع وملفات التسليم'
      },
      services: {
        eyebrow: 'ما أقدمه',
        title: 'الخدمات',
        subtitle:
          'خدمات UI/UX متخصصة لتحويل الأفكار إلى منتجات رقمية واضحة وجذابة.',
        s1Title: 'تصميم واجهات تطبيقات الموبايل',
        s1Desc:
          'واجهات هواتف أنيقة وبديهية مصممة لتفاعل سلس ومريح على نظامي iOS و Android.',
        s2Title: 'تصميم واجهات المواقع الإلكترونية',
        s2Desc:
          'واجهات ويب متوازنة بصرياً بتسلسل واضح وخطوط عصرية وسهولة استخدام عالية.',
        s3Title: 'أبحاث تجربة المستخدم (UX)',
        s3Desc:
          'دراسة سلوك المستخدمين وبناء الشخصيات ومسارات الرحلة للاستناد إلى رؤى حقيقية.',
        s4Title: 'الإطارات السلكية والنماذج التفاعلية',
        s4Desc:
          'تحويل الأفكار إلى تدفقات منظمة ونماذج تفاعلية قبل البدء بالتطوير.',
        s5Title: 'تصميم الويب المتجاوب',
        s5Desc:
          'تخطيطات مرنة ومتناسقة تعمل بسلاسة على أجهزة سطح المكتب والأجهزة اللوحية والهواتف.',
        s6Title: 'تصميم صفحات الهبوط',
        s6Desc:
          'صفحات هبوط مركزة تعرض القيمة بوضوح وتوجّه الزائر نحو الإجراء المطلوب.',
        s7Title: 'إعادة تصميم الواجهات الحالية',
        s7Desc:
          'تحديث الشاشات القائمة لتحسين المظهر البصري ووضوح التنقل وتجربة الاستخدام.',
        s8Title: 'أنظمة التصميم (Design Systems)',
        s8Desc:
          'تأسيس مكتبات مكونات وقواعد ألوان وخطوط قابلة لإعادة الاستخدام لضمان الاتساق.'
      },
      contact: {
        eyebrow: 'لنبقَ على تواصل',
        title: 'تواصل معي',
        subtitle:
          'هل لديك مشروع UI/UX أو فكرة تعاون أو فرصة تدريب؟ يسعدني التواصل معك.',
        infoBadge: 'قنوات التواصل المباشر',
        infoHeading: 'ابدأ محادثة',
        infoDesc:
          'تواصل معي مباشرة عبر البريد الإلكتروني أو من خلال LinkedIn و Behance لمناقشة فرص التعاون.',
        emailLabel: 'البريد الإلكتروني',
        linkedinLabel: 'لينكدإن (LinkedIn)',
        behanceLabel: 'بيهانس (Behance)',
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'أدخل اسمك الكامل',
        emailFieldLabel: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'الموضوع',
        subjectPlaceholder: 'استفسار عن مشروع أو تعاون',
        messageLabel: 'الرسالة',
        messagePlaceholder: 'أخبرني عن مشروعك وأهدافك والجدول الزمني...',
        submitBtn: 'إرسال الرسالة',
        sendingBtn: 'جارٍ الإرسال...',
        packageSubjectPrefix: 'استفسار: ',
        validation: {
          nameRequired: 'يرجى إدخال الاسم الكامل (حرفان على الأقل).',
          emailRequired: 'يرجى إدخال عنوان بريد إلكتروني صحيح.',
          subjectRequired: 'يرجى إدخال موضوع الرسالة.',
          messageRequired: 'يرجى كتابة رسالة (10 أحرف على الأقل).'
        },
        status: {
          sentSuccess:
            'شكراً لتواصلك! تم إرسال رسالتك بنجاح وسأقوم بالرد عليك في أقرب وقت.',
          sendError:
            'تعذر الإرسال حالياً. يرجى المحاولة مرة أخرى أو مراسلتي مباشرة عبر rawanfarghaly20@gmail.com.',
          unconfiguredPrefix:
            'تم التحقق من الحقول بنجاح! لتفعيل الإرسال المباشر من الموقع، يرجى إعداد Formspree أو EmailJS في ملف js/contact.js.',
          unconfiguredAction: 'افتح الرسالة في تطبيق البريد بدلاً من ذلك'
        }
      },
      footer: {
        closing:
          'تصميم تجارب رقمية بديهية متمحورة حول المستخدم بوضوح وتعاطف وعناية بالتفاصيل.',
        navTitle: 'روابط سريعة',
        connectTitle: 'تواصل',
        copyright: '© <span id="currentYear">2026</span> روان فرغلي. جميع الحقوق محفوظة.',
        backToTop: 'العودة للأعلى'
      },
      cv: {
        missingToast:
          'ملف السيرة الذاتية غير مضاف بعد. ضعي ملف Rawan-Farghaly-CV.pdf داخل مجلد assets/cv/ لتفعيل التحميل المباشر.'
      }
    }
  };

  function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function getCurrentLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'ar' ? 'ar' : 'en';
  }

  function applyLanguage(lang) {
    const validLang = lang === 'ar' ? 'ar' : 'en';
    const dict = TRANSLATIONS[validLang];

    localStorage.setItem(STORAGE_KEY, validLang);

    // Update document root language and direction
    const html = document.documentElement;
    html.lang = validLang;
    html.dir = validLang === 'ar' ? 'rtl' : 'ltr';

    // Update page title & meta description
    document.title = dict.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', dict.meta.description);
    }

    // Update all text nodes marked with data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = getNestedValue(dict, key);
      if (typeof value === 'string') {
        if (key === 'footer.copyright') {
          el.innerHTML = value;
          const yearEl = document.getElementById('currentYear');
          if (yearEl) {
            yearEl.textContent = String(new Date().getFullYear());
          }
        } else {
          el.textContent = value;
        }
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = getNestedValue(dict, key);
      if (typeof value === 'string') {
        el.setAttribute('placeholder', value);
      }
    });

    // Update toggle button active state & aria-label
    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-label', dict.a11y.switchLangLabel);
      toggleBtn.querySelectorAll('.lang-option').forEach((opt) => {
        opt.classList.toggle('active', opt.getAttribute('data-lang') === validLang);
      });
    }

    // Notify other modules (projects, typing effect, etc.)
    document.dispatchEvent(
      new CustomEvent('portfolio:languagechange', {
        detail: { lang: validLang, dict }
      })
    );
  }

  window.PortfolioI18n = {
    getCurrentLang,
    applyLanguage,
    t(path) {
      const dict = TRANSLATIONS[getCurrentLang()];
      return getNestedValue(dict, path);
    },
    getDictionary() {
      return TRANSLATIONS[getCurrentLang()];
    }
  };
})();
