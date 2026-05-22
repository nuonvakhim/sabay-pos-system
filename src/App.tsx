import React, { useState } from "react";
import LandingPage from "./components/LandingPage";
import FullPOSWorkspace from "./components/FullPOSWorkspace";
import StrategyPanel from "./components/StrategyPanel";
import { DemoLead } from "./types";
import { Smartphone, Monitor, Compass, Sparkles, HelpCircle, Laptop, Settings, Terminal } from "lucide-react";

export default function App() {
  // Bilingual synchronization at top level
  const [language, setLanguage] = useState<"en" | "kh">("en");

  // Viewport simulation: "desktop" or "mobile" layout
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  // App mode: "landing" (marketing SaaS page) or "pos_app" (fully functional POS terminal software)
  const [activeAppMode, setActiveAppMode] = useState<"landing" | "pos_app">("landing");

  // Highlight synchronization from controller workspace
  const [activeHighlight, setActiveHighlight] = useState<string | null>(null);

  // Simulated Lead capture repository
  const [leads, setLeads] = useState<DemoLead[]>([
    {
      id: "l1",
      businessName: "Bong's Premium Tea Shop",
      ownerName: "Somally Seng",
      phoneNumber: "012 559 881",
      businessType: "restaurant",
      province: "Phnom Penh",
      timestamp: "Today, 10:45 AM",
      status: "new"
    },
    {
      id: "l2",
      businessName: "Angkor Boutique Gift Shop",
      ownerName: "Dararith Chea",
      phoneNumber: "098 774 221",
      businessType: "retail",
      province: "Siem Reap",
      timestamp: "Yesterday, 4:20 PM",
      status: "new"
    }
  ]);

  const handleAddLead = (rawLead: Omit<DemoLead, "id" | "timestamp" | "status">) => {
    const fresh: DemoLead = {
      ...rawLead,
      id: Math.random().toString(36).substring(2, 9),
      timestamp: "Just Now",
      status: "new"
    };
    setLeads(prev => [fresh, ...prev]);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-blue-800">
      
      {/* 1. Left Wing: STRATEGIST, DESIGNER & PLAYBOOK COMMAND CENTER */}
      <div className="w-full lg:w-[420px] xl:w-[460px] flex-shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800 h-auto lg:h-screen lg:overflow-hidden flex flex-col">
        <StrategyPanel 
          language={language}
          setLanguage={setLanguage}
          setActiveHighlight={setActiveHighlight}
          leads={leads}
        />
      </div>

      {/* 2. Right Wing: LIVE CONVERSION mockups & LIVE SIMULATIONS */}
      <div className="flex-grow flex flex-col h-screen lg:overflow-hidden">
        
        {/* Device Viewport Selector & Mode Selector toolbar */}
        <div className="bg-slate-900 border-b border-slate-800 px-4 sm:px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-3 flex-shrink-0">
          
          <div className="flex items-center space-x-3 text-sm">
            <span className="inline-flex h-2 w-2 rounded-full bg-blue-400 animate-pulse"></span>
            
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveAppMode("landing")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 ${activeAppMode === "landing" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>SaaS Landing Page</span>
              </button>
              <button
                onClick={() => setActiveAppMode("pos_app")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 ${activeAppMode === "pos_app" ? "bg-indigo-650 text-white" : "text-slate-400 hover:text-white"}`}
                id="toggle-operational-pos"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span className="font-extrabold uppercase">💻 Live POS App (Full Function)</span>
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            
            {/* Simulation controls */}
            <div className="bg-slate-950 p-1 rounded-lg border border-slate-800 flex space-x-1">
              <button
                onClick={() => setViewport("desktop")}
                className={`p-1.5 rounded-md flex items-center space-x-2 text-xs font-bold transition ${viewport === "desktop" ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-350"}`}
                title="Simulate Full Desktop Site Layout"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Desktop View</span>
              </button>

              <button
                onClick={() => setViewport("mobile")}
                className={`p-1.5 rounded-md flex items-center space-x-2 text-xs font-bold transition ${viewport === "mobile" ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-350"}`}
                title="Simulate Framed Mobile Device"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Mobile Frame</span>
              </button>
            </div>

            <div className="text-[10px] bg-blue-950/40 text-blue-400 font-mono font-bold px-2 py-1 rounded-md border border-blue-900/30 hidden md:block">
              ACTIVE RATE: 1 USD = 4,100 KHR
            </div>

          </div>
        </div>

        {/* Viewport Frame Container */}
        <div className="flex-grow bg-slate-950 p-4 sm:p-6 overflow-y-auto lg:overflow-hidden flex items-center justify-center">
          
          {viewport === "desktop" ? (
            /* Desktop Layout view */
            <div className="w-full h-full bg-slate-50 rounded-2xl shadow-2xl overflow-y-auto custom-scrollbar border border-slate-800">
              {activeAppMode === "landing" ? (
                <LandingPage 
                  language={language}
                  setLanguage={setLanguage}
                  onAddLead={handleAddLead}
                  activeHighlight={activeHighlight}
                  setActiveHighlight={setActiveHighlight}
                  onSwitchToPOS={() => setActiveAppMode("pos_app")}
                />
              ) : (
                <FullPOSWorkspace 
                  language={language}
                />
              )}
            </div>
          ) : (
            /* Framed portrait iPhone simulation view */
            <div className="relative mx-auto my-auto w-[375px] h-[720px] bg-slate-900 rounded-[44px] p-3 shadow-2xl shadow-blue-950/20 border-4 border-slate-800 flex-shrink-0 animate-fade-in">
              {/* Speaker Notch */}
              <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-28 h-6 bg-slate-900 rounded-3xl z-30 flex items-center justify-center">
                <div className="w-12 h-1 bg-slate-800 rounded"></div>
              </div>
              
              {/* Inner screen */}
              <div className="w-full h-full bg-slate-50 rounded-[35px] overflow-hidden relative border border-slate-950 flex flex-col">
                <div className="flex-grow overflow-y-auto custom-scrollbar">
                  {activeAppMode === "landing" ? (
                    <LandingPage 
                      language={language}
                      setLanguage={setLanguage}
                      onAddLead={handleAddLead}
                      activeHighlight={activeHighlight}
                      setActiveHighlight={setActiveHighlight}
                      onSwitchToPOS={() => setActiveAppMode("pos_app")}
                    />
                  ) : (
                    <FullPOSWorkspace 
                      language={language}
                    />
                  )}
                </div>
              </div>

              {/* Home key strip mockup */}
              <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-slate-800 rounded-full"></div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
