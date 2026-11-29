"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const processes = [
  {
    num: "01",
    title: "Requirement Gathering",
    desc: "I offer a range of professional services designed to meet your business needs with precision and creativity, Project structure.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80",
  },
  {
    num: "02",
    title: "Planning & Research",
    desc: "Analyzing project scope, defining milestones, and creating detailed roadmaps to ensure successful delivery within timelines.",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&q=80",
  },
  {
    num: "03",
    title: "Development Phase",
    desc: "Writing clean, efficient code with modern technologies while maintaining best practices and performance standards.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
  },
  {
    num: "04",
    title: "Maintenance & Support",
    desc: "Providing ongoing support, updates, and optimizations to keep your application running smoothly and securely.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
  },
];

export default function WorkProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [activeIndex, setActiveIndex] = useState(0);

  // Title reveal
  useEffect(() => {
    if (!titleRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Horizontal scroll animation
  useEffect(() => {
    if (!sliderRef.current || !containerRef.current || !sectionRef.current) return;

    const slider = sliderRef.current;

    const ctx = gsap.context(() => {
      const cards = slider.querySelectorAll<HTMLElement>(".process-card");

      const tween = gsap.to(slider, {
        x: () => -(slider.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: () => `+=${Math.max(slider.scrollWidth - window.innerWidth, window.innerHeight)}`,
          scrub: 0.5,
          pin: containerRef.current,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 10,
          onUpdate: () => {
            const viewportCenter = window.innerWidth / 2;
            let closestIndex = 0;
            let closestDist = Infinity;

            cards.forEach((card, idx) => {
              const rect = card.getBoundingClientRect();
              const cardCenter = rect.left + rect.width / 2;
              const dist = Math.abs(cardCenter - viewportCenter);
              if (dist < closestDist) {
                closestDist = dist;
                closestIndex = idx;
              }
            });

            setActiveIndex(closestIndex);
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger ?? null;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleStepClick = (index: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const targetY = st.start + (st.end - st.start) * (index / (processes.length - 1));
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} id="workprocess" className="relative bg-background overflow-x-clip">
      {/* Section Title */}
      <div
        ref={titleRef}
        className="text-center pt-20 sm:pt-28 lg:pt-32 pb-8 px-4 relative z-10"
      >
        <span className="inline-block text-sm sm:text-base font-medium text-foreground/50 uppercase tracking-widest mb-4">
          How I Work
        </span>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground tracking-tight">
          Work Process
        </h2>
      </div>

      {/* Pinned Horizontal Slider Container */}
      <div ref={containerRef} className="relative h-screen w-full overflow-hidden">
        <div
          ref={sliderRef}
          className="flex h-screen items-center gap-8 sm:gap-12 lg:gap-16 pl-20 sm:pl-28 lg:pl-36 pr-12 sm:pr-20 lg:pr-28 w-max"
        >
          {processes.map((process, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={process.num}
                className="process-card relative flex-shrink-0 w-[86vw] sm:w-[80vw] lg:w-[68vw] max-w-5xl h-screen flex items-center justify-center pb-14"
              >
                <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-12 w-full">
                  {/* Content */}
                  <div className="flex-1 text-center lg:text-left">
                    <span
                      className={`block text-5xl sm:text-7xl lg:text-8xl font-black mb-4 sm:mb-6 transition-colors duration-300 ${
                        isActive ? "text-foreground" : "text-foreground/15"
                      }`}
                    >
                      {process.num}
                    </span>
                    <h3
                      className={`text-2xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 uppercase tracking-tight transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-30"
                      }`}
                    >
                      {process.title}
                    </h3>
                    <p
                      className={`text-xs sm:text-base text-foreground/60 max-w-md mx-auto lg:mx-0 leading-relaxed uppercase tracking-wide transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-25"
                      }`}
                    >
                      {process.desc}
                    </p>
                  </div>

                  {/* Image */}
                  <div
                    className={`relative w-full max-w-xs sm:max-w-sm lg:max-w-md aspect-[16/10] sm:aspect-[4/3] lg:aspect-[3/4] max-h-[38vh] lg:max-h-[65vh] rounded-2xl overflow-hidden transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-40"
                    }`}
                  >
                    <Image
                      src={process.image}
                      alt={process.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 80vw, (max-width: 1024px) 50vw, 420px"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${
                        isDark ? "from-black/30" : "from-white/15"
                      } via-transparent to-transparent`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pinned Progress Indicator */}
        <div className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
          {processes.map((proc, index) => (
            <button
              key={proc.num}
              type="button"
              aria-label={`Go to step ${proc.num}: ${proc.title}`}
              onClick={() => handleStepClick(index)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === activeIndex
                  ? "w-12 bg-foreground"
                  : "w-4 bg-foreground/20 hover:bg-foreground/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
