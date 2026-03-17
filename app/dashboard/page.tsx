"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Camera,
  Check,
  CreditCard,
  LayoutDashboard,
  Mail,
  Phone,
  QrCode,
  Search,
  Settings,
  Share2,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

/* ── types ── */
interface Contact {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  event: string;
  avatar: string;
  color: string;
}

/* ── data ── */
const contacts: Contact[] = [
  { id: 1, name: "Alex Thompson", company: "TechCorp", email: "alex@techcorp.com", phone: "+1-555-0101", industry: "Technology", event: "TechConf 2024", avatar: "AT", color: "#8E24AA" },
  { id: 2, name: "Sarah Kim", company: "Venture Capital", email: "sarah@vcfund.com", phone: "+1-555-0102", industry: "Finance", event: "StartupSummit", avatar: "SK", color: "#D4AF37" },
  { id: 3, name: "Marcus Johnson", company: "GlobalSales", email: "marcus@globalsales.com", phone: "+1-555-0103", industry: "Sales", event: "SalesCon 2024", avatar: "MJ", color: "#FFB74D" },
  { id: 4, name: "Priya Patel", company: "EventPro", email: "priya@eventpro.com", phone: "+1-555-0104", industry: "Events", event: "NetworkPro", avatar: "PP", color: "#8E24AA" },
  { id: 5, name: "David Chen", company: "StartupXYZ", email: "david@startupxyz.com", phone: "+1-555-0105", industry: "Technology", event: "TechConf 2024", avatar: "DC", color: "#D4AF37" },
  { id: 6, name: "Emma Wilson", company: "DesignStudio", email: "emma@designstudio.com", phone: "+1-555-0106", industry: "Design", event: "DesignWeek", avatar: "EW", color: "#FFB74D" },
  { id: 7, name: "James Lee", company: "FinTech Co", email: "james@fintech.com", phone: "+1-555-0107", industry: "Finance", event: "FinTechSummit", avatar: "JL", color: "#8E24AA" },
  { id: 8, name: "Olivia Brown", company: "MediaGroup", email: "olivia@mediagroup.com", phone: "+1-555-0108", industry: "Media", event: "MediaConf", avatar: "OB", color: "#D4AF37" },
];

const tabs = ["All", "Founders", "Investors", "Partners", "Events"];

const stats = [
  { label: "Total Contacts", value: "247", change: null },
  { label: "This Month", value: "+23", change: "↑" },
  { label: "Events", value: "12", change: null },
  { label: "Pending", value: "5", change: null },
];

