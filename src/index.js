const ORIGIN = "https://nexaurenstory.com";
const EMAIL = "nexaurenstore@gmail.com";

const LINKS = {
  tools: "https://tools.nexaurenstory.com/",
  business: "https://business.nexaurenstory.com/",
  artist: "https://artist.nexaurenstory.com/",
  marketplace: "https://marketplace.nexaurenstory.com/",
  pt: "https://pt.nexaurenstory.com/",
  en: "https://en.nexaurenstory.com/",
  qrStudio: "https://apkpure.com/qr-studio-qr-code-barcode/com.nexauren.qr_studio",
  archiver: "https://apkpure.com/archiver-file-manager/com.nexauren.archiver",
  musicPlayer: "https://apkpure.com/music-player/com.nexauren.musicplayer2",
  imageTools: "https://apkpure.com/p/com.nexauren.imagetools"
};

const ROUTES = {
  en: {
    home: "/", about: "/about/", ecosystem: "/ecosystem/", apps: "/apps/",
    roadmap: "/roadmap/", faq: "/faq/", contact: "/contact/",
    privacy: "/privacy/", terms: "/terms/", cookies: "/cookies/"
  },
  pt: {
    home: "/pt/", about: "/pt/sobre/", ecosystem: "/pt/ecossistema/",
    apps: "/pt/aplicacoes/", roadmap: "/pt/roteiro/", faq: "/pt/perguntas/",
    contact: "/pt/contacto/", privacy: "/pt/privacidade/",
    terms: "/pt/termos/", cookies: "/pt/cookies/"
  }
};

const TEXT = {
  en: {
    nav: { home: "Home", ecosystem: "Ecosystem", apps: "Apps", about: "About", contact: "Contact" },
    footer: "Independent digital projects, useful tools and creative ideas — connected in one ecosystem.",
    language: "Português",
    heroEyebrow: "AN INDEPENDENT DIGITAL ECOSYSTEM",
    heroTitle: "Useful ideas.<br><span>Built into real experiences.</span>",
    heroText: "Nexauren brings together online tools, practical content, business utilities and independent apps. One place to explore what is available and discover what is being built next.",
    heroPrimary: "Explore the ecosystem",
    heroSecondary: "Meet Nexauren",
    sectionKicker: "FIND YOUR NEXT STEP",
    sectionTitle: "One ecosystem. Different ways to create.",
    sectionText: "Start with the area that matches what you need. Each project has its own purpose, while sharing the Nexauren identity.",
    active: "Available",
    progress: "In development",
    paused: "On pause",
    explore: "Explore",
    learn: "Learn more",
    latestTitle: "Made to be useful. Built to keep evolving.",
    latestText: "The Nexauren ecosystem grows through focused projects: tools that solve specific tasks, content that explains things clearly and apps designed around practical ideas.",
    aboutLink: "Read our story",
    appsTitle: "Apps for everyday digital life",
    appsText: "Explore Android projects published under the Nexauren name. Always check the publisher, package and version on the app listing before installing.",
    allApps: "Explore apps",
    trustTitle: "A connected experience, with clear boundaries",
    trustText: "This hub helps you find each project. Individual websites and apps may have their own features, terms and privacy notices.",
    faqTitle: "Have a question?",
    faqText: "Find answers about the projects, availability and how to get in touch.",
    faqLink: "Visit the FAQ",
    contactTitle: "Have a question or found an issue?",
    contactText: "Send a message to the Nexauren team. Include the name of the website or app you are asking about.",
    contactLink: "Contact Nexauren",
    statusNote: "Availability can change as projects are tested, improved and released."
  },
  pt: {
    nav: { home: "Início", ecosystem: "Ecossistema", apps: "Aplicações", about: "Sobre", contact: "Contacto" },
    footer: "Projetos digitais independentes, ferramentas úteis e ideias criativas — ligados num só ecossistema.",
    language: "English",
    heroEyebrow: "UM ECOSSISTEMA DIGITAL INDEPENDENTE",
    heroTitle: "Ideias úteis.<br><span>Transformadas em experiências reais.</span>",
    heroText: "A Nexauren reúne ferramentas online, conteúdos práticos, utilitários empresariais e aplicações independentes. Um só lugar para explorar o que já existe e descobrir o que está a ser construído.",
    heroPrimary: "Explorar o ecossistema",
    heroSecondary: "Conhecer a Nexauren",
    sectionKicker: "ESCOLHE O PRÓXIMO PASSO",
    sectionTitle: "Um ecossistema. Várias formas de criar.",
    sectionText: "Começa pela área que corresponde ao que procuras. Cada projeto tem uma finalidade própria e partilha a identidade Nexauren.",
    active: "Disponível",
    progress: "Em desenvolvimento",
    paused: "Em pausa",
    explore: "Explorar",
    learn: "Saber mais",
    latestTitle: "Criado para ser útil. Preparado para evoluir.",
    latestText: "O ecossistema Nexauren cresce através de projetos focados: ferramentas que resolvem tarefas específicas, conteúdos que explicam com clareza e aplicações desenvolvidas a partir de ideias práticas.",
    aboutLink: "Conhecer a nossa história",
    appsTitle: "Aplicações para o dia a dia digital",
    appsText: "Explora projetos Android publicados com o nome Nexauren. Antes de instalar, confirma sempre o publicador, o pacote e a versão na página da aplicação.",
    allApps: "Explorar aplicações",
    trustTitle: "Uma experiência conectada, com limites claros",
    trustText: "Este hub ajuda-te a encontrar cada projeto. Os diferentes sites e aplicações podem ter funcionalidades, termos e políticas de privacidade próprios.",
    faqTitle: "Tens alguma dúvida?",
    faqText: "Encontra respostas sobre os projetos, a disponibilidade e os contactos.",
    faqLink: "Consultar perguntas frequentes",
    contactTitle: "Tens uma pergunta ou encontraste um problema?",
    contactText: "Envia uma mensagem à Nexauren. Indica o nome do site ou da aplicação a que a tua questão se refere.",
    contactLink: "Contactar a Nexauren",
    statusNote: "A disponibilidade pode mudar à medida que os projetos são testados, melhorados e publicados."
  }
};

