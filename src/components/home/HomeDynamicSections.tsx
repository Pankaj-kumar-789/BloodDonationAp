"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import story1Img from "../../../public/assets/success_story_1.jpg";
import story2Img from "../../../public/assets/success_story_2.jpg";
import story3Img from "../../../public/assets/success_story_3.jpg";
import donorPromoImg from "../../../public/assets/donor_promo.jpg";
import urgentBloodImg from "../../../public/assets/urgent_blood.jpg";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Droplet,
  ArrowRight,
  Quote,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  UserPlus,
  Search,
  MessageSquareHeart,
  HeartHandshake,
  Sparkles,
  BookOpen,
  X,
  ShieldCheck,
  Clock,
  Building2,
} from "lucide-react";
import logo from "@/assets/logo.png";
import TeamSlider, { type TeamMember } from "@/components/TeamSlider";
import { RevealSection, StaggerGrid, StaggerCard } from "./MotionPrimitives";

export interface ActiveBloodRequestItem {
  id: string;
  patientName: string;
  bloodGroup: string;
  units: number;
  hospital: string;
  city: string;
  isEmergency: boolean;
  requiredBefore: string;
}

const FALLBACK_REQUESTS: ActiveBloodRequestItem[] = [
  {
    id: "sample-1",
    patientName: "Emergency Trauma Case",
    bloodGroup: "O_NEG",
    units: 2,
    hospital: "IGMC Medical College",
    city: "Shimla",
    isEmergency: true,
    requiredBefore: new Date().toISOString(),
  },
  {
    id: "sample-2",
    patientName: "Surgical Support Unit",
    bloodGroup: "A_POS",
    units: 3,
    hospital: "PGIMER Regional Center",
    city: "Chandigarh",
    isEmergency: true,
    requiredBefore: new Date().toISOString(),
  },
  {
    id: "sample-3",
    patientName: "Thalassemia Care Ward",
    bloodGroup: "B_POS",
    units: 2,
    hospital: "District Civil Hospital",
    city: "Kangra",
    isEmergency: false,
    requiredBefore: new Date().toISOString(),
  },
  {
    id: "sample-4",
    patientName: "Maternity Emergency",
    bloodGroup: "AB_POS",
    units: 1,
    hospital: "Apex Multispeciality",
    city: "Solan",
    isEmergency: true,
    requiredBefore: new Date().toISOString(),
  },
  {
    id: "sample-5",
    patientName: "ICU Critical Care",
    bloodGroup: "O_POS",
    units: 4,
    hospital: "City Heart Institute",
    city: "Hamirpur",
    isEmergency: true,
    requiredBefore: new Date().toISOString(),
  },
];

const TESTIMONIALS = [
  {
    quote:
      "During my father's emergency surgery at midnight, RaktaSetu connected us with two verified O-negative donors within 18 minutes. It truly saved his life.",
    name: "Aarav Verma",
    role: "Patient Family • Chandigarh",
  },
  {
    quote:
      "As a regular donor, having verified digital certificates and instant alerts when someone nearby actually needs my blood group makes donating deeply meaningful.",
    name: "Priya Thakur",
    role: "Verified Donor • Shimla",
  },
  {
    quote:
      "Managing blood stock and coordinating urgent platelet drives used to take dozens of phone calls. RaktaSetu streamlined our hospital's entire workflow.",
    name: "Dr. Rajeev Mehta",
    role: "Transfusion Coordinator • Himachal Pradesh",
  },
];

const GUIDES = [
  {
    id: "checklist",
    category: "Donor Guide",
    title: "First-Time Blood Donor Checklist",
    excerpt:
      "Everything you need to eat, drink, and prepare before walking into a blood bank or donation camp.",
    image: donorPromoImg,
    content: [
      "Hydrate well: Drink at least 500ml of water 1-2 hours prior to donating.",
      "Eat an iron-rich meal: Avoid fatty or fried foods right before your appointment.",
      "Bring valid ID: Carry a government-issued photo ID and get at least 7 hours of sleep.",
      "Post-donation care: Rest for 10-15 minutes, enjoy a light snack, and avoid heavy lifting for 24 hours.",
    ],
  },
  {
    id: "components",
    category: "Medical Insights",
    title: "Whole Blood vs Platelets vs Plasma",
    excerpt:
      "Understand how different blood components save lives across trauma, cancer care, and dengue recovery.",
    image: urgentBloodImg,
    content: [
      "Whole Blood: Commonly needed for trauma, surgery, and severe blood loss. Can be donated every 90 days.",
      "Platelets: Vital for cancer patients, dengue recovery, and clotting disorders. Every platelet donation is critical within 5 days.",
      "Plasma: Essential for burn victims, liver conditions, and emergency shock management.",
    ],
  },
  {
    id: "drives",
    category: "Community",
    title: "Organizing a Campus or Office Blood Drive",
    excerpt:
      "Partner with verified blood banks on RaktaSetu to host a safe, high-impact community blood camp.",
    image: story3Img,
    content: [
      "Coordinate early: Schedule your drive 3-4 weeks ahead through a verified RaktaSetu Blood Bank partner.",
      "Promote digitally: Share your drive link across teams and encourage pre-registration.",
      "Track impact: Every registered donor receives automatic digital appreciation certificates after completion.",
    ],
  },
];

