"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import heroImg from "../../../public/assets/new_hero_illustration.jpg";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Droplet,
  Heart,
  ShieldCheck,
  Users,
  Search,
  MapPin,
  ArrowRight,
  Phone,
  Mail,
  Activity,
  Clock,
  CheckCircle2,
  Building2,
  Sparkles,
} from "lucide-react";
import {
  AnimatedCounter,
  FloatingCard,
  StaggerGrid,
  StaggerCard,
} from "./MotionPrimitives";

export interface HomeStats {
  donorCount: number;
  livesSaved: number;
  bloodBankCount: number;
  totalRequests: number;
}

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const QUICK_GROUPS = ["O+", "A+", "B+", "AB+", "O-"];

export default function HomeHero({ stats }: { stats: HomeStats }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [bloodGroup, setBloodGroup] = useState("All");
  const [searchMode, setSearchMode] = useState<"donors" | "banks">("donors");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("tab", searchMode);
    if (bloodGroup !== "All") params.set("bloodGroup", bloodGroup);
    if (query.trim()) params.set("q", query.trim());
    router.push(`/search?${params.toString()}`);
  };

  const statItems = [
    {
      label: "Active Donors",
      value: stats.donorCount,
      suffix: "+",
      icon: Users,
      bg: "bg-red-50 dark:bg-red-950/50",
      ring: "ring-red-100 dark:ring-red-900/40",
      color: "text-[#C62121] dark:text-red-400",
    },
    {
      label: "Lives Saved",
      value: stats.livesSaved,
      suffix: "+",
      icon: Heart,
      bg: "bg-emerald-50 dark:bg-emerald-950/50",
      ring: "ring-emerald-100 dark:ring-emerald-900/40",
      color: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Blood Banks",
      value: stats.bloodBankCount,
      suffix: "+",
      icon: Building2,
      bg: "bg-violet-50 dark:bg-violet-950/50",
      ring: "ring-violet-100 dark:ring-violet-900/40",
      color: "text-violet-600 dark:text-violet-400",
    },
    {
      label: "Blood Requests",
      value: stats.totalRequests,
      suffix: "+",
      icon: Droplet,
      bg: "bg-amber-50 dark:bg-amber-950/50",
      ring: "ring-amber-100 dark:ring-amber-900/40",
      color: "text-amber-600 dark:text-amber-400",
    },
    {
      label: "Emergency Response",
      value: 24,
      suffix: "/7",
      icon: Clock,
      bg: "bg-sky-50 dark:bg-sky-950/50",
      ring: "ring-sky-100 dark:ring-sky-900/40",
      color: "text-sky-600 dark:text-sky-400",
    },
  ];

  return (
    <div className="relative">
      {/* Top Emergency Utility Bar */}
      <div className="bg-[#060B1E] text-slate-300 text-xs py-2.5 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <span className="inline-flex items-center gap-2 text-white font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
              24/7 Emergency Blood Dispatch Network
            </span>
            <a
              href="tel:+919876953067"
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-red-400" />
              +91 98769 53067
            </a>
            <a
              href="mailto:pankajsadyal0@gmail.com"
              className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-red-400" />
              pankajsadyal0@gmail.com
            </a>
          </div>
          <Link
            href="/emergency"
            className="inline-flex items-center gap-1.5 text-red-300 hover:text-white font-semibold transition-colors"
          >
            <Activity className="w-3.5 h-3.5 text-red-400" />
            Urgent Request Board
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Main Split Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-rose-50/40 to-red-50/80 dark:from-slate-950 dark:via-slate-900 dark:to-red-950/20 pt-10 pb-24 lg:pt-16 lg:pb-28">
        {/* Ambient Animated Orbs */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-red-200/40 dark:bg-red-900/20 blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="absolute top-12 right-0 w-[28rem] h-[28rem] rounded-full bg-rose-200/40 dark:bg-indigo-900/20 blur-3xl pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-5 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                India&apos;s Real-Time Blood Network
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-slate-900 dark:text-white leading-[1.08] tracking-tight mb-5">
                Get Verified. Give Blood. <br className="hidden sm:block" />
                Save a{" "}
                <span className="bg-gradient-to-r from-[#C62121] to-rose-500 bg-clip-text text-transparent">
                  Life Today
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-7 font-medium">
                Connecting voluntary blood donors, hospitals, and verified blood
                banks in seconds. Every drop counts when every second matters.
              </p>

              {/* Compact 4-Pillar Trust Bar (Matching Reference Hero Pill Strip) */}
              <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 rounded-2xl p-3.5 shadow-sm mb-8 max-w-xl mx-auto lg:mx-0">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-950/60 text-[#C62121] flex items-center justify-center shrink-0">
                      <Droplet className="w-4 h-4 fill-current" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                        Save Lives
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">
                        Every drop counts
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                        100% Safe
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">
                        Verified donors
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-950/60 text-violet-600 flex items-center justify-center shrink-0">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                        Live SOS
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">
                        Instant alerts
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center shrink-0">
                      <Heart className="w-4 h-4 fill-current" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                        Zero Delay
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">
                        Direct connect
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dual Primary CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link
                  href="/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C62121] hover:bg-red-700 text-white font-bold px-7 py-3.5 rounded-xl shadow-[0_10px_25px_rgba(198,33,33,0.3)] hover:shadow-[0_14px_30px_rgba(198,33,33,0.4)] transition-all hover:-translate-y-0.5"
                >
                  <Droplet className="w-4 h-4 fill-current" />
                  Donate Blood
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/emergency"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-emerald-600/20 transition-all hover:-translate-y-0.5"
                >
                  <Heart className="w-4 h-4" />
                  Request Blood
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Hero Visual + Floating Trust Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative flex items-center justify-center"
            >
              <div className="relative w-full max-w-[540px]">
                {/* Main Hero Card Frame */}
                <div className="relative aspect-[4/3] sm:aspect-[16/12] w-full rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_25px_60px_rgba(15,23,42,0.12)]">
                  <Image
                    src={heroImg}
                    alt="RaktaSetu Blood Donation Community"
                    fill
                    className="object-cover object-center"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating Card Top-Left */}
                <FloatingCard
                  yRange={8}
                  duration={4.2}
                  className="hidden sm:flex absolute -top-4 -left-4 z-20 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl px-4 py-3 shadow-xl items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/60 text-[#C62121] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900 dark:text-white leading-tight">
                      O+ Match Ready
                    </p>
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      Verified Donors Nearby
                    </p>
                  </div>
                </FloatingCard>

                {/* Dark Navy Right Milestone Badge (Matching 18+ Years card in reference) */}
                <FloatingCard
                  yRange={10}
                  duration={5.2}
                  delay={0.6}
                  className="hidden md:flex flex-col items-center text-center absolute top-1/2 -translate-y-1/2 -right-6 z-20 w-40 bg-[#0B132B] text-white border border-white/15 rounded-2xl p-4 shadow-2xl"
                >
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center mb-2 shadow-lg shadow-red-600/30">
                    <ShieldCheck className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-2xl font-black tracking-tight leading-none">
                    24/7
                  </p>
                  <p className="text-[11px] font-bold text-rose-300 uppercase tracking-wider mt-1">
                    Verified Care
                  </p>
                  <div className="w-10 h-px bg-white/15 my-2.5" />
                  <p className="text-[10px] text-slate-300 leading-snug">
                    Instant donor &amp; bank coordination across cities
                  </p>
                </FloatingCard>

                {/* Floating Card Bottom-Left */}
                <FloatingCard
                  yRange={7}
                  duration={4.8}
                  delay={0.3}
                  className="hidden sm:flex absolute -bottom-4 left-6 z-20 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl px-4 py-2.5 shadow-xl items-center gap-2.5"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    Live Inventory Synced
                  </span>
                </FloatingCard>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overlapping Dark Floating Search Bar */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-14 relative z-30">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="bg-[#0B132B] dark:bg-slate-900 rounded-2xl p-5 sm:p-6 shadow-[0_25px_60px_rgba(6,11,30,0.35)] border border-white/10"
        >
          <p className="text-center text-white font-bold text-sm sm:text-base mb-4">
            Find Your Blood Match Instantly
          </p>

          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 md:grid-cols-12 gap-3"
          >
            <div className="md:col-span-5 relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter city, hospital, or donor name..."
                className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm font-medium rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-red-500 transition"
              />
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Blood Group"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-semibold rounded-xl px-3.5 py-3 outline-none focus:ring-2 focus:ring-red-500 transition cursor-pointer"
              >
                <option value="All">All Groups</option>
                {BLOOD_GROUPS.map((bg) => (
                  <option key={bg} value={bg}>
                    {bg}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Search Mode"
                value={searchMode}
                onChange={(e) =>
                  setSearchMode(e.target.value as "donors" | "banks")
                }
                className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-semibold rounded-xl px-3.5 py-3 outline-none focus:ring-2 focus:ring-red-500 transition cursor-pointer"
              >
                <option value="donors">Verified Donors</option>
                <option value="banks">Blood Banks</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full h-full bg-gradient-to-r from-[#C62121] to-rose-600 hover:from-red-600 hover:to-rose-500 text-white font-bold text-sm rounded-xl px-4 py-3 flex items-center justify-center gap-2 shadow-lg shadow-red-900/40 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                Search
              </button>
            </div>
          </form>

          {/* Quick Blood Group Shortcuts */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 pt-3 border-t border-white/10">
            <span className="text-[11px] font-medium text-slate-400">
              Quick Filter:
            </span>
            {QUICK_GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() =>
                  router.push(
                    `/search?tab=${searchMode}&bloodGroup=${encodeURIComponent(
                      group
                    )}`
                  )
                }
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-red-600 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                {group}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 5-Metric Horizontal Trust Strip */}
      <section className="py-10 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {statItems.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerCard
                  key={item.label}
                  className="flex items-center justify-center sm:justify-start gap-3.5 group"
                >
                  <div
                    className={`w-12 h-12 rounded-full ${item.bg} ring-4 ${item.ring} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-none">
                      <AnimatedCounter value={item.value} suffix={item.suffix} />
                    </div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                      {item.label}
                    </p>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
