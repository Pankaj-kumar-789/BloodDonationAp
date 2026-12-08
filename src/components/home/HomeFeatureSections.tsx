"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import hdDonorPromoImg from "../../../public/assets/hd_donor_promo.jpg";
import urgentBloodImg from "../../../public/assets/urgent_blood.jpg";
import donorPromoImg from "../../../public/assets/donor_promo.jpg";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Activity,
  Building2,
  Hospital,
  Award,
  CalendarHeart,
  ArrowRight,
  Cpu,
  Radio,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Droplet,
  Clock,
  Users,
  HeartPulse,
  Zap,
} from "lucide-react";
import { RevealSection, StaggerGrid, StaggerCard } from "./MotionPrimitives";

const PARTNER_LOGOS = [
  { name: "AIIMS Care Network", tag: "Tertiary Care", color: "text-red-600" },
  { name: "Red Cross Society", tag: "National Relief", color: "text-rose-600" },
  { name: "Apollo Hospitals", tag: "Emergency Hub", color: "text-sky-600" },
  { name: "Fortis Healthcare", tag: "Trauma Center", color: "text-emerald-600" },
  { name: "Max Super Speciality", tag: "Transfusion Unit", color: "text-indigo-600" },
  { name: "State Blood Council", tag: "Verified Banks", color: "text-amber-600" },
];

const FEATURE_CARDS = [
  {
    title: "Instant Donor Matching",
    description:
      "Filter verified donors by blood group, donation type (whole blood, platelets, plasma), and city in seconds.",
    href: "/search",
    cta: "Find Donors",
    icon: Search,
    border: "border-red-100 hover:border-red-300 dark:border-red-900/40 dark:hover:border-red-700",
    bg: "bg-red-50/40 dark:bg-red-950/20",
    iconBg: "bg-red-100 dark:bg-red-900/50 text-[#C62121] dark:text-red-400",
    linkColor: "text-[#C62121] dark:text-red-400",
  },
  {
    title: "24/7 Emergency SOS",
    description:
      "Broadcast urgent hospital blood requirements instantly to compatible donors and nearby blood banks.",
    href: "/emergency",
    cta: "Request Now",
    icon: Activity,
    border: "border-emerald-100 hover:border-emerald-300 dark:border-emerald-900/40 dark:hover:border-emerald-700",
    bg: "bg-emerald-50/40 dark:bg-emerald-950/20",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400",
    linkColor: "text-emerald-700 dark:text-emerald-400",
  },
  {
    title: "Live Blood Inventory",
    description:
      "Check real-time unit availability across partner blood banks for every blood group before you travel.",
    href: "/search?tab=banks",
    cta: "Check Stock",
    icon: Building2,
    border: "border-violet-100 hover:border-violet-300 dark:border-violet-900/40 dark:hover:border-violet-700",
    bg: "bg-violet-50/40 dark:bg-violet-950/20",
    iconBg: "bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-400",
    linkColor: "text-violet-700 dark:text-violet-400",
  },
  {
    title: "Hospital Coordination",
    description:
      "Dedicated dashboards for hospitals to manage blood requests, track stock levels, and coordinate donors.",
    href: "/register",
    cta: "Hospital Portal",
    icon: Hospital,
    border: "border-amber-100 hover:border-amber-300 dark:border-amber-900/40 dark:hover:border-amber-700",
    bg: "bg-amber-50/40 dark:bg-amber-950/20",
    iconBg: "bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-400",
    linkColor: "text-amber-700 dark:text-amber-400",
  },
  {
    title: "Verified Certificates",
    description:
      "Every completed donation earns a verifiable digital appreciation certificate directly in your donor profile.",
    href: "/dashboard/certificates",
    cta: "View Certificates",
    icon: Award,
    border: "border-teal-100 hover:border-teal-300 dark:border-teal-900/40 dark:hover:border-teal-700",
    bg: "bg-teal-50/40 dark:bg-teal-950/20",
    iconBg: "bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-400",
    linkColor: "text-teal-700 dark:text-teal-400",
  },
  {
    title: "Community Blood Drives",
    description:
      "Discover upcoming blood donation camps organized by verified blood banks and community volunteers.",
    href: "/dashboard/donations",
    cta: "Explore Drives",
    icon: CalendarHeart,
    border: "border-sky-100 hover:border-sky-300 dark:border-sky-900/40 dark:hover:border-sky-700",
    bg: "bg-sky-50/40 dark:bg-sky-950/20",
    iconBg: "bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-400",
    linkColor: "text-sky-700 dark:text-sky-400",
  },
];

