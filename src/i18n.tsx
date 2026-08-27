import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'id' | 'zh' | 'ja';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Nav
    'nav.solutions': 'Solutions',
    'nav.projects': 'Enterprise Systems',
    'nav.client_journey': 'New Customer Onboarding',
    'nav.trust': 'Trust & Security',
    'nav.architecture': 'Architecture',
    'nav.tech_stack': 'Tech Stack',
    'nav.case_studies': 'Case Studies',
    'nav.estimator': 'Scope Estimator',
    'nav.contact': 'Contact Us',
    'nav.consult_btn': 'Consult Architect',
    'nav.whatsapp_btn': 'WhatsApp CS',

    // Hero
    'hero.badge': 'ENTERPRISE SOFTWARE ENGINEERING & CLOUD ARCHITECTURE',
    'hero.title_part1': 'Bespoke Enterprise Systems',
    'hero.title_part2': 'Engineered for High-Throughput Scale',
    'hero.description':
      'Santosa Tech Indonesia delivers custom enterprise architectures, corporate LMS, sales & operations CRM, custom ERP systems, and cloud-native microservices designed for mission-critical reliability.',
    'hero.cta_primary': 'Initiate Project Kickoff',
    'hero.cta_secondary': 'Explore Enterprise Systems',
    'hero.sla_badge': '99.99% Uptime SLA Guaranteed',
    'hero.ip_badge': '100% IP & Source Code Ownership Transfer',

    // Enterprise Projects (LMS, CRM, ERP, etc.)
    'projects.section_tag': 'CORE ENTERPRISE SUITES',
    'projects.section_title': 'Mission-Critical Enterprise Applications',
    'projects.section_desc':
      'We engineer bespoke, secure, and infinitely scalable platforms tailored to your business rules—from corporate learning academies to multi-entity ERPs.',
    'projects.tab_erp': 'Custom Enterprise ERP',
    'projects.tab_crm': 'Enterprise CRM & Sales Ops',
    'projects.tab_lms': 'Corporate Enterprise LMS',
    'projects.tab_fintech': 'Fintech & Payment Engine',
    'projects.tab_telematics': 'IoT & Supply Chain Telematics',

    // New Customer Journey
    'customer.section_tag': 'NEW CLIENT ONBOARDING',
    'customer.section_title': 'Seamless 4-Stage Client Onboarding Journey',
    'customer.section_desc':
      'Transparent milestones, strict NDA protection, dedicated engineering squads, and enterprise SLA contracts from day one.',
    'customer.step1_title': '1. Discovery & Mutual NDA',
    'customer.step1_desc': 'Sign bilateral non-disclosure agreements, analyze functional requirements, and establish security boundaries.',
    'customer.step2_title': '2. Blueprint & System Topology',
    'customer.step2_desc': 'Principal architect drafts domain models, gRPC/REST contracts, database schemas, and cloud deployment topology.',
    'customer.step3_title': '3. Sprint Prototyping & CI/CD',
    'customer.step3_desc': 'Bi-weekly sprint releases on staging environments with live automated benchmark testing and code review.',
    'customer.step4_title': '4. Production Deployment & SLA',
    'customer.step4_desc': 'Zero-downtime blue/green rollout, 24/7 telemetry monitoring, full IP transfer, and dedicated CS SLA.',

    // Trust & Security
    'trust.section_tag': 'ENTERPRISE TRUST & SECURITY',
    'trust.section_title': 'Bank-Grade Compliance & Reliability Guarantees',
    'trust.section_desc':
      'We protect your intellectual property and enterprise data with zero-trust policies, ISO 27001 readiness, and ironclad contract guarantees.',
    'trust.ip_title': '100% Source Code & IP Transfer',
    'trust.ip_desc': 'Complete transfer of all copyright, repositories, CI/CD pipelines, and cloud credentials upon milestone completion.',
    'trust.nda_title': 'Strict Bilateral NDA Enforcement',
    'trust.nda_desc': 'Zero third-party disclosure. All engineers operate under strict confidentiality and clean-room protocol.',
    'trust.sla_title': '99.99% Availability SLA Contract',
    'trust.sla_desc': 'Legally backed uptime guarantee with automated multi-zone failover and 15-minute emergency response SLA.',
    'trust.iso_title': 'ISO 27001 & SOC 2 Readiness',
    'trust.iso_desc': 'Continuous SAST/DAST scanning, AES-256 encryption at rest, TLS 1.3 in transit, and granular RBAC auditing.',

    // Estimator
    'calc.tag': 'RESOURCE & TIMELINE ESTIMATOR',
    'calc.title': 'Interactive Project Scope Calculator',
    'calc.desc': 'Configure your system parameters to generate estimated engineering squad compositions and delivery timelines.',

    // Contact
    'contact.tag': 'INITIATE CONSULTATION',
    'contact.title': 'Connect Directly with Our Lead Architect',
    'contact.desc': 'Submit your enterprise RFP or reach out directly to our customer support on WhatsApp for immediate response.',
    'contact.form_name': 'Full Name / Contact Person',
    'contact.form_company': 'Company / Enterprise Name',
    'contact.form_email': 'Corporate Email Address',
    'contact.form_service': 'Select Required Solution',
    'contact.form_msg': 'Brief Functional Scope & Timeline Expectations',
    'contact.form_submit': 'Submit RFP / Schedule Discovery Call',
    'contact.instant_wa': 'Instant WhatsApp Hotline (Santosa CS)',

    // Docker section
    'docker.title': 'Production Container & Docker Deployment Ready',
    'docker.desc': 'Our applications come pre-configured with standardized Dockerfile and docker-compose.yml environments for instant cloud cluster orchestration.',
  },
  id: {
    // Nav
    'nav.solutions': 'Solusi',
    'nav.projects': 'Sistem Enterprise',
    'nav.client_journey': 'Onboarding Klien Baru',
    'nav.trust': 'Keamanan & Kepercayaan',
    'nav.architecture': 'Arsitektur',
    'nav.tech_stack': 'Tech Stack',
    'nav.case_studies': 'Studi Kasus',
    'nav.estimator': 'Kalkulator Proyek',
    'nav.contact': 'Kontak',
    'nav.consult_btn': 'Konsultasi Arsitek',
    'nav.whatsapp_btn': 'WhatsApp CS',

    // Hero
    'hero.badge': 'REKAYASA SOFTWARE ENTERPRISE & ARSITEKTUR CLOUD',
    'hero.title_part1': 'Sistem Enterprise Kustom',
    'hero.title_part2': 'Dirancang untuk Skala & Performa Tinggi',
    'hero.description':
      'Santosa Tech Indonesia menghadirkan arsitektur enterprise kustom, LMS korporat, CRM penjualan & operasional, sistem ERP kustom, dan microservices cloud-native untuk keandalan misi-kritis bisnis Anda.',
    'hero.cta_primary': 'Mulai Kickoff Proyek',
    'hero.cta_secondary': 'Lihat Sistem Enterprise',
    'hero.sla_badge': 'Garansi Uptime SLA 99.99%',
    'hero.ip_badge': '100% Transfer Kepemilikan Kode & Hak Cipta',

    // Enterprise Projects
    'projects.section_tag': 'PRODUK & SISTEM ENTERPRISE',
    'projects.section_title': 'Aplikasi Enterprise Kustom untuk Pertumbuhan Bisnis',
    'projects.section_desc':
      'Kami merancang dan membangun platform terukur sesuai proses bisnis unik Anda—dari LMS pelatihan karyawan hingga sistem ERP multi-entitas terintegrasi.',
    'projects.tab_erp': 'Custom Enterprise ERP',
    'projects.tab_crm': 'Enterprise CRM & Operasional',
    'projects.tab_lms': 'Corporate Enterprise LMS',
    'projects.tab_fintech': 'Fintech & Payment Gateway',
    'projects.tab_telematics': 'IoT & Telematika Logistik',

    // New Customer Journey
    'customer.section_tag': 'ONBOARDING KLIEN BARU',
    'customer.section_title': '4 Tahap Transparan Onboarding Pelanggan Baru',
    'customer.section_desc':
      'Milestone jelas, perlindungan NDA ketat, tim engineer berdedikasi, serta jaminan kontrak SLA enterprise sejak hari pertama.',
    'customer.step1_title': '1. Discovery & Penandatanganan NDA',
    'customer.step1_desc': 'Penandatanganan NDA kerahasiaan dua arah, audit kebutuhan sistem, dan pemetaan batasan keamanan data.',
    'customer.step2_title': '2. Blueprint & Desain Arsitektur',
    'customer.step2_desc': 'Principal architect merancang model domain, kontrak API gRPC/REST, skema database, dan topologi cloud.',
    'customer.step3_title': '3. Sprint Prototyping & CI/CD',
    'customer.step3_desc': 'Rilis sprint berkala pada environment staging dengan automated benchmark testing dan review kode transparan.',
    'customer.step4_title': '4. Deploy Produksi & SLA 24/7',
    'customer.step4_desc': 'Peluncuran tanpa downtime (blue/green), pemantauan telemetri 24/7, serah terima kode 100%, dan dukungan CS aktif.',

    // Trust & Security
    'trust.section_tag': 'KEAMANAN & KEPERCAYAAN ENTERPRISE',
    'trust.section_title': 'Standar Keamanan Perbankan & Jaminan Hukum',
    'trust.section_desc':
      'Kami menjaga aset intelektual dan kerahasiaan data perusahaan Anda dengan protokol zero-trust, kesiapan ISO 27001, dan jaminan kontrak resmi.',
    'trust.ip_title': '100% Transfer Source Code & IP',
    'trust.ip_desc': 'Seluruh hak cipta, repositori Git, pipeline CI/CD, dan akses cloud sepenuhnya diserahkan kepada klien.',
    'trust.nda_title': 'Pemberlakuan NDA Ketat',
    'trust.nda_desc': 'Kerahasiaan mutlak terjamin. Semua engineer terikat NDA ketat dan standar penanganan data rahasia.',
    'trust.sla_title': 'Kontrak SLA Ketersediaan 99.99%',
    'trust.sla_desc': 'Jaminan uptime bergaransi resmi dengan failover otomatis multi-zona dan respon darurat 15 menit.',
    'trust.iso_title': 'Kesiapan Standar ISO 27001 & SOC 2',
    'trust.iso_desc': 'Pemindaian celah keamanan berkala (SAST/DAST), enkripsi AES-256, TLS 1.3, dan audit akses RBAC ketat.',

    // Estimator
    'calc.tag': 'ESTIMASI WAKTU & TIM',
    'calc.title': 'Kalkulator Estimasi Ruang Lingkup Proyek',
    'calc.desc': 'Atur parameter sistem untuk menghitung estimasi komposisi tim engineering dan jadwal penyelesaian.',

    // Contact
    'contact.tag': 'KONSULTASI GRATIS',
    'contact.title': 'Hubungi Tim Arsitek & Customer Service Kami',
    'contact.desc': 'Kirimkan dokumen RFP Anda atau chat langsung dengan customer support kami via WhatsApp untuk respon cepat.',
    'contact.form_name': 'Nama Lengkap / PIC Proyek',
    'contact.form_company': 'Nama Perusahaan / Organisasi',
    'contact.form_email': 'Alamat Email Perusahaan',
    'contact.form_service': 'Pilih Solusi yang Dibutuhkan',
    'contact.form_msg': 'Ringkasan Kebutuhan & Target Waktu Proyek',
    'contact.form_submit': 'Kirim RFP / Jadwalkan Konsultasi',
    'contact.instant_wa': 'WhatsApp Hotline Langsung (Santosa CS)',

    // Docker
    'docker.title': 'Siap Deployment Container Docker Produksi',
    'docker.desc': 'Seluruh sistem kami dilengkapi konfigurasi Dockerfile dan docker-compose.yml standar untuk orkestrasi cloud instan.',
  },
  zh: {
    // Nav
    'nav.solutions': '解决方案',
    'nav.projects': '企业核心系统',
    'nav.client_journey': '新客户入驻流程',
    'nav.trust': '安全与合规保障',
    'nav.architecture': '系统架构',
    'nav.tech_stack': '技术栈',
    'nav.case_studies': '成功案例',
    'nav.estimator': '项目工期评估',
    'nav.contact': '联系我们',
    'nav.consult_btn': '咨询架构师',
    'nav.whatsapp_btn': 'WhatsApp客服',

    // Hero
    'hero.badge': '企业级软件工程与云原生架构',
    'hero.title_part1': '定制企业级核心系统',
    'hero.title_part2': '专为高并发与关键业务场景构建',
    'hero.description':
      'Santosa Tech Indonesia 提供定制企业架构、企业级在线培训系统 (LMS)、客户关系与销售运营系统 (CRM)、定制 ERP 系统及高可用微服务。',
    'hero.cta_primary': '启动项目规划',
    'hero.cta_secondary': '浏览企业系统',
    'hero.sla_badge': '99.99% 可用性 SLA 保证',
    'hero.ip_badge': '100% 源代码与知识产权完全交付',

    // Enterprise Projects
    'projects.section_tag': '企业核心产品矩阵',
    'projects.section_title': '支撑企业可持续增长的高性能软件系统',
    'projects.section_desc': '从多租户企业大学培训系统到多分支机构 ERP 资源规划，全方位适配企业业务规则。',
    'projects.tab_erp': '定制企业 ERP 系统',
    'projects.tab_crm': '企业 CRM 与销售运营',
    'projects.tab_lms': '企业培训系统 (LMS)',
    'projects.tab_fintech': '金融支付结算引擎',
    'projects.tab_telematics': 'IoT 物联网与物流追踪',

    // New Customer Journey
    'customer.section_tag': '新客户指引',
    'customer.section_title': '清晰透明的4阶段客户入驻与交付流程',
    'customer.section_desc': '严密 NDA 保护、全栈专业开发团队、敏捷双周迭代及企业级 SLA 运维保障。',
    'customer.step1_title': '1. 需求调研与签署双向保密协议 (NDA)',
    'customer.step1_desc': '签署具有法律约束力的保密协议，深度梳理业务规则与安全边界。',
    'customer.step2_title': '2. 蓝图设计与云架构拓扑',
    'customer.step2_desc': '首席架构师设计领域模型、gRPC/REST 接口契约、数据库分库分表与多云容灾拓扑。',
    'customer.step3_title': '3. 敏捷迭代开发与持续集成',
    'customer.step3_desc': '测试环境双周版本交付，实时自动化压力测试与高标准代码审查。',
    'customer.step4_title': '4. 生产环境无缝上线与 SLA 护航',
    'customer.step4_desc': '蓝绿无宕机部署，7x24小时全链路监控告警，代码全量交付与专属客户支持。',

    // Trust & Security
    'trust.section_tag': '企业信任与安全保障',
    'trust.section_title': '银行级数据安全与合规承诺',
    'trust.section_desc': '采用零信任架构、ISO 27001 合规标准与透明法律合同，全力保障企业数字资产安全。',
    'trust.ip_title': '100% 知识产权与源码归属',
    'trust.ip_desc': '项目交付后，所有代码仓库、部署流水线及云资源管理权 100% 移交客户。',
    'trust.nda_title': '严格执行保密协议 (NDA)',
    'trust.nda_desc': '严禁向任何第三方披露业务机密，开发人员全程执行洁净室合规管理。',
    'trust.sla_title': '99.99% 系统可用性 SLA',
    'trust.sla_desc': '包含多可用区自动故障切换机制与 15 分钟紧急响应 SLA。',
    'trust.iso_title': 'ISO 27001 与 SOC 2 合规就绪',
    'trust.iso_desc': 'AES-256 静态数据加密、TLS 1.3 传输加密及精细化 RBAC/ABAC 权限审计。',

    // Estimator
    'calc.tag': '工期与团队评估',
    'calc.title': '交互式项目规模与资源评估计算器',
    'calc.desc': '选择系统类型与规模，即时生成工程团队配置建议与交付周期预估。',

    // Contact
    'contact.tag': '即刻咨询',
    'contact.title': '与首席架构师和客服团队直接沟通',
    'contact.desc': '提交您的企业 RFP 需求，或通过 WhatsApp 官方客服获取即时回复。',
    'contact.form_name': '您的姓名 / 负责人',
    'contact.form_company': '公司或组织全称',
    'contact.form_email': '企业工作邮箱',
    'contact.form_service': '选择所需系统解决方案',
    'contact.form_msg': '业务需求简述与预期交付时间',
    'contact.form_submit': '提交需求 / 预约架构咨询',
    'contact.instant_wa': 'WhatsApp 客服专线 (Santosa CS)',

    // Docker
    'docker.title': '支持标准 Docker 与容器化集群交付',
    'docker.desc': '提供标准化的 Dockerfile 与 docker-compose.yml 配置文件，方便企业无缝部署到私有云或 Kubernetes 集群。',
  },
  ja: {
    // Nav
    'nav.solutions': 'ソリューション',
    'nav.projects': 'エンタープライズ製品',
    'nav.client_journey': '新規顧客導入手順',
    'nav.trust': '信頼とセキュリティ',
    'nav.architecture': 'システム構成',
    'nav.tech_stack': '技術スタック',
    'nav.case_studies': '導入実績',
    'nav.estimator': 'プロジェクト見積り',
    'nav.contact': 'お問い合わせ',
    'nav.consult_btn': '設計相談',
    'nav.whatsapp_btn': 'WhatsAppサポート',

    // Hero
    'hero.badge': 'エンタープライズソフトウェア開発 & クラウドアーキテクチャ',
    'hero.title_part1': '高信頼・高スループット対応',
    'hero.title_part2': 'オーダーメイド型エンタープライズシステム',
    'hero.description':
      'Santosa Tech Indonesia は、企業向けLMS、営業・業務CRM、カスタムERP、クラウドネイティブなマイクロサービスなど、ミッションクリティカルな要件を満たす堅牢なソフトウェアを構築します。',
    'hero.cta_primary': 'プロジェクト相談を開始',
    'hero.cta_secondary': '製品ソリューション一覧',
    'hero.sla_badge': '稼働率 99.99% SLA 保証',
    'hero.ip_badge': 'ソースコードおよび知的財産権 100% 譲渡',

    // Enterprise Projects
    'projects.section_tag': 'コアエンタープライズシステム',
    'projects.section_title': 'ビジネスを加速するカスタム企業向けシステム',
    'projects.section_desc': '多拠点対応ERPから企業研修LMSまで、貴社固有のビジネスロジックに最適化したシステムを提供します。',
    'projects.tab_erp': 'カスタムERP基幹システム',
    'projects.tab_crm': '企業向けCRM・営業管理',
    'projects.tab_lms': '企業内研修LMSシステム',
    'projects.tab_fintech': '決済・フィンテック基盤',
    'projects.tab_telematics': 'IoT物流・車両テレマティクス',

    // New Customer Journey
    'customer.section_tag': '新規顧客導入フロー',
    'customer.section_title': '透明性の高い4段階の導入・開発プロセス',
    'customer.section_desc': '厳格なNDA締結、専任エンジニアチーム、隔週スプリント納品、明確なSLA契約体制。',
    'customer.step1_title': '1. ヒアリング & 秘密保持契約 (NDA)',
    'customer.step1_desc': '双方向NDAを締結し、要件定義およびセキュリティ基準の明確化を実施します。',
    'customer.step2_title': '2. 設計青写真 & クラウド構成策定',
    'customer.step2_desc': 'ドメイン設計、API仕様、データベース構造、高可用性クラウド構成を策定します。',
    'customer.step3_title': '3. スプリント開発 & CI/CD検証',
    'customer.step3_desc': '検証環境への定期デプロイ、自動負荷テスト、コード品質レビューを実施します。',
    'customer.step4_title': '4. 本番リリース & 24時間監視SLA',
    'customer.step4_desc': '無停止リリース、フルテレメトリ監視、全ソースコード譲渡、迅速なサポートを提供。',

    // Trust & Security
    'trust.section_tag': '信頼とセキュリティ基準',
    'trust.section_title': '金融機関レベルのセキュリティと契約保証',
    'trust.section_desc': 'ゼロトラスト原則とISO 27001基準に基づき、貴社の機密情報と知的財産を守り抜きます。',
    'trust.ip_title': 'ソースコード・知財 100% 譲渡',
    'trust.ip_desc': '全コード、リポジトリ、CI/CDスクリプトの所有権を完全にお客様にお渡しします。',
    'trust.nda_title': '厳格なNDA（秘密保持）の遵守',
    'trust.nda_desc': '第三者への開示を一切排除し、厳格な守秘義務のもとで開発を推進します。',
    'trust.sla_title': '99.99% 稼働率SLA保証',
    'trust.sla_desc': 'マルチゾーン冗長化と15分以内緊急一次対応SLAを契約に明記します。',
    'trust.iso_title': 'ISO 27001 & SOC 2 適合基準',
    'trust.iso_desc': '静的・動的脆弱性スキャン、AES-256暗号化、TLS 1.3、厳格なアクセス制御を標準適用。',

    // Estimator
    'calc.tag': '工数・費用シミュレーション',
    'calc.title': 'プロジェクト規模シミュレーター',
    'calc.desc': 'システムの仕様を選択して、推奨チーム構成と開発期間の目安を算出します。',

    // Contact
    'contact.tag': 'お問い合わせ',
    'contact.title': 'リードアーキテクトへのお問い合わせ',
    'contact.desc': '提案依頼書 (RFP) の送付や、WhatsAppでのお問い合わせに迅速に対応いたします。',
    'contact.form_name': 'ご担当者様名',
    'contact.form_company': '貴社名・組織名',
    'contact.form_email': '法人メールアドレス',
    'contact.form_service': 'ご希望のシステムソリューション',
    'contact.form_msg': '開発要件・ご希望の納期など',
    'contact.form_submit': 'お問い合わせ・相談を送信',
    'contact.instant_wa': 'WhatsAppサポートデスク (Santosa CS)',

    // Docker
    'docker.title': '標準Dockerコンテナ対応',
    'docker.desc': 'Dockerfileおよびdocker-compose.ymlを完備し、オンプレミスや各種クラウドへの即時展開に対応します。',
  },
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('santosatech_lang') as Language;
    if (saved && (saved === 'en' || saved === 'id' || saved === 'zh' || saved === 'ja')) {
      return saved;
    }
    // Auto-detect browser language
    if (typeof navigator !== 'undefined') {
      const browserLang = navigator.language.toLowerCase();
      if (browserLang.startsWith('id')) return 'id';
      if (browserLang.startsWith('zh')) return 'zh';
      if (browserLang.startsWith('ja')) return 'ja';
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('santosatech_lang', lang);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