const AREAS = {
  en: [
    { icon: "✦", name: "Online Tools", tag: "Available", status: "active", desc: "Browser-based utilities for everyday tasks, from quick generators to practical helpers.", url: LINKS.tools, cta: "Open tools" },
    { icon: "▤", name: "Portuguese Blog", tag: "Available", status: "active", desc: "Guides, useful ideas, digital tips and updates in Portuguese.", url: LINKS.pt, cta: "Read in Portuguese" },
    { icon: "▤", name: "English Blog", tag: "Available", status: "active", desc: "Practical articles, explainers and updates for an international audience.", url: LINKS.en, cta: "Read in English" },
    { icon: "▦", name: "Business", tag: "Available", status: "active", desc: "A workspace with practical tools for business documents and everyday calculations.", url: LINKS.business, cta: "Open Business Studio" },
    { icon: "♫", name: "Artist", tag: "Available", status: "active", desc: "Creative and production tools for music creators, producers and independent artists.", url: LINKS.artist, cta: "Open Nexauren Artist" },
    { icon: "◇", name: "Marketplace", tag: "Available", status: "active", desc: "Explore digital products and resources from the Nexauren ecosystem.", url: LINKS.marketplace, cta: "Visit Marketplace" },
    { icon: "⌕", name: "Discover", tag: "On pause", status: "paused", desc: "A discovery and sharing project. Public access is paused while the project is being reviewed." },
    { icon: "✈", name: "Paper Plane", tag: "Android app", status: "active", desc: "An Android communication app built around sending digital paper messages and discovering connections.", url: LINKS.paperPlane, cta: "View app listing" }
  ],
  pt: [
    { icon: "✦", name: "Ferramentas Online", tag: "Disponível", status: "active", desc: "Utilitários no navegador para tarefas do dia a dia, desde geradores rápidos a ferramentas práticas.", url: LINKS.tools, cta: "Abrir ferramentas" },
    { icon: "▤", name: "Blogue em Português", tag: "Disponível", status: "active", desc: "Guias, ideias úteis, dicas digitais e novidades em português.", url: LINKS.pt, cta: "Ler em português" },
    { icon: "▤", name: "Blogue em Inglês", tag: "Disponível", status: "active", desc: "Artigos práticos, explicações e novidades para leitores internacionais.", url: LINKS.en, cta: "Ler em inglês" },
    { icon: "▦", name: "Business", tag: "Disponível", status: "active", desc: "Um espaço de trabalho com ferramentas práticas para documentos e cálculos empresariais.", url: LINKS.business, cta: "Abrir Business Studio" },
    { icon: "♫", name: "Artist", tag: "Disponível", status: "active", desc: "Ferramentas criativas e de produção para músicos, produtores e artistas independentes.", url: LINKS.artist, cta: "Abrir Nexauren Artist" },
    { icon: "◇", name: "Marketplace", tag: "Disponível", status: "active", desc: "Explora produtos digitais e recursos do ecossistema Nexauren.", url: LINKS.marketplace, cta: "Visitar Marketplace" },
    { icon: "⌕", name: "Discover", tag: "Em pausa", status: "paused", desc: "Um projeto de descoberta e partilha. O acesso público está em pausa enquanto o projeto é revisto." },
    { icon: "✈", name: "Paper Plane", tag: "Aplicação Android", status: "active", desc: "Uma aplicação Android de comunicação baseada no envio de mensagens em formato de aviões de papel digitais.", url: LINKS.paperPlane, cta: "Ver página da aplicação" }
  ]
};

const APPS = {
  en: [
    { icon: "⌗", name: "QR Studio", desc: "Create, customise, scan, organise and share QR codes and barcodes.", url: LINKS.qrStudio, label: "View on APKPure", state: "Published on APKPure" },
    { icon: "▤", name: "Archiver", desc: "Manage files and folders with a dedicated Android file manager.", url: LINKS.archiver, label: "View on APKPure", state: "Published on APKPure" },
    { icon: "♫", name: "Music Player", desc: "Play and manage your music with the Nexauren Android music player.", url: LINKS.musicPlayer, label: "View on APKPure", state: "Published on APKPure" },
    { icon: "▧", name: "Image Tools", desc: "Edit, resize, compress and convert images on Android.", url: LINKS.imageTools, label: "View on APKPure", state: "Published on APKPure" }
  ],
  pt: [
    { icon: "⌗", name: "QR Studio", desc: "Cria, personaliza, lê, organiza e partilha códigos QR e códigos de barras.", url: LINKS.qrStudio, label: "Ver no APKPure", state: "Publicado no APKPure" },
    { icon: "▤", name: "Archiver", desc: "Gere ficheiros e pastas com um gestor de ficheiros dedicado para Android.", url: LINKS.archiver, label: "Ver no APKPure", state: "Publicado no APKPure" },
    { icon: "♫", name: "Music Player", desc: "Reproduz e organiza a tua música com o leitor Android da Nexauren.", url: LINKS.musicPlayer, label: "Ver no APKPure", state: "Publicado no APKPure" },
    { icon: "▧", name: "Image Tools", desc: "Edita, redimensiona, comprime e converte imagens no Android.", url: LINKS.imageTools, label: "Ver no APKPure", state: "Publicado no APKPure" }
  ]
};

