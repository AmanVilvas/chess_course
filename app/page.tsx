"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { BottomNav } from "@/components/layout/bottom-nav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { ArrowRight, Star, Clock, Layers, Video, MessageSquare, ChevronDown, ChevronUp, Trophy } from "lucide-react";
import { courses, mentors } from "@/lib/mockData";
import { cn } from "@/lib/cn";

export default function LandingPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqData = [
    {
      q: "What is the duration of each course?",
      a: "Courses vary from 8 to 20 hours of core video content, supplemented by hundreds of interactive exercises and downloadable study guides. You have lifetime access to go at your own pace."
    },
    {
      q: "Do I need a specific rating to join?",
      a: "Our platform caters to players from 800 to 2400 ELO. Each roadmap is tailored to specific strength levels to ensure the material is neither too simple nor overwhelming."
    },
    {
      q: "How does the 1-on-1 coaching work?",
      a: "Elite members can book private sessions through our integrated calendar system. These are high-definition video calls where Grandmasters analyze your recent games live."
    }
  ];

  return (
    <div className="bg-luxe-bg text-luxe-text min-h-screen pb-16 md:pb-0 selection:bg-luxe-accent selection:text-white">
      {/* Shared Navbar */}
      <Navbar theme="luxe" />

      {/* Hero Section */}
      <main className="pt-24 font-hanken">
        <section className="relative px-4 md:px-margin-desktop max-w-container-max mx-auto py-12 md:py-24 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-luxe-accent/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Central Philosophy branding */}
          <div className="relative z-10 text-center flex flex-col items-center max-w-4xl mx-auto">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-luxe-accent mb-6 font-geist">
              The Grandmaster Philosophy
            </span>
            <h1 className="font-syne text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.05] text-luxe-primary mb-8">
              Master Chess Through <span className="italic text-luxe-accent">Structured</span> Thinking
            </h1>
            <p className="text-lg md:text-xl text-luxe-secondary leading-relaxed max-w-2xl mb-12">
              Escape the chaos of raw memorization. Discover an editorial-first learning experience designed specifically for the intellectual athlete.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link href="/explore">
                <Button variant="luxePrimary" className="w-full sm:w-auto h-12 px-10 text-sm font-semibold flex items-center justify-center gap-2">
                  Start Journey <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/explore">
                <Button variant="luxeSecondary" className="w-full sm:w-auto h-12 px-10 text-sm font-semibold">
                  Explore Roadmap
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Visual Floating Cards */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 relative max-w-5xl mx-auto">
            {/* Knight Card */}
            <Card theme="luxe" className="p-6 md:p-8 flex flex-col group">
              <span className="text-xs font-bold tracking-widest text-slate-400 mb-4 font-geist">MODULE 01</span>
              <h3 className="font-syne text-xl md:text-2xl font-bold tracking-tight text-luxe-primary mb-2">
                The Intuition Engine
              </h3>
              <div className="w-12 h-1 bg-luxe-accent mb-6" />
              <div className="overflow-hidden rounded-lg mb-4 aspect-[4/3] bg-slate-100">
                <img
                  alt="Minimalist Chess Knight"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuHdY0I0EDvcVi5M-e_DMonEKy0LPlL_gunm27og_hSEjO_RmwuIoznLetU9tVrJyNSGJ_JlaqjkFzhniQxj1EJLyIsPrAid9kIaLms7VNpW06Wk57uVJj8rbwaS4jI_EiKyikYtIhKmjhIJYmTXzbg69ATvp5qCRpyXFl9Nkw-iKnHpFLQDuCfjnzOkSwDrr7ykYu9yRIwj0oSrhMN4crF3wOCSkHdfZOWccydudMXr4wz-UXz5HUp36NZM0dA8-zmfyga78adIk"
                />
              </div>
            </Card>

            {/* Current ELO Progress */}
            <Card theme="luxe" className="p-6 md:p-8 bg-luxe-primary text-white md:-translate-y-8 relative overflow-hidden group shadow-2xl">
              <div className="absolute inset-0 glow-overlay opacity-30 pointer-events-none" />
              <span className="text-xs font-bold tracking-widest text-slate-400 mb-4 font-geist uppercase block">
                CURRENT RANKING
              </span>
              <h3 className="font-syne text-xl md:text-2xl font-bold tracking-tight text-white mb-2 flex items-center gap-2">
                Candidate Master <Trophy className="w-5 h-5 text-luxe-accent" />
              </h3>
              <div className="flex items-center gap-2 mb-8 text-sm opacity-85">
                <span className="text-luxe-accent">2240 ELO</span>
                <span>(+15 ELO this month)</span>
              </div>
              <div className="space-y-2 mt-auto">
                <div className="flex justify-between text-xs opacity-75 font-semibold">
                  <span>Progress to Grandmaster</span>
                  <span>75%</span>
                </div>
                <ProgressBar value={75} theme="luxe" />
              </div>
            </Card>

            {/* Pattern Recognition grid placeholder */}
            <Card theme="luxe" className="p-6 md:p-8 flex flex-col group">
              <span className="text-xs font-bold tracking-widest text-slate-400 mb-4 font-geist">TACTICAL LAB</span>
              <h3 className="font-syne text-xl md:text-2xl font-bold tracking-tight text-luxe-primary mb-2">
                Pattern Recognition
              </h3>
              <div className="w-12 h-1 bg-luxe-accent mb-6" />
              <div className="flex gap-2 flex-grow min-h-[140px]">
                <div className="w-full bg-luxe-containerLow rounded-lg flex flex-col justify-center items-center gap-2 border border-luxe-border/40 hover:border-luxe-accent/30 transition-all p-4">
                  <span className="text-sm font-bold font-syne text-luxe-primary">Pins</span>
                  <span className="text-[10px] text-slate-400 font-geist tracking-wider uppercase">84% Solve</span>
                </div>
                <div className="w-full bg-luxe-containerLow rounded-lg flex flex-col justify-center items-center gap-2 border border-luxe-border/40 hover:border-luxe-accent/30 transition-all p-4">
                  <span className="text-sm font-bold font-syne text-luxe-primary">Forks</span>
                  <span className="text-[10px] text-slate-400 font-geist tracking-wider uppercase">92% Solve</span>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* ELO Milestones Roadmap overview */}
        <section className="bg-luxe-primary text-white py-16 md:py-24">
          <div className="px-4 md:px-margin-desktop max-w-container-max mx-auto">
            <div className="mb-16 text-center md:text-left max-w-xl">
              <span className="text-xs font-bold tracking-widest text-luxe-accent uppercase block mb-4 font-geist">
                THE PATH TO MASTERY
              </span>
              <h2 className="font-syne text-3xl md:text-5xl font-extrabold tracking-tighter">
                Elite Milestones
              </h2>
            </div>

            {/* Horizontal Timeline steps layout */}
            <div className="relative py-12 max-w-5xl mx-auto">
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-800 -translate-y-1/2 hidden md:block" />
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-4 relative">
                {/* Step 1 */}
                <div className="flex flex-col items-center text-center md:items-start md:text-left group cursor-pointer">
                  <div className="w-14 h-14 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center mb-6 relative z-10 group-hover:border-luxe-accent transition-all duration-300">
                    <span className="font-syne font-bold text-sm">800</span>
                  </div>
                  <h4 className="font-syne text-lg font-bold text-white mb-2">The Foundation</h4>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                    Mastering board coordinates, geometry, and basic piece attacks.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col items-center text-center md:items-start md:text-left group cursor-pointer">
                  <div className="w-14 h-14 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center mb-6 relative z-10 group-hover:border-luxe-accent transition-all duration-300">
                    <span className="font-syne font-bold text-sm">1400</span>
                  </div>
                  <h4 className="font-syne text-lg font-bold text-white mb-2">Positional Truths</h4>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                    Understanding complex pawn majorities and the coordinate plan.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col items-center text-center md:items-start md:text-left group cursor-pointer">
                  <div className="w-14 h-14 rounded-full bg-luxe-accent flex items-center justify-center mb-6 relative z-10 shadow-lg shadow-luxe-accent/40">
                    <span className="font-syne font-bold text-sm text-white">2000</span>
                  </div>
                  <h4 className="font-syne text-lg font-bold text-white mb-2">The Candidate</h4>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
                    Deep Opening prep databases and elite technical endgame conversion.
                  </p>
                </div>

                {/* Step 4 */}
                <div className="flex flex-col items-center text-center md:items-start md:text-left group cursor-pointer opacity-45">
                  <div className="w-14 h-14 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-6 relative z-10">
                    <span className="font-syne font-bold text-sm text-slate-500">2400</span>
                  </div>
                  <h4 className="font-syne text-lg font-bold text-slate-500 mb-2">Grandmastery</h4>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-xs">
                    The final tactical ascent to dominant match competition.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Curated Lesson Catalog Carousel */}
        <section className="py-16 md:py-24 px-4 md:px-margin-desktop max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div className="max-w-xl">
              <span className="text-xs font-bold tracking-widest text-luxe-accent uppercase block mb-4 font-geist">
                CURATED LEARNING
              </span>
              <h2 className="font-syne text-3xl md:text-5xl font-extrabold tracking-tighter text-luxe-primary">
                Elite Lesson Series
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {courses.map((course) => (
              <Card key={course.id} theme="luxe" className="group cursor-pointer">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    alt={course.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    src={course.image}
                  />
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold font-geist uppercase tracking-widest text-luxe-primary">
                    {course.level}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2 gap-4">
                    <h3 className="font-syne text-xl font-bold tracking-tight text-luxe-primary group-hover:text-luxe-accent transition-colors">
                      {course.title}
                    </h3>
                    <span className="flex items-center gap-1 text-sm font-bold text-luxe-secondary shrink-0 font-geist">
                      <Star className="w-4 h-4 fill-luxe-accent text-luxe-accent" /> {course.rating}
                    </span>
                  </div>
                  <p className="text-sm text-luxe-secondary leading-relaxed mb-6 font-inter">
                    {course.description}
                  </p>
                  <div className="flex items-center gap-6 border-t border-slate-100 pt-6 text-[10px] font-bold text-slate-400 font-geist tracking-wider uppercase">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {course.durationHours} Hours
                    </span>
                    <span className="flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" /> {course.lessonsCount} Lessons
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Mentors coach showcase */}
        <section className="bg-luxe-containerLow py-16 md:py-24">
          <div className="px-4 md:px-margin-desktop max-w-container-max mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-5 max-w-md">
                <span className="text-xs font-bold tracking-widest text-luxe-accent uppercase block mb-4 font-geist">
                  ELITE COACHING
                </span>
                <h2 className="font-syne text-3xl md:text-5xl font-extrabold tracking-tighter text-luxe-primary mb-8 leading-tight">
                  Guided by Grandmasters
                </h2>
                <p className="text-base text-luxe-secondary leading-relaxed mb-12 font-inter">
                  Learn directly from professionals who have reached the absolute peak of the sport. Our coaches don&apos;t just drill opening lines; they rebuild your chess vision from the ground up.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-luxe-border/40 hover:border-luxe-accent transition-all duration-300 shadow-sm cursor-pointer group">
                    <div className="w-10 h-10 rounded-full bg-luxe-primary text-white flex items-center justify-center group-hover:bg-luxe-accent transition-colors">
                      <Video className="w-5 h-5" />
                    </div>
                    <span className="font-syne font-bold text-sm text-luxe-primary">Weekly Live Video Seminars</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-luxe-border/40 hover:border-luxe-accent transition-all duration-300 shadow-sm cursor-pointer group">
                    <div className="w-10 h-10 rounded-full bg-luxe-primary text-white flex items-center justify-center group-hover:bg-luxe-accent transition-colors">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <span className="font-syne font-bold text-sm text-luxe-primary">Private Master Slack Forums</span>
                  </div>
                </div>
              </div>

              {/* Mentors portraits catalog grid */}
              <div className="lg:col-span-7 grid grid-cols-2 gap-4 md:gap-6">
                {mentors.map((mentor, index) => (
                  <div
                    key={mentor.id}
                    className={cn(
                      "relative rounded-xl overflow-hidden aspect-[3/4] bg-slate-200 group border border-luxe-border",
                      index === 1 && "translate-y-4",
                      index === 2 && "-translate-y-4",
                      index === 3 && "translate-y-0"
                    )}
                  >
                    <img
                      alt={mentor.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                      src={mentor.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-luxe-primary/85 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                      <h4 className="font-syne text-base font-bold">{mentor.name}</h4>
                      <p className="text-[10px] font-bold text-luxe-accent font-geist tracking-widest uppercase">
                        RATING {mentor.rating}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Dropdowns */}
        <section className="py-16 md:py-24 px-4 md:px-margin-desktop max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest text-luxe-accent uppercase block mb-4 font-geist">
              QUERIES
            </span>
            <h2 className="font-syne text-3xl md:text-5xl font-extrabold tracking-tighter text-luxe-primary">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-6">
            {faqData.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} className="border-b border-luxe-border/40 pb-6 transition-all">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex justify-between items-center text-left group py-2"
                  >
                    <span className="font-syne text-base md:text-lg font-bold text-luxe-primary group-hover:text-luxe-accent transition-colors">
                      {faq.q}
                    </span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-luxe-accent" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </button>
                  {isOpen && (
                    <p className="mt-4 text-sm text-luxe-secondary leading-relaxed font-inter animate-fade-in">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Premium CTA */}
        <section className="py-16 md:py-24 px-4 md:px-margin-desktop">
          <div className="max-w-container-max mx-auto bg-luxe-accent rounded-3xl p-8 md:p-24 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 text-white">
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 max-w-xl">
              <h2 className="font-syne text-3xl md:text-5xl font-extrabold tracking-tighter leading-tight mb-6">
                Elevate Your Strategy Today
              </h2>
              <p className="text-base md:text-lg opacity-85 leading-relaxed mb-8 font-inter">
                Join a global community of 50,000+ dedicated strategists and start your journey toward chess mastery with our curated Grandmaster methodology.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/explore">
                  <Button className="bg-white text-luxe-accent rounded-full hover:scale-105 transition-transform h-12 px-10 text-sm font-bold font-syne shadow-lg shadow-white/15">
                    Start Free Trial
                  </Button>
                </Link>
                <Button className="bg-transparent border border-white/35 text-white rounded-full hover:bg-white/10 transition-colors h-12 px-10 text-sm font-bold font-syne">
                  View Pricing
                </Button>
              </div>
            </div>
            <div className="relative z-10 hidden lg:block shrink-0">
              <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-luxe-accent font-bold font-syne text-sm">
                    CM
                  </div>
                  <div>
                    <h5 className="font-syne font-bold text-sm">Grandmaster Path</h5>
                    <p className="text-[10px] text-white/60 font-geist tracking-wider uppercase">Active Candidate</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-2 w-48 bg-white/10 rounded-full" />
                  <div className="h-2 w-32 bg-white/10 rounded-full" />
                  <div className="h-2 w-40 bg-luxe-accent rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Shared bottom navigations for mobile drawers */}
      <BottomNav theme="luxe" />

      {/* Detailed Responsive Editorial Footer */}
      <footer className="bg-luxe-primary text-white py-12 md:py-24 border-t border-slate-900">
        <div className="px-4 md:px-margin-desktop max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
            <div className="max-w-xs">
              <h3 className="font-syne text-2xl font-extrabold tracking-tighter text-white mb-6 uppercase">
                RATHISH CHESS
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-inter">
                The editorial standard for chess pedagogy. Curating elite technical knowledge for the strategic mind.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-16 font-geist">
              <div>
                <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">PLATFORM</h5>
                <ul className="space-y-4 text-xs font-semibold text-slate-400">
                  <li><Link href="/courses" className="hover:text-luxe-accent transition-colors">Courses</Link></li>
                  <li><Link href="/explore" className="hover:text-luxe-accent transition-colors">Roadmaps</Link></li>
                  <li><Link href="/train" className="hover:text-luxe-accent transition-colors">Puzzles</Link></li>
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">COMPANY</h5>
                <ul className="space-y-4 text-xs font-semibold text-slate-400">
                  <li><Link href="/" className="hover:text-luxe-accent transition-colors">Methodology</Link></li>
                  <li><Link href="/" className="hover:text-luxe-accent transition-colors">Journal</Link></li>
                  <li><Link href="/" className="hover:text-luxe-accent transition-colors">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">LEGAL</h5>
                <ul className="space-y-4 text-xs font-semibold text-slate-400">
                  <li><Link href="/" className="hover:text-luxe-accent transition-colors">Privacy Policy</Link></li>
                  <li><Link href="/" className="hover:text-luxe-accent transition-colors">Terms of Service</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-900 gap-6 text-[10px] font-bold text-slate-500 font-geist tracking-wider uppercase text-center">
            <span>© 2024 RATHISH CHESS. THE ART OF STRATEGY.</span>
            <span>Handcrafted in Next.js & Tailwind CSS.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
