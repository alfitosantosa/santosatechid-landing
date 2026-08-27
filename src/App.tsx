import React from 'react';
import { LanguageProvider } from './i18n';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EnterpriseProjects } from './components/EnterpriseProjects';
import { NewCustomerJourney } from './components/NewCustomerJourney';
import { TrustSecurityHub } from './components/TrustSecurityHub';
import { SolutionsSection } from './components/SolutionsSection';
import { ArchitectureViewer } from './components/ArchitectureViewer';
import { TechStackMatrix } from './components/TechStackMatrix';
import { CaseStudies } from './components/CaseStudies';
import { ScopeCalculator } from './components/ScopeCalculator';
import { DockerDeploymentSection } from './components/DockerDeploymentSection';
import { AntiSlopManifesto } from './components/AntiSlopManifesto';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white">
        {/* Navigation Header with Language Switcher */}
        <Navbar />

        {/* Main Content Sections */}
        <main>
          <Hero />
          <EnterpriseProjects />
          <NewCustomerJourney />
          <TrustSecurityHub />
          <SolutionsSection />
          <ArchitectureViewer />
          <ScopeCalculator />
          <CaseStudies />
          <TechStackMatrix />
          <DockerDeploymentSection />
          <AntiSlopManifesto />
          <ContactSection />
        </main>

        {/* Global Enterprise Footer */}
        <Footer />
      </div>
    </LanguageProvider>
  );
}
