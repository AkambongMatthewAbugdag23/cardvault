"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  CreditCard, Scan, Search, Cloud, Users, QrCode,
  AlertCircle, Clock, Share2, Brain, Star,
  ChevronRight, Check, TrendingUp, Globe, Zap,
  ArrowRight, Camera
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

/* ── helpers ── */
const GradientText = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span className={`bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] bg-clip-text text-transparent ${className}`}>
    {children}
  </span>
);

const PrimaryButton = ({ children, href, onClick, className = "" }: {
  children: React.ReactNode; href?: string; onClick?: () => void; className?: string;
}) => {
  const cls = `bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] text-white px-6 py-3 rounded-lg hover:opacity-90 transition-all font-semibold inline-flex items-center gap-2 ${className}`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button onClick={onClick} className={cls}>{children}</button>;
};

const GlassCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-xl ${className}`}>
    {children}
  </div>
);

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

/* ── Navigation ── */
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="bg-white/5 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="text-2xl font-bold">
          <GradientText>CardVault</GradientText>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm text-white/70">
          {["Features", "How It Works", "Pricing"].map((link) => (
            <a key={link} href={`#${link.toLowerCase().replace(/ /g, "-")}`}
              className="hover:text-white transition-colors">{link}</a>
          ))}
          <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
        </div>
        <div className="hidden md:block">
          <PrimaryButton href="/dashboard">Start Free</PrimaryButton>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white/70 hover:text-white">
          <div className="space-y-1.5">
            <span className="block w-6 h-0.5 bg-current" />
            <span className="block w-6 h-0.5 bg-current" />
            <span className="block w-6 h-0.5 bg-current" />
          </div>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
            className="md:hidden overflow-hidden bg-[#212121] border-t border-white/10 px-4 pb-4 flex flex-col gap-4 text-sm">
            {["Features", "How It Works", "Pricing"].map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                onClick={() => setOpen(false)} className="text-white/70 hover:text-white pt-2">{link}</a>
            ))}
            <Link href="/dashboard" onClick={() => setOpen(false)} className="text-white/70 hover:text-white">Dashboard</Link>
            <PrimaryButton href="/dashboard">Start Free</PrimaryButton>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/* ── Hero ── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-24">
      {/* animated gradient bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#8E24AA]/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#D4AF37]/20 blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#8E24AA]/10 blur-3xl" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#8E24AA]/50 text-[#D4AF37] text-sm font-medium mb-6 bg-[#8E24AA]/10">
            ✨ AI-Powered Contact Management
          </span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          Never Lose a<br /><GradientText>Business Card</GradientText><br />Again.
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl text-white/60 max-w-2xl mx-auto mb-10">
          The intelligent contact vault for conferences, founders, and professionals.
          Scan, organize, and connect — powered by AI.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <PrimaryButton href="/dashboard" className="text-base px-8 py-4">
            Start Free <ChevronRight size={18} />
          </PrimaryButton>
          <PrimaryButton href="/dashboard" className="text-base px-8 py-4">
            <Camera size={18} /> Scan Your First Card
          </PrimaryButton>
          <button className="text-white/60 hover:text-white border border-white/20 px-8 py-4 rounded-lg transition-colors text-base font-semibold">
            Request Demo
          </button>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 flex items-center justify-center gap-8 text-white/40 text-sm">
          <span className="flex items-center gap-2"><Check size={14} className="text-[#8E24AA]" /> No credit card</span>
          <span className="flex items-center gap-2"><Check size={14} className="text-[#8E24AA]" /> Free forever plan</span>
          <span className="flex items-center gap-2"><Check size={14} className="text-[#8E24AA]" /> Setup in 2 minutes</span>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Problem ── */