const SHOWCASE_TABS = [
  {
    id: "matching",
    title: "Smart Donor Matching",
    subtitle:
      "Precision filtering matches patients with available, verified donors by blood type and city in real time.",
    icon: Cpu,
    image: hdDonorPromoImg,
    badge: "AI Match Engine Active",
    overlayTitle: "3 Compatible O+ Donors Found",
    overlayDesc: "Verified profiles ready for immediate coordination",
  },
  {
    id: "inventory",
    title: "Real-Time Bank Inventory",
    subtitle:
      "Blood banks update whole blood, platelets, and plasma units live so families never waste golden hours.",
    icon: Radio,
    image: urgentBloodImg,
    badge: "Live Stock Sync",
    overlayTitle: "42 Units Available Nearby",
    overlayDesc: "Updated across verified hospital & bank networks",
  },
  {
    id: "security",
    title: "Verified & Safe Connect",
    subtitle:
      "Protected contact unlocking, encrypted in-app messaging, and transparent verification keep every user safe.",
    icon: ShieldCheck,
    image: donorPromoImg,
    badge: "Zero-Friction Chat",
    overlayTitle: "Encrypted Direct Channel",
    overlayDesc: "Coordinate hospital arrival safely with live chat",
  },
];

const SOLUTIONS = [
  {
    title: "Voluntary Donors",
    desc: "Register in 60 seconds, toggle availability, track donations, and download verified certificates.",
    href: "/register",
    icon: HeartPulse,
    style: "bg-red-50/70 border-red-100 dark:bg-red-950/20 dark:border-red-900/40",
    iconStyle: "bg-[#C62121] text-white",
    linkStyle: "text-[#C62121] dark:text-red-400",
  },
  {
    title: "Patients & Families",
    desc: "Search compatible donors nearby or post an emergency blood request in moments of crisis.",
    href: "/emergency",
    icon: Users,
    style: "bg-emerald-50/70 border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/40",
    iconStyle: "bg-emerald-600 text-white",
    linkStyle: "text-emerald-700 dark:text-emerald-400",
  },
  {
    title: "Hospitals",
    desc: "Coordinate critical patient requests, monitor local inventory, and connect with verified donors.",
    href: "/register",
    icon: Hospital,
    style: "bg-violet-50/70 border-violet-100 dark:bg-violet-950/20 dark:border-violet-900/40",
    iconStyle: "bg-violet-600 text-white",
    linkStyle: "text-violet-700 dark:text-violet-400",
  },
  {
    title: "Blood Banks",
    desc: "Manage blood unit stock, schedule donation drives, and respond to emergency shortages rapidly.",
    href: "/register",
    icon: Building2,
    style: "bg-amber-50/70 border-amber-100 dark:bg-amber-950/20 dark:border-amber-900/40",
    iconStyle: "bg-amber-600 text-white",
    linkStyle: "text-amber-700 dark:text-amber-400",
  },
];