const PAGE_DATA = {
  en: {
    about: {
      title: "About Nexauren", description: "Learn what Nexauren is, what it builds and the principles behind its digital ecosystem.",
      intro: "Nexauren is an independent digital project built in Mozambique with a global outlook. It brings together software, online tools, useful content and creative experiments under one identity.",
      sections: [
        ["Why Nexauren exists", "The goal is straightforward: turn useful ideas into accessible digital experiences. A small tool should make a task easier. An article should make a subject clearer. An app should solve a real need or offer a distinctive experience."],
        ["What we build", "The ecosystem includes browser-based tools, editorial websites, business utilities, Android applications and projects for creators. Some areas are available now; others are being developed, tested or reconsidered."],
        ["How we work", "We prefer focused products over unnecessary complexity. We improve existing projects, publish information clearly and avoid presenting an unfinished idea as a released service."],
        ["An evolving independent project", "Nexauren is growing step by step. Features, availability and project priorities may change as products are tested and improved."]
      ]
    },
    ecosystem: {
      title: "Explore the Nexauren ecosystem", description: "Find Nexauren websites, online tools, business utilities, apps and creative projects.",
      intro: "Choose a destination below. Availability labels are intentional: they distinguish live destinations from projects that are still being developed or are temporarily paused.",
      sections: [
        ["Start with what is available", "Online Tools, the Portuguese and English blogs, Business and selected Android app listings are the current public entry points."],
        ["Projects in progress", "Artist and Marketplace are being developed. Discover is currently on pause. Their cards remain visible so visitors can understand the wider direction of the ecosystem, but no public access link is shown until a destination is ready."]
      ]
    },
    apps: {
      title: "Nexauren apps", description: "Explore Android applications and app projects created under the Nexauren name.",
      intro: "This page brings together public app listings and projects in development. Availability can vary by country, device and app-store listing.",
      sections: [
        ["Before installing", "Check the app name, developer, package identifier, version, permissions and compatibility on the destination listing. APKPure is an external app-distribution platform and is not operated by Nexauren."],
        ["More projects", "PDF Max, QR Studio, Music Player and ChemMaster are included as development projects. They are not presented as released apps here."]
      ]
    },
    roadmap: {
      title: "What we are building", description: "A clear overview of the Nexauren ecosystem priorities and project status.",
      intro: "Nexauren grows through useful releases rather than a fixed number of websites or products. The roadmap below describes the direction, not a promise of release dates.",
      sections: [
        ["1. Strengthen the foundations", "Make the main hub clearer, keep navigation consistent and ensure visitors can reach the right public service without confusion."],
        ["2. Improve the active projects", "Continue improving Online Tools, the editorial blogs, Business and the published Android applications."],
        ["3. Develop focused experiences", "Continue work on Artist and Marketplace when their core experiences are ready to be tested publicly."],
        ["4. Revisit paused projects carefully", "Discover remains on pause until its technical and publishing issues can be addressed properly."]
      ]
    },
    faq: {
      title: "Frequently asked questions", description: "Answers about Nexauren, its services, applications and project availability.",
      intro: "A few quick answers about the Nexauren ecosystem.",
      faqs: [
        ["What is Nexauren?", "Nexauren is an independent digital project that creates online tools, content, business utilities, Android apps and other digital experiences."],
        ["Are all Nexauren projects available?", "No. This hub labels projects as available, in development or on pause. Only destinations with a public link are presented as currently accessible."],
        ["Are the blogs available in more than one language?", "Yes. There are separate Portuguese and English blog destinations."],
        ["Where can I find Android apps?", "Use the Apps page to open the public listings currently included in this hub. Always check the listing details before installing."],
        ["Does every Nexauren website use the same privacy policy?", "Not necessarily. Each website or app may have its own features and privacy notice. The privacy page on this domain applies only to this central hub."],
        ["How can I report an issue or ask a question?", "Email nexaurenstore@gmail.com and include the name of the relevant website or app."]
      ]
    },
    contact: {
      title: "Contact Nexauren", description: "Contact Nexauren about its websites, apps, online tools or other digital projects.",
      intro: "For questions, feedback, corrections or reports about a Nexauren project, send an email. To help us understand your message, include the product name, the page address and a short description of the issue.",
      sections: [
        ["Email", "nexaurenstore@gmail.com"],
        ["Helpful details", "Include the website or app name, the page or feature involved, your device or browser when relevant, and the steps needed to reproduce a technical issue."],
        ["External services", "For account, payment or technical issues on a third-party platform, the platform may need to be contacted directly."]
      ]
    },
    privacy: {
      title: "Privacy policy", description: "Privacy information for the Nexauren central hub at nexaurenstory.com.",
      intro: "This notice applies to the central information and navigation website at nexaurenstory.com. It does not automatically apply to other Nexauren subdomains, applications, stores or third-party services, which may have separate privacy notices.",
      sections: [
        ["1. What this hub does", "This hub presents information about Nexauren and links visitors to its websites and applications. The current hub does not provide user registration, a comment system, payment checkout, file uploads or a contact form. Contact is made through the visitor’s own email application."],
        ["2. Technical information", "When a visitor loads a website, the hosting and security infrastructure may process technical request information such as an IP address, requested URL, time of request, browser or device details and security signals. Cloudflare provides the Worker infrastructure used by this site and may process technical information to deliver and protect the service. Its own terms and privacy information also apply."],
        ["3. Email communication", "When you choose to email Nexauren, the information you include is handled by your email provider and the recipient mailbox. Do not send passwords, payment details or other sensitive information by ordinary email."],
        ["4. External websites and apps", "Links may lead to separate Nexauren services or third-party platforms. Their data practices, accounts, cookies and terms are governed by their own notices. Review those notices before using the service or installing an app."],
        ["5. Analytics and advertising", "The current hub code does not include third-party advertising pixels or analytics scripts. If this changes, this notice should be updated to explain the relevant technologies and choices."],
        ["6. Children and young visitors", "The hub is general-audience information. Visitors should not submit personal or sensitive information through public channels. A parent or guardian should be involved where required by local law or platform rules."],
        ["7. Changes and contact", "This notice may be updated when the hub changes. For privacy questions, contact nexaurenstore@gmail.com. Last updated: 22 December 2026."]
      ]
    },
    terms: {
      title: "Terms of use", description: "Terms for using the Nexauren central hub website.",
      intro: "These terms apply to your use of the central hub at nexaurenstory.com. By using the site, you agree to use it lawfully and not interfere with its operation.",
      sections: [
        ["1. About this website", "Nexauren is an independent digital project. This hub provides general information and navigation to websites, applications and projects associated with the Nexauren name."],
        ["2. Project availability", "Services may be changed, suspended, moved or discontinued. A project card marked in development or on pause is informational and does not represent a promise that a product is available or will be released on a particular date."],
        ["3. Acceptable use", "Do not attempt to disrupt, damage, reverse engineer or gain unauthorized access to the hub or its infrastructure. Do not use the site to distribute unlawful material or interfere with other visitors."],
        ["4. Intellectual property", "Unless stated otherwise, the Nexauren name, original site design, text and original materials on this hub belong to their respective rights holders. Third-party names and marks belong to their owners."],
        ["5. External links", "Links to external websites and platforms are provided for convenience. Nexauren does not control their content, availability, security, terms or privacy practices."],
        ["6. No professional advice", "Information on this hub is general information about projects and services. It is not legal, financial, medical or other professional advice."],
        ["7. Liability and updates", "The hub is provided on an availability basis. To the extent permitted by applicable law, Nexauren is not responsible for losses caused by external websites, temporary interruptions or reliance on general information on this page. These terms may be updated as the hub evolves."],
        ["8. Contact", "Questions about these terms can be sent to nexaurenstore@gmail.com. Last updated: 22 December 2026."]
      ]
    },
    cookies: {
      title: "Cookie policy", description: "Information about cookies and similar technologies on the Nexauren central hub.",
      intro: "This policy explains the current approach to cookies on nexaurenstory.com. It covers this central hub only; other Nexauren websites and external platforms may behave differently.",
      sections: [
        ["1. Current hub implementation", "The current hub code does not intentionally set advertising, analytics or personalization cookies. It does not include third-party advertising pixels or analytics scripts."],
        ["2. Infrastructure and security", "The hosting or security infrastructure may use strictly technical mechanisms, including cookies where needed to deliver or protect a service. Such technologies are controlled by the infrastructure provider and its settings."],
        ["3. External links", "When you open another Nexauren website, an app listing or a third-party platform, that destination may use its own cookies or similar technologies. Review the destination’s policy for details."],
        ["4. Managing cookies", "Most browsers allow visitors to view, block or delete cookies through browser settings. Blocking certain technical cookies may affect how some websites operate."],
        ["5. Changes", "If analytics, advertising or optional cookie technologies are added to this hub, this policy should be updated before those technologies are used. Questions can be sent to nexaurenstore@gmail.com. Last updated: 22 December 2026."]
      ]
    }
  },
  pt: {
    about: {
      title: "Sobre a Nexauren", description: "Descobre o que é a Nexauren, o que desenvolve e os princípios do seu ecossistema digital.",
      intro: "A Nexauren é um projeto digital independente, desenvolvido em Moçambique com uma visão global. Reúne software, ferramentas online, conteúdos úteis e experiências criativas sob uma identidade comum.",
      sections: [
        ["Porque existe a Nexauren", "O objetivo é simples: transformar ideias úteis em experiências digitais acessíveis. Uma pequena ferramenta deve facilitar uma tarefa. Um artigo deve tornar um tema mais claro. Uma aplicação deve resolver uma necessidade ou oferecer uma experiência própria."],
        ["O que desenvolvemos", "O ecossistema inclui ferramentas no navegador, sites editoriais, utilitários empresariais, aplicações Android e projetos para criadores. Algumas áreas já estão disponíveis; outras continuam em desenvolvimento, testes ou revisão."],
        ["Como trabalhamos", "Damos prioridade a produtos focados em vez de complexidade desnecessária. Melhoramos projetos existentes, publicamos informação clara e evitamos apresentar uma ideia inacabada como um serviço já lançado."],
        ["Um projeto independente em evolução", "A Nexauren cresce passo a passo. As funcionalidades, a disponibilidade e as prioridades podem mudar à medida que os produtos são testados e melhorados."]
      ]
    },
    ecosystem: {
      title: "Explorar o ecossistema Nexauren", description: "Encontra os sites, ferramentas online, utilitários empresariais, aplicações e projetos criativos da Nexauren.",
      intro: "Escolhe um destino abaixo. Os estados são intencionais: distinguem os serviços públicos dos projetos ainda em desenvolvimento ou temporariamente em pausa.",
      sections: [
        ["Começa pelo que já está disponível", "Ferramentas Online, os blogues em português e inglês, Business e algumas páginas públicas de aplicações Android são as principais portas de entrada atuais."],
        ["Projetos em desenvolvimento", "Artist e Marketplace continuam em desenvolvimento. Discover está atualmente em pausa. Os cartões permanecem visíveis para mostrar a direção geral do ecossistema, mas não apresentam um link público até existir um destino preparado."]
      ]
    },
    apps: {
      title: "Aplicações Nexauren", description: "Explora aplicações Android e projetos de aplicações desenvolvidos com o nome Nexauren.",
      intro: "Esta página reúne páginas públicas de aplicações e projetos em desenvolvimento. A disponibilidade pode variar conforme o país, o dispositivo e a plataforma de distribuição.",
      sections: [
        ["Antes de instalar", "Confirma o nome da aplicação, o publicador, o identificador do pacote, a versão, as permissões e a compatibilidade na página de destino. O APKPure é uma plataforma externa de distribuição de aplicações e não é operada pela Nexauren."],
        ["Mais projetos", "PDF Max, QR Studio, Music Player e ChemMaster estão incluídos como projetos em desenvolvimento. Não são apresentados aqui como aplicações já lançadas."]
      ]
    },
    roadmap: {
      title: "O que estamos a construir", description: "Uma visão clara das prioridades e do estado dos projetos do ecossistema Nexauren.",
      intro: "A Nexauren cresce através de lançamentos úteis, não através de um número fixo de sites ou produtos. O roteiro descreve a direção do trabalho, não promete datas de lançamento.",
      sections: [
        ["1. Reforçar as bases", "Tornar o hub principal mais claro, manter a navegação consistente e ajudar cada visitante a chegar ao serviço público certo."],
        ["2. Melhorar os projetos ativos", "Continuar a melhorar as Ferramentas Online, os blogues, o Business e as aplicações Android já publicadas."],
        ["3. Desenvolver experiências focadas", "Continuar o trabalho no Artist e no Marketplace quando as experiências principais estiverem prontas para testes públicos."],
        ["4. Rever projetos em pausa com cuidado", "O Discover permanece em pausa até ser possível resolver corretamente os problemas técnicos e de publicação."]
      ]
    },
    faq: {
      title: "Perguntas frequentes", description: "Respostas sobre a Nexauren, os seus serviços, aplicações e disponibilidade dos projetos.",
      intro: "Algumas respostas rápidas sobre o ecossistema Nexauren.",
      faqs: [
        ["O que é a Nexauren?", "A Nexauren é um projeto digital independente que desenvolve ferramentas online, conteúdos, utilitários empresariais, aplicações Android e outras experiências digitais."],
        ["Todos os projetos Nexauren estão disponíveis?", "Não. Este hub identifica os projetos como disponíveis, em desenvolvimento ou em pausa. Só apresentamos um link quando existe um destino público acessível."],
        ["Os blogues estão disponíveis em mais de um idioma?", "Sim. Existem destinos separados para os blogues em português e inglês."],
        ["Onde encontro as aplicações Android?", "Usa a página Aplicações para abrir as páginas públicas incluídas neste hub. Confirma sempre os detalhes antes de instalar."],
        ["Todos os sites Nexauren usam a mesma política de privacidade?", "Não necessariamente. Cada site ou aplicação pode ter funcionalidades e uma política própria. A política deste domínio aplica-se apenas ao hub central."],
        ["Como posso comunicar um problema ou fazer uma pergunta?", "Envia um email para nexaurenstore@gmail.com e indica o nome do site ou da aplicação."]
      ]
    },
    contact: {
      title: "Contactar a Nexauren", description: "Contacta a Nexauren sobre os seus sites, aplicações, ferramentas online ou outros projetos digitais.",
      intro: "Para perguntas, sugestões, correções ou relatos de problemas num projeto Nexauren, envia um email. Para facilitar a análise, indica o nome do produto, o endereço da página e uma breve descrição da situação.",
      sections: [
        ["Email", "nexaurenstore@gmail.com"],
        ["Informação útil", "Indica o nome do site ou aplicação, a página ou funcionalidade em causa, o dispositivo ou navegador quando for relevante e os passos necessários para reproduzir um problema técnico."],
        ["Serviços externos", "Para problemas de conta, pagamento ou questões técnicas numa plataforma de terceiros, poderá ser necessário contactar diretamente essa plataforma."]
      ]
    },
    privacy: {
      title: "Política de privacidade", description: "Informações de privacidade do hub central Nexauren em nexaurenstory.com.",
      intro: "Este aviso aplica-se ao site central de informação e navegação em nexaurenstory.com. Não se aplica automaticamente a outros subdomínios, aplicações, lojas ou serviços de terceiros, que podem ter avisos de privacidade próprios.",
      sections: [
        ["1. O que este hub faz", "Este hub apresenta informações sobre a Nexauren e liga os visitantes aos seus sites e aplicações. Atualmente, o hub não disponibiliza registo de utilizadores, comentários, pagamentos, carregamento de ficheiros ou formulário de contacto. O contacto é feito através da aplicação de email do próprio visitante."],
        ["2. Informação técnica", "Quando um visitante carrega um site, a infraestrutura de alojamento e segurança pode processar informação técnica do pedido, como endereço IP, URL solicitado, hora do pedido, detalhes do navegador ou dispositivo e sinais de segurança. A Cloudflare fornece a infraestrutura Worker utilizada por este site e pode processar informação técnica para disponibilizar e proteger o serviço. Também se aplicam os termos e a informação de privacidade da Cloudflare."],
        ["3. Comunicação por email", "Quando decides enviar um email à Nexauren, a informação que incluíres é tratada pelo teu fornecedor de email e pela caixa de correio destinatária. Não envies palavras-passe, dados de pagamento ou outra informação sensível por email comum."],
        ["4. Sites e aplicações externos", "Os links podem encaminhar para outros serviços Nexauren ou plataformas de terceiros. As respetivas práticas de dados, contas, cookies e condições são regidas pelos seus próprios avisos. Consulta-os antes de utilizar o serviço ou instalar uma aplicação."],
        ["5. Analítica e publicidade", "O código atual deste hub não inclui píxeis publicitários de terceiros nem scripts de analítica. Caso isso mude, este aviso deverá ser atualizado para explicar as tecnologias relevantes e as opções disponíveis."],
        ["6. Crianças e visitantes jovens", "Este hub apresenta informação de âmbito geral. Os visitantes não devem enviar informação pessoal ou sensível através de canais públicos. Deve existir acompanhamento de um encarregado de educação sempre que a lei local ou as regras da plataforma o exijam."],
        ["7. Alterações e contacto", "Este aviso pode ser atualizado quando o hub mudar. Para questões de privacidade, contacta nexaurenstore@gmail.com. Última atualização: 22 de dezembro de 2026."]
      ]
    },
    terms: {
      title: "Termos de utilização", description: "Termos aplicáveis à utilização do site central Nexauren.",
      intro: "Estes termos aplicam-se à utilização do hub central em nexaurenstory.com. Ao utilizar o site, comprometes-te a fazê-lo de forma legal e sem interferir com o seu funcionamento.",
      sections: [
        ["1. Sobre este site", "A Nexauren é um projeto digital independente. Este hub apresenta informação geral e encaminha os visitantes para sites, aplicações e projetos associados ao nome Nexauren."],
        ["2. Disponibilidade dos projetos", "Os serviços podem ser alterados, suspensos, transferidos ou descontinuados. Um cartão identificado como em desenvolvimento ou em pausa é informativo e não representa uma promessa de disponibilidade nem uma data de lançamento."],
        ["3. Utilização aceitável", "Não deves tentar interromper, danificar, fazer engenharia inversa ou obter acesso não autorizado ao hub ou à sua infraestrutura. Não utilizes o site para distribuir material ilegal ou interferir com outros visitantes."],
        ["4. Propriedade intelectual", "Salvo indicação em contrário, o nome Nexauren, o design original do site, os textos e os materiais originais deste hub pertencem aos respetivos titulares de direitos. Os nomes e marcas de terceiros pertencem aos seus proprietários."],
        ["5. Links externos", "Os links para sites e plataformas externas são disponibilizados por conveniência. A Nexauren não controla o conteúdo, a disponibilidade, a segurança, os termos ou as práticas de privacidade desses destinos."],
        ["6. Ausência de aconselhamento profissional", "A informação deste hub é informação geral sobre projetos e serviços. Não constitui aconselhamento jurídico, financeiro, médico ou outro aconselhamento profissional."],
        ["7. Responsabilidade e atualizações", "O hub é disponibilizado conforme a sua disponibilidade. Na medida permitida pela lei aplicável, a Nexauren não é responsável por perdas causadas por sites externos, interrupções temporárias ou utilização de informação geral apresentada nesta página. Estes termos podem ser atualizados à medida que o hub evolui."],
        ["8. Contacto", "As questões sobre estes termos podem ser enviadas para nexaurenstore@gmail.com. Última atualização: 22 de dezembro de 2026."]
      ]
    },
    cookies: {
      title: "Política de cookies", description: "Informações sobre cookies e tecnologias semelhantes no hub central Nexauren.",
      intro: "Esta política explica a abordagem atual aos cookies em nexaurenstory.com. Abrange apenas este hub central; outros sites Nexauren e plataformas externas podem ter comportamentos diferentes.",
      sections: [
        ["1. Implementação atual do hub", "O código atual do hub não procura definir cookies de publicidade, analítica ou personalização. Também não inclui píxeis publicitários de terceiros nem scripts de analítica."],
        ["2. Infraestrutura e segurança", "A infraestrutura de alojamento ou segurança pode utilizar mecanismos estritamente técnicos, incluindo cookies quando necessários para disponibilizar ou proteger um serviço. Essas tecnologias são controladas pelo fornecedor da infraestrutura e pelas respetivas configurações."],
        ["3. Links externos", "Ao abrir outro site Nexauren, uma página de aplicação ou uma plataforma de terceiros, esse destino poderá utilizar os seus próprios cookies ou tecnologias semelhantes. Consulta a política do destino para obter detalhes."],
        ["4. Gestão de cookies", "A maioria dos navegadores permite consultar, bloquear ou apagar cookies através das respetivas definições. O bloqueio de determinados cookies técnicos pode afetar o funcionamento de alguns sites."],
        ["5. Alterações", "Caso sejam adicionadas tecnologias de analítica, publicidade ou cookies opcionais a este hub, esta política deverá ser atualizada antes da sua utilização. Para questões, escreve para nexaurenstore@gmail.com. Última atualização: 22 de dezembro de 2026."]
      ]
    }
  }
};

