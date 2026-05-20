"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { BottomNav } from "@/components/layout/bottom-nav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CircularProgress } from "@/components/ui/progress";
import { 
  Trophy, 
  Flame, 
  Target, 
  Lock, 
  CheckCircle2, 
  ArrowRight,
  BookOpen,
  Sparkles,
  Info,
  ChevronRight,
  HelpCircle,
  ExternalLink,
  FlameKindling
} from "lucide-react";

interface ChessTopic {
  id: string;
  name: string;
  desc: string;
  resourcesLink: string;
  puzzlesLink: string;
  difficulty: string;
}

export default function ExplorePage() {
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<ChessTopic | null>(null);

  const ratings = [800, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2400, 2600, 2800, 3000];

  // Topics dataset mapped by rating
  const topicsData: Record<number, ChessTopic[]> = {
    800: [
      {
        id: "t801",
        name: "Board Coordinates & Geometry",
        desc: "Mastering the coordinates of the 64 squares and aligning bishop diagonals with precision.",
        resourcesLink: "/course/c3/mod1",
        puzzlesLink: "/train?puzzle=puz1",
        difficulty: "800 ELO Foundation"
      },
      {
        id: "t802",
        name: "En Passant & Castling Rules",
        desc: "Deep dive into special rules: castle timing constraints and pawn en passant captures.",
        resourcesLink: "/course/c3/mod1",
        puzzlesLink: "/train?puzzle=puz1",
        difficulty: "800 ELO Rules"
      },
      {
        id: "t803",
        name: "Piece Values & Tactical Trades",
        desc: "Evaluating trade-offs: when is a minor piece exchange positionally sound.",
        resourcesLink: "/course/c3/mod1",
        puzzlesLink: "/train?puzzle=puz1",
        difficulty: "800 ELO Trades"
      }
    ],
    1000: [
      {
        id: "t1001",
        name: "Absolute vs Relative Pins",
        desc: "Exploiting aligned defenders. Absolute pins protect the King, making movement illegal.",
        resourcesLink: "/course/c3/mod1",
        puzzlesLink: "/train?puzzle=puz2",
        difficulty: "1000 ELO Pins"
      },
      {
        id: "t1002",
        name: "Scholar's Mate Defensive Lines",
        desc: "Never lose in 4 moves again. Rebuild f7 security using coordinates plans.",
        resourcesLink: "/course/c3/mod1",
        puzzlesLink: "/train?puzzle=puz1",
        difficulty: "1000 ELO Defense"
      },
      {
        id: "t1003",
        name: "Opening Center Development",
        desc: "Dominating the e4/d4 squares in early turns to claim space advantages.",
        resourcesLink: "/course/c3/mod1",
        puzzlesLink: "/train?puzzle=puz2",
        difficulty: "1000 ELO Openings"
      }
    ],
    1200: [
      {
        id: "t1201",
        name: "Discovering Double Attacks",
        desc: "Forks and skewers that attack two high-value pieces simultaneously, forcing material gain.",
        resourcesLink: "/course/c3/mod1",
        puzzlesLink: "/train?puzzle=puz2",
        difficulty: "1200 ELO Tactics"
      },
      {
        id: "t1202",
        name: "Basic King & Pawn Endgames",
        desc: "Mastering the rule of the square, opposition, and key pawn push squares in endgames.",
        resourcesLink: "/course/c2/mod1",
        puzzlesLink: "/train?puzzle=puz2",
        difficulty: "1200 ELO Endgames"
      },
      {
        id: "t1203",
        name: "Tactical Skewer Motifs",
        desc: "Lining up high-value targets. Force a major piece to move and pick up the defender behind it.",
        resourcesLink: "/course/c3/mod1",
        puzzlesLink: "/train?puzzle=puz2",
        difficulty: "1200 ELO Skewers"
      }
    ],
    1400: [
      {
        id: "t1401",
        name: "The Isolated Queen Pawn (IQP)",
        desc: "Evaluating the structural dynamic: active piece play vs static pawn weakness in middle-games.",
        resourcesLink: "/course/c1/mod1",
        puzzlesLink: "/train?puzzle=puz2",
        difficulty: "1400 ELO Positional"
      },
      {
        id: "t1402",
        name: "Overloaded Defenders",
        desc: "Identifying defenders forced to perform multiple roles and deflecting them from critical duties.",
        resourcesLink: "/course/c3/mod2",
        puzzlesLink: "/train?puzzle=puz2",
        difficulty: "1400 ELO Deflection"
      },
      {
        id: "t1403",
        name: "King's Indian Defense Core",
        desc: "Hypermodern space layouts: sacrificing early control to build crushing counter-attacks later.",
        resourcesLink: "/course/c1/mod1",
        puzzlesLink: "/train?puzzle=puz2",
        difficulty: "1400 ELO Openings"
      }
    ],
    1600: [
      {
        id: "t1601",
        name: "Minority Attacks on Pawn Chains",
        desc: "Using two pawns against three on the queen-side to breach opponent defense chains.",
        resourcesLink: "/course/c1/mod2",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "1600 ELO Structures"
      },
      {
        id: "t1602",
        name: "Weak Square Exploitation",
        desc: "Securing outposts for knights and establishing long-term positional control on color holes.",
        resourcesLink: "/course/c2/mod1",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "1600 ELO Outposts"
      },
      {
        id: "t1603",
        name: "Sicilian Defense Openings",
        desc: "Navigating asymmetric open lines: aggressive counter-punches on the half-open c-file.",
        resourcesLink: "/course/c1/mod2",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "1600 ELO Openings"
      }
    ],
    1800: [
      {
        id: "t1801",
        name: "The Art of Prophylaxis",
        desc: "Sensing opponent plans and stopping counterplay ideas before they appear on the board.",
        resourcesLink: "/course/c2/mod2",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "1800 ELO Defense"
      },
      {
        id: "t1802",
        name: "Greek Gift Sacrifices",
        desc: "Executing the classical Bxh7+ bishop sacrifice to crash open castled king security barriers.",
        resourcesLink: "/course/c3/mod3",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "1800 ELO Attacking"
      },
      {
        id: "t1803",
        name: "Double Rook File Mastery",
        desc: "Doubling heavy artillery on open files to penetrate the opponent's 7th and 8th ranks.",
        resourcesLink: "/course/c2/mod2",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "1800 ELO Strategy"
      }
    ],
    2000: [
      {
        id: "t2001",
        name: "Strategic Positional Sacrifice",
        desc: "Trading raw material for long-term outpost control or king-side infiltration paths.",
        resourcesLink: "/course/c2/mod1",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2000 ELO Strategy"
      },
      {
        id: "t2002",
        name: "Rook & Pawn Endgame Essentials",
        desc: "Converting theoretical advantages with surgical rook maneuvers behind majorities.",
        resourcesLink: "/course/c2/mod1",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2000 ELO Endgames"
      },
      {
        id: "t2003",
        name: "Knight Outpost Coordination",
        desc: "Establishing untouchable outposts on the 5th and 6th ranks using pawn wedges.",
        resourcesLink: "/course/c3/mod3",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2000 ELO Knights"
      }
    ],
    2200: [
      {
        id: "t2201",
        name: "Minor Piece Bishop Pair Advantages",
        desc: "Exploiting open board diagonals. Maximizing bishop range to strangle opposing knights.",
        resourcesLink: "/course/c2/mod2",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2200 ELO Masters"
      },
      {
        id: "t2202",
        name: "Deep Calculation Techniques",
        desc: "Formulating candidate moves, pruning calculation trees, and visualizing quiet line endings.",
        resourcesLink: "/course/c3/mod4",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2200 ELO Tactics"
      },
      {
        id: "t2203",
        name: "Queen's Gambit Declined Prep",
        desc: "Elite structural lines in the Carlsbad pawn skeleton: controlling key central wedges.",
        resourcesLink: "/course/c1/mod3",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2200 ELO Openings"
      }
    ],
    2400: [
      {
        id: "t2401",
        name: "Elite Prophylaxis Calculation",
        desc: "Stopping enemy counterplay before it begins. The ultimate high-level defensive skill.",
        resourcesLink: "/course/c2/mod2",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2400 ELO Prophylaxis"
      },
      {
        id: "t2402",
        name: "Advanced Pawn Minority Attacks",
        desc: "Using two pawns against three to create structural weaknesses in queen-side pawns.",
        resourcesLink: "/course/c1/mod2",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2400 ELO Minorities"
      },
      {
        id: "t2403",
        name: "Surgical Endgame Conversions",
        desc: "Converting minimal advantages into clean match victories under grandmaster clocks.",
        resourcesLink: "/course/c2/mod2",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2400 ELO Master"
      }
    ],
    2600: [
      {
        id: "t2601",
        name: "Super-GM Opening Preps",
        desc: "Curating customized databases and identifying novelty moves to gain clock advantages.",
        resourcesLink: "/course/c1/mod3",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2600 ELO Openings"
      },
      {
        id: "t2602",
        name: "Psychological Match Pressure",
        desc: "Managing nerve control and selecting opening systems optimized for your opponent's vulnerabilities.",
        resourcesLink: "/course/c3/mod4",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2600 ELO Psychology"
      },
      {
        id: "t2603",
        name: "Hypermodern Defenses",
        desc: "Inviting central advances only to tear them down utilizing flank bishop pressures.",
        resourcesLink: "/course/c1/mod3",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2600 ELO Strategy"
      }
    ],
    2800: [
      {
        id: "t2801",
        name: "Elite Engine Synchronization",
        desc: "Analyzing deeply with custom hardware engines and deciphering abstract positional assessments.",
        resourcesLink: "/course/c2/mod2",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2800 ELO Super-GM"
      },
      {
        id: "t2802",
        name: "Strategic Imbalances",
        desc: "Trading queen safety for overwhelming spatial dominance or double-passers wedges.",
        resourcesLink: "/course/c1/mod3",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2800 ELO Imbalances"
      },
      {
        id: "t2803",
        name: "World Championship Prep",
        desc: "Creating multi-tier match prep regimes with dedicated GM study seconds and teams.",
        resourcesLink: "/course/c3/mod4",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "2800 ELO Matches"
      }
    ],
    3000: [
      {
        id: "t3001",
        name: "Super-GM Engine Correspondence",
        desc: "Analyzing deeply computer-calculated lines and preparing bulletproof variations.",
        resourcesLink: "/course/c1/mod3",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "3000 ELO Super-GM"
      },
      {
        id: "t3002",
        name: "Dynamic Defensive Imbalances",
        desc: "Converting structural pawn disadvantages into active tactical pieces storms.",
        resourcesLink: "/course/c2/mod2",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "3000 ELO Imbalances"
      },
      {
        id: "t3003",
        name: "World-Class Match Prep",
        desc: "Managing psychological pressures and preparing custom openings databases.",
        resourcesLink: "/course/c3/mod4",
        puzzlesLink: "/train?puzzle=puz3",
        difficulty: "3000 ELO Match Prep"
      }
    ]
  };

  // Default fallback topics if nothing selected (matching current ELO roadmap baseline)
  const defaultTopics: ChessTopic[] = [
    {
      id: "def1",
      name: "Absolute vs. Relative Pins",
      desc: "Exploiting absolute pins aligned against the King. Defeating pieces that are legally bound to protect key targets.",
      resourcesLink: "/course/c3/mod1",
      puzzlesLink: "/train?puzzle=puz2",
      difficulty: "1000 ELO Principles"
    },
    {
      id: "def2",
      name: "Fianchetto Castle Security",
      desc: "Mastering positional spaces and maintaining the structural integrity of castled kings in double fianchetto lines.",
      resourcesLink: "/course/c1/mod1",
      puzzlesLink: "/train?puzzle=puz2",
      difficulty: "1500 ELO Openings"
    },
    {
      id: "def3",
      name: "Theoretical Rook Endgames",
      desc: "Lucena and Philidor conversions. Activating king paths and defending rook vertical cut-off zones.",
      resourcesLink: "/course/c2/mod1",
      puzzlesLink: "/train?puzzle=puz3",
      difficulty: "2000 ELO Endgames"
    }
  ];

  const displayedTopics = selectedRating ? (topicsData[selectedRating] || []) : defaultTopics;

  const handleRatingClick = (rating: number) => {
    if (selectedRating === rating) {
      setSelectedRating(null);
      setSelectedTopic(null);
    } else {
      setSelectedRating(rating);
      setSelectedTopic(null); // Reset detail window on rating switch
    }
  };

  const handleTopicClick = (topic: ChessTopic) => {
    setSelectedTopic(topic);
  };

  // Consistency calendar details
  const activeDays = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

  return (
    <div className="bg-[#f9f9f7] text-[#1a1c1b] min-h-screen pb-20 xl:pb-0 font-inter selection:bg-luxe-accent selection:text-white">
      {/* Platform Header */}
      <Navbar theme="luxe" />

      {/* Main Grid Workspace Container */}
      <div className="flex pt-16 max-w-[1700px] mx-auto relative min-h-[calc(100vh-64px)] justify-between items-start gap-6">
        
        {/* LEFT CENTER MAIN PANE: White Board aesthetic study room */}
        <main className="w-[1250px] shrink-0 px-4 md:px-8 py-8">
          
          {/* Header Title section */}
          <div className="mb-8">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-luxe-accent font-geist">
              Interactive Board
            </span>
            <h1 className="font-syne text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mt-1 uppercase">
              Rathish Chess Study Board
            </h1>
            <p className="text-sm text-slate-650 mt-2 max-w-2xl font-inter">
              Follow our aesthetic whiteboard roadmap. Filter by ELO levels, click tactical topics, and launch corresponding interactive study resources and puzzle engines immediately.
            </p>
          </div>

          {/* THE WHITE BOARD CANVAS CONTAINER */}
          <div className="bg-[#FAF9F5] border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0px_#000000] relative overflow-hidden mb-10 whiteboard-grid border-double">
            {/* Whiteboard connection lines background grid */}
            <div className="absolute inset-0 strategy-line opacity-10 pointer-events-none" />

            <div className="relative z-10 space-y-8">
              
              {/* SECTION A: ELO Filters in Line (Full-width 6 columns grid, no compression, no sticky note overlap) */}
              <div className="w-full">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] uppercase font-black tracking-widest text-slate-500 font-geist">
                    Select Rating Range
                  </span>
                  <div className="h-[2px] bg-slate-900/10 flex-grow" />
                  <span className="font-handwritten text-xs text-red-500 font-bold rotate-[-2deg]">
                    Choose ELO level below!
                  </span>
                </div>
                
                {/* 6 columns grid on desktop, 3 columns on tablet, 2 columns on mobile */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {ratings.map((rating) => {
                    const isSelected = selectedRating === rating;
                    return (
                      <button
                        key={rating}
                        onClick={() => handleRatingClick(rating)}
                        className={`w-full py-4 px-2 rounded-2xl text-xs sm:text-sm font-black uppercase tracking-wider font-geist border-2 relative transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-slate-900 border-slate-900 text-white shadow-[2px_2px_0px_#000000] -translate-y-0.5"
                            : "bg-white border-slate-900 text-slate-800 shadow-[4px_4px_0px_#000000] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#000000] active:translate-y-0"
                        }`}
                      >
                        {isSelected && (
                          <span className="absolute -top-2.5 -right-2 bg-red-500 text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-md font-handwritten rotate-6 animate-pulse z-10 border border-slate-900">
                            ✓
                          </span>
                        )}
                        {rating} ELO
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Flex Row separating Topics List from Sticky Note */}
              <div className="flex flex-col lg:flex-row gap-8 justify-between items-start w-full">
                
                {/* Left side: Topics List (Now wide and balanced next to sticky note) */}
                <div className="flex-grow space-y-4 w-full">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-black tracking-widest text-slate-500 font-geist block">
                      {selectedRating ? `${selectedRating} ELO Syllabus Topics` : "Default Chess Syllabus Topics"}
                    </span>
                    {selectedRating && (
                      <button
                        onClick={() => { setSelectedRating(null); setSelectedTopic(null); }}
                        className="text-[10px] font-black uppercase tracking-widest text-red-500 font-geist hover:underline flex items-center gap-1"
                      >
                        <span className="font-handwritten text-base leading-none">×</span> Clear Filter
                      </button>
                    )}
                  </div>

                  <div className="flex flex-col gap-3">
                    {displayedTopics.map((topic) => {
                      const isClicked = selectedTopic?.id === topic.id;
                      return (
                        <button
                          key={topic.id}
                          onClick={() => handleTopicClick(topic)}
                          className={`w-full text-left p-4 rounded-xl border-2 flex justify-between items-center transition-all duration-300 ${
                            isClicked
                              ? "bg-[#EFF6FF] border-blue-600 shadow-[3px_3px_0px_#2563eb]"
                              : "bg-white border-slate-900 shadow-[4px_4px_0px_#000000] hover:shadow-[3px_3px_0px_#000000] hover:translate-x-0.5"
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <div className={`w-8 h-8 rounded-lg border-2 border-slate-900 flex items-center justify-center font-geist text-xs font-bold ${
                              isClicked ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-800"
                            }`}>
                              #
                            </div>
                            <div>
                              <h4 className="font-geist text-sm font-extrabold text-slate-900 uppercase tracking-tight">
                                {topic.name}
                              </h4>
                              <span className="text-[9px] uppercase tracking-wider font-geist font-black text-slate-400">
                                {topic.difficulty}
                              </span>
                            </div>
                          </div>
                          <ChevronRight className={`w-4.5 h-4.5 text-slate-800 transition-transform duration-300 ${isClicked ? "rotate-90 text-blue-600" : ""}`} />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right side: Stuck Sticky Post-it Note (Visible on Desktop next to Topics) */}
                <div className="hidden lg:block shrink-0 rotate-2 hover:rotate-0 transition-transform duration-300 relative mt-6">
                  {/* Masking tape effect */}
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-16 h-6 bg-slate-200/50 backdrop-blur-sm border border-slate-900/10 -rotate-3 z-10 shadow-sm" />
                  
                  <div className="bg-[#FEF9C3] border-2 border-slate-900 p-5 rounded-md shadow-[4px_4px_0px_#000000] w-52 relative">
                    <span className="text-[10px] font-black text-amber-700 font-geist tracking-widest uppercase block mb-1">
                      STUDY GUIDE
                    </span>
                    <p className="font-handwritten text-xl text-slate-800 leading-tight">
                      Click any topic card on the whiteboard! A details pane will draw at the bottom with your resources & solving paths.
                    </p>
                    <div className="absolute bottom-1 right-2 text-red-500 font-handwritten text-lg font-bold">
                      ★
                    </div>
                  </div>
                </div>

              </div>

              {/* SECTION C: Topic Details Window (Renders below dynamically when a topic is clicked) */}
              <AnimatePresence mode="wait">
                {selectedTopic && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.3 }}
                    className="border-4 border-dashed border-slate-900 bg-white rounded-2xl p-6 md:p-8 shadow-[6px_6px_0px_#000000] relative overflow-hidden"
                  >
                    {/* Outline indicator tag */}
                    <div className="absolute top-0 left-0 bg-red-500 text-white text-[9px] font-black uppercase tracking-widest font-geist px-4 py-1.5 rounded-br-lg border-r-2 border-b-2 border-slate-900">
                      Lesson Window Details
                    </div>

                    <div className="mt-4 space-y-5">
                      
                      {/* Flex header */}
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-2 border-b-2 border-slate-100 pb-3">
                        <div>
                          <h3 className="font-syne text-lg md:text-xl font-bold text-slate-900 uppercase tracking-tight">
                            {selectedTopic.name}
                          </h3>
                          <span className="text-[10px] font-bold text-slate-400 font-geist uppercase block mt-0.5">
                            Syllabus: {selectedTopic.difficulty}
                          </span>
                        </div>
                        
                        <div className="bg-[#ECFDF5] border-2 border-slate-900 rounded-lg px-2.5 py-1 shrink-0 font-handwritten text-sm text-emerald-700 font-bold rotate-[-1deg]">
                          ✓ In Progress
                        </div>
                      </div>

                      {/* Topic description */}
                      <p className="text-xs text-slate-650 leading-relaxed font-inter border-b border-slate-100 pb-4">
                        {selectedTopic.desc}
                      </p>

                      {/* Two Options: 1 Resources, 2 Solve Puzzles */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        
                        {/* Option 1: Study Resources */}
                        <Link href={selectedTopic.resourcesLink}>
                          <div className="bg-[#EFF6FF] border-2 border-slate-900 rounded-xl p-4 cursor-pointer hover:shadow-[4px_4px_0px_#2563eb] shadow-[2px_2px_0px_#000000] transition-all flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-blue-500 border-2 border-slate-900 flex items-center justify-center text-white shrink-0 shadow-sm">
                                <BookOpen className="w-4 h-4" />
                              </div>
                              <div>
                                <h5 className="font-geist text-xs font-black text-slate-900 uppercase">1. RESOURCES</h5>
                                <p className="text-[10px] text-slate-500 font-inter mt-0.5 font-semibold">HD video and technical reading notes</p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-900 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </Link>

                        {/* Option 2: Solve Puzzles */}
                        <Link href={selectedTopic.puzzlesLink}>
                          <div className="bg-[#ECFDF5] border-2 border-slate-900 rounded-xl p-4 cursor-pointer hover:shadow-[4px_4px_0px_#059669] shadow-[2px_2px_0px_#000000] transition-all flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-white shrink-0 shadow-sm">
                                <Trophy className="w-4 h-4" />
                              </div>
                              <div>
                                <h5 className="font-geist text-xs font-black text-slate-900 uppercase">2. SOLVE PUZZLES</h5>
                                <p className="text-[10px] text-slate-500 font-inter mt-0.5 font-semibold">Solve interactive gauntlet positions</p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-900 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </Link>

                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>


            </div>
          </div>

        </main>

        {/* RIGHT SIDE SIDEBAR: Beautiful contrasting dark Grandmaster layout matching the mockup */}
        <aside className="w-[380px] shrink-0 p-6 flex flex-col gap-6 border-l border-slate-800 hidden xl:flex h-[calc(100vh-80px)] sticky top-20 overflow-y-auto bg-slate-950 text-[#dae2fd] no-scrollbar rounded-2xl shadow-2xl">
          
          {/* Consistency Streak Heatmap widget */}
          <div className="bg-slate-900/60 border border-slate-850 p-5 rounded-xl shadow-lg">
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-geist font-black text-sm uppercase tracking-wider text-slate-200 flex items-center gap-2">
                <Flame className="w-4.5 h-4.5 text-[#ffb95f]" /> Visit Streak Calendar
              </h4>
              <Info className="w-4 h-4 text-slate-550 cursor-pointer" />
            </div>
            
            <div className="text-xs font-black text-slate-350 uppercase tracking-widest font-geist mb-4 block">
              📅 May 2026
            </div>

            {/* Streak Grid Calendar */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {["MO", "TU", "WE", "TH", "FR", "SA", "SU"].map((day) => (
                <div key={day} className="text-xs font-extrabold text-slate-400 text-center font-geist">
                  {day}
                </div>
              ))}
              {Array.from({ length: 31 }).map((_, index) => {
                const dayNum = index + 1;
                // Streak Calendar mock matches wireframe: days 1-17 completed (red cross checkmarks or custom tags)
                const isCompleted = activeDays.includes(dayNum);
                const isToday = dayNum === 17;

                return (
                  <div
                    key={index}
                    className={`aspect-square rounded-full flex items-center justify-center text-xs font-extrabold font-geist transition-all ${
                      isToday
                        ? "bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/30"
                        : isCompleted
                          ? "bg-rose-500/20 text-rose-400 border border-rose-500/40"
                          : "bg-slate-800/40 text-slate-400"
                    }`}
                    title={`Day ${dayNum}`}
                  >
                    {isCompleted ? "✓" : dayNum}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Overall Progress circular meter */}
          <div className="bg-slate-900/60 border border-slate-850 p-5 rounded-xl shadow-lg flex flex-col items-center text-center">
            <h4 className="font-geist font-black text-sm uppercase tracking-wider text-slate-200 mb-4 flex items-center gap-2">
              <Target className="w-4.5 h-4.5 text-emerald-400" /> Overall Progress
            </h4>
            
            <div className="relative inline-flex items-center justify-center mb-3">
              <svg className="transform -rotate-90" width={100} height={100}>
                {/* Track */}
                <circle
                  className="text-slate-800"
                  strokeWidth={8}
                  stroke="currentColor"
                  fill="transparent"
                  r={40}
                  cx={50}
                  cy={50}
                />
                {/* Progress */}
                <circle
                  className="text-[#ffb95f] transition-all duration-700 ease-out"
                  strokeWidth={8}
                  strokeDasharray={2 * Math.PI * 40}
                  strokeDashoffset={2 * Math.PI * 40 - (53 / 100) * (2 * Math.PI * 40)}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r={40}
                  cx={50}
                  cy={50}
                />
              </svg>
              <span className="absolute text-lg font-black text-white font-geist">
                53%
              </span>
            </div>

            <div className="font-geist text-sm font-black text-white">253 / 474 Completed</div>
            <div className="text-xs text-slate-400 uppercase tracking-widest font-geist font-bold mt-1.5">Study syllabus ratio</div>
          </div>

          {/* Goal ranges breakdown lines */}
          <div className="bg-slate-900/60 border border-slate-850 p-4 rounded-xl shadow-lg mt-auto text-sm font-geist">
            <div className="space-y-2 font-bold font-geistmono">
              <div className="flex items-center justify-between text-[#4edea3]">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#4edea3]" /> Easy</span>
                <span>112 / 152</span>
              </div>
              <div className="flex items-center justify-between text-[#ffb95f]">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#ffb95f]" /> Medium</span>
                <span>102 / 186</span>
              </div>
              <div className="flex items-center justify-between text-rose-400">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-400" /> Hard</span>
                <span>39 / 136</span>
              </div>
            </div>
          </div>

        </aside>
      </div>

      {/* Mobile navigation bottom bar */}
      <BottomNav theme="luxe" />
    </div>
  );
}