function Problem() {
  const problems = [
    { icon: AlertCircle, title: "Lost Business Cards", desc: "Cards pile up and disappear — that valuable contact from last week&apos;s conference? Gone." },
    { icon: Clock, title: "Manual Data Entry", desc: "Hours wasted typing contact info into spreadsheets that never stay organized." },
    { icon: Share2, title: "Uncontrolled Sharing", desc: "No idea who has your contact details or how they are being used after networking." },
    { icon: Brain, title: "Lost Context", desc: "Forget who you met and where — names and faces blur after a busy conference week." },
  ];
  return (
    <section className="py-24 px-4" id="features">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The Problem With <GradientText>Traditional Networking</GradientText>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            The current state of business card management is broken.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03, y: -4 }} className="cursor-default">
              <GlassCard className="p-6 h-full hover:border-[#8E24AA]/40 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-[#8E24AA]/20 flex items-center justify-center mb-4">
                  <Icon className="text-[#8E24AA]" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {title === "Lost Business Cards" && "Cards pile up and disappear — that valuable contact from last week's conference? Gone."}
                  {title === "Manual Data Entry" && "Hours wasted typing contact info into spreadsheets that never stay organized."}
                  {title === "Uncontrolled Sharing" && "No idea who has your contact details or how they're being used after networking."}
                  {title === "Lost Context" && "Forget who you met and where — names and faces blur after a busy conference week."}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Solution ── */
function Solution() {
  const features = [
    { icon: Scan, title: "AI Card Scanner", desc: "Point your camera at any business card. Our AI extracts name, email, phone, company, and LinkedIn instantly." },
    { icon: Users, title: "Secure Contact Approval", desc: "You control who can connect with you. Approve or decline networking requests with one tap." },
    { icon: Search, title: "Smart Contact Search", desc: "Find anyone in your vault in seconds using natural language AI-powered search." },
    { icon: Cloud, title: "Cloud Card Vault", desc: "All your cards backed up securely in the cloud. Access from any device, never lose a contact." },
    { icon: Zap, title: "Event Networking Mode", desc: "Optimized for conferences. Quickly scan and categorize contacts by event." },
    { icon: QrCode, title: "Digital Business Cards", desc: "Share your digital card with a QR code. Update your info once, everyone sees the latest." },
  ];
  return (
    <section className="py-24 px-4 bg-[#212121]/50" id="how-it-works">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <GradientText>CardVault</GradientText> Solves This
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Six powerful features that transform how you manage professional connections.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}>
              {/* gradient border effect */}
              <div className="p-[1px] rounded-xl bg-gradient-to-r from-[#8E24AA] to-[#D4AF37]">
                <div className="bg-[#212121] rounded-xl p-6 h-full">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] flex items-center justify-center mb-4">
                    <Icon className="text-white" size={22} />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Product Demo ── */
