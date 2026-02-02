"use client";

import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: "3x", label: "Faster response time" },
  { value: "47%", label: "More conversions" },
  { value: "24/7", label: "Always-on coverage" },
  { value: "90s", label: "Avg response time" },
];

export default function StatsSection() {
  return (
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="glass rounded-2xl p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <AnimatedCounter key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
