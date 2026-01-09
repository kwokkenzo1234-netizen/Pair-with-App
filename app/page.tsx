"use client";

import { useState, useEffect, useRef } from "react";
// import { motion } from "framer-motion"; // Disabled for performance
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/toaster";
import { supabase } from "@/lib/supabase";
// import AnimatedShaderBackground from "@/components/ui/animated-shader-background";
import {
  Copy,
  Brain,
  Code,
  ArrowRight,
  CheckCircle2,
  Users,
  Sparkles,
  FileCode,
  MessageSquare,
} from "lucide-react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { addToast } = useToast();
  
  // Refs for scroll-triggered animations
  const heroRef = useRef<HTMLDivElement>(null);
  const problemRef = useRef<HTMLDivElement>(null);
  const modesRef = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLDivElement>(null);
  const waitlistRef = useRef<HTMLDivElement>(null);

  // Sound effect function for button hover - tung harmonis
  const playButtonHoverSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = 800; // Higher frequency for "tung" sound
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.05, audioContext.currentTime); // 50% volume
      gainNode.gain.exponentialRampToValueAtTime(0.005, audioContext.currentTime + 0.1);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
    } catch (error) {
      // Silently fail if audio context is not available
      console.debug('Audio context not available');
    }
  };

  // Sound effect function for success - tuing sound
  const playSuccessSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const now = audioContext.currentTime;
      
      // Create harmonious ascending notes for success sound
      const note1 = audioContext.createOscillator();
      const note2 = audioContext.createOscillator();
      const note3 = audioContext.createOscillator();
      
      const gain1 = audioContext.createGain();
      const gain2 = audioContext.createGain();
      const gain3 = audioContext.createGain();
      
      // First note - C
      note1.frequency.value = 523.25; // C5
      note1.type = 'sine';
      gain1.gain.setValueAtTime(0.075, now); // 50% volume
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      
      // Second note - E
      note2.frequency.value = 659.25; // E5
      note2.type = 'sine';
      gain2.gain.setValueAtTime(0, now);
      gain2.gain.setValueAtTime(0.075, now + 0.05); // 50% volume
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      
      // Third note - G
      note3.frequency.value = 783.99; // G5
      note3.type = 'sine';
      gain3.gain.setValueAtTime(0, now);
      gain3.gain.setValueAtTime(0.075, now + 0.1); // 50% volume
      gain3.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      
      note1.connect(gain1);
      note2.connect(gain2);
      note3.connect(gain3);
      gain1.connect(audioContext.destination);
      gain2.connect(audioContext.destination);
      gain3.connect(audioContext.destination);
      
      note1.start(now);
      note1.stop(now + 0.2);
      note2.start(now + 0.05);
      note2.stop(now + 0.25);
      note3.start(now + 0.1);
      note3.stop(now + 0.3);
    } catch (error) {
      console.debug('Audio context not available');
    }
  };

  // Sound effect function for card hover - crunchy click sound
  const playClickSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const now = audioContext.currentTime;
      
      // Create multiple oscillators for crunchy layered sound
      const click1 = audioContext.createOscillator();
      const click2 = audioContext.createOscillator();
      const click3 = audioContext.createOscillator();
      
      const gain1 = audioContext.createGain();
      const gain2 = audioContext.createGain();
      const gain3 = audioContext.createGain();
      
      // First click - high frequency sharp pop
      click1.frequency.value = 1200;
      click1.type = 'square';
      gain1.gain.setValueAtTime(0.075, now); // 50% volume
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      
      // Second click - mid frequency body
      click2.frequency.value = 600;
      click2.type = 'sawtooth';
      gain2.gain.setValueAtTime(0.05, now); // 50% volume
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      
      // Third click - low frequency thump
      click3.frequency.value = 200;
      click3.type = 'square';
      gain3.gain.setValueAtTime(0.04, now); // 50% volume
      gain3.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      
      // Connect all oscillators
      click1.connect(gain1);
      click2.connect(gain2);
      click3.connect(gain3);
      gain1.connect(audioContext.destination);
      gain2.connect(audioContext.destination);
      gain3.connect(audioContext.destination);
      
      // Start and stop all at slightly different times for crunch
      click1.start(now);
      click1.stop(now + 0.05);
      click2.start(now + 0.01);
      click2.stop(now + 0.08);
      click3.start(now + 0.02);
      click3.stop(now + 0.1);
    } catch (error) {
      // Silently fail if audio context is not available
      console.debug('Audio context not available');
    }
  };

  // Intersection Observer for scroll-triggered animations (re-triggers on every scroll)
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    // Helper function to trigger animation (removes and re-adds class to restart animation)
    const triggerAnimation = (element: HTMLElement, className: string, delay?: string) => {
      element.classList.remove(className);
      // Force reflow
      void element.offsetWidth;
      if (delay) {
        element.style.animationDelay = delay;
      }
      element.style.animationFillMode = 'both';
      element.classList.add(className);
    };

    // Create observer that re-triggers animation every time element enters viewport
    const createRepeatingObserver = (
      ref: React.RefObject<HTMLElement>, 
      className: string,
      delay?: string
    ) => {
      if (!ref.current) return;
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              triggerAnimation(entry.target as HTMLElement, className, delay);
            }
          });
        },
        { threshold: 0.1 }
      );
      
      observer.observe(ref.current);
      observers.push(observer);
    };

    // Hero section animations
    if (heroRef.current) {
      const heroElements = heroRef.current.querySelectorAll('.hero-animate');
      heroElements.forEach((el, index) => {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                triggerAnimation(
                  entry.target as HTMLElement,
                  'animate-fade-in-up',
                  `${(index + 1) * 0.1}s`
                );
              }
            });
          },
          { threshold: 0.1 }
        );
        observer.observe(el);
        observers.push(observer);
      });
    }

    // Problem cards
    createRepeatingObserver(problemRef, 'animate-fade-in-up');
    
    // Two modes cards
    if (modesRef.current) {
      const leftCard = modesRef.current.querySelector('.mode-left');
      const rightCard = modesRef.current.querySelector('.mode-right');
      
      if (leftCard) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                triggerAnimation(entry.target as HTMLElement, 'animate-slide-in-left', '0.1s');
              }
            });
          },
          { threshold: 0.1 }
        );
        observer.observe(leftCard);
        observers.push(observer);
      }
      
      if (rightCard) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                triggerAnimation(entry.target as HTMLElement, 'animate-slide-in-right', '0.2s');
              }
            });
          },
          { threshold: 0.1 }
        );
        observer.observe(rightCard);
        observers.push(observer);
      }
    }

    // How it works section
    createRepeatingObserver(howItWorksRef, 'animate-fade-in-up');

    // Waitlist form section
    if (waitlistRef.current) {
      const waitlistElements = waitlistRef.current.querySelectorAll('.waitlist-animate');
      waitlistElements.forEach((el, index) => {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                triggerAnimation(
                  entry.target as HTMLElement,
                  'animate-fade-in-up',
                  `${(index + 1) * 0.1}s`
                );
              }
            });
          },
          { threshold: 0.1 }
        );
        observer.observe(el);
        observers.push(observer);
      });
    }

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  // Add hover sound effect to cards
  useEffect(() => {
    const cards = document.querySelectorAll('.card-hover-sound');
    
    const handleMouseEnter = () => {
      playClickSound();
    };

    cards.forEach((card) => {
      card.addEventListener('mouseenter', handleMouseEnter);
    });

    return () => {
      cards.forEach((card) => {
        card.removeEventListener('mouseenter', handleMouseEnter);
      });
    };
  }, []);

  // Add hover sound effect to buttons
  useEffect(() => {
    const buttons = document.querySelectorAll('.button-hover-sound');
    
    const handleMouseEnter = () => {
      playButtonHoverSound();
    };

    buttons.forEach((button) => {
      button.addEventListener('mouseenter', handleMouseEnter);
    });

    return () => {
      buttons.forEach((button) => {
        button.removeEventListener('mouseenter', handleMouseEnter);
      });
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      addToast({
        title: "Email tidak valid",
        description: "Silakan masukkan alamat email yang valid.",
        variant: "error",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Check if Supabase is configured
      if (!supabase) {
        throw new Error("SUPABASE_NOT_CONFIGURED");
      }

      const { error } = await supabase!.from("waitlist").insert([{ email }]);

      if (error) {
        // Check if it's a duplicate email error (PostgreSQL unique constraint violation)
        if (error.code === "23505" || error.message.includes("duplicate") || error.message.includes("unique")) {
          addToast({
        title: "Sudah terdaftar!",
        description: "Email ini sudah terdaftar. Kami akan memberitahu saat Pair siap.",
            variant: "success",
          });
          playSuccessSound(); // Play success sound effect
          setEmail("");
          return;
        }
        // For other errors, throw to be caught by catch block
        throw error;
      }

      addToast({
        title: "Kamu sudah terdaftar!",
        description: "Kami akan memberitahu saat Pair siap.",
        variant: "success",
      });
      playSuccessSound(); // Play success sound effect
      setEmail("");
    } catch (error: any) {
      // Handle network errors or Supabase connection issues
      if (error?.message?.includes("fetch") || error?.message?.includes("network")) {
        addToast({
        title: "Error koneksi",
        description: "Silakan periksa koneksi internet dan coba lagi.",
          variant: "error",
        });
      } else if (error?.message === "SUPABASE_NOT_CONFIGURED" || error?.code === "PGRST116") {
        addToast({
        title: "Konfigurasi diperlukan",
        description: "Supabase belum dikonfigurasi. Silakan tambahkan kredensial ke .env.local",
          variant: "error",
        });
      } else {
        addToast({
        title: "Terjadi kesalahan",
        description: error?.message || "Silakan coba lagi nanti.",
          variant: "error",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Animations removed for better performance

  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      {/* A. Hero Section */}
      <section className="relative z-10 bg-black container mx-auto px-4 py-24 sm:py-32 lg:py-40 overflow-hidden">
        {/* Background hitam di bagian atas dan luar */}
        <div className="absolute inset-0 bg-black -z-20" />
        
        {/* Grid background dengan gradient - hanya di hero section */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          {/* Gradient background: biru muda → biru tua → putih */}
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, rgba(173, 216, 230, 0.15), rgba(79, 140, 255, 0.25), rgba(255, 255, 255, 0.1))'
            }}
          />
          {/* Grid pattern dengan efek matahari di selatan - lebih transparan */}
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 80% 40% at 50% 100%, rgba(173, 216, 230, 0.4) 0%, rgba(173, 216, 230, 0.2) 30%, transparent 70%),
                linear-gradient(rgba(79, 140, 255, 0.1) 1px, transparent 1px), 
                linear-gradient(90deg, rgba(79, 140, 255, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '100% 100%, 40px 40px, 40px 40px',
              backgroundPosition: 'center bottom, 0 0, 0 0'
            }}
          />
        </div>
        <div className="mx-auto max-w-4xl text-center relative z-10" ref={heroRef}>
          <div>
            {/* Garis titik pudar di atas teks "Berhenti" */}
            <div className="mb-8 flex justify-center relative hero-animate">
              <div 
                className="h-px w-full max-w-lg relative"
                style={{
                  background: 'repeating-linear-gradient(to right, rgba(79, 140, 255, 0.5) 0px, rgba(79, 140, 255, 0.5) 4px, transparent 4px, transparent 8px)',
                  maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 15%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.3) 85%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 15%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.3) 85%, transparent 100%)'
                }}
              />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-tight hero-animate">
              Berhenti menyalin kode.
              <br />
              <span className="bg-gradient-to-r from-primary via-[#5BA3FF] to-secondary bg-clip-text text-transparent">
                Mulai memahaminya.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl max-w-2xl mx-auto hero-animate">
              Pair adalah teman coding yang tenang dan bijak. Belajar berpikir seperti
              senior engineer—bukan hanya copy-paste dari AI.
            </p>

            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row hero-animate">
              <Button
                size="lg"
                onClick={() => scrollToSection("waitlist-form")}
                className="w-full sm:w-auto px-8 h-12 text-base font-medium rounded-lg bg-primary hover:bg-primary/90 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg button-hover-sound"
              >
                Daftar Waitlist
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("features")}
                className="w-full sm:w-auto px-8 h-12 text-base font-medium rounded-lg border-border/50 bg-black text-foreground hover:bg-black/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg button-hover-sound"
              >
                Lihat Cara Kerjanya
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* B. Social Proof */}
      <section className="relative z-10 container mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-8">
            Dipercaya oleh pengguna awal
          </p>
          <div className="flex items-center justify-center gap-8 opacity-70">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">100+ developer</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Akses awal</span>
            </div>
          </div>
        </div>
      </section>

      {/* C. The Problem & Solution */}
      <section id="features" className="relative z-10 container mx-auto px-4 py-24 sm:py-32">
        {/* Problem Cards */}
        <div className="mx-auto max-w-6xl" ref={problemRef}>
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
              Masalahnya
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Kamu tahu perjuangannya. Inilah yang menghambatmu.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <Card className="h-full border-2 border-border/30 bg-card/30 transition-all duration-300 hover:border-destructive hover:shadow-lg hover:shadow-destructive/20 card-hover-sound">
                <CardContent className="p-8">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-destructive/10">
                    <Copy className="h-7 w-7 text-destructive" />
                  </div>
                  <CardTitle className="mb-3 text-xl font-semibold">Jebakan Copy-Paste</CardTitle>
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    Kamu menyalin kode dari AI tapi tidak paham kenapa bisa bekerja. Saat
                    rusak, kamu bingung.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="h-full border-2 border-border/30 bg-card/30 transition-all duration-300 hover:border-destructive hover:shadow-lg hover:shadow-destructive/20 card-hover-sound">
                <CardContent className="p-8">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-destructive/10">
                    <Brain className="h-7 w-7 text-destructive" />
                  </div>
                  <CardTitle className="mb-3 text-xl font-semibold">Jawaban yang Membingungkan</CardTitle>
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    Terlalu banyak informasi, terlalu cepat. Kamu butuh panduan, bukan
                    dump dokumentasi.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="h-full border-2 border-border/30 bg-card/30 transition-all duration-300 hover:border-destructive hover:shadow-lg hover:shadow-destructive/20 card-hover-sound">
                <CardContent className="p-8">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-destructive/10">
                    <Code className="h-7 w-7 text-destructive" />
                  </div>
                  <CardTitle className="mb-3 text-xl font-semibold">Tidak Ada Jalur Belajar</CardTitle>
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    Kamu loncat-loncat antar tutorial tanpa membangun pemahaman nyata.
                    Progress terasa acak.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Two Modes Section */}
        <div className="mx-auto mt-24 max-w-6xl" ref={modesRef}>
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
              Dua mode. Satu tujuan:{" "}
              <span className="bg-gradient-to-r from-primary via-[#5BA3FF] to-secondary bg-clip-text text-transparent">
                Membuatmu lebih baik.
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pair menyesuaikan dengan level pengalamanmu, memandu pemula dan menantang expert.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {/* Guided Mode Card */}
            <Card className="border-2 border-border/30 bg-card/30 transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20 mode-left card-hover-sound">
              <CardContent className="p-8">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                  <Brain className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="mb-3 text-2xl font-bold">Mode Terpandu</CardTitle>
                <CardDescription className="mb-6 text-base leading-relaxed">
                  Untuk pemula yang ingin belajar cepat tanpa tetap nyaman.
                </CardDescription>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      Lebih banyak pertanyaan untuk membantu kamu berpikir melalui masalah
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      Penjelasan kaya konteks tentang pola umum
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      Analogi dan reasoning, bukan hanya cuplikan kode
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Companion Mode Card */}
            <Card className="border-2 border-secondary/30 bg-card/30 transition-all duration-300 hover:border-secondary hover:shadow-lg hover:shadow-secondary/20 mode-right card-hover-sound">
              <CardContent className="p-8">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-secondary/10">
                  <Code className="h-7 w-7 text-secondary" />
                </div>
                <CardTitle className="mb-3 text-2xl font-bold">Mode Pendamping</CardTitle>
                <CardDescription className="mb-6 text-base leading-relaxed">
                  Untuk developer berpengalaman yang butuh partner yang tajam dan minimal.
                </CardDescription>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      Interupsi minimal, dampak maksimal
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      Fokus pada intent, trade-off, dan edge case
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      Tenang tapi tajam—seperti senior engineer di sampingmu
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Bagaimana Pair Bekerja */}
      <section className="relative z-10 container mx-auto px-4 py-24 sm:py-32" ref={howItWorksRef}>
        <div className="mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
              Pertanyaan yang Membuatmu Berpikir Lebih Dalam
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pair tidak hanya memberitahu apa yang harus dikode. Pair mengajukan pertanyaan yang menajamkan pemikiranmu.
            </p>
          </div>

          {/* Code Editor Mockup */}
          <Card className="border border-border/50 bg-card/50 overflow-hidden mb-6">
            <div className="bg-muted/30 border-b border-border/50 px-4 py-3 flex items-center gap-2">
              {/* Traffic lights (macOS style) */}
              <div className="flex items-center gap-1.5 mr-2">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
              </div>
              <FileCode className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground font-mono">handler.js</span>
            </div>
            <CardContent className="p-0">
              <div className="bg-card p-6 font-mono text-sm">
                <div className="space-y-1">
                  <div className="flex items-start gap-4">
                    <span className="text-muted-foreground/50 select-none w-8 text-right">1</span>
                    <code className="text-foreground">
                      <span className="text-primary">const</span>{" "}
                      <span className="text-foreground">handleSubmit</span>{" "}
                      <span className="text-primary">=</span>{" "}
                      <span className="text-primary">async</span>{" "}
                      <span className="text-foreground">(</span>
                      <span className="text-foreground">data</span>
                      <span className="text-foreground">)</span>{" "}
                      <span className="text-primary">=&gt;</span>{" "}
                      <span className="text-foreground">{"{"}</span>
                    </code>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-muted-foreground/50 select-none w-8 text-right">2</span>
                    <code className="text-muted-foreground">
                      {"  "}
                      <span className="text-[#87CEEB] bg-[#87CEEB]/20 px-1 rounded">// Apa yang terjadi jika data tidak valid?</span>
                    </code>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-muted-foreground/50 select-none w-8 text-right">3</span>
                    <code className="text-foreground">
                      {"  "}
                      <span className="text-primary">const</span>{" "}
                      <span className="text-foreground">result</span>{" "}
                      <span className="text-primary">=</span>{" "}
                      <span className="text-primary">await</span>{" "}
                      <span className="text-foreground">api</span>
                      <span className="text-foreground">.</span>
                      <span className="text-foreground">create</span>
                      <span className="text-foreground">(</span>
                      <span className="text-foreground">data</span>
                      <span className="text-foreground">)</span>
                      <span className="text-foreground">;</span>
                    </code>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-muted-foreground/50 select-none w-8 text-right">4</span>
                    <code className="text-foreground">
                      {"  "}
                      <span className="text-primary">return</span>{" "}
                      <span className="text-foreground">result</span>
                      <span className="text-foreground">;</span>
                    </code>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-muted-foreground/50 select-none w-8 text-right">5</span>
                    <code className="text-foreground">
                      <span className="text-foreground">{"}"}</span>
                      <span className="text-foreground">;</span>
                    </code>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pair Asks Section - Separated Card */}
          <Card className="border border-border/50 bg-card/50 overflow-hidden relative">
            {/* Gradient border top */}
            <div 
              className="absolute top-0 left-0 right-0 h-[1px] z-10"
              style={{
                background: 'linear-gradient(to right, transparent, hsl(218 100% 66%), hsl(160 47% 51%), transparent)'
              }}
            />
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  <MessageSquare className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground mb-2">Pair bertanya:</p>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    &ldquo;Apa yang terjadi jika data tidak valid? Haruskah kita validasi sebelum
                    atau di dalam handler?&rdquo;
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* E. Bottom CTA (The Trap) */}
      <section
        id="waitlist-form"
        className="relative z-10 container mx-auto px-4 py-24 sm:py-32"
        ref={waitlistRef}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl mb-6 waitlist-animate">
            Siap menyelesaikan{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              masalah copy-paste
            </span>
            ?
          </h2>
          <p className="text-lg text-muted-foreground sm:text-xl mb-10 waitlist-animate">
            Daftar waitlist dan jadilah yang pertama merasakan Pair.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 waitlist-animate">
            <div className="flex flex-col gap-4 sm:flex-row">
              <Input
                type="email"
                placeholder="Masukkan email Anda"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 w-full text-base sm:flex-1"
                disabled={isLoading}
              />
              <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="h-12 w-full text-base sm:w-auto sm:px-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg button-hover-sound"
              >
                {isLoading ? "Mendaftar..." : "Dapatkan Akses Awal"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>

          <p className="mt-4 text-sm text-muted-foreground">
            Tanpa spam. Bisa berhenti kapan saja.
          </p>
        </div>
      </section>
    </main>
  );
}