export default function HomeFeatureSections() {
  const [activeTab, setActiveTab] = useState(SHOWCASE_TABS[0].id);
  const currentTab =
    SHOWCASE_TABS.find((t) => t.id === activeTab) || SHOWCASE_TABS[0];

  return (
    <>
      {/* 1. Partner Hospitals Marquee */}
      <section className="py-10 bg-slate-50/60 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Connected Healthcare &amp; Blood Network Ecosystem
          </p>
        </div>
        <div className="relative flex overflow-hidden">
          <div className="animate-marquee flex items-center gap-6 py-2">
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm shrink-0 hover:border-red-200 dark:hover:border-red-900/50 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                  <Building2 className={`w-4 h-4 ${partner.color}`} />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100 whitespace-nowrap">
                    {partner.name}
                  </p>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                    {partner.tag}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. "We Offer More Than Just Blood Search" (6-Card Grid) */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-3">
              We Offer More Than{" "}
              <span className="text-[#C62121] dark:text-red-500">
                Just Blood Search
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">
              A complete digital bridge connecting donors, patients, hospitals,
              and blood banks with speed and transparency.
            </p>
          </RevealSection>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <StaggerCard key={card.title}>
                  <Link
                    href={card.href}
                    className={`group block h-full rounded-2xl border ${card.border} ${card.bg} p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                      {card.description}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider ${card.linkColor}`}
                    >
                      {card.cta}
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Dark Midnight Interactive Showcase ("Built Different. Built to Save Lives.") */}
      <section className="relative py-20 lg:py-24 bg-[#060B1E] text-white overflow-hidden">
        {/* Radial Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <RevealSection className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-rose-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Why Choose RaktaSetu
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Built Different.{" "}
              <span className="text-rose-400">Built to Save Lives.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-medium">
              Engineered for emergency speed with real-time availability,
              verified donor profiles, and direct hospital coordination.
            </p>
          </RevealSection>

          {/* Interactive Split Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
            {/* Left Interactive Tabs */}
            <div className="lg:col-span-6 space-y-4">
              {SHOWCASE_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative w-full text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "border-red-500/60 bg-white/10 shadow-lg shadow-red-950/40"
                        : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeFeatureTabGlow"
                        className="absolute inset-0 rounded-2xl border-2 border-red-500/60 pointer-events-none"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}
                    <div className="flex items-start gap-4 relative z-10">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? "bg-gradient-to-br from-[#C62121] to-rose-600 text-white"
                            : "bg-white/10 text-slate-300"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-white mb-1">
                          {tab.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {tab.subtitle}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}

              <div className="pt-2">
                <Link
                  href="/search"
                  className="inline-flex items-center gap-2 text-sm font-bold text-rose-400 hover:text-rose-300 transition-colors"
                >
                  Explore Live Donor Directory
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Animated Preview Card */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-slate-900/90 shadow-2xl aspect-[16/11]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentTab.image}
                      alt={currentTab.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060B1E] via-[#060B1E]/40 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#060B1E]/85 backdrop-blur-md border border-white/15 text-xs font-bold text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {currentTab.badge}
                </div>

                {/* Bottom Animated Overlay Card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentTab.id}-overlay`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-4 left-4 right-4 z-20 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C62121] to-rose-600 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-white">
                          {currentTab.overlayTitle}
                        </p>
                        <p className="text-xs text-slate-200">
                          {currentTab.overlayDesc}
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/search"
                      className="shrink-0 bg-white text-slate-900 hover:bg-rose-50 text-xs font-extrabold px-3.5 py-2 rounded-xl transition-colors"
                    >
                      Open
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Bottom 6 Glowing Mini-Metric Tiles (Matching Reference) */}
          <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {[
              { label: "Blood Groups", value: "8 Types", icon: Droplet, bg: "bg-red-600/20 border-red-500/30 text-red-300" },
              { label: "SOS Dispatch", value: "Instant", icon: Zap, bg: "bg-indigo-600/20 border-indigo-500/30 text-indigo-300" },
              { label: "Availability", value: "24/7 Live", icon: Clock, bg: "bg-teal-600/20 border-teal-500/30 text-teal-300" },
              { label: "Verification", value: "100% Safe", icon: ShieldCheck, bg: "bg-emerald-600/20 border-emerald-500/30 text-emerald-300" },
              { label: "Direct Chat", value: "Encrypted", icon: Activity, bg: "bg-sky-600/20 border-sky-500/30 text-sky-300" },
              { label: "Middlemen", value: "Zero Fee", icon: HeartPulse, bg: "bg-violet-600/20 border-violet-500/30 text-violet-300" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerCard key={item.label}>
                  <div
                    className={`rounded-xl border ${item.bg} p-3.5 flex items-center gap-3 backdrop-blur-sm hover:scale-[1.03] transition-transform`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <div>
                      <p className="text-sm font-black text-white leading-tight">
                        {item.value}
                      </p>
                      <p className="text-[11px] text-slate-300">{item.label}</p>
                    </div>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. "Comprehensive Lifesaving Solutions" (4-Card Row) */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-3">
              Comprehensive{" "}
              <span className="text-[#C62121] dark:text-red-500">
                Lifesaving Solutions
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">
              Tailored workflows for every member of the blood donation
              ecosystem.
            </p>
          </RevealSection>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SOLUTIONS.map((sol) => {
              const Icon = sol.icon;
              return (
                <StaggerCard key={sol.title}>
                  <Link
                    href={sol.href}
                    className={`group flex flex-col h-full rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${sol.style}`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl ${sol.iconStyle} flex items-center justify-center mb-4 shadow-sm transition-transform group-hover:scale-110`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
                      {sol.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5 flex-1">
                      {sol.desc}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-extrabold ${sol.linkStyle}`}
                    >
                      Get Started
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
