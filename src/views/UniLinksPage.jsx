import Image from "next/image";
import uCoverAsset from "../../public/u-cover.png";
import unilinksThumbnailAsset from "../../public/unilinks/thumbnail.png";
import unilinksGroupPhotoAsset from "../../public/unilinks/group-photo.png";
import unilinksFlow1Asset from "../../public/unilinks/flow1.png";
import unilinksFlow2Asset from "../../public/unilinks/flow2.png";
import unilinksFlow3Asset from "../../public/unilinks/flow3.png";
import unilinksFlow4Asset from "../../public/unilinks/flow4.png";
import unilinksUi1Asset from "../../public/unilinks/ui1.png";
import unilinksUi2Asset from "../../public/unilinks/ui2.png";
import unilinksUi3Asset from "../../public/unilinks/ui3.png";
import unilinksDisplay1Asset from "../../public/unilinks/display-1.jpg";
import unilinksDisplay2Asset from "../../public/unilinks/display-2.jpg";
import unilinksDisplay3Asset from "../../public/unilinks/display-3.jpg";
import { CASE_STUDY_IMAGE_SIZES, CASE_STUDY_GRID_IMAGE_SIZES } from "@/config/caseStudy";
import { Clock, Globe, TabletSmartphone } from "lucide-react";
import { CaseStudyShell } from "@/components/CaseStudyShell";
import { CaseStudySection as Section, CaseStudyQuote, CaseStudyReflection } from "@/components/CaseStudySection";

