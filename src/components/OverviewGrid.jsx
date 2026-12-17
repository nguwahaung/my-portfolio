"use client";

import Image from "next/image";
import cornerWhiteAsset from "../../public/corner-white.png";
import yeMyatMinAsset from "../../public/ye-myat-min.jpeg";
import linkedinAsset from "../../public/linkedin.svg";
import { Reveal } from "@/components/Reveal";
import { Star, ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { SITE } from "@/config/site";
import { PROFILE_IMAGE } from "@/config/assets";
import { COLORS } from "@/config/theme";

const textPrimary = COLORS.textPrimaryHome;
const textSecondary = COLORS.textSecondary;

const itemEntrance = { opacity: 0, y: 16, scale: 0.96 };

export function OverviewGrid() {
  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="focus-reveal grid lg:grid-cols-5 gap-6 md:gap-5"
        >
          <div className="flex flex-col gap-4 md:gap-5 lg:col-span-3 w-full">
            <Reveal
              as="article"
              entrance="paint"
              initial={itemEntrance}
              viewport={{ margin: "-60px" }}
              className="rounded-2xl bg-white overflow-hidden flex-1 flex flex-col"
            >
              <div className="relative">
                <div className="relative aspect-6/3 min-h-[150px]">
                  <Image
                    src={PROFILE_IMAGE}
                    alt={SITE.displayName}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 60vw, 480px"
                  />
                  <Image
                    src={cornerWhiteAsset.src}
                    alt=""
                    width={200}
                    height={80}
                    aria-hidden="true"
                    className="hidden sm:block absolute -bottom-0.5 right-0 w-1/2 h-20 overflow-visible"
                  />
                </div>
                <div className="z-10 mx-5 mt-4 w-fit max-w-[calc(100%_-_2.5rem)] px-4 py-2 rounded-full text-primary text-sm font-normal text-center bg-background sm:absolute sm:bottom-1 sm:right-3 sm:m-0 sm:max-w-[calc(100%_-_1.5rem)]">
                  {SITE.tagline}
                </div>
              </div>
              <div className="p-5 md:p-6 flex-1">
                <h2
                  className="text-xl font-medium mb-3"
                  style={{ color: textPrimary }}
                >
                  Hi, I&apos;m {SITE.displayName}
                </h2>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: textSecondary }}
                >
                  I’m a {SITE.jobTitle} with {SITE.experienceYears}+ years in
                  digital design, focused on fintech and B2B SaaS.
                  <br />
                  <br />
                  I’ve designed cross-border payment workflows for WCT Pay,
                  redesigned onboarding and identity verification for KBZPay,
                  and helped establish product design at Better HR. I draw on
                  my background in frontend development and product ownership
                  to work with teams from discovery through implementation.
                </p>
              </div>
            </Reveal>
            <Reveal
              as="article"
              entrance="paint"
              initial={itemEntrance}
              transition={{ delay: 0.08 }}
              viewport={{ margin: "-60px" }}
              className="focus-reveal rounded-2xl bg-white"
            >
              <a
                href="#contact"
                className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 rounded-2xl p-5 md:p-6"
              >
                <span className="size-6 bg-emerald-200 rounded-full shrink-0 relative motion-safe:animate-pulse">
                  <span
                    className="size-3 rounded-full bg-emerald-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    aria-hidden
                  />
                </span>
                <span className="w-px h-10 bg-border/50 hidden md:inline-block"></span>
                <div className="min-w-0">
                  <h2 className="font-semibold" style={{ color: textPrimary }}>
                    Let&apos;s Connect
                  </h2>
                  <div className="flex items-center justify-between md:gap-4">
                    <div
                      className="text-sm font-normal"
                      style={{ color: textSecondary }}
                    >
                      {SITE.availability}
                    </div>

                    <ArrowRight
                      className="size-5 shrink-0 text-[#242424] group-hover:opacity-70 group-focus-visible:opacity-70 transition-[transform,opacity] duration-150 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
                      strokeWidth={2}
                    />
                  </div>
                </div>
              </a>
            </Reveal>
          </div>

          <div className="flex flex-col gap-4 md:gap-5 lg:col-span-2 w-full">
            <Reveal
              as="article"
              entrance="paint"
              initial={itemEntrance}
              transition={{ delay: 0.16 }}
              viewport={{ margin: "-60px" }}
              className="rounded-2xl bg-white p-5 md:p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6">
                <span
                  className="font-medium shrink-0 md:w-[80px]"
                  style={{ color: textPrimary }}
                >
                  {SITE.experienceYears}+ Years
                </span>
                <span className="w-px h-10 bg-border/50 hidden md:inline-block"></span>
                <ul
                  className="list-disc pl-2 text-sm font-normal"
                  style={{ color: textSecondary }}
                >
                  {SITE.roles.map((role) => <li key={role}>{role}</li>)}
                </ul>
              </div>
            </Reveal>

            <Reveal
              as="article"
              entrance="paint"
              initial={itemEntrance}
              transition={{ delay: 0.24 }}
              viewport={{ margin: "-60px" }}
              className="rounded-2xl bg-white p-5 md:p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6">
                <span
                  className="text-sm md:text-base font-medium shrink-0 md:w-[80px]"
                  style={{ color: textSecondary }}
                >
                  Domain Focus
                </span>
                <span className="w-px h-10 bg-border/50 hidden md:inline-block"></span>
                <ul
                  className="text-sm font-normal pl-2 list-disc"
                  style={{ color: textSecondary }}
                >
                  {SITE.domains.map((domain) => <li key={domain}>{domain}</li>)}
                </ul>
              </div>
            </Reveal>

            <Reveal
              as="article"
              entrance="paint"
              initial={itemEntrance}
              transition={{ delay: 0.32 }}
              viewport={{ margin: "-60px" }}
              className="rounded-2xl bg-white p-5 md:p-6 lg:flex lg:flex-1 lg:flex-col"
            >
              <div className="flex gap-2 mb-2 bg-background rounded-full px-3 py-2 w-fit">
                <Star className="size-4 fill-[#f97316] text-[#f97316] shrink-0" />
                <span
                  className="text-sm font-medium text-center"
                  style={{ color: textPrimary }}
                >
                  Endorsed by founders and peers
                </span>
              </div>
              <p
                className="text-sm md:text-sm leading-relaxed mb-2 pt-4 pb-6"
                style={{ color: textSecondary }}
              >
                I am happy to recommend {SITE.displayName}, a great UI/UX designer with a
                talent for coding. She has the ability to blend aesthetics and
                functionality very well, creating good experiences for users.
                She will be an asset to any organisation that she joins.
              </p>
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-muted overflow-hidden shrink-0">
                    <Image
                      src={yeMyatMinAsset.src}
                      alt="Ye Myat Min"
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p
                      className="font-medium text-base"
                      style={{ color: textPrimary }}
                    >
                      Ye Myat Min
                    </p>
                    <p className="text-sm" style={{ color: textSecondary }}>
                      CEO, nexlabs
                    </p>
                  </div>
                </div>

                <Image src={linkedinAsset.src} alt="LinkedIn" width={32} height={32} />
              </div>
            </Reveal>
          </div>
        </div>

        <div className="text-center mt-10">
          <Button
            variant="iconNavigation"
            size="icon-lg"
            aria-label="Scroll down"
            className="rounded-full border-0 shadow-sm size-10 transition-colors duration-150"
            asChild
          >
            <a href="#services">
              <ArrowDown className="size-5" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