function ProductDemo() {
  const [step, setStep] = useState(0);
  const steps = [
    { label: "Scan Card", icon: Camera, color: "#8E24AA" },
    { label: "AI Processing", icon: Brain, color: "#D4AF37" },
    { label: "Card Stored", icon: Cloud, color: "#FFB74D" },
  ];
  const extracted = ["Name: Alex Thompson", "Company: TechCorp Inc.", "Email: alex@techcorp.com", "Phone: +1-555-0101", "LinkedIn: /in/alex-t"];
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">See It <GradientText>In Action</GradientText></h2>
          <p className="text-white/50 text-lg">From physical card to organized contact in seconds.</p>
        </motion.div>
        <GlassCard className="p-8">
          {/* step indicators */}
          <div className="flex items-center justify-center gap-4 mb-10">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex items-center gap-4">
                  <button onClick={() => setStep(i)}
                    className={`flex flex-col items-center gap-2 transition-all ${step === i ? "opacity-100" : "opacity-40 hover:opacity-70"}`}>
                    <div className="w-14 h-14 rounded-full flex items-center justify-center border-2"
                      style={{ borderColor: s.color, background: step === i ? s.color + "33" : "transparent" }}>
                      <Icon size={24} style={{ color: s.color }} />
                    </div>
                    <span className="text-xs font-medium text-white/70">{s.label}</span>
                  </button>
                  {i < steps.length - 1 && <ArrowRight size={20} className="text-white/20 mt-[-12px]" />}
                </div>
              );
            })}
          </div>
          {/* step content */}
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }} className="text-center">
              {step === 0 && (
                <div>
                  <div className="w-48 h-32 mx-auto border-2 border-dashed border-[#8E24AA]/50 rounded-xl flex items-center justify-center mb-4 bg-[#8E24AA]/5">
                    <Camera size={40} className="text-[#8E24AA]/70" />
                  </div>
                  <p className="text-white/60 text-sm">Point your camera at a business card</p>
                </div>
              )}
              {step === 1 && (
                <div>
                  <div className="flex flex-col items-center gap-3 mb-4">
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                      className="w-12 h-12 rounded-full border-t-2 border-[#D4AF37]" />
                    <p className="text-[#D4AF37] font-medium">Simulating AI scan...</p>
                  </div>
                  <p className="text-white/50 text-sm">Extracting contact information with AI</p>
                </div>
              )}
              {step === 2 && (
                <div className="max-w-xs mx-auto">
                  <div className="bg-[#1A1A1A] rounded-xl p-5 border border-white/10 text-left space-y-2">
                    {extracted.map((line) => (
                      <motion.div key={line} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-sm">
                        <Check size={14} className="text-[#8E24AA] shrink-0" />
                        <span className="text-white/80">{line}</span>
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-white/50 text-sm mt-4 flex items-center justify-center gap-2">
                    <Cloud size={14} className="text-[#FFB74D]" /> Saved to your vault
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-3 mt-8">
            {steps.map((_, i) => (
              <button key={i} onClick={() => setStep(i)}
                className="w-2 h-2 rounded-full transition-all"
                style={{ background: step === i ? "#8E24AA" : "#ffffff33" }} />
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

/* ── How It Works ── */
function HowItWorks() {
  const steps = [
    { n: "01", title: "Create Your Account", desc: "Sign up in seconds — no credit card required. Start your free plan instantly." },
    { n: "02", title: "Scan or Share Cards", desc: "Scan physical business cards or share your digital card via QR code." },
    { n: "03", title: "AI Organizes Contacts", desc: "Our AI extracts and categorizes all contact data automatically." },
    { n: "04", title: "Approve Requests", desc: "Review and approve incoming networking requests with full control." },
    { n: "05", title: "Search Instantly", desc: "Find any contact in your professional network instantly with AI search." },
  ];
  return (
    <section className="py-24 px-4 bg-[#212121]/30" id="how-it-works">
      <div className="max-w-4xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How It <GradientText>Works</GradientText></h2>
          <p className="text-white/50 text-lg">Get started in minutes, not hours.</p>
        </motion.div>
        <div className="space-y-4">
          {steps.map(({ n, title, desc }, i) => (
            <motion.div key={n} variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <GlassCard className="p-6 flex items-start gap-6 hover:border-[#8E24AA]/30 transition-colors">
                <span className="text-3xl font-extrabold bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] bg-clip-text text-transparent shrink-0">{n}</span>
                <div>
                  <h3 className="font-bold text-lg mb-1">{title}</h3>
                  <p className="text-white/50 text-sm">{desc}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Mock Dashboard ── */
function MockDashboard() {
  const contacts = [
    { name: "Alex Thompson", company: "TechCorp", industry: "Technology", event: "TechConf 2024", notes: "CTO, interested in AI" },
    { name: "Sarah Kim", company: "Venture Capital", industry: "Finance", event: "StartupSummit", notes: "Series A investor" },
    { name: "Marcus Johnson", company: "GlobalSales", industry: "Sales", event: "SalesCon 2024", notes: "Partnership opp." },
    { name: "Priya Patel", company: "EventPro", industry: "Events", event: "NetworkPro", notes: "Event organizer" },
  ];
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Your Professional Network, <GradientText>Organized</GradientText>
          </h2>
          <p className="text-white/50 text-lg">A powerful contact database right at your fingertips.</p>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <GlassCard className="p-6 overflow-x-auto">
            {/* search bar */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-2">
                <Search size={16} className="text-white/30" />
                <span className="text-white/30 text-sm">Search contacts with AI...</span>
              </div>
              <span className="px-3 py-1.5 rounded-md bg-[#8E24AA]/20 text-[#D4AF37] text-xs font-semibold border border-[#8E24AA]/30">
                AI Search
              </span>
            </div>
            {/* table */}
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-white/40 text-left">
                  {["Name", "Company", "Industry", "Event", "Notes"].map((h) => (
                    <th key={h} className="pb-3 pr-4 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {contacts.map((c, i) => (
                  <motion.tr key={c.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3 pr-4 font-medium">{c.name}</td>
                    <td className="py-3 pr-4 text-white/60">{c.company}</td>
                    <td className="py-3 pr-4">
                      <span className="px-2 py-0.5 rounded bg-[#8E24AA]/20 text-[#D4AF37] text-xs">{c.industry}</span>
                    </td>
                    <td className="py-3 pr-4 text-white/60 text-xs">{c.event}</td>
                    <td className="py-3 text-white/40 text-xs">{c.notes}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Event Networking ── */
function EventNetworking() {
  const steps = [
    { icon: Zap, label: "Activate Event Mode", desc: "One tap to switch into conference mode" },
    { icon: Camera, label: "Speed Scan", desc: "Scan dozens of cards in minutes" },
    { icon: Brain, label: "Auto-Tag by Event", desc: "All contacts auto-tagged to the event" },
    { icon: Users, label: "Follow Up", desc: "AI suggests follow-up messages" },
  ];
  return (
    <section className="py-24 px-4 bg-[#212121]/40">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built for <GradientText>Conference Networking</GradientText>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Optimized for high-velocity networking at events, summits, and conferences.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ icon: Icon, label, desc }, i) => (
            <motion.div key={label} variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <GlassCard className="p-6 text-center hover:border-[#D4AF37]/30 transition-colors">
                <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] flex items-center justify-center mb-4">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="font-bold mb-2">{label}</h3>
                <p className="text-white/50 text-sm">{desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Pricing ── */
function Pricing() {
  const plans = [
    {
      name: "Free", price: "$0", period: "/mo", popular: false, color: "border-white/10",
      features: ["Store up to 100 cards", "Basic AI scanning", "1 digital card", "Mobile app access"],
    },
    {
      name: "Professional", price: "$29", period: "/mo", popular: true, color: "border-[#8E24AA]",
      features: ["Unlimited cards", "Advanced AI search", "Contact insights & analytics", "Priority support", "5 digital cards", "Event networking mode"],
    },
    {
      name: "Enterprise", price: "$99", period: "/mo", popular: false, color: "border-white/10",
      features: ["Team networking database", "CRM integration", "Custom branding", "Dedicated support", "SSO / SAML", "API access"],
    },
  ];
  return (
    <section className="py-24 px-4" id="pricing">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Simple, <GradientText>Transparent Pricing</GradientText></h2>
          <p className="text-white/50 text-lg">Start free. Scale as you grow.</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map(({ name, price, period, popular, color, features }, i) => (
            <motion.div key={name} variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className={`relative bg-white/5 backdrop-blur-md border rounded-xl p-8 ${color} ${popular ? "scale-105" : ""}`}>
              {popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] text-white text-xs font-bold px-4 py-1 rounded-full">
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-xl font-bold mb-2">{name}</h3>
              <div className="flex items-end gap-1 mb-6">
                <span className="text-4xl font-extrabold">{price}</span>
                <span className="text-white/50 mb-1">{period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                    <Check size={14} className="text-[#8E24AA] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <PrimaryButton href="/dashboard" className={`w-full justify-center ${!popular ? "opacity-80" : ""}`}>
                Get Started
              </PrimaryButton>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials ── */
function Testimonials() {
  const testimonials = [
    {
      quote: "CardVault completely changed how I network at conferences. I used to come home with 50 cards and lose half of them. Now everything is organized automatically.",
      name: "Sarah Chen", role: "Founder", company: "TechVentures", avatar: "SC",
    },
    {
      quote: "The AI search is incredible. I can describe someone I met months ago and CardVault finds them instantly. It's like having a photographic memory for networking.",
      name: "Marcus Rodriguez", role: "Sales Director", company: "GlobalConnect", avatar: "MR",
    },
    {
      quote: "As an event organizer, I recommend CardVault to all attendees. The event networking mode is a game-changer for making meaningful connections at our summits.",
      name: "Priya Patel", role: "Event Organizer", company: "NetworkPro", avatar: "PP",
    },
  ];
  return (
    <section className="py-24 px-4 bg-[#212121]/30">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Loved by <GradientText>Professionals</GradientText></h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(({ quote, name, role, company, avatar }, i) => (
            <motion.div key={name} variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <GlassCard className="p-6 h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className="text-[#D4AF37] fill-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed flex-1 mb-6">&ldquo;{quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] flex items-center justify-center text-xs font-bold">
                    {avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{name}</p>
                    <p className="text-white/40 text-xs">{role} @ {company}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Investors ── */
function Investors() {
  const stats = [
    { value: "$15B", label: "Networking software market", icon: TrendingUp },
    { value: "500M+", label: "Business cards exchanged yearly", icon: CreditCard },
    { value: "88%", label: "Cards thrown away within a week", icon: Globe },
  ];
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">A <GradientText>Massive Market</GradientText> Opportunity</h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            The professional networking market is ripe for disruption. CardVault is positioned to lead.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map(({ value, label, icon: Icon }, i) => (
            <motion.div key={label} variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <GlassCard className="p-8 text-center hover:border-[#D4AF37]/30 transition-colors">
                <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] flex items-center justify-center mb-4">
                  <Icon size={26} className="text-white" />
                </div>
                <p className="text-4xl font-extrabold mb-2">
                  <GradientText>{value}</GradientText>
                </p>
                <p className="text-white/50 text-sm">{label}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA ── */
function CTA() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-72 h-72 rounded-full bg-[#8E24AA]/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-72 h-72 rounded-full bg-[#D4AF37]/20 blur-3xl" />
      </div>
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Build Your Global Network<br />with <GradientText>CardVault</GradientText>
        </h2>
        <p className="text-white/50 text-lg mb-10">
          Join thousands of professionals who never lose a contact again.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <PrimaryButton href="/dashboard" className="text-base px-8 py-4">
            Start Free <ChevronRight size={18} />
          </PrimaryButton>
          <button className="text-white/60 hover:text-white border border-white/20 px-8 py-4 rounded-lg transition-colors text-base font-semibold">
            Request Investor Deck
          </button>
        </div>
      </motion.div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  return (
    <footer className="border-t border-white/10 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <p className="text-2xl font-bold mb-3"><GradientText>CardVault</GradientText></p>
            <p className="text-white/40 text-sm leading-relaxed">
              The intelligent contact vault for professionals. Never lose a business card again.
            </p>
          </div>
          <div>
            <p className="font-semibold mb-4 text-white/80">Product</p>
            <ul className="space-y-2 text-sm text-white/40">
              {["Features", "Pricing", "Security"].map((l) => (
                <li key={l}><a href="#" className="hover:text-white/70 transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold mb-4 text-white/80">Company</p>
            <ul className="space-y-2 text-sm text-white/40">
              {["Blog", "Investors", "Contact"].map((l) => (
                <li key={l}><a href="#" className="hover:text-white/70 transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-white/30 text-sm">
          © {new Date().getFullYear()} CardVault. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

/* ── Page ── */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#1A1A1A] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <ProductDemo />
      <HowItWorks />
      <MockDashboard />
      <EventNetworking />
      <Pricing />
      <Testimonials />
      <Investors />
      <CTA />
      <Footer />
    </div>
  );
}