/* ── Scan Modal ── */
function ScanModal({ onClose }: { onClose: () => void }) {
  const [phase, setPhase] = useState<"upload" | "scanning" | "result">("upload");
  const extracted = [
    { label: "Name", value: "Jordan Parker" },
    { label: "Company", value: "InnovateTech Ltd." },
    { label: "Email", value: "jordan@innovatetech.com" },
    { label: "Phone", value: "+1-555-0200" },
    { label: "LinkedIn", value: "/in/jordan-parker" },
  ];

  const startScan = () => {
    setPhase("scanning");
    setTimeout(() => setPhase("result"), 2200);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
        className="bg-[#212121] border border-white/10 rounded-2xl p-8 w-full max-w-md relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors">
          <X size={20} />
        </button>
        <h2 className="text-xl font-bold mb-6 bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] bg-clip-text text-transparent">
          Scan Business Card
        </h2>

        {phase === "upload" && (
          <div className="space-y-6">
            <div
              onClick={startScan}
              className="border-2 border-dashed border-[#8E24AA]/40 rounded-xl p-12 flex flex-col items-center gap-4 cursor-pointer hover:border-[#8E24AA]/70 hover:bg-[#8E24AA]/5 transition-all">
              <div className="w-16 h-16 rounded-full bg-[#8E24AA]/20 flex items-center justify-center">
                <Camera size={32} className="text-[#8E24AA]" />
              </div>
              <div className="text-center">
                <p className="font-semibold mb-1">Upload or capture card</p>
                <p className="text-white/40 text-sm">Click to start scanning with AI</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={onClose}
                className="flex-1 py-3 rounded-lg border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-colors text-sm font-medium">
                Cancel
              </button>
              <button onClick={startScan}
                className="flex-1 py-3 rounded-lg bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] text-white text-sm font-semibold hover:opacity-90 transition-all">
                Start Scan
              </button>
            </div>
          </div>
        )}

        {phase === "scanning" && (
          <div className="flex flex-col items-center gap-6 py-8">
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              className="w-16 h-16 rounded-full border-t-2 border-r-2 border-[#D4AF37]" />
            <div className="text-center">
              <p className="font-semibold text-[#D4AF37] mb-2">Simulating AI scan...</p>
              <p className="text-white/40 text-sm">Extracting contact information</p>
            </div>
            <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
              <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 2 }}
                className="h-full bg-gradient-to-r from-[#8E24AA] to-[#D4AF37]" />
            </div>
          </div>
        )}

        {phase === "result" && (
          <div className="space-y-6">
            <div className="bg-[#1A1A1A] rounded-xl p-5 border border-white/10 space-y-3">
              {extracted.map(({ label, value }, i) => (
                <motion.div key={label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }} className="flex items-center justify-between">
                  <span className="text-white/40 text-sm">{label}</span>
                  <span className="text-white text-sm font-medium">{value}</span>
                </motion.div>
              ))}
            </div>
            <p className="text-center text-xs text-white/40 flex items-center justify-center gap-2">
              <Check size={12} className="text-[#8E24AA]" /> AI extracted {extracted.length} fields successfully
            </p>
            <div className="flex gap-3">
              <button onClick={onClose}
                className="flex-1 py-3 rounded-lg border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-colors text-sm font-medium">
                Cancel
              </button>
              <button onClick={onClose}
                className="flex-1 py-3 rounded-lg bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] text-white text-sm font-semibold hover:opacity-90 transition-all">
                Save Contact
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ── Digital Card Modal ── */
function DigitalCardModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
        className="bg-[#212121] border border-white/10 rounded-2xl p-8 w-full max-w-sm relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors">
          <X size={20} />
        </button>
        <h2 className="text-xl font-bold mb-6 bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] bg-clip-text text-transparent">
          My Digital Card
        </h2>
        {/* card preview */}
        <div className="p-[1px] rounded-xl bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] mb-6">
          <div className="bg-[#1A1A1A] rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] flex items-center justify-center font-bold">
                JD
              </div>
              <div>
                <p className="font-bold">John Doe</p>
                <p className="text-white/50 text-sm">Product Manager</p>
                <p className="text-white/40 text-xs">CardVault</p>
              </div>
            </div>
          </div>
        </div>
        {/* QR code placeholder */}
        <div className="flex flex-col items-center gap-4 mb-6">
          <div className="w-40 h-40 bg-white rounded-xl flex items-center justify-center">
            <QrCode size={100} className="text-[#1A1A1A]" />
          </div>
          <p className="text-white/40 text-xs">Scan to connect</p>
        </div>
        {/* share options */}
        <div className="space-y-2">
          <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3">Share via</p>
          {[
            { icon: Share2, label: "Copy link" },
            { icon: Mail, label: "Send via email" },
            { icon: QrCode, label: "Download QR code" },
          ].map(({ icon: Icon, label }) => (
            <button key={label}
              className="w-full flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm text-white/70 hover:text-white">
              <Icon size={16} className="text-[#8E24AA]" />
              {label}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Contact Card ── */
function ContactCard({ contact }: { contact: Contact }) {
  return (
    <motion.div whileHover={{ scale: 1.02, y: -2 }} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 hover:border-[#8E24AA]/30 transition-colors cursor-pointer">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
          style={{ background: contact.color }}>
          {contact.avatar}
        </div>
        <div className="min-w-0">
          <p className="font-semibold truncate">{contact.name}</p>
          <p className="text-white/50 text-sm truncate">{contact.company}</p>
        </div>
      </div>
      <div className="space-y-1.5 text-xs text-white/50">
        <p className="flex items-center gap-2 truncate">
          <Mail size={12} className="shrink-0 text-[#8E24AA]" />{contact.email}
        </p>
        <p className="flex items-center gap-2">
          <Phone size={12} className="shrink-0 text-[#8E24AA]" />{contact.phone}
        </p>
      </div>
      <div className="flex items-center justify-between mt-4">
        <span className="px-2 py-0.5 rounded bg-[#8E24AA]/20 text-[#D4AF37] text-xs">{contact.industry}</span>
        <span className="text-white/30 text-xs truncate ml-2">{contact.event}</span>
      </div>
    </motion.div>
  );
}

/* ── Sidebar ── */
function Sidebar({
  activeNav,
  setActiveNav,
  onScanClick,
  onDigitalCardClick,
}: {
  activeNav: string;
  setActiveNav: (v: string) => void;
  onScanClick: () => void;
  onDigitalCardClick: () => void;
}) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "contacts", label: "My Contacts", icon: Users },
    { id: "scan", label: "Scan Card", icon: Camera },
    { id: "digital", label: "Digital Card", icon: CreditCard },
    { id: "requests", label: "Requests", icon: Bell },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleNav = (id: string) => {
    if (id === "scan") { onScanClick(); return; }
    if (id === "digital") { onDigitalCardClick(); return; }
    setActiveNav(id);
  };

  return (
    <aside className="w-64 shrink-0 bg-[#212121] border-r border-white/10 flex flex-col min-h-screen">
      <div className="p-6 border-b border-white/10">
        <p className="text-xl font-bold bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] bg-clip-text text-transparent">
          CardVault
        </p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = activeNav === id;
          return (
            <button key={id} onClick={() => handleNav(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all text-left ${active
                ? "bg-white/10 border-l-2 border-[#8E24AA] text-white pl-[14px]"
                : "text-white/50 hover:text-white hover:bg-white/5"
                }`}>
              <Icon size={18} />
              {label}
              {id === "requests" && (
                <span className="ml-auto bg-[#8E24AA] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">5</span>
              )}
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] flex items-center justify-center text-xs font-bold">
            JD
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">John Doe</p>
            <p className="text-xs text-white/40 truncate">Free Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ── Dashboard Page ── */
export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showScan, setShowScan] = useState(false);
  const [showDigital, setShowDigital] = useState(false);

  const filtered = contacts.filter((c) => {
    const matchTab = activeTab === "All" || c.industry === activeTab ||
      (activeTab === "Investors" && c.company.toLowerCase().includes("venture")) ||
      (activeTab === "Founders" && c.industry === "Technology");
    const matchSearch = !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.industry.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="flex min-h-screen bg-[#1A1A1A] text-white">
      <Sidebar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        onScanClick={() => setShowScan(true)}
        onDigitalCardClick={() => setShowDigital(true)}
      />

      {/* main content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-auto">
        {/* header */}
        <header className="bg-[#212121]/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center gap-4 sticky top-0 z-10">
          <div className="flex-1">
            <h1 className="text-xl font-bold">My Contact Vault</h1>
          </div>
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <div className="flex-1 flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
              <Search size={15} className="text-white/30 shrink-0" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search contacts..."
                className="bg-transparent text-sm text-white placeholder-white/30 outline-none flex-1 min-w-0"
              />
            </div>
          </div>
          <button className="relative p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <Bell size={18} className="text-white/60" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#8E24AA] rounded-full" />
          </button>
        </header>

        <div className="p-6 space-y-6">
          {/* stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map(({ label, value, change }) => (
              <div key={label} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5">
                <p className="text-white/40 text-xs mb-1">{label}</p>
                <p className="text-2xl font-bold">
                  {change && <span className="text-[#8E24AA]">{change}</span>}
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* filter tabs */}
          <div className="flex items-center gap-2 flex-wrap">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab
                  ? "bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] text-white"
                  : "bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10"
                  }`}>
                {tab}
              </button>
            ))}
            <button onClick={() => setShowScan(true)}
              className="ml-auto flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#8E24AA] to-[#D4AF37] text-white text-sm font-semibold hover:opacity-90 transition-all">
              <Camera size={15} /> Scan Card
            </button>
          </div>

          {/* contacts grid */}
          {filtered.length > 0 ? (
            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <AnimatePresence>
                {filtered.map((contact) => (
                  <motion.div key={contact.id} layout initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
                    <ContactCard contact={contact} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-16 text-white/30">
              <Users size={40} className="mx-auto mb-4 opacity-50" />
              <p>No contacts found</p>
            </div>
          )}
        </div>
      </main>

      {/* modals */}
      <AnimatePresence>
        {showScan && <ScanModal onClose={() => setShowScan(false)} />}
        {showDigital && <DigitalCardModal onClose={() => setShowDigital(false)} />}
      </AnimatePresence>
    </div>
  );
}
