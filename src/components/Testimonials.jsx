"use client";

import Image from "next/image";
import zayarAsset from "../../public/zayar.jpeg";
import koChawAsset from "../../public/ko-chaw.jpeg";
import zinThantAsset from "../../public/zin-thant.jpeg";
import thiriAsset from "../../public/thiri.jpeg";
import { ExternalLink, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, fadeUp } from "@/components/Reveal";
import { SOCIAL_LINKS } from "@/config/site";
import { COLORS } from "@/config/theme";

const ZayarImage = zayarAsset.src;
const ThetImage = koChawAsset.src;
const ZinImage = zinThantAsset.src;
const ThiriImage = thiriAsset.src;

const testimonials = [
  {
    quote:
      "I confidently recommend Ngu Wah for any frontend and UI/UX design role. Having collaborated with her for 1.5 years, I can affirm her unwavering dedication and consistent performance. She consistently delivers high-quality work, demonstrating a strong grasp of both frontend development and user experience design principles.",
    name: "Zayar Zy",
    role: "Chief Operating Officer, Better HR",
    avatar: ZayarImage,
  },
  {
    quote:
      "I have the utmost respect and admiration for her as a UI/UX professional. Her talent, dedication and passion for her craft make her a standout in the industry and I am confident that she will continue to achieve great success in her career.",
    name: "Thet Maung Chaw",
    role: "Group Deputy Chief Technology Officer, KBZ Bank",
    avatar: ThetImage,
  },
  {
    quote:
      "I had the pleasure of working with Ngu Wah on several projects at Nexlabs, including a user-friendly online shopping platform designed to enhance the customer experience. Ngu Wah is skilled at explaining design ideas clearly, both to the team and to clients. Her presentation skills made it easier for everyone to understand the design direction, which helped the project move forward smoothly. What I really appreciated is that she doesn’t just complete tasks; she takes initiative, thinks critically, and always tries to improve the final result. Ngu Wah is a talented, reliable, and thoughtful designer. I enjoyed working with her and would be happy to collaborate again in the future.",
    name: "Zin Thant",
    role: "Senior Business Analyst at Block Aero Technologies",
    avatar: ZinImage,
  },
  {
    quote:
      "Ngu Wah Aung has experience in conducting user research to identify pain points and opportunities for improvement. She has a keen eye for detail and can quickly identify areas for improvement in any design project. Her ability to collaborate with cross-functional teams, including developers and product managers, is unparalleled. She ensures that design consistency and feasibility are maintained throughout the project, which leads to a better end-product.",
    name: "Thiri Aung",
    role: "Thoughtworker | MBA",
    avatar: ThiriImage,
    sourceUrl: SOCIAL_LINKS.linkedin.replace(/\/$/, "") + "/details/recommendations/",
  },
];

const textPrimary = COLORS.textPrimaryHome;

const VIEWPORT_HEIGHT = 800;

export function Testimonials() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const [scrollRange, setScrollRange] = useState(800);
  const [scrollEnabled, setScrollEnabled] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    // Keep the first quote intact at the section link's landing position,
    // then finish the travel while the last card is still comfortably on screen.
    offset: ["start start", "end 50%"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 0, -scrollRange, -scrollRange],
  );

  useEffect(() => {
    // Preserve readable, unclipped quotes on phones and with reduced motion.
    const media = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setScrollEnabled(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = contentRef.current;
    if (!el || !window.ResizeObserver) return;
    const measure = () => setScrollRange(Math.max(0, el.scrollHeight - VIEWPORT_HEIGHT));
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="pb-10 pt-20"
      style={{ minHeight: scrollEnabled ? VIEWPORT_HEIGHT + scrollRange - 500 : undefined }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal
          {...fadeUp(16)}
          className="text-center mb-12"
        >
          <span
            className="px-4 py-1.5 rounded-full text-xs font-medium bg-white text-center mx-auto inline-block"
            style={{
              color: textPrimary,
              boxShadow: "0 1px 4px rgba(0, 0, 0, 0.04)",
            }}
          >
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1f2937] mt-4">
            What Colleagues Say
          </h2>
        </Reveal>
        <div
          className="relative max-w-[600px] mx-auto rounded-2xl"
          style={{
            height: scrollEnabled ? VIEWPORT_HEIGHT : "auto",
            overflow: scrollEnabled ? "hidden" : "visible",
            backgroundImage: "linear-gradient(180deg, #fff, #f6f7f9 46%, #fff)",
            backgroundSize: "100% 100%",
          }}
        >
          <motion.div
            ref={contentRef}
            style={{ y: scrollEnabled ? y : 0 }}
            className="p-4 md:p-10 space-y-6 w-full"
          >
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="rounded-2xl bg-white p-5 md:p-8 relative shadow-xs flex flex-col"
              >
                <div className="flex gap-0.5 mb-5" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="size-5 fill-[#fbbf24] text-[#fbbf24] shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-[#323744] text-sm leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                {t.sourceUrl && (
                  <a
                    href={t.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-6 inline-flex w-fit items-center gap-1.5 text-sm text-primary underline underline-offset-4 hover:decoration-2"
                  >
                    Full recommendation on LinkedIn
                    <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
                <div className="flex items-center justify-between gap-4 mt-auto">
                  <div className="flex flex-1 items-center gap-3 min-w-0">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      width={48}
                      height={48}
                      className="size-12 rounded-full object-cover shrink-0 bg-[#e5e7eb]"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-[#1f2937] text-lg">
                        {t.name}
                      </p>
                      <p className="text-sm text-[#6b7280]">
                        {t.role}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fill="none"
                        stroke="#000"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="m13.081 10.712l-4.786-6.71a.6.6 0 0 0-.489-.252H5.28a.6.6 0 0 0-.488.948l6.127 8.59m2.162-2.576l6.127 8.59a.6.6 0 0 1-.488.948h-2.526a.6.6 0 0 1-.489-.252l-4.786-6.71m2.162-2.576l5.842-6.962m-8.004 9.538L5.077 20.25"
                      ></path>
                    </svg>
                  </span>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
