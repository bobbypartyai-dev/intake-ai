"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { defaultWidgetConfig } from "@/lib/types";
import type { WidgetConfig } from "@/lib/types";
import WidgetCustomizer from "@/components/widget/WidgetCustomizer";
import WidgetPreview from "@/components/widget/WidgetPreview";

export default function WidgetShowcase() {
  const [config, setConfig] = useState<WidgetConfig>(defaultWidgetConfig);

  return (
    <section id="widget-showcase" className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
            <Sparkles className="w-3 h-3" />
            Live Interactive Demo
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Build Your Perfect Chat Widget
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Customize every detail. See changes instantly. This is what your clients will see.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Customizer panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-6 order-2 lg:order-1"
          >
            <WidgetCustomizer config={config} onChange={setConfig} />
          </motion.div>

          {/* Live preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="order-1 lg:order-2 lg:sticky lg:top-24"
          >
            <WidgetPreview config={config} />
            <p className="text-center text-sm text-slate-500 mt-4">
              ✨ This is what your clients see. Customize everything.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