const CSS = [
  ':root{color-scheme:dark;--bg:#080b14;--panel:#101625;--panel2:#141d30;--text:#f5f7ff;--muted:#a6b0c5;--line:rgba(173,190,230,.15);--violet:#a78bfa;--cyan:#63d8ed;--green:#77ddb1;--amber:#f3c77b;--red:#e8a4aa;--max:1160px}',
  '*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:radial-gradient(900px 520px at 8% -12%,rgba(100,85,190,.22),transparent 62%),radial-gradient(800px 520px at 100% 12%,rgba(44,160,190,.12),transparent 60%),var(--bg);color:var(--text);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.65}',
  'a{color:inherit;text-decoration:none}a:focus-visible,summary:focus-visible{outline:2px solid var(--cyan);outline-offset:4px;border-radius:8px}.wrap{width:min(var(--max),calc(100% - 40px));margin:auto}.topbar{position:sticky;top:0;z-index:20;background:rgba(8,11,20,.84);backdrop-filter:blur(18px);border-bottom:1px solid var(--line)}.nav{min-height:76px;display:flex;align-items:center;justify-content:space-between;gap:22px}.brand{display:flex;align-items:center;gap:11px;font-weight:850;letter-spacing:.09em}.brand-mark{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(135deg,#a78bfa,#5ed4e7);color:#09101b;font-size:19px;box-shadow:0 8px 28px rgba(115,133,245,.25)}.navlinks{display:flex;align-items:center;gap:23px;color:var(--muted);font-size:13px;font-weight:650}.navlinks a:hover,.footer a:hover{color:var(--text)}.navright{display:flex;align-items:center;gap:13px}.lang{border:1px solid var(--line);border-radius:999px;padding:7px 12px;font-size:12px;color:#d6def0}.mobile-nav{display:none}.hero{padding:92px 0 68px;position:relative;overflow:hidden}.hero-grid{display:grid;grid-template-columns:1.2fr .8fr;align-items:center;gap:58px}.eyebrow,.kicker{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--cyan);font-weight:800}.hero h1{font-size:clamp(42px,6vw,76px);line-height:1.04;letter-spacing:-.055em;margin:18px 0 22px;max-width:780px}.hero h1 span{background:linear-gradient(100deg,#c5b5ff 5%,#70dbe8 90%);background-clip:text;-webkit-background-clip:text;color:transparent}.hero p{font-size:17px;color:var(--muted);max-width:650px;line-height:1.8}.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:12px 18px;border-radius:12px;font-size:13px;font-weight:800;border:1px solid var(--line);transition:transform .2s,border-color .2s}.btn:hover{transform:translateY(-2px);border-color:rgba(160,180,255,.5)}.btn-primary{background:linear-gradient(115deg,#9d83f6,#66d7e7);border:0;color:#09101b}.btn-quiet{background:rgba(255,255,255,.035)}.orbit{min-height:330px;display:grid;place-items:center;position:relative}.orbit-core{width:172px;height:172px;border-radius:46px;display:grid;place-items:center;background:linear-gradient(145deg,rgba(167,139,250,.26),rgba(99,216,237,.13));border:1px solid rgba(182,192,255,.32);box-shadow:0 0 90px rgba(113,112,227,.24),inset 0 0 40px rgba(255,255,255,.04);font-size:60px}.orbit-ring{position:absolute;width:290px;height:290px;border:1px solid rgba(153,176,235,.22);border-radius:50%}.orbit-ring:before,.orbit-ring:after{content:"";position:absolute;width:9px;height:9px;border-radius:50%;background:var(--cyan);box-shadow:0 0 18px var(--cyan)}.orbit-ring:before{left:37px;top:52px}.orbit-ring:after{right:21px;bottom:61px;background:var(--violet);box-shadow:0 0 18px var(--violet)}.orbit-label{position:absolute;border:1px solid var(--line);background:rgba(16,22,37,.9);border-radius:999px;padding:8px 12px;color:#dce5fb;font-size:11px}.orbit-label.one{top:18px;right:0}.orbit-label.two{bottom:24px;left:0}.orbit-label.three{right:4px;bottom:48px}.section{padding:72px 0}.section-head{max-width:720px;margin-bottom:30px}.section-head h2,.split h2{font-size:clamp(28px,4vw,42px);letter-spacing:-.04em;line-height:1.15;margin:10px 0 13px}.section-head p,.split p{color:var(--muted);margin:0}.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}.card{position:relative;display:flex;flex-direction:column;min-height:238px;padding:22px;border:1px solid var(--line);border-radius:19px;background:linear-gradient(145deg,rgba(19,28,46,.94),rgba(13,18,31,.94));transition:transform .2s,border-color .2s,background .2s}.card[href]:hover{transform:translateY(-4px);border-color:rgba(124,204,231,.45);background:linear-gradient(145deg,rgba(25,36,59,.98),rgba(13,18,31,.98))}.card-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.card-icon{font-size:25px;color:#c2b6ff}.status{font-size:10px;font-weight:800;letter-spacing:.03em;padding:5px 8px;border-radius:999px;background:rgba(119,221,177,.11);color:var(--green);white-space:nowrap}.status.progress{color:var(--amber);background:rgba(243,199,123,.1)}.status.paused{color:var(--red);background:rgba(232,164,170,.1)}.card h3{font-size:17px;margin:19px 0 8px;letter-spacing:-.02em}.card p{font-size:13px;line-height:1.65;color:var(--muted);margin:0 0 20px}.card-cta{margin-top:auto;color:#aee8f0;font-size:12px;font-weight:850}.split{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:stretch}.panel{padding:30px;border:1px solid var(--line);border-radius:22px;background:linear-gradient(145deg,rgba(20,29,48,.9),rgba(12,17,29,.92))}.panel h2{margin-top:5px}.panel .btn{margin-top:22px}.mini-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px}.mini{padding:16px;border:1px solid var(--line);border-radius:15px;background:rgba(255,255,255,.025)}.mini strong{display:block;font-size:13px}.mini span{display:block;color:var(--muted);font-size:12px;margin-top:4px}.page-hero{padding:70px 0 38px}.page-hero h1{font-size:clamp(36px,5vw,60px);line-height:1.08;letter-spacing:-.05em;margin:14px 0}.page-hero p{max-width:800px;font-size:16px;color:var(--muted)}.content{max-width:850px;padding:8px 0 86px}.content section{padding:20px 0;border-bottom:1px solid var(--line)}.content h2{font-size:20px;letter-spacing:-.025em;margin:0 0 8px}.content p{color:var(--muted);margin:0;line-height:1.85}.faq-list{display:grid;gap:12px}.faq-item{border:1px solid var(--line);border-radius:15px;background:rgba(255,255,255,.025);padding:17px 19px}.faq-item summary{font-weight:800;cursor:pointer}.faq-item p{color:var(--muted);margin:12px 0 2px}.app-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}.app-card{padding:22px;border:1px solid var(--line);border-radius:18px;background:var(--panel)}.app-card .card-icon{display:block;margin-bottom:10px}.app-card h3{margin:0 0 7px}.app-card p{font-size:13px;color:var(--muted);min-height:68px}.app-state{font-size:11px;color:var(--amber);font-weight:750}.app-card a{display:inline-block;margin-top:15px;color:#aee8f0;font-size:12px;font-weight:850}.email-box{display:inline-flex;flex-wrap:wrap;gap:12px;align-items:center;padding:17px 20px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.035);color:#c5eaf0;font-weight:800}.note{margin-top:20px;color:var(--muted);font-size:12px}.footer{border-top:1px solid var(--line);padding:38px 0 28px;background:rgba(5,8,15,.5)}.footer-top{display:flex;justify-content:space-between;gap:28px;align-items:flex-start}.footer-brand{max-width:350px}.footer-brand p{font-size:13px;color:var(--muted)}.footer-links{display:flex;flex-wrap:wrap;gap:12px 20px;font-size:12px;color:var(--muted)}.copyright{border-top:1px solid var(--line);margin-top:28px;padding-top:17px;color:#7f8aa3;font-size:11px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.muted{color:var(--muted)}.tagline{color:#c3cde1;font-size:12px}.legal-note{font-size:12px;color:var(--muted);margin-top:22px}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}',
  '.site-switcher{position:relative;display:inline-block}.site-switcher>summary{list-style:none;cursor:pointer;color:var(--muted);white-space:nowrap}.site-switcher>summary::-webkit-details-marker{display:none}.site-switcher[open]>summary,.site-switcher>summary:hover{color:var(--text)}.site-switcher-menu{position:absolute;top:calc(100% + 14px);left:0;z-index:60;min-width:210px;padding:8px;border:1px solid var(--line);border-radius:13px;background:#111827;box-shadow:0 18px 45px rgba(0,0,0,.4);display:grid;gap:3px}.site-switcher-menu a{padding:9px 10px;border-radius:8px;color:#dce5fb;font-size:12px;white-space:nowrap}.site-switcher-menu a:hover{background:rgba(255,255,255,.07)}.mobile-sites-label{padding:9px 0 3px;color:var(--cyan);font-size:10px;font-weight:850;letter-spacing:.12em;text-transform:uppercase}.mobile-menu a[target=_blank]{padding-left:12px;color:#c5d1e8}',
  '@media(max-width:900px){.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.hero-grid{grid-template-columns:1fr .7fr;gap:20px}.app-grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:680px){.wrap{width:min(var(--max),calc(100% - 30px))}.nav{min-height:68px}.navlinks{display:none}.mobile-nav{display:block;position:relative}.mobile-nav summary{list-style:none;border:1px solid var(--line);border-radius:10px;padding:7px 10px;color:#e0e7f4;font-size:12px}.mobile-nav summary::-webkit-details-marker{display:none}.mobile-menu{position:absolute;right:0;top:42px;width:190px;padding:12px;border:1px solid var(--line);border-radius:14px;background:#111827;display:grid;gap:10px;box-shadow:0 18px 45px rgba(0,0,0,.4)}.mobile-menu a{font-size:13px;color:#dce5fb}.navright{gap:8px}.lang{font-size:11px;padding:6px 9px}.hero{padding:62px 0 45px}.hero-grid{grid-template-columns:1fr}.hero h1{font-size:clamp(40px,12vw,58px)}.hero p{font-size:15px}.orbit{min-height:250px;margin-top:4px}.orbit-core{width:130px;height:130px;border-radius:36px;font-size:48px}.orbit-ring{width:220px;height:220px}.orbit-label.one{top:0;right:2%}.orbit-label.two{bottom:4px;left:0}.orbit-label.three{right:0;bottom:20px}.section{padding:52px 0}.cards{gap:10px}.card{padding:16px;min-height:225px}.card h3{font-size:15px}.card p{font-size:12px}.status{font-size:9px;padding:4px 6px}.split{grid-template-columns:1fr}.panel{padding:23px}.page-hero{padding:50px 0 25px}.content{padding-bottom:60px}.app-grid{grid-template-columns:1fr}.app-card p{min-height:0}.footer-top{display:grid}.footer-links{gap:13px}.copyright{font-size:10px}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{transition:none!important}}'
].join("\n");

