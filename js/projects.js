/**
 * ==========================================================================
 * RAWAN FARGHALY | UI/UX DESIGNER PORTFOLIO
 * Projects Data & Gallery Renderer
 * ==========================================================================
 * How to update projects:
 * 1. Replace preview image files in `assets/projects/`.
 * 2. Update `projectUrl` with your actual Behance / Figma case study link.
 * 3. Update `tools` and Stepo's editable placeholder copy once details are ready.
 */

(function () {
  const PORTFOLIO_PROJECTS = [
    {
      id: 'rewear',
      number: '01',
      image: 'assets/images/Rewear Cover.png',
      // Placeholder URL: replace with the specific Rewear case study URL when available
      projectUrl: 'https://www.behance.net/rawanfarghaly',
      tools: ['Figma', 'FigJam'],
      en: {
        title: 'Rewear',
        category: 'Smart Wardrobe & Resale Mobile App',
        tagline: 'Wear More. Waste Less.',
        description:
          'A mobile application concept that connects wardrobe management with clothing resale, allowing users to organize their clothes, track what they wear, and resell items they no longer need.',
        imageAlt: 'Rewear smart wardrobe and resale mobile application preview placeholder'
      },
      ar: {
        title: 'Rewear',
        category: 'تطبيق هاتف ذكي لإدارة الخزانة وإعادة البيع',
        tagline: 'ارتدِ أكثر. أهدر أقل.',
        description:
          'مفهوم تطبيق هاتف محمول يربط بين إدارة خزانة الملابس وإعادة بيع القطع، مما يتيح للمستخدمين تنظيم ملابسهم وتتبع ما يرتدونه وإعادة بيع القطع التي لم يعودوا بحاجة إليها.',
        imageAlt: 'معاينة تطبيق Rewear لإدارة الخزانة وإعادة البيع'
      }
    },
    {
      id: 'stepo',
      number: '02',
      image: 'assets/images/Stepo — Portfolio cover.png',
      // Placeholder URL: replace with the specific Stepo case study URL when available
      projectUrl: 'https://www.behance.net/rawanfarghaly',
      tools: ['Figma (Editable)', 'UI/UX Tools (Editable)'],

      en: {
        title: 'Stepo',
        category: 'Mobile Application',
        tagline: 'Small Steps. Better Focus. Brighter Futures.',
        description:
          'Stepo is a mobile application designed to support children who experience attention difficulties and help their parents manage everyday learning challenges. The app provides an engaging environment where children can organize school tasks, complete homework, and improve their focus through interactive activities. It also helps parents monitor their children’s progress and find practical ways to support their learning journey. Designed using Figma and FigJam, the project focuses on creating a user-friendly experience for both children and parents.',
        imageAlt: 'Stepo mobile application design preview'
      },
      ar: {
        title: 'Stepo',
        category: 'تطبيق هاتف محمول',
        tagline: 'خطوات صغيرة، تركيز أفضل، ومستقبل أكثر إشراقًا.',
        description:
          'Stepo هو تطبيق يساعد الأطفال الذين يواجهون صعوبات في الانتباه والتركيز، ويدعم أولياء أمورهم في التعامل مع التحديات التعليمية اليومية. يوفر التطبيق بيئة تفاعلية تساعد الأطفال على تنظيم مهامهم المدرسية وإنجاز واجباتهم وتحسين قدرتهم على التركيز من خلال أنشطة تفاعلية. كما يساعد أولياء الأمور على متابعة تقدم أطفالهم واكتشاف طرق عملية لدعم رحلتهم التعليمية. تم تصميم المشروع باستخدام Figma وFigJam مع التركيز على تقديم تجربة سهلة ومناسبة للأطفال وأولياء الأمور.',
        imageAlt: 'معاينة تصميم تطبيق Stepo'
      },

      imageAlt: 'معاينة قابلة للتعديل لتطبيق Stepo'
    }

  ];

  function createProjectCard(project, lang, dict) {
    const content = project[lang] || project.en;
    const toolsChips = project.tools
      .map((tool) => `<span class="tool-chip">${tool}</span>`)
      .join('');

    return `
      <article class="project-card reveal-up is-visible" data-project-id="${project.id}">
        <div class="project-media">
          <img
            src="${project.image}"
            alt="${content.imageAlt}"
            loading="lazy"
            width="720"
            height="460"
          >
          <span class="project-number">${project.number}</span>
        </div>

        <div class="project-body">
          <span class="project-category">${content.category}</span>
          <h3 class="project-title">${content.title}</h3>
          <p class="project-tagline">${content.tagline}</p>
          <p class="project-desc">${content.description}</p>

          <div class="project-tools" aria-label="${dict.projects.toolsLabel}">
            ${toolsChips}
          </div>

          <div class="project-actions">
            <a
              href="${project.projectUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary btn-magnetic"
            >
              <span>${dict.projects.viewProject}</span>
              <svg class="icon-sm btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </a>
            <span class="project-placeholder-note">${dict.projects.placeholderLinkNote}</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects(lang) {
    const grid = document.getElementById('projectsGrid');
    if (!grid || !window.PortfolioI18n) return;

    const activeLang = lang || window.PortfolioI18n.getCurrentLang();
    const dict = window.PortfolioI18n.getDictionary();

    grid.innerHTML = PORTFOLIO_PROJECTS.map((project) =>
      createProjectCard(project, activeLang, dict)
    ).join('');
  }

  document.addEventListener('portfolio:languagechange', (event) => {
    renderProjects(event.detail.lang);
  });

  window.PortfolioProjects = {
    renderProjects,
    projects: PORTFOLIO_PROJECTS
  };
})();
