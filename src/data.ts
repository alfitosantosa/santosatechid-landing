import { SolutionTab, CaseStudy, ArchitectureNode } from './types';

export const COMPANY_INFO = {
  name: 'Santosa Tech Indonesia',
  legalName: 'PT Santosa Teknologi Indonesia',
  handle: 'santosatechid',
  tagline: 'High-Performance, Bespoke Enterprise Software Solutions',
  subheading:
    'Tailored to optimize operational efficiency and drive sustainable business growth through innovative engineering. Specializing in custom architecture, cloud integration, and scalable distributed systems for global enterprises.',
  email: 'santosatechid@gmail.com',
  phone: '+62 819 2745 3030',
  whatsappRaw: '6281927453030',
  contactPerson: 'Santosa CS',
  address: 'Jakarta Timur, Kec. Cipayung, Kel. Setu, Jl. Rukun No.54 RW002 RT005, 13880, Indonesia',
  instagram: 'https://instagram.com/santosatechid',
  instagramHandle: '@santosatechid',
  serviceCoverage: 'Global Enterprises & APAC Regional Leaders',
  guarantees: [
    { label: 'SLA Availability', value: '99.99%' },
    { label: 'Sub-second Latency', value: '<50ms P99' },
    { label: 'Security Standard', value: 'Zero-Trust' },
    { label: 'Code Quality', value: '100% Tested' },
  ],
};