function esc(value) {
  return String(value).replace(/[&<>"']/g, function (char) {
    return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char];
  });
}

function sectionCards(items, lang) {
  const labels = TEXT[lang];
  return '<div class="cards">' + items.map(function (item) {
    const card = '<div class="card-top"><span class="card-icon" aria-hidden="true">' + esc(item.icon) + '</span><span class="status ' + esc(item.status === "progress" ? "progress" : item.status === "paused" ? "paused" : "") + '">' + esc(item.tag) + '</span></div><h3>' + esc(item.name) + '</h3><p>' + esc(item.desc) + '</p>' + (item.url ? '<span class="card-cta">' + esc(item.cta || labels.explore) + ' ↗</span>' : '<span class="card-cta muted">' + esc(item.tag) + '</span>');
    return item.url
      ? '<a class="card" href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer">' + card + '</a>'
      : '<div class="card">' + card + '</div>';
  }).join("") + '</div>';
}

function appCards(lang) {
  return '<div class="app-grid">' + APPS[lang].map(function (app) {
    return '<article class="app-card"><span class="card-icon" aria-hidden="true">' + esc(app.icon) + '</span><h3>' + esc(app.name) + '</h3><p>' + esc(app.desc) + '</p><span class="app-state">' + esc(app.state) + '</span>' + (app.url ? '<br><a href="' + esc(app.url) + '" target="_blank" rel="noopener noreferrer">' + esc(app.label) + ' ↗</a>' : '') + '</article>';
  }).join("") + '</div>';
}

