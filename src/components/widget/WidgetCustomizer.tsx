"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Palette, Layout, MessageSquare, User, Type, Zap, Video, AlignLeft } from "lucide-react";
import type { WidgetConfig } from "@/lib/types";
import { themePresets } from "@/lib/types";

interface WidgetCustomizerProps {
  config: WidgetConfig;
  onChange: (config: WidgetConfig) => void;
}

export default function WidgetCustomizer({ config, onChange }: WidgetCustomizerProps) {
  const [openSection, setOpenSection] = useState<string | null>('theme');

  const update = <K extends keyof WidgetConfig>(key: K, value: WidgetConfig[K]) => {
    onChange({ ...config, [key]: value });
  };

  const sections = [
    {
      id: 'theme',
      icon: <Palette className="w-4 h-4" />,
      title: 'Theme',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-2">
            {(Object.keys(themePresets) as WidgetConfig['theme'][]).map((key) => (
              <button
                key={key}
                onClick={() => {
                  update('theme', key);
                  update('primaryColor', themePresets[key].primary);
                  update('accentColor', themePresets[key].accent);
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-left text-sm transition-all cursor-pointer ${
                  config.theme === key
                    ? 'bg-blue-500/20 border-blue-500/50 border'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex gap-1">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: themePresets[key].primary }} />
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: themePresets[key].accent }} />
                </div>
                <span className="text-slate-200">{themePresets[key].label}</span>
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <label className="text-xs text-slate-400 uppercase tracking-wider">Custom Colors</label>
            <div className="flex gap-3">
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="color"
                  value={config.primaryColor}
                  onChange={(e) => update('primaryColor', e.target.value)}
                  className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="text-xs text-slate-400">Primary</span>
              </div>
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="color"
                  value={config.accentColor}
                  onChange={(e) => update('accentColor', e.target.value)}
                  className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="text-xs text-slate-400">Accent</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'branding',
      icon: <Type className="w-4 h-4" />,
      title: 'Branding',
      content: (
        <div className="space-y-3">
          <div>
            <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Firm Name</label>
            <input
              type="text"
              value={config.firmName}
              onChange={(e) => update('firmName', e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500/50 transition-colors"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Welcome Message</label>
            <textarea
              value={config.welcomeMessage}
              onChange={(e) => update('welcomeMessage', e.target.value)}
              rows={2}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500/50 transition-colors resize-none"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Avatar Style</label>
            <div className="flex gap-2">
              {(['initials', 'icon'] as const).map((style) => (
                <button
                  key={style}
                  onClick={() => update('avatarStyle', style)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all cursor-pointer ${
                    config.avatarStyle === style
                      ? 'bg-blue-500/20 border-blue-500/50 border'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {style === 'initials' ? <User className="w-3 h-3" /> : <MessageSquare className="w-3 h-3" />}
                  <span className="text-slate-200 capitalize">{style}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'layout',
      icon: <Layout className="w-4 h-4" />,
      title: 'Layout & Style',
      content: (
        <div className="space-y-3">
          <div>
            <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Chat Style</label>
            <div className="flex gap-2">
              {(['bubble', 'flat', 'card'] as const).map((style) => (
                <button
                  key={style}
                  onClick={() => update('chatStyle', style)}
                  className={`px-3 py-2 rounded-lg text-sm transition-all cursor-pointer capitalize ${
                    config.chatStyle === style
                      ? 'bg-blue-500/20 border-blue-500/50 border'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  <span className="text-slate-200">{style}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Widget Position</label>
            <div className="flex gap-2">
              {(['bottom-right', 'bottom-left'] as const).map((pos) => (
                <button
                  key={pos}
                  onClick={() => update('position', pos)}
                  className={`px-3 py-2 rounded-lg text-sm transition-all cursor-pointer ${
                    config.position === pos
                      ? 'bg-blue-500/20 border-blue-500/50 border'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  <AlignLeft className="w-3 h-3 inline mr-1" />
                  <span className="text-slate-200">{pos === 'bottom-right' ? 'Right' : 'Left'}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'features',
      icon: <Zap className="w-4 h-4" />,
      title: 'Features',
      content: (
        <div className="space-y-3">
          <ToggleControl
            label="Quick Action Buttons"
            enabled={config.showQuickActions}
            onToggle={() => update('showQuickActions', !config.showQuickActions)}
          />
          <ToggleControl
            label="Video Greeting"
            enabled={config.showVideo}
            onToggle={() => update('showVideo', !config.showVideo)}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-2">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <Palette className="w-5 h-5 text-blue-400" />
        Customize Your Widget
      </h3>
      {sections.map((section) => (
        <div key={section.id} className="rounded-xl overflow-hidden border border-white/10">
          <button
            onClick={() => setOpenSection(openSection === section.id ? null : section.id)}
            className="w-full flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-200 hover:bg-white/5 transition-colors cursor-pointer"
          >
            <span className="text-blue-400">{section.icon}</span>
            {section.title}
            <motion.span
              className="ml-auto text-slate-500"
              animate={{ rotate: openSection === section.id ? 180 : 0 }}
            >
              ▾
            </motion.span>
          </button>
          {openSection === section.id && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-4 pb-4"
            >
              {section.content}
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}

function ToggleControl({ label, enabled, onToggle }: { label: string; enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center justify-between w-full py-1 cursor-pointer"
    >
      <span className="text-sm text-slate-300">{label}</span>
      <div className={`w-10 h-5 rounded-full p-0.5 transition-colors ${enabled ? 'bg-blue-500' : 'bg-slate-600'}`}>
        <motion.div
          className="w-4 h-4 bg-white rounded-full"
          animate={{ x: enabled ? 20 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </div>
    </button>
  );
}
