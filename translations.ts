
export type Language = 'pt' | 'en' | 'es';

export interface Translations {
  nav: {
    vision: string;
    dna: string;
    generator: string;
    history: string;
    settings: string;
    system: string;
    monetization: string;
    roadmap: string;
    admin: string;
    account: string;
  };
  login: {
    title: string;
    subtitle: string;
    email: string;
    password: string;
    loginBtn: string;
    roleSelect: string;
    demoNotice: string;
    forgotPassword: string;
    recoveryTitle: string;
    recoverySubtitle: string;
    sendRecoveryBtn: string;
    backToLogin: string;
    recoverySuccess: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    problemTitle: string;
    problemDesc: string;
    legalTitle: string;
    legalDesc: string;
    scaleTitle: string;
    scaleDesc: string;
    marketTitle: string;
    marketDesc: string;
    marketList: string[];
    diffTitle: string;
    diffQuote: string;
  };
  analysis: {
    title: string;
    subtitle: string;
    uploadArea: string;
    analyzeBtn: string;
    analyzing: string;
    emptyState: string;
    resultsTitle: string;
    labels: Record<string, string>;
    saveBtn: string;
  };
  generator: {
    title: string;
    subtitle: string;
    configTitle: string;
    targetProduct: string;
    targetPerson: string;
    targetBrand: string;
    resolution: string;
    generateBtn: string;
    generateBatchBtn: string;
    generating: string;
    similarityScore: string;
    originality: string;
    safetyNote: string;
    editBtn: string;
    publishBtn: string;
    favoriteBtn: string;
    useAsTemplate: string;
    nanoEditLabel: string;
    nanoEditPlaceholder: string;
    applyBtn: string;
    readyTitle: string;
    readyDesc: string;
    creatingArt: string;
    aligningDNA: string;
    pickOne: string;
  };
  history: {
    title: string;
    subtitle: string;
    emptyState: string;
    favoritesOnly: string;
    allImages: string;
    date: string;
    actions: string;
  };
  architecture: {
    title: string;
    subtitle: string;
    tiers: Array<{ title: string; items: string[] }>;
    pipelineTitle: string;
    steps: Array<{ title: string; desc: string }>;
  };
  monetization: {
    title: string;
    subtitle: string;
    currency: string;
    growthTitle: string;
    growthDesc: string;
    mostPopular: string;
    getStarted: string;
    plans: {
      free: string[];
      pro: string[];
      agency: string[];
    };
  };
  roadmap: {
    title: string;
    subtitle: string;
    milestones: Array<{ phase: string; goals: string[] }>;
  };
  admin: {
    title: string;
    subtitle: string;
    stats: {
      users: string;
      credits: string;
      revenue: string;
      uptime: string;
    };
    userTable: {
      name: string;
      role: string;
      plan: string;
      status: string;
      actions: string;
    };
    systemConfig: string;
    editSaaS: string;
  };
  settings: {
    title: string;
    subtitle: string;
    engineTitle: string;
    engineSubtitle: string;
    smartModeTitle: string;
    smartModeDesc: string;
    saveBtn: string;
    levels: {
      flash: { name: string; desc: string; speed: string; quality: string; cost: string };
      pro: { name: string; desc: string; speed: string; quality: string; cost: string };
      ultra: { name: string; desc: string; speed: string; quality: string; cost: string };
    };
    upgradeRequired: string;
    proprietaryNotice: string;
  };
  account: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    saveBtn: string;
    logoutBtn: string;
    successMsg: string;
  };
}