function textSections(sections) {
  return '<div class="content">' + sections.map(function (section) {
    return '<section><h2>' + esc(section[0]) + '</h2><p>' + esc(section[1]) + '</p></section>';
  }).join("") + '</div>';
}

function faqSections(faqs) {
  return '<div class="content"><div class="faq-list">' + faqs.map(function (faq) {
    return '<details class="faq-item"><summary>' + esc(faq[0]) + '</summary><p>' + esc(faq[1]) + '</p></details>';
  }).join("") + '</div></div>';
}

function home(lang) {
  const t = TEXT[lang];
  const root = ROUTES[lang];
  return '<main>' +
    '<section class="hero"><div class="wrap hero-grid"><div><div class="eyebrow">' + t.heroEyebrow + '</div><h1>' + t.heroTitle + '</h1><p>' + t.heroText + '</p><div class="actions"><a class="btn btn-primary" href="' + root.ecosystem + '">' + t.heroPrimary + ' <span>↗</span></a><a class="btn btn-quiet" href="' + root.about + '">' + t.heroSecondary + '</a></div></div><div class="orbit" aria-hidden="true"><div class="orbit-ring"></div><div class="orbit-core">N</div><span class="orbit-label one">TOOLS</span><span class="orbit-label two">IDEAS</span><span class="orbit-label three">APPS</span></div></div></section>' +
    '<section class="section"><div class="wrap"><div class="section-head"><div class="kicker">' + t.sectionKicker + '</div><h2>' + t.sectionTitle + '</h2><p>' + t.sectionText + '</p></div>' + sectionCards(AREAS[lang], lang) + '<p class="note">' + t.statusNote + '</p></div></section>' +
    '<section class="section"><div class="wrap split"><div class="panel"><div class="kicker">' + (lang === "pt" ? "A IDEIA" : "THE IDEA") + '</div><h2>' + t.latestTitle + '</h2><p>' + t.latestText + '</p><a class="btn btn-quiet" href="' + root.about + '">' + t.aboutLink + ' ↗</a></div><div class="panel"><div class="kicker">' + (lang === "pt" ? "PONTO DE PARTIDA" : "START HERE") + '</div><h2>' + t.appsTitle + '</h2><p>' + t.appsText + '</p><div class="mini-grid"><div class="mini"><strong>QR Studio</strong><span>' + (lang === "pt" ? "Códigos QR e códigos de barras" : "QR and barcode tools") + '</span></div><div class="mini"><strong>Archiver</strong><span>' + (lang === "pt" ? "Gestão de ficheiros" : "File management") + '</span></div><div class="mini"><strong>Music Player</strong><span>' + (lang === "pt" ? "Leitor de música Android" : "Android music player") + '</span></div><div class="mini"><strong>Image Tools</strong><span>' + (lang === "pt" ? "Edição e conversão de imagens" : "Image editing and conversion") + '</span></div></div></div><a class="btn btn-primary" href="' + root.apps + '">' + t.allApps + ' ↗</a></div></div></section>' +
    '<section class="section"><div class="wrap split"><div><div class="kicker">' + (lang === "pt" ? "TRANSPARÊNCIA" : "CLARITY") + '</div><h2>' + t.trustTitle + '</h2><p class="muted">' + t.trustText + '</p><a class="btn btn-quiet" href="' + root.privacy + '">' + (lang === "pt" ? "Ler política de privacidade" : "Read privacy policy") + ' ↗</a></div><div class="panel"><h2>' + t.faqTitle + '</h2><p>' + t.faqText + '</p><a class="btn btn-quiet" href="' + root.faq + '">' + t.faqLink + ' ↗</a><h2 style="margin-top:28px">' + t.contactTitle + '</h2><p>' + t.contactText + '</p><a class="btn btn-quiet" href="' + root.contact + '">' + t.contactLink + ' ↗</a></div></div></section>' +
    '</main>';
}

