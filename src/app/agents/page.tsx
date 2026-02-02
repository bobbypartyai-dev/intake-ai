"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowRight, Zap, Clock, Users, Settings } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/ui/SectionHeading";

const agents = [
  {
    name: "Aria",
    role: "Front Desk AI",
    color: "#3b82f6",
    initials: "A",
    tagline: "Your 24/7 first impression",
    description: "Aria is your always-on front desk receptionist. She greets every visitor with warmth, asks the right qualifying questions, and books consultations — all within the first 90 seconds of contact.",
    capabilities: [
      "Instant greeting and engagement",
      "Practice-area-specific qualification flows",
      "Calendar booking with real-time availability",
      "Warm handoff to attorneys when needed",
      "Multi-language support",
      "Custom personality and tone configuration",
    ],
    conversations: [
      [
        { role: "assistant" as const, text: "Hello! Welcome to Johnson Law Group. I'm Aria, your virtual assistant. How can I help you today?" },
        { role: "user" as const, text: "I was in a car accident last week and I think it wasn't my fault." },
        { role: "assistant" as const, text: "I'm sorry to hear that. I'd like to help connect you with one of our personal injury attorneys. First, were there any injuries — either to you or anyone else involved?" },
        { role: "user" as const, text: "Yes, I have whiplash and my back has been hurting." },
        { role: "assistant" as const, text: "I understand, that sounds painful. Given the injuries involved, I'd recommend speaking with Attorney Davis as soon as possible. I have a consultation slot available tomorrow at 10 AM. Would you like me to book that?" },
      ],
      [
        { role: "assistant" as const, text: "Hi there! Thanks for visiting Martinez Legal. How can I assist you?" },
        { role: "user" as const, text: "I need help with a workers comp claim." },
        { role: "assistant" as const, text: "I can definitely help with that. To get you to the right attorney, can you tell me: when did the workplace injury occur, and have you reported it to your employer yet?" },
      ],
    ],
  },
  {
    name: "Max",
    role: "Follow-Up AI",
    color: "#f59e0b",
    initials: "M",
    tagline: "No lead left behind",
    description: "Max is your tireless follow-up specialist. He re-engages leads who didn't convert on first contact, sends personalized nurture sequences, and makes sure no opportunity slips through the cracks.",
    capabilities: [
      "Multi-touch follow-up sequences",
      "Smart timing optimization",
      "Personalized re-engagement messages",
      "Lead scoring and prioritization",
      "A/B testing for follow-up messaging",
      "Automatic cold lead revival campaigns",
    ],
    conversations: [
      [
        { role: "assistant" as const, text: "Hi Sarah, this is Max from Johnson Law Group. You reached out last week about a slip and fall incident. I wanted to check in — are you still looking for legal representation?" },
        { role: "user" as const, text: "Yes, sorry I got busy. I still need help." },
        { role: "assistant" as const, text: "No worries at all! I'm glad you're still interested. I have a few consultation slots open this week. Would Thursday at 2 PM or Friday at 11 AM work better for you?" },
        { role: "user" as const, text: "Thursday works." },
        { role: "assistant" as const, text: "Perfect! I've booked you for Thursday at 2 PM with Attorney Williams. You'll receive a confirmation email shortly with a link to fill out a brief intake form before your appointment. Is there anything else I can help with?" },
      ],
    ],
  },
  {
    name: "Luna",
    role: "After-Hours AI",
    color: "#8b5cf6",
    initials: "L",
    tagline: "The night shift that never sleeps",
    description: "Luna handles your firm's intake during nights, weekends, and holidays. She uses emergency protocols for urgent matters and ensures every after-hours lead receives an immediate, professional response.",
    capabilities: [
      "After-hours and weekend coverage",
      "Emergency intake protocols",
      "Urgent matter escalation",
      "Holiday coverage scheduling",
      "Night-specific warm messaging",
      "Emergency attorney notification",
    ],
    conversations: [
      [
        { role: "assistant" as const, text: "Thank you for reaching out to Johnson Law Group. While our office hours are Monday-Friday 9-5, I'm here 24/7 to help. I'm Luna — how can I assist you?" },
        { role: "user" as const, text: "My son was just arrested. I need a criminal defense lawyer immediately." },
        { role: "assistant" as const, text: "I understand this is urgent and stressful. I'm going to fast-track this for you. I need a few quick details so our criminal defense attorney can call you back within 15 minutes. What's the best phone number to reach you?" },
        { role: "user" as const, text: "555-0123. Please hurry." },
        { role: "assistant" as const, text: "I'm notifying Attorney Chen right now. You should receive a call within 15 minutes at 555-0123. In the meantime — do NOT discuss the case details with anyone, including law enforcement, until you've spoken with our attorney. We're here to help." },
      ],
    ],
  },
];

