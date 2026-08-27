export interface SolutionTab {
  id: string;
  name: string;
  tagline: string;
  description: string;
  iconName: string;
  bulletPoints: string[];
  metrics: { label: string; value: string }[];
  architectureSpecs: {
    pattern: string;
    throughput: string;
    availability: string;
    security: string;
  };
  deliverables: string[];
}

export interface CaseStudy {
  id: string;
  clientIndustry: string;
  title: string;
  challenge: string;
  solution: string;
  results: { metric: string; description: string }[];
  techStack: string[];
  architectureDiagramType: string;
}

export interface ArchitectureNode {
  id: string;
  title: string;
  category: 'ingress' | 'compute' | 'messaging' | 'data' | 'security';
  description: string;
  latency: string;
  throughput: string;
  failover: string;
  protocol: string;
}

export interface ScopeCalculationState {
  projectType: string;
  scale: string;
  cloudProvider: string;
  securityTier: string;
  features: string[];
}