export const SOLUTIONS_DATA: SolutionTab[] = [
  {
    id: 'bespoke-architecture',
    name: 'Bespoke Enterprise Architecture',
    tagline: 'Engineered from first principles for mission-critical reliability',
    description:
      'We design domain-driven, modular microservices and event-driven architectures tailored specifically to your organization’s high-throughput operational demands. No bloated generic templates—every component is purpose-built.',
    iconName: 'Cpu',
    bulletPoints: [
      'Domain-Driven Design (DDD) with clean hexagonal boundaries',
      'Event-Driven Architecture (EDA) via Kafka and RabbitMQ',
      'Resilient circuit breakers, graceful degradation, and auto-healing',
      'High-throughput asynchronous worker pools and task orchestrators',
    ],
    metrics: [
      { label: 'Transaction Concurrency', value: '100k+ TPS' },
      { label: 'Mean Time to Recovery', value: '< 2 mins' },
    ],
    architectureSpecs: {
      pattern: 'Decoupled Event-Driven Microservices',
      throughput: '120,000 req/sec sustained',
      availability: 'Multi-Region Active-Active (99.99%)',
      security: 'Mutual TLS (mTLS) + JWT Ed25519',
    },
    deliverables: [
      'Target Architecture Blueprint & Threat Model',
      'Fully Documented OpenAPI 3.1 & gRPC contracts',
      'Automated Benchmark & Chaos Engineering test suites',
      'Comprehensive DevOps CI/CD deployment manifests',
    ],
  },
  {
    id: 'cloud-devops',
    name: 'Cloud Integration & Auto-Scaling',
    tagline: 'Multi-cloud orchestration with declarative Infrastructure as Code',
    description:
      'Seamlessly connect your legacy on-premise assets with elastic public clouds (AWS, GCP, Azure). We build self-healing Kubernetes clusters, immutable Terraform pipelines, and automated zero-downtime blue/green deployments.',
    iconName: 'Cloud',
    bulletPoints: [
      'Multi-Cloud & Hybrid Infrastructure orchestration',
      'Kubernetes (EKS/GKE) cluster hardening and GitOps with ArgoCD',
      'Declarative Terraform / OpenTofu Infrastructure as Code',
      'Observability with OpenTelemetry, Prometheus, and Grafana',
    ],
    metrics: [
      { label: 'Cloud Cost Optimization', value: '35% - 60%' },
      { label: 'Deployment Frequency', value: 'Multiple / day' },
    ],
    architectureSpecs: {
      pattern: 'Kubernetes Cluster with Istio Service Mesh',
      throughput: 'Dynamic horizontal pod auto-scaling',
      availability: 'Multi-Zone Disaster Recovery',
      security: 'HashiCorp Vault secret injection & RBAC',
    },
    deliverables: [
      'Terraform Cloud Foundation modules',
      'Production-ready Helm charts & CI/CD workflows',
      'Centralized Log Aggregation and APM Dashboards',
      'Disaster Recovery (DR) playbook with automated failover',
    ],
  },
  {
    id: 'modern-frontend',
    name: 'High-Performance Next.js & SSR Systems',
    tagline: 'Lightning-fast server-side rendered portals and enterprise dashboards',
    description:
      'We craft uncompromising web experiences using Next.js, React, and TypeScript. By optimizing server-side rendering (SSR), incremental static regeneration (ISR), and edge caching, we ensure sub-second page loads and superior SEO.',
    iconName: 'Layout',
    bulletPoints: [
      'Next.js App Router with hybrid SSR/SSG and Edge runtime',
      'Optimized Core Web Vitals (LCP < 1.2s, CLS 0, FID < 50ms)',
      'Design Systems with atomic component architecture and WCAG AAA accessibility',
      'Real-time WebSocket & Server-Sent Events (SSE) data feeds',
    ],
    metrics: [
      { label: 'First Contentful Paint', value: '< 0.4s' },
      { label: 'Google Lighthouse Score', value: '98 - 100' },
    ],
    architectureSpecs: {
      pattern: 'Edge-Rendered SSR with Distributed CDN',
      throughput: 'Sub-second TTFB across global CDNs',
      availability: 'Global Edge Anycast Routing',
      security: 'Strict CSP headers, SRI, and XSS sanitization',
    },
    deliverables: [
      'Enterprise Component Library & Storybook Design System',
      'Full TypeScript type safety from DB to UI client',
      'End-to-End Cypress / Playwright test coverage',
      'Internationalization (i18n) & enterprise localization',
    ],
  },
  {
    id: 'security-compliance',
    name: 'Robust Security & Zero-Trust Architecture',
    tagline: 'Banking-grade protection for enterprise assets and intellectual property',
    description:
      'Security is not an afterthought—it is foundational. We integrate zero-trust identity verification, granular role-based access control (RBAC), end-to-end data encryption at rest and in transit, and continuous vulnerability scanning.',
    iconName: 'ShieldCheck',
    bulletPoints: [
      'Zero-Trust network architecture and granular IAM policies',
      'AES-256 encryption at rest, TLS 1.3 in transit, and HSM key rotation',
      'Automated SAST, DAST, and container vulnerability scanning',
      'Alignment with ISO 27001, SOC 2 Type II, and GDPR compliance standards',
    ],
    metrics: [
      { label: 'Security Audit Pass Rate', value: '100%' },
      { label: 'Vulnerability SLA', value: '0 Criticals' },
    ],
    architectureSpecs: {
      pattern: 'Defense-in-Depth Zero Trust Perimeter',
      throughput: 'Inline WAF & DDoS mitigation (10Gbps+)',
      availability: 'High-Availability Security Gateway',
      security: 'OIDC / SAML 2.0 Enterprise SSO + MFA',
    },
    deliverables: [
      'Comprehensive Threat Modeling Report (STRIDE)',
      'Third-Party Penetration Testing remediation report',
      'Enterprise RBAC & ABAC permission matrices',
      'Audit Logging & SIEM integration pipeline',
    ],
  },
  {
    id: 'data-distributed',
    name: 'Distributed Systems & Real-Time Data',
    tagline: 'Scalable data pipelines and distributed storage engines for massive scale',
    description:
      'Handle petabytes of enterprise data effortlessly. We build high-speed streaming pipelines, transactional distributed SQL clusters, and multi-layered in-memory caching layers that maintain strict ACID compliance under heavy load.',
    iconName: 'Database',
    bulletPoints: [
      'Distributed SQL sharding with PostgreSQL and CockroachDB',
      'Real-time stream processing with Apache Kafka and Flink',
      'Multi-tier Redis and Memcached caching architectures',
      'Vector search integration for semantic search and enterprise retrieval',
    ],
    metrics: [
      { label: 'Query Response Time', value: '< 8ms avg' },
      { label: 'Data Processing Rate', value: '50M+ events/day' },
    ],
    architectureSpecs: {
      pattern: 'Lambda & Kappa Stream Processing Architecture',
      throughput: 'Sub-millisecond Redis memory lookups',
      availability: 'Multi-AZ replication with zero data loss (RPO=0)',
      security: 'Encrypted column-level storage & dynamic masking',
    },
    deliverables: [
      'Optimized Database Schema & Migration scripts',
      'Streaming ETL pipelines with dead-letter queue handlers',
      'Automated backup & point-in-time recovery verification',
      'High-throughput Redis cache warm-up strategies',
    ],
  },
];

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'edge-cdn',
    title: 'Global Edge CDN & Anycast Ingress',
    category: 'ingress',
    description: 'Geo-distributed edge servers terminating TLS 1.3 and serving cached Next.js static assets with sub-20ms edge latency.',
    latency: '15ms',
    throughput: '500k req/s',
    failover: 'Anycast automated health rerouting',
    protocol: 'HTTP/3 over QUIC',
  },
  {
    id: 'api-gateway',
    title: 'Zero-Trust API Gateway & Rate Limiter',
    category: 'security',
    description: 'Enforces JWT authentication, mTLS backend communication, distributed token bucket rate limiting, and request validation.',
    latency: '2.5ms',
    throughput: '80k req/s',
    failover: 'Active-Active across 3 Availability Zones',
    protocol: 'gRPC / HTTPS',
  },
  {
    id: 'microservices',
    title: 'Bespoke Microservice Cluster (Go / Node)',
    category: 'compute',
    description: 'Containerized domain services running on hardened Kubernetes pods with automated horizontal scaling from 5 to 500 replicas.',
    latency: '8ms',
    throughput: '65k req/s',
    failover: 'Kubernetes auto-pod resurrection',
    protocol: 'Internal gRPC / Protobuf',
  },
  {
    id: 'event-bus',
    title: 'Distributed Event Bus (Apache Kafka)',
    category: 'messaging',
    description: 'Partitioned message stream guaranteeing ordered event delivery, audit trails, and decoupled asynchronous background jobs.',
    latency: '1.2ms',
    throughput: '250k msg/s',
    failover: '3-Broker Raft quorum consensus',
    protocol: 'Kafka Binary Protocol',
  },
  {
    id: 'cache-layer',
    title: 'Distributed In-Memory Cache (Redis)',
    category: 'data',
    description: 'Clustered in-memory data store for sub-millisecond session validation, read-through cache, and real-time counter states.',
    latency: '0.8ms',
    throughput: '1M ops/s',
    failover: 'Redis Sentinel automatic master election',
    protocol: 'RESP3',
  },
  {
    id: 'db-cluster',
    title: 'High-Availability Database Cluster (PostgreSQL)',
    category: 'data',
    description: 'Primary-Replica PostgreSQL cluster with synchronous replication, automated connection pooling (PgBouncer), and continuous WAL archiving.',
    latency: '4.5ms',
    throughput: '25k writes/s',
    failover: 'Patroni automated failover (<5s)',
    protocol: 'PostgreSQL Wire Protocol',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'logistics-erp',
    clientIndustry: 'Global Logistics & Supply Chain',
    title: 'High-Throughput Enterprise Fleet Management & Telematics Engine',
    challenge:
      'Client faced frequent system freezes and data desynchronization processing 4.2M daily IoT telematics pings across 12,000 freight vehicles on their legacy monolithic ERP.',
    solution:
      'Santosa Tech engineered a bespoke event-driven microservices architecture using Go, Apache Kafka, and Next.js, running on a multi-region auto-scaling Kubernetes cluster.',
    results: [
      { metric: '99.995%', description: 'Uptime maintained over 18 continuous months' },
      { metric: '45ms', description: 'P99 telemetry processing latency (down from 3.2s)' },
      { metric: '68%', description: 'Reduction in infrastructure cloud operational costs' },
      { metric: '12,000+', description: 'Active fleet vehicles monitored in real-time' },
    ],
    techStack: ['Go', 'Apache Kafka', 'Next.js', 'PostgreSQL', 'Kubernetes', 'Redis', 'Docker'],
    architectureDiagramType: 'Event-Driven Microservices',
  },
  {
    id: 'fintech-gateway',
    clientIndustry: 'Fintech & Digital Banking',
    title: 'Mission-Critical Multi-Tier Payment & Reconciliation Engine',
    challenge:
      'High transaction drop rates during nationwide e-commerce flash sales and strict compliance requirements requiring PCI-DSS Level 1 data governance and sub-second settlement.',
    solution:
      'Built a distributed, fault-tolerant transaction engine with idempotent processing, double-entry ledger verification, and hardware security module (HSM) encryption.',
    results: [
      { metric: '25,000 TPS', description: 'Peak transactional throughput with 0 dropped orders' },
      { metric: '100%', description: 'PCI-DSS and ISO 27001 compliance audit pass' },
      { metric: '< 200ms', description: 'End-to-end payment confirmation time' },
      { metric: '$0', description: 'Zero financial discrepancy recorded across $420M volume' },
    ],
    techStack: ['Node.js/TypeScript', 'Rust Core', 'PostgreSQL', 'HashiCorp Vault', 'AWS EKS', 'Next.js'],
    architectureDiagramType: 'Idempotent Ledger Engine',
  },
  {
    id: 'healthcare-portal',
    clientIndustry: 'Healthcare & Enterprise MedTech',
    title: 'HIPAA-Compliant Real-Time Clinical Diagnostic & Records Suite',
    challenge:
      'Fragmented patient data across 40+ hospital branches, slow record access during emergency room triage, and stringent medical data privacy regulations.',
    solution:
      'Architected a federated Next.js SSR clinician portal backed by end-to-end encrypted medical record pipelines, real-time WebRTC diagnostic streams, and immutable audit logs.',
    results: [
      { metric: '0.6s', description: 'Average patient record retrieval time (was 14s)' },
      { metric: 'HIPAA & GDPR', description: 'Full automated regulatory compliance' },
      { metric: '40+', description: 'Hospital facilities unified onto single secure platform' },
      { metric: '1.8M', description: 'Encrypted patient records safely migrated' },
    ],
    techStack: ['Next.js', 'TypeScript', 'WebRTC', 'FastAPI', 'PostgreSQL', 'Docker', 'GCP'],
    architectureDiagramType: 'Zero-Trust Clinical Portal',
  },
];

