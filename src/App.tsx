import { Background3D } from './components/Background3D';
import { Section } from './components/Section';
import { Card } from './components/Card';
import { CheckCircle2, Server, Database, Activity, ShieldAlert, FileOutput } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="relative w-full h-full text-slate-200 font-sans selection:bg-blue-500/30 selection:text-white bg-[#05070a]">
      {/* Background Decorative Elements */}
      <div className="fixed top-[-100px] right-[-100px] w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-50px] left-[-50px] w-80 h-80 bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <Background3D />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-10 py-8 flex justify-between items-center bg-[#05070a]/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-emerald-400 rounded-sm rotate-45 flex items-center justify-center shrink-0">
            <div className="w-4 h-4 bg-[#05070a] rounded-sm"></div>
          </div>
          <span className="text-sm font-bold tracking-[0.3em] uppercase text-white">GCP / MLOps</span>
        </div>
        <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-widest text-slate-400 font-medium">
          <a href="#problem" className="hover:text-blue-400 transition-colors">Problem</a>
          <a href="#solution" className="hover:text-emerald-400 transition-colors">Solution</a>
          <a href="#architecture" className="hover:text-blue-400 transition-colors">Architecture</a>
          <a href="#achievements" className="hover:text-emerald-400 transition-colors">Achievements</a>
        </div>
      </nav>

      <main className="pt-20">
        
        {/* Hero Section */}
        <Section id="home" className="min-h-[90vh]">
          <div className="flex flex-col justify-center max-w-4xl pt-20">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-widest uppercase mb-8 w-fit"
            >
              <ShieldAlert size={14} />
              <span>Case Study // Fraud Detection</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
              className="text-6xl md:text-7xl lg:text-8xl font-light leading-[1.1] text-white mb-8"
            >
              MLOps Batch <br />
              <span className="italic font-serif text-blue-300 text-5xl md:text-6xl lg:text-7xl">Prediction</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
              className="text-slate-400 text-sm md:text-base leading-relaxed max-w-2xl"
            >
              A robust, scalable, and automated machine learning operations infrastructure for executing daily fraud detection batch predictions.
            </motion.p>
          </div>
        </Section>

        {/* Problem Statement */}
        <Section id="problem">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5 space-y-6">
              <h2 className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold mb-2">Problem Statement</h2>
              <h3 className="text-3xl md:text-4xl font-light text-white mb-6">Massive scale, <br/><span className="italic font-serif text-blue-300">complex patterns.</span></h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                In the dynamic landscape of e-commerce and financial transactions, the threat of fraud is ever-present and evolving. While real-time detection is crucial, comprehensive <strong>batch analyses</strong> are required to identify deep-seated suspicious activities, complex patterns, and compromised accounts.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                The challenge is building an MLOps infrastructure capable of processing tens of millions of transaction rows reliably, and delivering actionable insights to the Fraud Prevention team every morning, without manual intervention.
              </p>
            </div>
            <div className="md:col-span-7 grid sm:grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 p-6 rounded-lg flex flex-col justify-between h-40">
                <div className="w-8 h-8 flex items-center justify-center bg-white/5 rounded-full text-emerald-400">
                  <Database size={16} />
                </div>
                <div>
                  <div className="text-2xl font-light text-white mb-1">Tens of Millions</div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500">Rows per 24h</div>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-lg flex flex-col justify-between h-40">
                <div className="w-8 h-8 flex items-center justify-center bg-white/5 rounded-full text-blue-400">
                  <ShieldAlert size={16} />
                </div>
                <div>
                  <div className="text-2xl font-light text-white mb-1">Continuous</div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500">Drift & Skew Prevention</div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Proposed Solution */}
        <Section id="solution">
          <div className="space-y-12">
            <div className="max-w-3xl">
              <h2 className="text-[10px] uppercase tracking-widest text-blue-400 font-bold mb-2">Proposed Solution</h2>
              <h3 className="text-3xl md:text-4xl font-light text-white mb-6">Fully automated <br/><span className="italic font-serif text-emerald-300">batch infrastructure.</span></h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                A heavily monitored and scalable batch inference pipeline orchestrating GCP managed services.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              
              <div className="bg-slate-900 border border-blue-500/30 rounded-xl shadow-[0_0_30px_rgba(59,130,246,0.15)] p-8 hover:scale-[1.02] transition-transform">
                <div className="w-10 h-10 bg-blue-500/20 rounded-full mb-6 flex items-center justify-center text-blue-400">
                  <Server size={20} />
                </div>
                <h3 className="text-[10px] font-bold uppercase text-blue-400 mb-2">1. BigQuery & SQL</h3>
                <p className="text-[12px] text-slate-400 leading-relaxed">
                  Feature engineering handled securely in BQ via BigLake. No python-driven memory bottlenecks.
                </p>
              </div>
              
              <div className="bg-slate-900 border border-emerald-500/30 rounded-xl shadow-[0_0_40px_rgba(16,185,129,0.15)] p-8 hover:scale-[1.02] transition-transform border-b-4 border-b-emerald-500/50">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-full mb-6 flex items-center justify-center text-emerald-400">
                  <Activity size={20} />
                </div>
                <h3 className="text-[10px] font-bold uppercase text-emerald-400 mb-2">2. Vertex AI</h3>
                <p className="text-[12px] text-slate-400 leading-relaxed">
                  Batch Prediction service handles autoscaling inference with robust model monitoring & registry mapping.
                </p>
              </div>
              
              <div className="bg-slate-900 border border-blue-500/30 rounded-xl shadow-[0_0_30px_rgba(59,130,246,0.15)] p-8 hover:scale-[1.02] transition-transform">
                <div className="w-10 h-10 bg-blue-500/20 rounded-full mb-6 flex items-center justify-center text-blue-400">
                  <FileOutput size={20} />
                </div>
                <h3 className="text-[10px] font-bold uppercase text-blue-400 mb-2">3. Cloud Run</h3>
                <p className="text-[12px] text-slate-400 leading-relaxed">
                  Enriches predictions (Risk banding, Score calibration) and delivers a secure CSV to GCS via Signed URLs.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* Technical Architecture */}
        <Section id="architecture" className="min-h-[120vh]">
          <div className="space-y-12 w-full max-w-6xl">
            <div className="max-w-3xl">
              <h2 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">Technical Architecture</h2>
              <h3 className="text-3xl md:text-4xl font-light text-white mb-2">Proposed MLOps <br/><span className="italic font-serif text-blue-300">Solution architecture.</span></h3>
              <p className="text-slate-400 text-sm">Every resource provisioned and managed within a Terraform + GitHub Actions boundary.</p>
            </div>
            
            <div className="relative w-full p-8 md:p-12 bg-white/[0.02] border border-orange-500/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col gap-10">
              <div className="absolute top-0 left-0 bg-orange-500/20 text-orange-400 text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-br-lg z-20">
                Infrastructure as Code Boundary
              </div>
              <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
              
              {/* Orchestration */}
              <div className="relative z-10 p-6 border border-purple-500/30 bg-purple-500/5 rounded-xl border-dashed">
                <div className="absolute -top-3 left-6 bg-[#05070a] px-2 text-[10px] text-purple-400 font-mono uppercase">Orchestration</div>
                <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 justify-center">
                  <div className="bg-purple-900/40 border border-purple-500/50 rounded-lg px-6 py-3 flex items-center justify-center text-sm font-bold text-white shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                    Cloud Scheduler
                    <span className="block text-[10px] font-normal text-purple-300 ml-3">daily 02:00 UTC</span>
                  </div>
                  <div className="w-px h-6 md:w-12 md:h-px bg-purple-500/50 relative">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 md:-top-4 md:left-auto md:right-1/2 md:translate-x-1/2 text-[9px] text-purple-400">Trigger</div>
                  </div>
                  <div className="bg-purple-900/40 border border-purple-500/50 rounded-lg w-full md:w-auto px-6 py-3 flex flex-col items-center justify-center text-sm font-bold text-white shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                    Vertex AI Pipelines
                    <span className="block text-[10px] font-normal text-purple-300 mt-1">DAG • step dependencies • retries • lineage</span>
                  </div>
                </div>
              </div>

              {/* Batch Inference Pipeline */}
              <div className="relative z-10 p-6 border border-emerald-500/30 bg-emerald-500/5 rounded-xl border-dashed mt-4">
                 <div className="absolute -top-3 left-6 bg-[#05070a] px-2 text-[10px] text-emerald-400 font-mono uppercase">Batch Inference Pipeline</div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {[
                      { step: '1', title: 'BigQuery', desc: 'Raw Transactions, 24h window', color: 'emerald' },
                      { step: '2', title: 'BigQuery SQL', desc: 'Feature engineering, Apply preprocessor', color: 'emerald' },
                      { step: '3', title: 'Vertex AI', desc: 'Batch Prediction (auto-scaling)', color: 'emerald' },
                      { step: '4', title: 'Cloud Run', desc: 'Post-Processing (Score calibration)', color: 'emerald' },
                      { step: '5', title: 'GCS', desc: 'CSV output date-partitioned', color: 'emerald' }
                    ].map((node, i) => (
                       <div key={i} className="flex flex-col items-center text-center p-4 bg-slate-900 border border-emerald-500/30 rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.1)] relative">
                          <div className="w-6 h-6 bg-emerald-500 text-[#05070a] text-[10px] font-bold rounded-full flex items-center justify-center absolute -top-3 -left-3 shadow-lg">
                            {node.step}
                          </div>
                          <h4 className="text-xs font-bold text-emerald-400 mb-2">{node.title}</h4>
                          <p className="text-[10px] text-slate-400 leading-snug">{node.desc}</p>
                       </div>
                    ))}
                 </div>
              </div>

              {/* Middle Section: Models and Audit */}
              <div className="grid md:grid-cols-2 gap-8 relative z-10">
                {/* Model Registry */}
                <div className="flex border border-blue-500/30 bg-blue-500/5 rounded-xl border-dashed p-6 relative gap-4 justify-center items-center">
                   <div className="absolute -top-3 left-6 bg-[#05070a] px-2 text-[10px] text-blue-400 font-mono uppercase">Model Resolving</div>
                   <div className="bg-blue-900/40 border border-blue-500/50 rounded-lg p-4 text-center">
                      <h4 className="text-xs font-bold text-white mb-1">Vertex AI Model Registry</h4>
                      <p className="text-[10px] text-blue-300">alias: production → v2.1</p>
                   </div>
                   <div className="text-blue-500/50">→</div >
                   <div className="bg-orange-900/40 border border-orange-500/50 rounded-lg p-4 text-center">
                      <h4 className="text-xs font-bold text-white mb-1">GCS Artifact</h4>
                      <p className="text-[9px] text-orange-300">model.pkl • preprocessor.pkl</p>
                   </div>
                </div>

                 {/* Audit Tables */}
                <div className="border border-blue-500/30 bg-blue-500/5 rounded-xl border-dashed p-6 relative">
                   <div className="absolute -top-3 left-6 bg-[#05070a] px-2 text-[10px] text-blue-400 font-mono uppercase">BigQuery - Audit & Monitoring Tables</div>
                   <div className="grid grid-cols-3 gap-3 h-full items-center">
                     <div className="bg-blue-900/40 border border-blue-500/50 rounded p-3 text-center">
                       <h4 className="text-[10px] font-bold text-white">predictions</h4>
                       <span className="text-[8px] text-blue-300 block mt-1">tx_id • fraud_score</span>
                     </div>
                     <div className="bg-blue-900/40 border border-blue-500/50 rounded p-3 text-center">
                       <h4 className="text-[10px] font-bold text-white">batch_runs</h4>
                       <span className="text-[8px] text-blue-300 block mt-1">run_id • duration</span>
                     </div>
                     <div className="bg-blue-900/40 border border-blue-500/50 rounded p-3 text-center">
                       <h4 className="text-[10px] font-bold text-white">drift_reports</h4>
                       <span className="text-[8px] text-blue-300 block mt-1">feature • psi_value</span>
                     </div>
                   </div>
                </div>
              </div>

              {/* Observability */}
              <div className="relative z-10 p-6 border border-slate-500/30 bg-slate-500/5 rounded-xl border-dashed mt-4">
                 <div className="absolute -top-3 left-6 bg-[#05070a] px-2 text-[10px] text-slate-400 font-mono uppercase">Observability</div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-slate-800/80 border border-slate-600 rounded-lg p-5">
                       <h4 className="text-xs font-bold text-white mb-3 text-center">Vertex AI Model Monitoring</h4>
                       <ul className="text-[10px] text-slate-300 space-y-1 list-disc pl-4">
                         <li>feature drift via PSI</li>
                         <li>train-serve skew detection</li>
                         <li>baseline = reference_dist.pkl</li>
                       </ul>
                    </div>
                    <div className="bg-slate-800/80 border border-slate-600 rounded-lg p-5">
                       <h4 className="text-xs font-bold text-white mb-3 text-center">Cloud Monitoring + Logging</h4>
                       <ul className="text-[10px] text-slate-300 space-y-1 list-disc pl-4">
                         <li>pipeline job duration</li>
                         <li>row count anomalies</li>
                         <li>step success/failure logs</li>
                       </ul>
                    </div>
                    <div className="bg-slate-800/80 border border-slate-600 rounded-lg p-5">
                       <h4 className="text-xs font-bold text-white mb-3 text-center">Alert Policies</h4>
                       <ul className="text-[10px] text-slate-300 space-y-1 list-disc pl-4">
                         <li>PSI &gt; 0.20 → critical drift alert</li>
                         <li>row count = 0 → pipeline alert</li>
                         <li>job failure → Slack + Email</li>
                       </ul>
                    </div>
                 </div>
              </div>

            </div>
          </div>
        </Section>

        {/* Key Achievements */}
        <Section id="achievements" className="pb-32">
          <div className="space-y-12">
            <div className="max-w-3xl">
              <h2 className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold mb-2">Engineering Decisions</h2>
              <h3 className="text-3xl md:text-4xl font-light text-white mb-6">Built for <br/><span className="italic font-serif text-blue-300">scale & efficiency.</span></h3>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: 'Zero Idle Cost', desc: 'Vertex AI Batch Prediction scales from 1M to 50M rows and scales-to-zero when complete. No always-on clusters.' },
                { title: 'Idempotent Pipeline', desc: 'Rerunning the same pipeline for the same date window overwrites cleanly. No duplicate predictions.' },
                { title: 'Drift & Skew Prevention', desc: 'Vertex AI Model Monitoring runs daily checks for PSI shifts against the training distribution.' },
                { title: 'Time-scoped Security', desc: 'Predictions delivered via time-limited IAM-scoped signed URLs prevents persistent bucket access risks.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 p-8 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
                  <div className="mt-1">
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-1.5 animate-pulse"></div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>
        
      </main>

      {/* Footer */}
      <footer className="h-20 border-t border-white/5 flex flex-col md:flex-row items-center justify-between px-10 gap-4 bg-[#05070a] z-50 relative">
        <div className="flex items-center gap-10">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] hidden md:block">Ecosystem:</span>
          <div className="flex gap-5 md:gap-6 flex-wrap justify-center">
            <span className="text-[10px] text-slate-300 uppercase tracking-wider">BigQuery</span>
            <span className="text-[10px] text-slate-300 uppercase tracking-wider">Vertex AI</span>
            <span className="text-[10px] text-slate-300 uppercase tracking-wider">Cloud Run</span>
            <span className="text-[10px] text-slate-300 uppercase tracking-wider">Terraform</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-blue-400 border border-blue-400/30 px-3 py-1 rounded-full uppercase tracking-widest bg-blue-500/5 mt-4 md:mt-0">
          <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
          ARCHITECTED FOR SCALE
        </div>
      </footer>
    </div>
  );
}