const teamworkFeatures = [
  { icon: Zap, title: "Seamless Handoffs", desc: "Aria passes context to Max when a lead doesn't convert. Max passes to Luna for after-hours follow-up." },
  { icon: Clock, title: "Time-Zone Aware", desc: "Agents automatically adjust their approach based on client time zone and local business hours." },
  { icon: Users, title: "Shared Context", desc: "Every agent has full access to conversation history — no one has to repeat themselves." },
  { icon: Settings, title: "Customizable Personality", desc: "Train each agent on your firm's voice, style, and specific qualification criteria." },
];

export default function AgentsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center gap-3 mb-8"
            >
              {agents.map((a) => (
                <div
                  key={a.name}
                  className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-lg"
                  style={{ backgroundColor: a.color }}
                >
                  {a.initials}
                </div>
              ))}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Meet Your AI{" "}
              <span className="bg-gradient-to-r from-blue-400 via-yellow-400 to-purple-400 bg-clip-text text-transparent">
                Intake Team
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-400 max-w-2xl mx-auto"
            >
              Three specialized AI agents working in harmony to ensure every lead gets a fast, professional, personalized response — no matter when they reach out.
            </motion.p>
          </div>
        </section>

        {/* Individual agent sections */}
        {agents.map((agent, i) => (
          <section key={agent.name} className="py-16 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10"
              >
                {/* Info */}
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white"
                      style={{ backgroundColor: agent.color }}
                    >
                      {agent.initials}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">{agent.name}</h2>
                      <p className="text-sm font-medium" style={{ color: agent.color }}>{agent.role}</p>
                    </div>
                  </div>
                  <p className="text-lg text-slate-300 mb-2 italic">&ldquo;{agent.tagline}&rdquo;</p>
                  <p className="text-slate-400 leading-relaxed mb-6">{agent.description}</p>

                  <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Capabilities</h4>
                  <ul className="space-y-2 mb-6">
                    {agent.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-sm text-slate-300">
                        <Zap className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: agent.color }} />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Conversations */}
                <div className={`space-y-4 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  {agent.conversations.map((convo, ci) => (
                    <div key={ci} className="glass rounded-2xl p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <MessageCircle className="w-4 h-4" style={{ color: agent.color }} />
                        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                          Sample Conversation {agent.conversations.length > 1 ? ci + 1 : ''}
                        </span>
                      </div>
                      <div className="space-y-3">
                        {convo.map((msg, mi) => (
                          <motion.div
                            key={mi}
                            initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: mi * 0.1 }}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[85%] text-sm px-4 py-2.5 rounded-2xl ${
                                msg.role === 'user'
                                  ? 'bg-blue-500/20 text-blue-200 rounded-br-md'
                                  : 'text-slate-300 rounded-bl-md'
                              }`}
                              style={msg.role === 'assistant' ? { backgroundColor: agent.color + '15' } : undefined}
                            >
                              {msg.text}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>
        ))}

        {/* How they work together */}
        <section className="py-20 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <SectionHeading
              badge="Teamwork"
              title="Better Together"
              subtitle="Our agents share context and coordinate seamlessly to provide a unified intake experience."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {teamworkFeatures.map((feat, i) => (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-xl p-5"
                >
                  <feat.icon className="w-8 h-8 text-blue-400 mb-3" />
                  <h3 className="font-semibold text-white mb-1">{feat.title}</h3>
                  <p className="text-sm text-slate-400">{feat.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Training */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 md:p-12"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Train Your AI Team</h2>
              <p className="text-slate-400 mb-6">
                Every firm is unique. Customize each agent&apos;s personality, tone, qualification criteria, and response templates to match your firm&apos;s voice and practice areas.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { title: "Personality", desc: "Set tone, formality level, and communication style" },
                  { title: "Qualification", desc: "Define practice-specific screening criteria" },
                  { title: "Templates", desc: "Create custom response templates for common scenarios" },
                ].map((item) => (
                  <div key={item.title} className="bg-white/5 rounded-xl p-4">
                    <h4 className="font-medium text-white text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-slate-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Meet your team in action</h2>
            <p className="text-slate-400 mb-8">Try the interactive demo and see how Aria, Max, and Luna work together.</p>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-all"
            >
              Try the Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