export const translations: Record<Language, Translations> = {
  pt: {
    nav: { vision: 'Visão', dna: 'Extração DNA', generator: 'Gerador', history: 'Biblioteca', settings: 'Motor Neural', system: 'Arquitetura', monetization: 'PLANOS', roadmap: 'Roadmap', admin: 'Admin', account: 'Minha Conta' },
    login: {
      title: 'Bem-vindo ao VisualClone',
      subtitle: 'Acesse a infraestrutura criativa de próxima geração.',
      email: 'E-mail',
      password: 'Senha',
      loginBtn: 'Entrar no Sistema',
      roleSelect: 'Escolher Perfil de Acesso',
      demoNotice: 'Ambiente de Demonstração: Selecione um cargo para simular a experiência.',
      forgotPassword: 'Esqueci a senha',
      recoveryTitle: 'Recuperar Acesso',
      recoverySubtitle: 'Informe seu e-mail para receber um link de redefinição.',
      sendRecoveryBtn: 'Enviar Link de Recuperação',
      backToLogin: 'Voltar para o Login',
      recoverySuccess: 'E-mail de recuperação enviado com sucesso! Verifique sua caixa de entrada.'
    },
    dashboard: {
      title: 'Clone o DNA, Não os Pixels.',
      subtitle: 'O VisualClone AI utiliza infraestrutura dedicada para replicar o DNA estético de posts virais com fidelidade absoluta.',
      problemTitle: 'Eficiência Neural',
      problemDesc: 'Otimização de custos via processamento local e nuvem híbrida.',
      legalTitle: 'Segurança Jurídica',
      legalDesc: 'Geração de conteúdo original baseado em estruturas, não cópias.',
      scaleTitle: 'Escala Global',
      scaleDesc: 'Produza centenas de variações em minutos.',
      marketTitle: 'Mercado Alvo',
      marketDesc: 'Agências e Criadores de Conteúdo.',
      marketList: ['Creators', 'Agências', 'E-commerce'],
      diffTitle: 'Diferencial',
      diffQuote: '"Tecnologia que entende a arte."'
    },
    analysis: {
      title: 'Scanner de DNA Visual',
      subtitle: 'Processamento de alta fidelidade para análise estrutural instantânea.',
      uploadArea: 'Clique ou arraste para análise estrutural',
      analyzeBtn: 'Desvendar Estrutura',
      analyzing: 'Mapeando Vértices...',
      emptyState: 'Carregue uma referência para ver a mágica.',
      resultsTitle: 'Relatório Estrutural',
      labels: { cameraAngle: 'Ângulo', lightingType: 'Iluminação', composition: 'Composição', emotionalMood: 'Mood', advertisingStyle: 'Estilo', colorPalette: 'Paleta' },
      saveBtn: 'Fixar no Workspace'
    },
    generator: {
      title: 'Clone Studio',
      subtitle: 'Sintetize novas realidades usando a física de posts de alta performance.',
      configTitle: 'Configuração',
      targetProduct: 'Seu Produto',
      targetPerson: 'Seu Sujeito',
      targetBrand: 'Vibe da Marca',
      resolution: 'Resolução',
      generateBtn: 'Sintetizar Única',
      generateBatchBtn: 'Sintetizar Trio',
      generating: 'Operando Engine...',
      similarityScore: 'Fidelidade',
      originality: 'Inovação',
      safetyNote: 'Conteúdo Seguro',
      editBtn: 'Refinar',
      publishBtn: 'Baixar',
      favoriteBtn: 'Favoritar',
      useAsTemplate: 'Usar DNA',
      nanoEditLabel: 'Refinamento',
      nanoEditPlaceholder: 'Ex: Mudar cores...',
      applyBtn: 'Aplicar',
      readyTitle: 'Motor Pronto',
      readyDesc: 'Aguardando parâmetros.',
      creatingArt: 'Gerando...',
      aligningDNA: 'Alinhando...',
      pickOne: 'Escolha um resultado'
    },
    history: {
      title: 'Biblioteca Criativa',
      subtitle: 'Seu acervo de ativos clonados.',
      emptyState: 'Galeria vazia.',
      favoritesOnly: 'Favoritos',
      allImages: 'Tudo',
      date: 'Data',
      actions: 'Ações'
    },
    architecture: {
      title: 'Stack Tecnológica',
      subtitle: 'Desenvolvido para máxima eficiência.',
      tiers: [
        { title: "Edge", items: ["React 19", "Tailwind"] },
        { title: "Sistemas Neurais", items: ["Engine Proprietária Flash", "Engine Proprietária Pro"] },
        { title: "Cloud", items: ["Infraestrutura Dedicada"] }
      ],
      pipelineTitle: 'Fluxo de Trabalho',
      steps: [
        { title: "Análise", desc: "Mapeamento visual estrutural." },
        { title: "Geração", desc: "Sintetização original de alta performance." }
      ]
    },
    monetization: {
      title: 'Planos',
      subtitle: 'Escala conforme seu crescimento.',
      currency: 'R$',
      growthTitle: 'Foco em Performance',
      growthDesc: 'Economia repassada diretamente ao usuário.',
      mostPopular: 'Mais Popular',
      getStarted: 'Começar Agora',
      plans: {
        free: ['10 créditos/dia'],
        pro: ['Créditos ilimitados', '4K'],
        agency: ['Multi-user', 'Suporte VIP']
      }
    },
    roadmap: {
      title: 'Roadmap',
      subtitle: 'Futuro da engine.',
      milestones: [
        { phase: "Fase 1", goals: ["Lançamento Beta"] }
      ]
    },
    admin: {
      title: 'Admin Dashboard',
      subtitle: 'Controle global do sistema.',
      stats: { users: 'Usuários', credits: 'Créditos', revenue: 'Receita', uptime: 'Uptime' },
      userTable: { name: 'Nome', role: 'Cargo', plan: 'Plano', status: 'Status', actions: 'Ações' },
      systemConfig: 'Configuração Sistema',
      editSaaS: 'Gerenciar SaaS'
    },
    settings: {
      title: 'Motor Neural',
      subtitle: 'Ajuste a potência e a fidelidade da engine proprietária VisualClone.',
      engineTitle: 'Nível de Geração',
      engineSubtitle: 'Escolha o equilíbrio ideal entre velocidade e profundidade criativa.',
      smartModeTitle: 'Modo Inteligente (Recomendado)',
      smartModeDesc: 'O sistema analisa o DNA visual e escolhe automaticamente o melhor nível para o resultado desejado.',
      saveBtn: 'Aplicar Configurações',
      levels: {
        flash: { name: '⚡ Flash Efficiency', desc: 'Ideal para iterações rápidas e exploração de conceitos.', speed: 'Ultrarrápido', quality: 'Padrão', cost: '1 Crédito' },
        pro: { name: '🎯 Pro Excellence', desc: 'Fidelidade superior para campanhas e redes sociais.', speed: 'Equilibrado', quality: 'Alta Definição', cost: '5 Créditos' },
        ultra: { name: '👑 Ultra Performance', desc: 'Máxima densidade de pixels e realismo para anúncios pagos.', speed: 'Processamento Denso', quality: 'Premium 4K+', cost: '12 Créditos' }
      },
      upgradeRequired: 'Disponível no Plano ',
      proprietaryNotice: 'Operando via VisualClone Dedicated Neural Infrastructure. Sem conexões externas.'
    },
    account: {
      title: 'Minha Conta',
      subtitle: 'Gerencie seus dados pessoais e preferências de acesso.',
      nameLabel: 'Nome Completo',
      emailLabel: 'Endereço de E-mail',
      saveBtn: 'Salvar Alterações',
      logoutBtn: 'Sair da Conta',
      successMsg: 'Dados atualizados com sucesso!'
    }
  },
  en: {
    nav: { vision: 'Vision', dna: 'DNA Extraction', generator: 'Generator', history: 'Library', settings: 'Neural Engine', system: 'Architecture', monetization: 'PLANS', roadmap: 'Roadmap', admin: 'Admin', account: 'Account' },
    login: {
      title: 'Welcome to VisualClone',
      subtitle: 'Access the next-generation creative infrastructure.',
      email: 'Email',
      password: 'Password',
      loginBtn: 'Login to System',
      roleSelect: 'Select Access Profile',
      demoNotice: 'Demo Environment: Select a role to simulate the experience.',
      forgotPassword: 'Forgot password',
      recoveryTitle: 'Recover Access',
      recoverySubtitle: 'Enter your email to receive a reset link.',
      sendRecoveryBtn: 'Send Recovery Link',
      backToLogin: 'Back to Login',
      recoverySuccess: 'Recovery email sent successfully! Check your inbox.'
    },
    dashboard: {
      title: 'Clone the DNA, Not the Pixels.',
      subtitle: 'VisualClone AI uses dedicated infrastructure to replicate visual DNA with absolute fidelity.',
      problemTitle: 'Neural Efficiency',
      problemDesc: 'Cost optimization via hybrid cloud processing.',
      legalTitle: 'Legal Security',
      legalDesc: 'Generates original content based on structures, not copies.',
      scaleTitle: 'Global Scale',
      scaleDesc: 'Produce hundreds of variations in minutes.',
      marketTitle: 'Target Market',
      marketDesc: 'Agencies and Content Creators.',
      marketList: ['Creators', 'Agencies', 'E-commerce'],
      diffTitle: 'Differentiation',
      diffQuote: '"Technology that understands art."'
    },
    analysis: {
      title: 'Visual DNA Scanner',
      subtitle: 'High-fidelity processing for instant structural analysis.',
      uploadArea: 'Click or drag for structural analysis',
      analyzeBtn: 'Uncover Structure',
      analyzing: 'Mapping Vertices...',
      emptyState: 'Upload a reference to see the magic.',
      resultsTitle: 'Structural Report',
      labels: { cameraAngle: 'Angle', lightingType: 'Lighting', composition: 'Composition', emotionalMood: 'Mood', advertisingStyle: 'Style', colorPalette: 'Palette' },
      saveBtn: 'Pin to Workspace'
    },
    generator: {
      title: 'Clone Studio',
      subtitle: 'Synthesize new realities using high-performance post physics.',
      configTitle: 'Configuration',
      targetProduct: 'Product',
      targetPerson: 'Subject',
      targetBrand: 'Brand Vibe',
      resolution: 'Resolution',
      generateBtn: 'Synthesize Single',
      generateBatchBtn: 'Synthesize Trio',
      generating: 'Running Engine...',
      similarityScore: 'Fidelity',
      originality: 'Innovation',
      safetyNote: 'Safe Content',
      editBtn: 'Refine',
      publishBtn: 'Download',
      favoriteBtn: 'Favorite',
      useAsTemplate: 'Use DNA',
      nanoEditLabel: 'Refinement',
      nanoEditPlaceholder: 'Ex: Change colors...',
      applyBtn: 'Apply',
      readyTitle: 'Motor Ready',
      readyDesc: 'Waiting for parameters.',
      creatingArt: 'Generating...',
      aligningDNA: 'Aligning...',
      pickOne: 'Pick a result'
    },
    history: {
      title: 'Creative Library',
      subtitle: 'Your collection of cloned assets.',
      emptyState: 'Gallery is empty.',
      favoritesOnly: 'Favorites',
      allImages: 'All',
      date: 'Date',
      actions: 'Actions'
    },
    architecture: {
      title: 'Tech Stack',
      subtitle: 'Developed for maximum efficiency.',
      tiers: [
        { title: "Edge", items: ["React 19", "Tailwind"] },
        { title: "Neural Systems", items: ["Proprietary Flash Engine", "Proprietary Pro Engine"] },
        { title: "Cloud", items: ["Dedicated Infrastructure"] }
      ],
      pipelineTitle: 'Workflow',
      steps: [
        { title: "Analysis", desc: "Structural visual mapping." },
        { title: "Generation", desc: "High-performance original synthesis." }
      ]
    },
    monetization: {
      title: 'Plans',
      subtitle: 'Scale as you grow.',
      currency: '$',
      growthTitle: 'Performance First',
      growthDesc: 'Savings passed directly to the user.',
      mostPopular: 'Most Popular',
      getStarted: 'Get Started',
      plans: {
        free: ['10 credits/day'],
        pro: ['Unlimited credits', '4K'],
        agency: ['Multi-user', 'VIP Support']
      }
    },
    roadmap: {
      title: 'Roadmap',
      subtitle: 'Engine future.',
      milestones: [
        { phase: "Phase 1", goals: ["Beta Launch"] }
      ]
    },
    admin: {
      title: 'Admin Dashboard',
      subtitle: 'Global system control.',
      stats: { users: 'Users', credits: 'Credits', revenue: 'Revenue', uptime: 'Uptime' },
      userTable: { name: 'Name', role: 'Role', plan: 'Plan', status: 'Status', actions: 'Actions' },
      systemConfig: 'System Config',
      editSaaS: 'Manage SaaS'
    },
    settings: {
      title: 'Neural Engine Settings',
      subtitle: 'Adjust the power and fidelity of the proprietary VisualClone engine.',
      engineTitle: 'Generation Level',
      engineSubtitle: 'Choose the perfect balance between speed and creative depth.',
      smartModeTitle: 'Smart Mode (Recommended)',
      smartModeDesc: 'The system analyzes visual DNA and automatically picks the best level for the desired output.',
      saveBtn: 'Apply Settings',
      levels: {
        flash: { name: '⚡ Flash Efficiency', desc: 'Ideal for rapid iterations and concept exploration.', speed: 'Ultra-fast', quality: 'Standard', cost: '1 Credit' },
        pro: { name: '🎯 Pro Excellence', desc: 'Superior fidelity for campaigns and social media.', speed: 'Balanced', quality: 'High Definition', cost: '5 Credits' },
        ultra: { name: '👑 Ultra Performance', desc: 'Maximum pixel density and realism for paid ads.', speed: 'Dense Processing', quality: 'Premium 4K+', cost: '12 Credits' }
      },
      upgradeRequired: 'Available on Plan ',
      proprietaryNotice: 'Operating via VisualClone Dedicated Neural Infrastructure. No external connections.'
    },
    account: {
      title: 'My Account',
      subtitle: 'Manage your personal data and access preferences.',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      saveBtn: 'Save Changes',
      logoutBtn: 'Logout',
      successMsg: 'Profile updated successfully!'
    }
  },
  es: {
    nav: { vision: 'Visión', dna: 'Extracción DNA', generator: 'Generador', history: 'Biblioteca', settings: 'Motor Neural', system: 'Arquitectura', monetization: 'PLANES', roadmap: 'Roadmap', admin: 'Admin', account: 'Mi Cuenta' },
    login: {
      title: 'Bienvenido a VisualClone',
      subtitle: 'Acceda a la infraestructura creativa de próxima generación.',
      email: 'Email',
      password: 'Clave',
      loginBtn: 'Iniciar Sesión',
      roleSelect: 'Perfil de Acceso',
      demoNotice: 'Demo: Seleccione un cargo.',
      forgotPassword: 'Olvidé mi clave',
      recoveryTitle: 'Recuperar Acceso',
      recoverySubtitle: 'Ingrese su email.',
      sendRecoveryBtn: 'Enviar Link',
      backToLogin: 'Volver al Login',
      recoverySuccess: 'Email enviado.'
    },
    dashboard: {
      title: 'Clona el DNA, No los Píxeles.',
      subtitle: 'VisualClone AI usa infraestructura dedicada para replicar DNA visual.',
      problemTitle: 'Eficiencia Neural',
      problemDesc: 'Optimización de costes.',
      legalTitle: 'Seguridad Legal',
      legalDesc: 'Contenido original.',
      scaleTitle: 'Escala Global',
      scaleDesc: 'Cientos de variaciones.',
      marketTitle: 'Mercado',
      marketDesc: 'Agencias y Creadores.',
      marketList: ['Creadores', 'Agencias'],
      diffTitle: 'Diferencial',
      diffQuote: '"Tecnología que entiende el arte."'
    },
    analysis: {
      title: 'Escáner DNA',
      subtitle: 'Procesamiento de alta fidelidad para análisis estructural instantáneo.',
      uploadArea: 'Clic o arrastra para análisis',
      analyzeBtn: 'Revelar Estructura',
      analyzing: 'Mapeando...',
      emptyState: 'Sube una referencia.',
      resultsTitle: 'Reporte Estructural',
      labels: { cameraAngle: 'Ángulo', lightingType: 'Iluminación', composition: 'Composición', emotionalMood: 'Mood', advertisingStyle: 'Estilo', colorPalette: 'Paleta' },
      saveBtn: 'Guardar'
    },
    generator: {
      title: 'Clone Studio',
      subtitle: 'Sintetiza nuevas realidades.',
      configTitle: 'Configuración',
      targetProduct: 'Producto',
      targetPerson: 'Sujeto',
      targetBrand: 'Vibe',
      resolution: 'Resolución',
      generateBtn: 'Generar Uno',
      generateBatchBtn: 'Generar Trio',
      generating: 'Generando...',
      similarityScore: 'Fidelidad',
      originality: 'Innovación',
      safetyNote: 'Seguro',
      editBtn: 'Refinar',
      publishBtn: 'Bajar',
      favoriteBtn: 'Favorito',
      useAsTemplate: 'Usar DNA',
      nanoEditLabel: 'Refinar',
      nanoEditPlaceholder: 'Ej: Cambiar colores...',
      applyBtn: 'Aplicar',
      readyTitle: 'Motor Listo',
      readyDesc: 'Esperando.',
      creatingArt: 'Creando...',
      aligningDNA: 'Alineando...',
      pickOne: 'Elige uno'
    },
    history: {
      title: 'Biblioteca',
      subtitle: 'Tus activos clonados.',
      emptyState: 'Gallería vazía.',
      favoritesOnly: 'Favoritos',
      allImages: 'Tudo',
      date: 'Fecha',
      actions: 'Ações'
    },
    architecture: {
      title: 'Stack',
      subtitle: 'Eficiencia máxima.',
      tiers: [
        { title: "Edge", items: ["React 19"] },
        { title: "Sistemas Neurales", items: ["Engine Proprietaria"] }
      ],
      pipelineTitle: 'Flujo',
      steps: [
        { title: "Análisis", desc: "Mapeo visual estructural." }
      ]
    },
    monetization: {
      title: 'Planes',
      subtitle: 'Escala con nosotros.',
      currency: '$',
      growthTitle: 'Rendimiento',
      growthDesc: 'Ahorro para el usuario.',
      mostPopular: 'Popular',
      getStarted: 'Empezar',
      plans: {
        free: ['10 créditos/dia'],
        pro: ['Ilimitado'],
        agency: ['VIP']
      }
    },
    roadmap: {
      title: 'Roadmap',
      subtitle: 'Futuro.',
      milestones: [
        { phase: "Fase 1", goals: ["Beta"] }
      ]
    },
    admin: {
      title: 'Admin',
      subtitle: 'Control global.',
      stats: { users: 'Usuarios', credits: 'Créditos', revenue: 'Ingresos', uptime: 'Uptime' },
      userTable: { name: 'Nombre', role: 'Cargo', plan: 'Plan', status: 'Estado', actions: 'Ações' },
      systemConfig: 'Configuración',
      editSaaS: 'Gestionar'
    },
    settings: {
      title: 'Motor Neural',
      subtitle: 'Ajuste la potencia y la fidelidade del motor propietario VisualClone.',
      engineTitle: 'Nivel de Generación',
      engineSubtitle: 'Elija el equilibrio ideal entre velocidad y profundidad creativa.',
      smartModeTitle: 'Modo Inteligente (Recomendado)',
      smartModeDesc: 'El sistema analiza el DNA visual y elige automáticamente el mejor nivel para el resultado deseado.',
      saveBtn: 'Aplicar Configurações',
      levels: {
        flash: { name: '⚡ Flash Efficiency', desc: 'Ideal para iteraciones rápidas y exploración de conceptos.', speed: 'Ultrarrápido', quality: 'Estándar', cost: '1 Crédito' },
        pro: { name: '🎯 Pro Excellence', desc: 'Fidelidad superior para campañas y redes sociais.', speed: 'Equilibrado', quality: 'Alta Definição', cost: '5 Créditos' },
        ultra: { name: '👑 Ultra Performance', desc: 'Máxima densidad de píxeles y realismo para anuncios pagados.', speed: 'Procesamiento Denso', quality: 'Premium 4K+', cost: '12 Créditos' }
      },
      upgradeRequired: 'Disponible en el Plan ',
      proprietaryNotice: 'Operando vía VisualClone Dedicated Neural Infrastructure. Sin conexiones externas.'
    },
    account: {
      title: 'Mi Cuenta',
      subtitle: 'Administre sus datos personales y preferencias.',
      nameLabel: 'Nombre Completo',
      emailLabel: 'Dirección de Email',
      saveBtn: 'Guardar Cambios',
      logoutBtn: 'Cerrar Sesión',
      successMsg: 'Perfil actualizado con éxito!'
    }
  }
};
