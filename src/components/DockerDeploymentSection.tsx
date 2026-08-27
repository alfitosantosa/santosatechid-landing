import React, { useState } from 'react';
import { useLanguage } from '../i18n';
import { Container, Terminal, Copy, Check, Server, ShieldCheck, Cpu, HardDrive } from 'lucide-react';

export const DockerDeploymentSection: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState<boolean>(false);
  const [activeSnippet, setActiveSnippet] = useState<'compose' | 'dockerfile' | 'env'>('compose');

  const dockerComposeContent = `version: '3.8'

services:
  santosatech-app:
    build: .
    container_name: santosatech-enterprise-app
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - PORT=3000
      - HOST=0.0.0.0
      - NODE_ENV=production
      - APP_URL=http://localhost:3000
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://127.0.0.1:3000/"]
      interval: 30s
      timeout: 5s
      retries: 3`;

  const dockerfileContent = `FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOST=0.0.0.0
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/server.cjs"]`;

  const envContent = `# Enterprise Server Port & Host
PORT=3000
HOST=0.0.0.0
NODE_ENV=production
APP_URL=http://localhost:3000
GEMINI_API_KEY=your_gemini_api_key_here`;

  const currentCode =
    activeSnippet === 'compose'
      ? dockerComposeContent
      : activeSnippet === 'dockerfile'
      ? dockerfileContent
      : envContent;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="container-deployment" className="py-20 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-950/60 border border-blue-800/50 text-blue-400 font-mono text-xs font-semibold uppercase tracking-wider">
              <Container className="w-3.5 h-3.5" />
              <span>CONTAINER & CLOUD ORCHESTRATION</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
              {t('docker.title')}
            </h3>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {t('docker.desc')}
            </p>

            <div className="space-y-3 pt-2 font-mono text-xs text-slate-400">
              <div className="flex items-center gap-2.5 p-2.5 rounded bg-slate-900/60 border border-slate-800">
                <Server className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Default Port: <strong className="text-white font-mono">3000</strong> (Ingress Ready)</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded bg-slate-900/60 border border-slate-800">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Multi-stage Alpine Linux runner for minimal attack surface</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded bg-slate-900/60 border border-slate-800">
                <Cpu className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Kubernetes & Docker Swarm horizontal auto-scale ready</span>
              </div>
            </div>
          </div>

          {/* Right interactive snippet viewer */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
            {/* Header bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                <span className="text-xs font-mono text-slate-400 ml-2">
                  {activeSnippet === 'compose'
                    ? 'docker-compose.yml'
                    : activeSnippet === 'dockerfile'
                    ? 'Dockerfile'
                    : '.env.example'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex bg-slate-900 p-0.5 rounded border border-slate-800 text-[11px] font-mono">
                  <button
                    onClick={() => setActiveSnippet('compose')}
                    className={`px-2 py-1 rounded transition-colors ${
                      activeSnippet === 'compose' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Compose
                  </button>
                  <button
                    onClick={() => setActiveSnippet('dockerfile')}
                    className={`px-2 py-1 rounded transition-colors ${
                      activeSnippet === 'dockerfile' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Dockerfile
                  </button>
                  <button
                    onClick={() => setActiveSnippet('env')}
                    className={`px-2 py-1 rounded transition-colors ${
                      activeSnippet === 'env' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    .env
                  </button>
                </div>

                <button
                  onClick={handleCopy}
                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Copy snippet"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Code Body */}
            <div className="p-4 overflow-x-auto bg-slate-950 font-mono text-xs text-slate-300 leading-relaxed max-h-72">
              <pre>
                <code>{currentCode}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