export const TECH_STACK_CATEGORIES = [
  {
    category: 'Frontend & SSR Engineering',
    description: 'High-performance, accessible, and SEO-optimized user interfaces.',
    items: [
      { name: 'Next.js 15', badge: 'Primary SSR' },
      { name: 'React 19', badge: 'Core Library' },
      { name: 'TypeScript', badge: 'Strict Typing' },
      { name: 'Tailwind CSS', badge: 'Design System' },
      { name: 'Motion / Framer', badge: 'Physics Engine' },
      { name: 'WebSockets / SSE', badge: 'Real-time Feeds' },
    ],
  },
  {
    category: 'Backend & High-Throughput APIs',
    description: 'Fault-tolerant distributed microservices and domain logic.',
    items: [
      { name: 'Go (Golang)', badge: 'Microservices' },
      { name: 'Node.js / TS', badge: 'Enterprise APIs' },
      { name: 'Rust', badge: 'Low-Latency Engine' },
      { name: 'Python', badge: 'Data / AI Services' },
      { name: 'gRPC & Protobuf', badge: 'Internal IPC' },
      { name: 'OpenAPI 3.1', badge: 'Contract First' },
    ],
  },
  {
    category: 'Cloud, DevOps & Containers',
    description: 'Declarative, immutable infrastructure and automated pipelines.',
    items: [
      { name: 'Kubernetes (K8s)', badge: 'Container Orch' },
      { name: 'Docker', badge: 'Containerization' },
      { name: 'Terraform / IaC', badge: 'Declarative Infra' },
      { name: 'AWS / GCP / Azure', badge: 'Multi-Cloud' },
      { name: 'ArgoCD & GitOps', badge: 'Continuous Deploy' },
      { name: 'Nginx / Envoy', badge: 'Reverse Proxy' },
    ],
  },
  {
    category: 'Data, Persistence & Messaging',
    description: 'ACID-compliant relational clusters and distributed message brokers.',
    items: [
      { name: 'PostgreSQL', badge: 'Primary RDBMS' },
      { name: 'Redis Clustered', badge: 'In-Memory Cache' },
      { name: 'Apache Kafka', badge: 'Event Streaming' },
      { name: 'RabbitMQ', badge: 'Message Queue' },
      { name: 'ClickHouse', badge: 'OLAP Analytics' },
      { name: 'pgvector / Qdrant', badge: 'Vector Search' },
    ],
  },
  {
    category: 'Security & Observability',
    description: 'Zero-trust perimeter security and real-time telemetry.',
    items: [
      { name: 'HashiCorp Vault', badge: 'Secret Lifecycle' },
      { name: 'OAuth2 / OIDC', badge: 'Enterprise SSO' },
      { name: 'Prometheus & Grafana', badge: 'Metrics & Alerts' },
      { name: 'OpenTelemetry', badge: 'Distributed Tracing' },
      { name: 'WAF & Cloudflare', badge: 'DDoS Defense' },
      { name: 'SonarQube & SAST', badge: 'Code Security' },
    ],
  },
];