function pageBody(lang, key) {
  const t = TEXT[lang];
  const d = PAGE_DATA[lang][key];
  if (key === "ecosystem") {
    return '<section class="section" style="padding-top:0"><div class="wrap">' + sectionCards(AREAS[lang], lang) + textSections(d.sections) + '</div></section>';
  }
  if (key === "apps") {
    return '<section class="section" style="padding-top:0"><div class="wrap">' + appCards(lang) + textSections(d.sections) + '</div></section>';
  }
  if (key === "faq") {
    return '<section class="section" style="padding-top:0"><div class="wrap">' + faqSections(d.faqs) + '</div></section>';
  }
  if (key === "contact") {
    const emailLabel = lang === "pt" ? "Enviar email" : "Send an email";
    return '<section class="section" style="padding-top:0"><div class="wrap"><div class="content"><p>' + esc(d.intro) + '</p><p style="margin-top:24px"><a class="email-box" href="mailto:' + EMAIL + '?subject=' + encodeURIComponent(lang === "pt" ? "Contacto Nexauren" : "Nexauren enquiry") + '">✉ ' + EMAIL + ' <span>↗</span></a></p><p class="legal-note">' + emailLabel + '</p></div>' + textSections(d.sections) + '</div></section>';
  }
  return '<section class="section" style="padding-top:0"><div class="wrap"><div class="content"><p>' + esc(d.intro) + '</p></div>' + textSections(d.sections) + '</div></section>';
}

function languagePath(lang, key) {
  return ROUTES[lang][key] || ROUTES[lang].home;
}