export function UniLinksPage() {
  return (
    <CaseStudyShell
      coverImage={uCoverAsset.src}
      title="UniLinks All-in-One Study Abroad Platform"
      tags={[
        { icon: <TabletSmartphone className="size-4" />, label: "Web App" },
        { icon: <Globe className="size-4" />, label: "EdTech / Study Abroad Consulting" },
        { icon: <Clock className="size-4" />, label: "Founding → Growth phase" },
      ]}
      liveUrl="https://unilinks.co/"
      thumbnail={{ src: unilinksThumbnailAsset.src, width: 1488, height: 1050 }}
    >
      <Section title="Project Overview">
        <p className="mb-4">
          UniLinks is a student-to-student education platform designed to
          help students discover suitable international programs, understand
          real admission requirements, and receive guidance directly from
          mentors who are already studying the same program at the same
          university. The platform is built around a simple belief:
        </p>
        <CaseStudyQuote>
          Students can help students better than traditional education
          agencies.
        </CaseStudyQuote>
        <p className="mb-4">
          UniLinks removes unnecessary intermediaries and replaces them with
          real experiences, transparent information, and mutual support,
          while also helping existing students earn contribution bonuses to
          support their living costs abroad.
        </p>
      </Section>
      <Section title="Why UniLinks Exists (The Motivation)">
        <p className="mb-4">
          I co-founded UniLinks while pursuing my Master&apos;s degree at
          Harbour.Space, originally as a capstone project. The idea emerged
          from close friends who were informally helping students navigate
          real challenges: unclear admission information, difficulty
          choosing the right programs, financial pressure abroad, and
          reliance on costly, opaque education agencies.
        </p>
        <p className="mb-4">
          Having experienced student life overseas myself, I understood how
          information gaps and financial stress can shape a student&apos;s entire
          academic journey. At the same time, I saw a powerful opportunity:
          existing students already held the knowledge junior students
          needed.
        </p>
        <p className="mb-4">
          UniLinks was created to bridge that gap, enabling students to
          guide students, transparently and sustainably.
        </p>
        <div className="rounded-lg border border-gray-200 bg-white p-2 shadow-xs my-8">
          <div className="overflow-hidden rounded-sm bg-gray-100">
            <Image
              src={unilinksGroupPhotoAsset.src}
              alt="UniLinks team and participants posing together at a group event"
              width={1344}
              height={680}
              sizes={CASE_STUDY_IMAGE_SIZES}
              className="w-full h-auto"
            />
          </div>
        </div>
      </Section>

      <Section title="The Core Problem">
        <p className="mb-4">
          <b>Students lack real, trustworthy admission insight.</b> <br />
          Most rely on marketing-heavy university pages, costly agents, or
          fragmented social content, making it hard to understand what
          studying a program is actually like.
        </p>
        <p className="mb-4">
          <b>International students face financial pressure.</b> <br />
          Many struggle with living costs, have limited work
          options, and want to help others, but lack a structured, ethical
          way to do so.
        </p>
        <p className="mb-4">
          <b>Admissions are still agency-driven and inefficient.</b>
          <br />
          Traditional flows depend on third parties, lack transparency, and
          put business incentives above student experience.
        </p>
        <div className="rounded-lg border border-gray-200 bg-white p-2 shadow-xs my-8">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            <div className="overflow-hidden rounded-sm bg-gray-100">
              <Image
                src={unilinksFlow1Asset.src}
                alt="UniLinks student and mentor personas with goals, needs, and pain points"
                width={710}
                height={474}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>

            <div className="overflow-hidden rounded-sm bg-gray-100">
              <Image
                src={unilinksFlow2Asset.src}
                alt="Student, mentor, and administrator portal responsibilities in UniLinks"
                width={710}
                height={474}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </Section>
      <Section title="Our Approach: A Student-First Admission Model">
        <p className="mb-4">
          That&apos;s why we built UniLinks to redesign the admission journey
          from a student&apos;s perspective. Instead of relying on marketing
          content or third-party agencies, UniLinks connects prospective
          students directly with those already studying the same program and
          university, enabling honest, experience-based guidance.
        </p>
        <p className="mb-4">
          At the same time, the platform creates a structured and ethical
          way for existing students to contribute meaningfully and earn
          support for their living costs abroad. To ensure this model works
          at scale, UniLinks operates as a three-sided ecosystem where
          students discover and decide, mentors guide and support, and the
          admin team ensures quality, transparency, and process integrity
          throughout the journey.
        </p>
        <div className="rounded-lg border border-gray-200 bg-white p-2 shadow-xs my-8">
          <div className="grid grid-cols-1 gap-1 md:grid-cols-2">
            <div className="overflow-hidden rounded-sm">
              <Image
                src={unilinksFlow3Asset.src}
                alt="UniLinks account authentication workflow with sign-in and verification decisions"
                width={2076}
                height={2240}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>

            <div className="overflow-hidden rounded-sm">
              <Image
                src={unilinksFlow4Asset.src}
                alt="Connected user flows for students, mentors, and the admin back office"
                width={2028}
                height={1312}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <h3 className="text-xl md:text-2xl font-bold mb-6 text-gray-800">
          1. Student Portal: Discover & Decide with Confidence
        </h3>
        <p className="mb-4">Students can:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Find programs based on interests, background, and goals</li>
          <li>Read full curriculum details with no hidden information</li>
          <li>Compare programs across universities </li>
          <li>
            Understand requirements, timelines, and expectations upfront
          </li>
        </ul>
        <p className="mb-4">
          Instead of pushing universities, UniLinks helps students make
          informed decisions first.
        </p>
        <div className="rounded-lg my-8">
          <div className="overflow-hidden rounded-sm bg-gray-100">
            <Image
              src={unilinksUi1Asset.src}
              alt="UniLinks student portal for comparing programs, booking consultations, and managing applications"
              width={1440}
              height={687}
              sizes={CASE_STUDY_IMAGE_SIZES}
              className="w-full h-auto"
            />
          </div>
        </div>
      </Section>

      <Section>
        <h3 className="text-xl md:text-2xl font-bold mb-6 text-gray-800">
          2. Mentor Portal: Students Helping Students
        </h3>
        <p className="mb-4">Mentors are:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Existing students studying the same program at the same
            university
          </li>
          <li> Sharing real, authentic experiences</li>
          <li>Guiding juniors through the admission journey</li>
        </ul>
        <p className="mb-4">Mentors help with:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Program expectations</li>
          <li>Application preparation </li>
          <li>Personal insights about student life</li>
        </ul>
        <p className="mb-4">
          In return, mentors receive a contribution bonus from UniLinks
          after successful admissions, helping them support their living
          costs abroad. This creates a sustainable, ethical incentive model.
        </p>
        <div className="rounded-lg my-8">
          <div className="overflow-hidden rounded-sm bg-gray-100">
            <Image
              src={unilinksUi2Asset.src}
              alt="UniLinks mentor portal with consultation requests, schedules, and student details"
              width={1440}
              height={687}
              sizes={CASE_STUDY_IMAGE_SIZES}
              className="w-full h-auto"
            />
          </div>
        </div>
      </Section>

      <Section>
        <h3 className="text-xl md:text-2xl font-bold mb-6 text-gray-800">
          3. Admin Portal: Quality, Trust & Process Management
        </h3>
        <p className="mb-4">The UniLinks admin team:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Monitors student–mentor interactions</li>
          <li>Reviews consultation processes </li>
          <li>Supports both sides when issues arise </li>
          <li>Ensures information accuracy and process integrity</li>
        </ul>
        <p className="mb-4">
          The admin portal keeps the ecosystem transparent, fair, and
          scalable.
        </p>
        <div className="rounded-lg my-8">
          <div className="overflow-hidden rounded-sm bg-gray-100">
            <Image
              src={unilinksUi3Asset.src}
              alt="UniLinks administrator dashboard for monitoring activity, students, mentors, and applications"
              width={1440}
              height={687}
              sizes={CASE_STUDY_IMAGE_SIZES}
              className="w-full h-auto"
            />
          </div>
        </div>
      </Section>
      <Section title="End-to-End Flow (How It Works)">
        <ol className="list-decimal pl-5 space-y-1">
          <li>Student discovers programs on UniLinks </li>
          <li>Student reviews full curriculum & compares options </li>
          <li>
            Student books consultation with a mentor from the same program
          </li>
          <li>Mentor guides the student through admission steps </li>
          <li>UniLinks admin supports and verifies the process </li>
          <li>Student successfully passes admission</li>
          <li>Mentor receives contribution bonus </li>
        </ol>
        <CaseStudyQuote>
          No education agency involved! No hidden fees! A true
          student-to-student journey.
        </CaseStudyQuote>
      </Section>
      <Section title="My Role & Contribution">
        <p className="mb-4">
          As Co-Founder and Product Owner, I was responsible for shaping
          both the vision and execution of UniLinks. I led the product
          direction from early concept to system design, defining how
          students, mentors, and administrators interact within a single
          platform. My work covered end-to-end user journeys, including
          program discovery, comparison, consultation flows, mentoring
          interactions, and the incentive model that rewards mentors for
          their contributions.
        </p>
        <p className="mb-4">
          I also established the design system and scalable UI structure to
          support future growth, ensuring consistency across the student,
          mentor, and admin portals. Throughout the process, I translated
          real student pain points into product decisions, balancing trust,
          transparency, and scalability while designing flows that worked
          not only for users, but also for operational and administrative
          needs.
        </p>
        <div className="rounded-lg my-8">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="overflow-hidden rounded-sm bg-gray-100">
              <Image
                src={unilinksDisplay1Asset.src}
                alt="UniLinks program exploration feature showing university courses and entry requirements"
                width={1080}
                height={1080}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>

            <div className="overflow-hidden rounded-sm bg-gray-100">
              <Image
                src={unilinksDisplay2Asset.src}
                alt="UniLinks comparison feature showing two degree programs side by side"
                width={1080}
                height={1080}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>

            <div className="overflow-hidden rounded-sm bg-gray-100">
              <Image
                src={unilinksDisplay3Asset.src}
                alt="UniLinks online booking feature with consultation slots and payment confirmation"
                width={1080}
                height={1080}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>

            <div className="overflow-hidden rounded-sm bg-gray-100">
              <Image
                src={unilinksDisplay1Asset.src}
                alt="UniLinks program exploration feature showing university courses and entry requirements"
                width={1080}
                height={1080}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <CaseStudyReflection title="Impact & Value">
          <p className="mb-4">
            <b>For students,</b> <br /> UniLinks provided clear and honest
            program information, reduced reliance on costly education
            agencies, and offered both emotional and practical support from
            peers who had already walked the same path. This helped students
            make better-informed decisions before committing financially to
            studying abroad. During my time at UniLinks, the platform advised
            2,000+ students and helped 150+ enroll.
          </p>
          <p className="mb-4">
            <b>For mentors,</b> <br /> The platform created an opportunity
            to contribute meaningfully to the student community while
            receiving ethical financial support to help cover living costs
            abroad. Mentors were recognized for their real experience and
            able to support others in a structured and sustainable way.
          </p>
          <p className="mb-4">
            <b>For the education ecosystem,</b> <br /> UniLinks reduced
            dependency on traditional intermediaries, increased transparency
            in the admission process, and introduced a scalable,
            community-driven model that places students at the center of
            academic decision-making.
          </p>
        </CaseStudyReflection>
      </Section>
    </CaseStudyShell>
  );
}
