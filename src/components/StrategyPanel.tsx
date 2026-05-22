import React, { useState } from "react";
import { 
  Compass, 
  LayoutGrid, 
  Sparkles, 
  Check, 
  MapPin, 
  Smartphone, 
  DollarSign, 
  TrendingUp, 
  Target, 
  UserCheck, 
  HelpCircle, 
  Info, 
  ArrowRight,
  Eye,
  Copy,
  Users
} from "lucide-react";
import { SITEMAP_PAGES, USER_JOURNEY, COPYWRITING_PLAYBOOK } from "../data";
import { SitemapNode, UserJourneyStep, CopywritingGuide, DemoLead } from "../types";

interface StrategyPanelProps {
  language: "en" | "kh";
  setLanguage: (lang: "en" | "kh") => void;
  setActiveHighlight: (id: string | null) => void;
  leads: DemoLead[];
}

export default function StrategyPanel({
  language,
  setLanguage,
  setActiveHighlight,
  leads
}: StrategyPanelProps) {
  const [activeTab, setActiveTab] = useState<"strategist" | "designer" | "copywriter" | "leads">("strategist");
  
  // Sitemap details toggle
  const [selectedPage, setSelectedPage] = useState<string>("home");
  
  // Interactive copy success alert state
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  return (
    <div className="bg-slate-900 text-slate-100 min-h-screen flex flex-col border-r border-slate-800">
      
      {/* Strategist Panel Header */}
      <div className="p-4 sm:p-6 border-b border-slate-800 bg-slate-920">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/20">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black tracking-tight text-white">SaaS Strategy Workspace</h2>
            <p className="text-[11px] text-slate-400 leading-none">Interactive Strategist &amp; Copywriter Companion</p>
          </div>
        </div>

        {/* Workspace Mini Persona Toggles */}
        <div className="grid grid-cols-4 gap-1.5 mt-5 bg-slate-950 p-1 rounded-xl border border-slate-850">
          <button
            onClick={() => setActiveTab("strategist")}
            className={`py-2 px-1 rounded-lg text-[10px] sm:text-[11px] font-bold flex flex-col sm:flex-row items-center justify-center sm:space-x-1.5 transition ${activeTab === "strategist" ? "bg-blue-600 text-white shadow" : "text-slate-400 hover:text-slate-200"}`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Strategist</span>
          </button>
          
          <button
            onClick={() => setActiveTab("designer")}
            className={`py-2 px-1 rounded-lg text-[10px] sm:text-[11px] font-bold flex flex-col sm:flex-row items-center justify-center sm:space-x-1.5 transition ${activeTab === "designer" ? "bg-indigo-650 text-white shadow" : "text-slate-400 hover:text-slate-200"}`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Designer</span>
          </button>

          <button
            onClick={() => setActiveTab("copywriter")}
            className={`py-2 px-1 rounded-lg text-[10px] sm:text-[11px] font-bold flex flex-col sm:flex-row items-center justify-center sm:space-x-1.5 transition ${activeTab === "copywriter" ? "bg-amber-600 text-white shadow" : "text-slate-400 hover:text-slate-200"}`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Copywriter</span>
          </button>

          <button
            onClick={() => setActiveTab("leads")}
            className={`py-2 px-1 rounded-lg text-[10px] sm:text-[11px] font-bold flex flex-col sm:flex-row items-center justify-center sm:space-x-1.5 transition ${activeTab === "leads" ? "bg-rose-650 text-white shadow" : "text-slate-400 hover:text-slate-200 relative"}`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Leads</span>
            {leads.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full animate-pulse border border-slate-900">
                {leads.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Content Scroller */}
      <div className="flex-grow overflow-y-auto p-4 sm:p-6 space-y-6">
        
        {/* TAB 1: WEB STRATEGIST ARCHITECTURE & FLOWS */}
        {activeTab === "strategist" && (
          <div className="space-y-6 animate-fade-in">
            
            {/* Strategist Preface Card */}
            <div className="bg-gradient-to-br from-slate-850 to-slate-900 p-4 rounded-xl border border-blue-500/10 space-y-2.5">
              <div className="flex items-center space-x-2 text-rose-400">
                <Target className="w-4 h-4" />
                <span className="text-xs font-black tracking-wider uppercase font-mono">Cambodian SME Target Strategy</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Cambodian small-business owners don't look for complex SaaS matrices; they seek answers to **cash register trust, local language ease, and integration with ABA KHQR**. This blueprint maps high-converting, friction-free customer logic.
              </p>
            </div>

            {/* Sitemap Hierarchy Map */}
            <div className="space-y-3">
              <h3 className="text-xs font-black text-slate-400 tracking-widest uppercase mb-1">Recommended Sitemap &amp; Flow</h3>
              <p className="text-[11px] text-slate-400 leading-tight">Click a page node to inspect its specific page-level conversion assets:</p>
              
              <div className="space-y-2">
                {SITEMAP_PAGES.map(page => (
                  <button
                    key={page.id}
                    onClick={() => setSelectedPage(page.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition ${selectedPage === page.id ? "bg-blue-950/25 border-blue-500/60 text-white" : "bg-slate-950/60 border-slate-850 text-slate-300 hover:bg-slate-850"}`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold font-sans">{page.title}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-mono ${page.difficulty === "Easy" ? "bg-slate-800 text-slate-400" : "bg-blue-900/30 text-blue-400"}`}>
                        {page.difficulty} Setup
                      </span>
                    </div>

                    {selectedPage === page.id && (
                      <div className="mt-3.5 pt-3 border-t border-slate-800/60 space-y-3 text-xs text-slate-300 leading-relaxed animate-fade-in">
                        <p><strong className="text-blue-400">Section Objective:</strong> {page.purpose}</p>
                        
                        <div className="space-y-1">
                          <strong className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">Critical Conversion Anchors:</strong>
                          <ul className="space-y-1 pl-3 list-disc text-slate-300 text-[11px]">
                            {page.keyElements.map((el, i) => <li key={i}>{el}</li>)}
                          </ul>
                        </div>

                        <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                          <div>
                            <span className="text-[9px] uppercase font-mono text-slate-400 block leading-none">Primary Call-to-Action:</span>
                            <span className="text-[11px] font-black text-white">{page.conversionAction}</span>
                          </div>
                          {page.id === "home" && (
                            <button
                              onClick={() => {
                                setLanguage("en");
                                setActiveHighlight("hero");
                              }}
                              className="bg-blue-600 hover:bg-blue-700 text-white p-1.5 rounded-lg transition"
                              title="Show on Website"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Stepper User Journey Flow */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-black text-slate-400 tracking-widest uppercase mb-1">Key User Journey (The Funnel)</h3>
              <p className="text-[11px] text-slate-400 leading-tight">How a skeptical shop owner progresses from cold discovery to active subscription:</p>
              
              <div className="space-y-3 border-l-2 border-slate-800 pl-4 ml-2">
                {USER_JOURNEY.map((step, i) => (
                  <div key={i} className="space-y-1.5 relative">
                    {/* Tiny bullet overlay */}
                    <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-blue-500 border border-slate-950"></div>
                    <span className="text-xs font-black text-blue-400 font-sans block">{step.stage}</span>
                    <div className="bg-slate-950/40 border border-slate-850 p-3 rounded-lg text-xs leading-relaxed space-y-2">
                      <p className="text-slate-200">
                        💭 <strong>Owner Thoughts:</strong> <span className="italic">"{step.userThoughts}"</span>
                      </p>
                      <p className="text-slate-400 font-sans">
                        🔑 <strong>SaaS Action:</strong> {step.sabayPosAction}
                      </p>
                      <div className="text-[11px] text-blue-400/90 font-semibold bg-blue-950/20 p-2 rounded border border-blue-900/30">
                        🛡️ <strong>Conversion Lock:</strong> {step.leakageProtection}
                      </div>

                      {/* Interactive Trigger to Scroll */}
                      {i === 1 && (
                        <button
                          onClick={() => setActiveHighlight("trust")}
                          className="text-[10px] font-bold text-slate-300 hover:text-white underline inline-flex items-center space-x-1"
                        >
                          <span>Scroll to trust triggers</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                      {i === 2 && (
                        <button
                          onClick={() => setActiveHighlight("calculator")}
                          className="text-[10px] font-bold text-slate-300 hover:text-white underline inline-flex items-center space-x-1"
                        >
                          <span>Scrall to ROI calculation demo</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                      {i === 4 && (
                        <button
                          onClick={() => setActiveHighlight("demoForm")}
                          className="text-[10px] font-bold text-slate-300 hover:text-white underline inline-flex items-center space-x-1"
                        >
                          <span>Scroll to lead capture form</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: CONVERSION-FOCUSED WEB DESIGNER */}
        {activeTab === "designer" && (
          <div className="space-y-6 animate-fade-in">
            
            <div className="bg-slate-950 p-4 rounded-xl border border-indigo-500/10 space-y-2 text-xs">
              <span className="text-xs font-black tracking-wider text-indigo-400 uppercase font-mono">Conversion UI Anatomy</span>
              <p className="text-slate-300 leading-relaxed">
                Designers build interfaces for action, not decoration. Below is how every segment of our **SabayPOS home structure** converts Cambodian merchants logically.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 tracking-widest uppercase">Anatomy of the Homepage</h3>
              
              {/* Designer Card 1: Hero */}
              <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-indigo-300">1. Hero Section</span>
                  <button 
                    onClick={() => setActiveHighlight("hero")}
                    className="text-[10px] bg-slate-800 hover:bg-slate-700 px-2 py-1 rounded text-white flex items-center space-x-1"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Highlight</span>
                  </button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Content:</strong> High-impact loss aversion headline, supporting subhead focusing on free local trial, bullet features, and bilingual toggle.
                </p>
                <div className="text-[11px] bg-indigo-950/20 text-indigo-300 p-2.5 rounded border border-indigo-900/30">
                  🧠 <strong>Psychology:</strong> Solves technical fear in 3 seconds by emphasizing there is no credit card required, it's fully bilingual, and works with their existing tablet/phone.
                </div>
              </div>

              {/* Designer Card 2: Trust */}
              <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-indigo-300">2. Bank Trust Banner</span>
                  <button 
                    onClick={() => setActiveHighlight("trust")}
                    className="text-[10px] bg-slate-800 hover:bg-slate-700 px-2 py-1 rounded text-white flex items-center space-x-1"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Highlight</span>
                  </button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Content:</strong> Logos of household Cambodian financial services like ABA Bank Pay, Acleda, and Bakong KHQR.
                </p>
                <div className="text-[11px] bg-indigo-950/20 text-indigo-300 p-2.5 rounded border border-indigo-900/30">
                  🧠 <strong>Psychology:</strong> Transplants massive trust from familiar payment networks directly to the POS SaaS, alleviating skepticism.
                </div>
              </div>

              {/* Designer Card 3: Features */}
              <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-indigo-300">3. Industry Feature Cards</span>
                  <button 
                    onClick={() => setActiveHighlight("features")}
                    className="text-[10px] bg-slate-800 hover:bg-slate-700 px-2 py-1 rounded text-white flex items-center space-x-1"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Highlight</span>
                  </button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Content:</strong> Split tabs for Cafes vs. Retail Stores so the user identifies where they belong immediately.
                </p>
                <div className="text-[11px] bg-indigo-950/20 text-indigo-300 p-2.5 rounded border border-indigo-900/30">
                  🧠 <strong>Psychology:</strong> Prevents analysis-paralysis. Relevance drives conversions; a cafe owner wants cafe specs, not wholesale item management.
                </div>
              </div>

              {/* Designer Card 4: Calculator */}
              <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-indigo-300">4. Interactive ROI Calculator</span>
                  <button 
                    onClick={() => setActiveHighlight("calculator")}
                    className="text-[10px] bg-slate-800 hover:bg-slate-700 px-2 py-1 rounded text-white flex items-center space-x-1"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Highlight</span>
                  </button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Content:</strong> Sliders for Monthly Revenue and administration hours spent manually balancing ledger booklets.
                </p>
                <div className="text-[11px] bg-indigo-950/20 text-indigo-300 p-2.5 rounded border border-indigo-900/30">
                  🧠 <strong>Psychology:</strong> Proves immediate monetary offset. Re-frames the monthly POS cost from an 'expenditure' into a 'profit generator'.
                </div>
              </div>

              {/* Designer Card 5: FAQs */}
              <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-indigo-300">5. Conversational FAQs</span>
                  <button 
                    onClick={() => setActiveHighlight("faq")}
                    className="text-[10px] bg-slate-800 hover:bg-slate-700 px-2 py-1 rounded text-white flex items-center space-x-1"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Highlight</span>
                  </button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Content:</strong> Objections tackled transparently (WiFi failure, print formatting in Khmer language, pricing secrets).
                </p>
                <div className="text-[11px] bg-indigo-950/20 text-indigo-300 p-2.5 rounded border border-indigo-900/30">
                  🧠 <strong>Psychology:</strong> Friction reduction. Resolves the unvoiced anxieties that keep the business owner from clicking.
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 3: DIRECT-RESPONSE COPYWRITING PLAYBOOK */}
        {activeTab === "copywriter" && (
          <div className="space-y-6 animate-fade-in">
            
            <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/10 space-y-2 text-xs">
              <span className="text-xs font-black tracking-wider text-amber-400 uppercase font-mono">Precision Copywriter Toolkit</span>
              <p className="text-slate-300 leading-relaxed">
                Direct-response copywriting avoids marketing fluff and focuses strictly on customer outcomes. Here are the exact headlines, subheadlines, and triggers drafted for Cambodia's SMEs:
              </p>
            </div>

            {copiedText && (
              <div className="bg-blue-900/80 border border-blue-500 text-slate-100 text-xs px-3 py-2 rounded-xl text-center font-bold">
                ✓ Copied {copiedText} to clipboard!
              </div>
            )}

            <div className="space-y-4">
              {COPYWRITING_PLAYBOOK.map((copy, index) => (
                <div key={index} className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-3">
                  <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400">Asset: {copy.section}</span>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center bg-slate-900 p-2 rounded">
                      <span className="text-[10px] text-slate-500">Headline</span>
                      <button 
                        onClick={() => handleCopy(copy.headline, `${copy.section} Headline`)}
                        className="text-slate-400 hover:text-white"
                        title="Copy text"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-xs font-black text-amber-400 font-sans border-l-2 border-amber-600 pl-2 leading-snug">
                      "{copy.headline}"
                    </p>

                    <div className="flex justify-between items-center bg-slate-900 p-2 rounded">
                      <span className="text-[10px] text-slate-500">Subheadline</span>
                      <button 
                        onClick={() => handleCopy(copy.subheadline, `${copy.section} Subhead`)}
                        className="text-slate-400 hover:text-white"
                        title="Copy text"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed pl-2 bg-slate-920 p-2 rounded border border-slate-800">
                      "{copy.subheadline}"
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] text-slate-400 block font-bold uppercase">Customer-Centric Benefits Used:</span>
                    <ul className="space-y-1 pl-3 list-disc text-[11px] text-slate-400">
                      {copy.customerBenefits.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-slate-850 space-y-1.5">
                    <span className="text-[11px] text-indigo-400 font-bold block">Psychological Directives:</span>
                    <div className="bg-slate-900/60 p-2.5 rounded text-[10px] text-slate-400 leading-relaxed space-y-1.5">
                      {copy.psychologicalTriggers.map((t, i) => (
                        <p key={i}>📌 {t}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 4: REAL-TIME COLLECTED LEADS (SIMULATED FOR PROOF) */}
        {activeTab === "leads" && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-slate-950 p-4 rounded-xl border border-rose-500/10 space-y-2">
              <span className="text-xs font-black tracking-wider text-rose-400 uppercase font-mono">Direct Demo Booking Leads</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                This is a local lead simulation monitor. When you submit the **Demo Request Form** in the live homepage, it registers here instantly. This confirms the lead funnel works.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase">
                <span>Active Leads List</span>
                <span>Count: {leads.length}</span>
              </div>

              {leads.length === 0 ? (
                <div className="bg-slate-950/40 p-10 rounded-xl border border-slate-850 text-center text-slate-500 space-y-3">
                  <HelpCircle className="w-8 h-8 text-slate-600 mx-auto" />
                  <p className="text-xs max-w-xs mx-auto">
                    No leads collected yet. Head over to the Live Homepage preview, fill out the form at the bottom, and witness it populate here!
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {leads.map((lead, idx) => (
                    <div key={lead.id} className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3 animate-fade-in">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400">LEAD ID #{idx+1}</span>
                          <h4 className="text-sm font-extrabold text-white text-sans">{lead.businessName}</h4>
                        </div>
                        <span className="text-[9px] bg-rose-950 text-rose-400 font-bold px-2 py-0.5 rounded-full border border-rose-900/30 capitalize">
                          {lead.businessType}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs text-slate-300">
                        <div>
                          <span className="text-[10px] text-slate-500 block leading-none">Contact Person:</span>
                          <span className="font-medium">{lead.ownerName}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-500 block leading-none">Phone Number:</span>
                          <span className="font-mono font-bold text-slate-100">{lead.phoneNumber}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-[10px] text-slate-500 block leading-none">Region/Province:</span>
                          <span className="font-medium text-slate-100">{lead.province}</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-850 flex justify-between items-center">
                        <span className="text-[10px] text-slate-500">Scheduled: {lead.timestamp}</span>
                        <div className="flex items-center space-x-1.5 text-[10px] font-bold text-blue-400">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                          <span>Awaiting Callback</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

      </div>

      {/* Strategy Panel Sidebar Footer */}
      <div className="p-4 border-t border-slate-850 bg-slate-950 flex flex-col space-y-2 text-center">
        <p className="text-[9px] text-slate-500 font-mono">
          SabayPOS Strategist Panel v1.4 • Cambodia SaaS Hub
        </p>
      </div>

    </div>
  );
}