function layout(lang, key, title, description, body) {
  const t = TEXT[lang];
  const path = languagePath(lang, key);
  const alternate = lang === "en" ? ROUTES.pt[key] : ROUTES.en[key];
  const fullTitle = title + " | Nexauren";
  const siteMenuTitle = lang === "pt" ? "Sites Nexauren" : "Nexauren sites";
  const siteLinks = [
    [LINKS.tools, lang === "pt" ? "Ferramentas Online" : "Online Tools"],
    [LINKS.business, "Business Studio"],
    [LINKS.artist, "Nexauren Artist"],
    [LINKS.marketplace, "Marketplace"],
    [LINKS.en, lang === "pt" ? "Blog em Inglês" : "English Blog"],
    [LINKS.pt, lang === "pt" ? "Blog em Português" : "Portuguese Blog"]
  ].map(([href, label]) => '<a href="' + href + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a>').join("");
  const nav = '<nav class="nav wrap" aria-label="Primary navigation"><a class="brand" href="' + ROUTES[lang].home + '" aria-label="Nexauren home"><span class="brand-mark">N</span><span>NEXAUREN</span></a><div class="navlinks"><a href="' + ROUTES[lang].home + '">' + t.nav.home + '</a><a href="' + ROUTES[lang].ecosystem + '">' + t.nav.ecosystem + '</a><a href="' + ROUTES[lang].apps + '">' + t.nav.apps + '</a><details class="site-switcher"><summary>' + siteMenuTitle + ' ▾</summary><div class="site-switcher-menu">' + siteLinks + '</div></details><a href="' + ROUTES[lang].about + '">' + t.nav.about + '</a><a href="' + ROUTES[lang].contact + '">' + t.nav.contact + '</a></div><div class="navright"><a class="lang" href="' + alternate + '" lang="' + (lang === "en" ? "pt" : "en") + '">' + t.language + '</a><details class="mobile-nav"><summary>☰ <span class="sr-only">Menu</span></summary><div class="mobile-menu"><a href="' + ROUTES[lang].home + '">' + t.nav.home + '</a><a href="' + ROUTES[lang].ecosystem + '">' + t.nav.ecosystem + '</a><a href="' + ROUTES[lang].apps + '">' + t.nav.apps + '</a><div class="mobile-sites-label">' + siteMenuTitle + '</div>' + siteLinks + '<a href="' + ROUTES[lang].about + '">' + t.nav.about + '</a><a href="' + ROUTES[lang].contact + '">' + t.nav.contact + '</a></div></details></div></nav>';
  const footer = '<footer class="footer"><div class="wrap"><div class="footer-top"><div class="footer-brand"><a class="brand" href="' + ROUTES[lang].home + '"><span class="brand-mark">N</span><span>NEXAUREN</span></a><p>' + t.footer + '</p></div><div class="footer-links"><a href="' + ROUTES[lang].ecosystem + '">' + t.nav.ecosystem + '</a><a href="' + ROUTES[lang].apps + '">' + t.nav.apps + '</a><a href="' + ROUTES[lang].about + '">' + t.nav.about + '</a><a href="' + ROUTES[lang].faq + '">FAQ</a><a href="' + ROUTES[lang].contact + '">' + t.nav.contact + '</a><a href="' + ROUTES[lang].privacy + '">' + (lang === "pt" ? "Privacidade" : "Privacy") + '</a><a href="' + ROUTES[lang].terms + '">' + (lang === "pt" ? "Termos" : "Terms") + '</a><a href="' + ROUTES[lang].cookies + '">' + (lang === "pt" ? "Cookies" : "Cookies") + '</a></div></div><div class="copyright"><span>© ' + new Date().getUTCFullYear() + ' Nexauren. ' + (lang === "pt" ? "Todos os direitos reservados." : "All rights reserved.") + '</span><span>' + (lang === "pt" ? "Um projeto digital independente." : "An independent digital project.") + '</span></div></div></footer>';
  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Nexauren",
    "url": ORIGIN,
    "email": EMAIL,
    "description": "An independent digital ecosystem creating online tools, practical content, business utilities and apps."
  });
  const html = '<!doctype html><html lang="' + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#080b14"><title>' + esc(fullTitle) + '</title><meta name="description" content="' + esc(description) + '"><link rel="canonical" href="' + ORIGIN + path + '"><link rel="alternate" hreflang="en" href="' + ORIGIN + ROUTES.en[key] + '"><link rel="alternate" hreflang="pt" href="' + ORIGIN + ROUTES.pt[key] + '"><link rel="alternate" hreflang="x-default" href="' + ORIGIN + ROUTES.en[key] + '"><meta property="og:type" content="website"><meta property="og:site_name" content="Nexauren"><meta property="og:title" content="' + esc(fullTitle) + '"><meta property="og:description" content="' + esc(description) + '"><meta property="og:url" content="' + ORIGIN + path + '"><meta name="twitter:card" content="summary"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="sitemap" type="application/xml" href="/sitemap.xml"><style>' + CSS + '</style><script type="application/ld+json">' + schema + '</script></head><body><header class="topbar">' + nav + '</header>' + body + footer + '</body></html>';
  return html;
}

function routeMap() {
  const map = {};
  for (const lang of ["en", "pt"]) {
    for (const key of Object.keys(ROUTES[lang])) map[ROUTES[lang][key]] = { lang: lang, key: key };
  }
  return map;
}

const ROUTE_MAP = routeMap();

function xmlEscape(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

function sitemap() {
  const urls = [];
  for (const lang of ["en", "pt"]) {
    for (const key of Object.keys(ROUTES[lang])) {
      urls.push("<url><loc>" + xmlEscape(ORIGIN + ROUTES[lang][key]) + "</loc><changefreq>" + (key === "home" ? "weekly" : "monthly") + "</changefreq><priority>" + (key === "home" ? "1.0" : key === "ecosystem" || key === "apps" ? "0.8" : "0.5") + "</priority></url>");
    }
  }
  return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join("") + '</urlset>';
}

function response(body, contentType, status) {
  return new Response(body, {
    status: status || 200,
    headers: {
      "Content-Type": contentType,
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Frame-Options": "DENY",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
      "Strict-Transport-Security": "max-age=31536000",
      "Content-Security-Policy": "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; script-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self' mailto:",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600"
    }
  });
}

function favicon() {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a78bfa"/><stop offset="1" stop-color="#63d8ed"/></linearGradient></defs><rect width="64" height="64" rx="18" fill="#0b1020"/><path d="M43 17H29a15 15 0 1 0 13 23h-9a7 7 0 1 1 0-16h10z" fill="url(#g)"/><path d="M22 31h19" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/></svg>';
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD") {
      return response("Method not allowed", "text/plain; charset=utf-8", 405);
    }
    if (url.pathname === "/favicon.svg") return response(favicon(), "image/svg+xml; charset=utf-8", 200);
    if (url.pathname === "/robots.txt") {
      return response("User-agent: *\nAllow: /\nSitemap: " + ORIGIN + "/sitemap.xml\n", "text/plain; charset=utf-8", 200);
    }
    if (url.pathname === "/sitemap.xml") return response(sitemap(), "application/xml; charset=utf-8", 200);
    if (url.pathname === "/.well-known/security.txt") {
      return response("Contact: mailto:" + EMAIL + "\nPreferred-Languages: en, pt\nCanonical: " + ORIGIN + "/.well-known/security.txt\n", "text/plain; charset=utf-8", 200);
    }
    if (url.pathname !== "/" && !url.pathname.endsWith("/") && !url.pathname.includes(".")) {
      url.pathname += "/";
      return Response.redirect(url.toString(), 301);
    }
    const route = ROUTE_MAP[url.pathname];
    if (!route) {
      const lang = url.pathname.startsWith("/pt/") ? "pt" : "en";
      const homePath = ROUTES[lang].home;
      const notFound = '<main><section class="page-hero"><div class="wrap"><div class="eyebrow">404</div><h1>' + (lang === "pt" ? "Esta página não foi encontrada." : "This page could not be found.") + '</h1><p class="muted">' + (lang === "pt" ? "O endereço pode ter mudado ou a página ainda não está disponível." : "The address may have changed or the page may not be available yet.") + '</p><div class="actions"><a class="btn btn-primary" href="' + homePath + '">' + (lang === "pt" ? "Voltar ao início" : "Back to home") + '</a></div></div></section></main>';
      return response(layout(lang, "home", "Page not found", "The requested Nexauren page was not found.", notFound), "text/html; charset=utf-8", 404);
    }
    const lang = route.lang;
    const key = route.key;
    const t = TEXT[lang];
    if (key === "home") {
      const description = lang === "pt"
        ? "Explora a Nexauren: ferramentas online, blogues, utilitários empresariais, aplicações Android e projetos digitais independentes."
        : "Explore Nexauren: online tools, blogs, business utilities, Android apps and independent digital projects.";
      return response(layout(lang, key, "Nexauren — Independent Digital Ecosystem", description, home(lang)), "text/html; charset=utf-8", 200);
    }
    const data = PAGE_DATA[lang][key];
    const body = '<main><section class="page-hero"><div class="wrap"><div class="eyebrow">NEXAUREN / ' + esc(key.toUpperCase()) + '</div><h1>' + esc(data.title) + '</h1><p>' + esc(data.intro) + '</p></div></section>' + pageBody(lang, key) + '</main>';
    return response(layout(lang, key, data.title, data.description, body), "text/html; charset=utf-8", 200);
  }
};