const PARTNER_BADGES = [
  "State Blood Council",
  "Red Cross Volunteers",
  "City Trauma Network",
  "LifeLine Blood Bank",
  "Apex Care Hospitals",
  "Himachal Health Grid",
];

function formatBloodGroup(bg: string) {
  return bg.replace("_POS", "+").replace("_NEG", "-");
}

export default function HomeDynamicSections({
  activeRequests,
  teamMembers,
}: {
  activeRequests: ActiveBloodRequestItem[];
  teamMembers: TeamMember[];
}) {
  const displayRequests =
    activeRequests.length >= 3
      ? activeRequests
      : [...activeRequests, ...FALLBACK_REQUESTS.slice(0, 5 - activeRequests.length)];

  const [carouselIdx, setCarouselIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [activeGuide, setActiveGuide] = useState<(typeof GUIDES)[0] | null>(
    null
  );

  // Contact form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSent, setContactSent] = useState(false);

  // Auto-advance testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextCarousel = () => {
    setCarouselIdx((prev) => (prev + 1) % displayRequests.length);
  };

  const prevCarousel = () => {
    setCarouselIdx(
      (prev) => (prev - 1 + displayRequests.length) % displayRequests.length
    );
  };

  // Pick 4 rotating cards from displayRequests
  const visibleRequests = Array.from(
    { length: Math.min(4, displayRequests.length) },
    (_, offset) => displayRequests[(carouselIdx + offset) % displayRequests.length]
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMsg.trim())
      return;
    setContactSent(true);
    setContactName("");
    setContactEmail("");
    setContactMsg("");
    setTimeout(() => setContactSent(false), 5000);
  };

  return (
    <>
      {/* 1. Dark Carousel Section: Urgent Blood Needs */}
      <section className="relative py-20 bg-[#070D22] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,33,33,0.18),transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <RevealSection className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Urgent{" "}
              <span className="text-rose-400">Blood Requirements</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-medium">
              Live emergency needs across hospitals and communities. Every
              single unit you donate can save up to three lives.
            </p>
          </RevealSection>

          <div className="relative">
            {/* Prev / Next Arrows */}
            <button
              type="button"
              onClick={prevCarousel}
              aria-label="Previous requests"
              className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white text-slate-900 shadow-lg items-center justify-center hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextCarousel}
              aria-label="Next requests"
              className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white text-slate-900 shadow-lg items-center justify-center hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleRequests.map((req, idx) => (
                <motion.div
                  key={`${req.id}-${carouselIdx}-${idx}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-2xl p-5 shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between hover:-translate-y-1 transition-transform"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-50 dark:bg-red-950/60 text-[#C62121] dark:text-red-400 font-black text-sm">
                        <Droplet className="w-3.5 h-3.5 fill-current" />
                        {formatBloodGroup(req.bloodGroup)}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                          req.isEmergency
                            ? "bg-red-600 text-white"
                            : "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300"
                        }`}
                      >
                        {req.isEmergency ? "Urgent" : "Scheduled"}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white line-clamp-1 mb-1">
                      {req.patientName}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-3">
                      <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                      <span className="truncate">
                        {req.hospital}, {req.city}
                      </span>
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {req.units} {req.units === 1 ? "Unit" : "Units"} Needed
                    </span>
                    <Link
                      href="/requests"
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C62121] dark:text-red-400 hover:underline"
                    >
                      Respond <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              href="/requests"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C62121] to-rose-600 hover:from-red-600 hover:to-rose-500 text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-lg shadow-red-950/50 transition-all hover:-translate-y-0.5"
            >
              View All Emergency Requests
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Testimonials & Real Success Stories */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
              What Families &amp; Donors Say
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              Real stories of hope, timely help, and lives saved across our
              community.
            </p>
          </RevealSection>

          {/* Featured Quote Carousel (Matching Reference Card) */}
          <div className="max-w-3xl mx-auto mb-16">
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-3xl p-8 sm:p-10 text-center shadow-sm relative overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/60 text-[#C62121] flex items-center justify-center mx-auto mb-5">
                <Quote className="w-5 h-5" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIdx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 font-medium leading-relaxed mb-6">
                    &ldquo;{TESTIMONIALS[testimonialIdx].quote}&rdquo;
                  </p>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C62121] to-rose-600 text-white font-black text-sm flex items-center justify-center mx-auto mb-2">
                    {TESTIMONIALS[testimonialIdx].name.charAt(0)}
                  </div>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {TESTIMONIALS[testimonialIdx].name}
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {TESTIMONIALS[testimonialIdx].role}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Pagination Dots */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View testimonial ${idx + 1}`}
                    onClick={() => setTestimonialIdx(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      testimonialIdx === idx
                        ? "w-7 bg-[#C62121]"
                        : "w-2 bg-slate-300 dark:bg-slate-700"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 3 Visual Community Story Cards */}
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                img: story1Img,
                highlight: "Rohit donated blood",
                text: "and helped a young child fight Thalassemia with timely support.",
              },
              {
                img: story2Img,
                highlight: "Anjali's timely donation",
                text: "saved a mother's life during a critical emergency operation.",
              },
              {
                img: story3Img,
                highlight: "RaktaSetu Volunteers",
                text: "organized a community blood camp collecting 100+ life-saving units.",
              },
            ].map((story, idx) => (
              <StaggerCard key={idx}>
                <div className="group rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={story.img}
                      alt={story.highlight}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      <span className="font-extrabold text-slate-900 dark:text-white">
                        {story.highlight}
                      </span>{" "}
                      {story.text}
                    </p>
                  </div>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Dark Split Mission & Get in Touch Section */}
      <section className="relative py-20 bg-[#060B1E] text-white overflow-hidden">
        <div className="absolute -top-24 left-0 w-96 h-96 bg-red-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Narrative & Mission/Vision Cards */}
            <RevealSection className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-rose-300 text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                About RaktaSetu
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
                A Bridge of{" "}
                <span className="text-rose-400">Hope &amp; Humanity</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
                RaktaSetu was created with a singular purpose: no life should
                ever be lost due to a lack of timely blood availability. By
                uniting voluntary donors, hospitals, and blood banks on one
                real-time platform, we eliminate critical delays.
              </p>
              <p className="text-sm text-slate-400 leading-relaxed mb-7">
                From emergency SOS broadcasts to digital donor appreciation
                certificates, every feature is designed for speed, safety, and
                community trust.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
                <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4">
                  <div className="flex items-center gap-2 text-rose-400 font-bold text-sm mb-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    Our Mission
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Connect every patient in critical need with a verified donor
                    or blood bank in minutes.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4">
                  <div className="flex items-center gap-2 text-sky-400 font-bold text-sm mb-1.5">
                    <Clock className="w-4 h-4" />
                    Our Vision
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Build a self-sustaining, zero-shortage voluntary blood
                    network across India.
                  </p>
                </div>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C62121] to-rose-600 hover:from-red-600 hover:to-rose-500 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg transition-all hover:-translate-y-0.5"
              >
                Explore Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </RevealSection>

            {/* Right Glass "Get in Touch" Card */}
            <RevealSection delay={0.1} className="lg:col-span-6">
              <div className="rounded-3xl bg-white/[0.06] backdrop-blur-xl border border-white/15 p-6 sm:p-8 shadow-2xl">
                <h3 className="text-xl font-black text-white mb-1">
                  Get in Touch
                </h3>
                <p className="text-xs text-slate-300 mb-6">
                  Have an urgent hospital tie-up request or need help? Reach our
                  team anytime.
                </p>

                <div className="space-y-3 mb-6">
                  <a
                    href="tel:+919876953067"
                    className="flex items-center gap-3.5 rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 hover:bg-white/10 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-red-500/20 text-rose-400 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                        Call Helpline
                      </p>
                      <p className="text-sm font-bold text-white">
                        +91 98769 53067
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:pankajsadyal0@gmail.com"
                    className="flex items-center gap-3.5 rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 hover:bg-white/10 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                        Email Us
                      </p>
                      <p className="text-sm font-bold text-white">
                        pankajsadyal0@gmail.com
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                        Location
                      </p>
                      <p className="text-sm font-bold text-white">
                        Himachal Pradesh, India
                      </p>
                    </div>
                  </div>
                </div>

                {contactSent ? (
                  <div className="rounded-2xl bg-emerald-500/20 border border-emerald-400/40 p-4 flex items-center gap-3 text-emerald-200 text-sm font-semibold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    Thank you! Your message has been received. Our team will
                    respond shortly.
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your Name"
                        className="w-full rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 outline-none focus:border-rose-400 transition"
                      />
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="Email Address"
                        className="w-full rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 outline-none focus:border-rose-400 transition"
                      />
                    </div>
                    <textarea
                      rows={2}
                      required
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="How can we help you?"
                      className="w-full rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 outline-none focus:border-rose-400 transition resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#C62121] to-rose-600 hover:from-red-600 hover:to-rose-500 text-white font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 4. "From Request to Recovery in 4 Simple Steps" */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/50 text-[#C62121] dark:text-red-400 text-xs font-bold uppercase tracking-wider mb-3">
              How It Works
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-3">
              From Registration to Saving Lives in{" "}
              <span className="text-[#C62121] dark:text-red-500">
                4 Simple Steps
              </span>
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              A seamless, trusted workflow built for speed when every minute
              counts.
            </p>
          </RevealSection>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {[
              {
                step: "01",
                title: "Register Profile",
                desc: "Create your donor, patient, or hospital account in seconds.",
                icon: UserPlus,
                ring: "bg-violet-50 text-violet-600 border-violet-200 dark:bg-violet-950/50 dark:text-violet-400 dark:border-violet-800",
              },
              {
                step: "02",
                title: "Search & Match",
                desc: "Filter verified blood donors or live bank stock by city & group.",
                icon: Search,
                ring: "bg-sky-50 text-sky-600 border-sky-200 dark:bg-sky-950/50 dark:text-sky-400 dark:border-sky-800",
              },
              {
                step: "03",
                title: "Connect Safely",
                desc: "Message directly or broadcast an urgent emergency SOS alert.",
                icon: MessageSquareHeart,
                ring: "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800",
              },
              {
                step: "04",
                title: "Save a Life",
                desc: "Complete the donation and earn a verified digital certificate.",
                icon: HeartHandshake,
                ring: "bg-red-50 text-[#C62121] border-red-200 dark:bg-red-950/50 dark:text-red-400 dark:border-red-800",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <StaggerCard key={item.step} className="relative text-center">
                  <div className="relative inline-flex mb-4">
                    <div
                      className={`w-16 h-16 rounded-2xl border ${item.ring} flex items-center justify-center shadow-sm`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-black flex items-center justify-center">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-[210px] mx-auto">
                    {item.desc}
                  </p>
                  {idx < 3 && (
                    <ArrowRight className="hidden lg:block w-5 h-5 text-slate-300 dark:text-slate-700 absolute top-6 -right-6" />
                  )}
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Meet The Team & ParamSetu Innovations */}
      <section className="py-16 bg-slate-50/70 dark:bg-slate-900/50 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <RevealSection>
            <TeamSlider members={teamMembers} />
          </RevealSection>

          {/* Leading Partners Strip */}
          <div className="text-center">
            <p className="text-lg font-extrabold text-slate-800 dark:text-slate-200 mb-6">
              Healthcare Networks Trust{" "}
              <span className="text-[#C62121] dark:text-red-400">
                RaktaSetu
              </span>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              {PARTNER_BADGES.map((badge) => (
                <div
                  key={badge}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  <Building2 className="w-3.5 h-3.5 text-[#C62121]" />
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Tips & Guides to Save Lives (3-Card Grid with Interactive Modal) */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/50 text-[#C62121] dark:text-red-400 text-xs font-bold uppercase tracking-wider mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              Donor Resources
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
              Tips &amp; Guides to{" "}
              <span className="text-[#C62121] dark:text-red-500">
                Save Lives
              </span>
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              Essential medical checklists and insights for safe, impactful
              blood donations.
            </p>
          </RevealSection>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GUIDES.map((guide) => (
              <StaggerCard key={guide.id}>
                <div className="group h-full rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={guide.image}
                      alt={guide.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="inline-block self-start px-2.5 py-1 rounded-md bg-red-50 dark:bg-red-950/60 text-[#C62121] dark:text-red-400 text-[11px] font-bold uppercase tracking-wider mb-3">
                      {guide.category}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-2">
                      {guide.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-5 flex-1">
                      {guide.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveGuide(guide)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C62121] dark:text-red-400 hover:underline cursor-pointer"
                    >
                      Read Guide
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 7. Vibrant Gradient Pre-Footer CTA Banner */}
      <section className="relative py-16 bg-gradient-to-r from-[#991b1b] via-[#C62121] to-rose-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_65%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <RevealSection>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wider mb-4">
              Be a Hero Today
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Ready to Be Someone&apos;s Lifeline?
            </h2>
            <p className="text-sm sm:text-base text-rose-100 max-w-xl mx-auto mb-8 font-medium">
              Join thousands of verified donors and partner blood banks making
              emergency blood available in minutes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-[#C62121] hover:bg-rose-50 font-extrabold text-sm px-7 py-3.5 rounded-xl shadow-xl transition-all hover:-translate-y-0.5"
              >
                Register as Donor
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/emergency"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all hover:-translate-y-0.5"
              >
                Request Emergency Blood
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 8. Rich Dark Multi-Column Footer */}
      <footer className="bg-[#060A17] text-slate-400 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="md:col-span-4 space-y-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <Image
                  src={logo}
                  alt="RaktaSetu Logo"
                  width={44}
                  height={44}
                  className="w-11 h-11 rounded-xl bg-white p-1 object-contain"
                />
                <div>
                  <h2 className="text-xl font-black text-white leading-none">
                    RaktaSetu
                  </h2>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-rose-400 mt-1">
                    Leave the worry to us
                  </p>
                </div>
              </Link>
              <p className="text-xs leading-relaxed text-slate-400 max-w-xs">
                Connecting voluntary blood donors, hospitals, and verified blood
                banks on one fast, secure lifesaving network. A product of{" "}
                <span className="text-slate-200 font-semibold">
                  ParamSetu Innovations
                </span>
                .
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/search"
                    className="hover:text-white transition-colors"
                  >
                    Find Donors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/emergency"
                    className="hover:text-white transition-colors"
                  >
                    Emergency SOS
                  </Link>
                </li>
              </ul>
            </div>

            {/* Platform */}
            <div className="md:col-span-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
                For Donors &amp; Banks
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <Link
                    href="/register"
                    className="hover:text-white transition-colors"
                  >
                    Become a Donor
                  </Link>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="hover:text-white transition-colors"
                  >
                    Member Login
                  </Link>
                </li>
                <li>
                  <Link
                    href="/dashboard"
                    className="hover:text-white transition-colors"
                  >
                    Dashboard Portal
                  </Link>
                </li>
                <li>
                  <Link
                    href="/requests"
                    className="hover:text-white transition-colors"
                  >
                    Active Emergency Board
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="md:col-span-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
                Contact Us
              </h4>
              <ul className="space-y-3 text-xs">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-rose-400 shrink-0" />
                  <a
                    href="tel:+919876953067"
                    className="hover:text-white transition-colors"
                  >
                    +91 98769 53067
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-rose-400 shrink-0" />
                  <a
                    href="mailto:pankajsadyal0@gmail.com"
                    className="hover:text-white transition-colors"
                  >
                    pankajsadyal0@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Himachal Pradesh, India</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              Copyright © {new Date().getFullYear()} RaktaSetu. A product of{" "}
              <span className="text-slate-300 font-semibold">
                ParamSetu Innovations
              </span>
              .
            </p>
            <div className="flex items-center gap-5">
              <Link href="/about" className="hover:text-white transition-colors">
                Verified &amp; Secured
              </Link>
              <Link
                href="/emergency"
                className="hover:text-white transition-colors"
              >
                24/7 Support
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Guide Reader Modal */}
      <AnimatePresence>
        {activeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGuide(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={activeGuide.image}
                  alt={activeGuide.title}
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  aria-label="Close guide"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6">
                <span className="inline-block px-2.5 py-1 rounded-md bg-red-50 dark:bg-red-950/60 text-[#C62121] dark:text-red-400 text-[11px] font-bold uppercase tracking-wider mb-2">
                  {activeGuide.category}
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3">
                  {activeGuide.title}
                </h3>
                <ul className="space-y-2.5 mb-6">
                  {activeGuide.content.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveGuide(null)}
                    className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Close
                  </button>
                  <Link
                    href="/register"
                    className="px-5 py-2 rounded-xl text-sm font-bold bg-[#C62121] text-white hover:bg-red-700 transition-colors"
                  >
                    Join as Donor
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
