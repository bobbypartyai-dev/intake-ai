"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Palette, LayoutGrid } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WidgetCustomizer from "@/components/widget/WidgetCustomizer";
import WidgetPreview from "@/components/widget/WidgetPreview";
import { defaultWidgetConfig, themePresets } from "@/lib/types";
import type { WidgetConfig } from "@/lib/types";

const templates: { name: string; config: Partial<WidgetConfig> }[] = [
  {
    name: "Personal Injury",
    config: {
      theme: 'dark',
      primaryColor: '#1e1b4b',
      accentColor: '#3b82f6',
      firmName: 'Johnson & Associates',
      welcomeMessage: "Have you been injured? We're here to help. Tell us what happened.",
      quickActions: ['Car accident', 'Slip & fall', 'Medical malpractice'],
      chatStyle: 'bubble',
    },
  },
  {
    name: "Criminal Defense",
    config: {
      theme: 'dark',
      primaryColor: '#1c1917',
      accentColor: '#ef4444',
      firmName: 'Shield Legal Group',
      welcomeMessage: "Facing criminal charges? Get a free confidential consultation now.",
      quickActions: ['DUI/DWI', 'Drug charges', 'Need a lawyer ASAP'],
      chatStyle: 'card',
    },
  },
  {
    name: "Family Law",
    config: {
      theme: 'warm-gold',
      primaryColor: '#292524',
      accentColor: '#f59e0b',
      firmName: 'Harmony Family Law',
      welcomeMessage: "Going through a difficult time? We're here with compassion and expertise.",
      quickActions: ['Divorce', 'Child custody', 'Prenuptial agreement'],
      chatStyle: 'bubble',
    },
  },
  {
    name: "Corporate",
    config: {
      theme: 'minimal',
      primaryColor: '#18181b',
      accentColor: '#a3a3a3',
      firmName: 'Sterling & Partners LLP',
      welcomeMessage: "How can our team assist your business today?",
      quickActions: ['Contract review', 'Business formation', 'Employment law'],
      chatStyle: 'flat',
    },
  },
  {
    name: "Immigration",
    config: {
      theme: 'bold-blue',
      primaryColor: '#1e3a5f',
      accentColor: '#06b6d4',
      firmName: 'Liberty Immigration',
      welcomeMessage: "Welcome! We help families navigate the immigration process. ¿Habla español? We do too.",
      quickActions: ['Visa application', 'Green card', 'Citizenship'],
      chatStyle: 'bubble',
    },
  },
  {
    name: "Clean & Light",
    config: {
      theme: 'light',
      primaryColor: '#ffffff',
      accentColor: '#2563eb',
      firmName: 'Modern Legal Co.',
      welcomeMessage: "Hi! How can we help you today?",
      quickActions: ['Schedule consultation', 'Ask a question', 'Get pricing'],
      chatStyle: 'card',
    },
  },
];

export default function DemoPage() {
  const [config, setConfig] = useState<WidgetConfig>(defaultWidgetConfig);

  const applyTemplate = (template: (typeof templates)[number]) => {
    setConfig({ ...defaultWidgetConfig, ...template.config });
  };

  const exportConfig = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'widget-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-10">
        {/* Hero */}
        <section className="py-8 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Widget{" "}
                <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                  Customizer
                </span>
              </h1>
              <p className="text-slate-400 max-w-xl mx-auto">
                Design your perfect intake widget. Customize every detail and export your configuration.
              </p>
            </motion.div>

            {/* Templates gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <div className="flex items-center gap-2 mb-3">
                <LayoutGrid className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-semibold text-white">Templates</h3>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {templates.map((template) => (
                  <button
                    key={template.name}
                    onClick={() => applyTemplate(template)}
                    className="shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer text-slate-300"
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: template.config.primaryColor || '#1e1b4b' }} />
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: template.config.accentColor || '#3b82f6' }} />
                      </div>
                      {template.name}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Main customizer */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Controls */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <div className="glass rounded-2xl p-6">
                  <WidgetCustomizer config={config} onChange={setConfig} />
                </div>

                {/* Export */}
                <button
                  onClick={exportConfig}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-xl font-medium text-sm hover:bg-emerald-500/30 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Export Configuration (JSON)
                </button>
              </motion.div>

              {/* Preview */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="lg:sticky lg:top-24"
              >
                <WidgetPreview config={config} />
                <div className="mt-4 glass rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Palette className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-medium text-slate-400">Current Configuration</span>
                  </div>
                  <pre className="text-xs text-slate-500 overflow-x-auto">
                    {JSON.stringify({ theme: config.theme, primaryColor: config.primaryColor, accentColor: config.accentColor, chatStyle: config.chatStyle }, null, 2)}
                  </pre>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
