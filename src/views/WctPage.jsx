import Image from "next/image";
import wctAsset from "../../public/wct.png";
import wctThumbnailAsset from "../../public/wct/thumbnail.png";
import wctPreviewAsset from "../../public/wct/preview.png";
import wctPaperAsset from "../../public/wct/paper.png";
import wctSolvingAsset from "../../public/wct/solving.png";
import wctDiagramAsset from "../../public/wct/diagram.png";
import wctUi1Asset from "../../public/wct/ui1.png";
import wctUi2Asset from "../../public/wct/ui2.png";
import wctUi3Asset from "../../public/wct/ui3.png";
import wctUi4Asset from "../../public/wct/ui4.png";
import wctUi5Asset from "../../public/wct/ui5.png";
import wctUi6Asset from "../../public/wct/ui6.png";
import wctUi7Asset from "../../public/wct/ui7.png";
import { CASE_STUDY_IMAGE_SIZES, CASE_STUDY_GRID_IMAGE_SIZES } from "@/config/caseStudy";
import { Clock, Globe, TabletSmartphone } from "lucide-react";
import { CaseStudyShell } from "@/components/CaseStudyShell";
import { CaseStudySection as Section, CaseStudyQuote, CaseStudyReflection } from "@/components/CaseStudySection";

export function WctPage() {
  return (
    <CaseStudyShell
      coverImage={wctAsset.src}
      title="WCT Pay Crypto–Fiat Payment Dashboard"
      tags={[
        { icon: <TabletSmartphone className="size-4" />, label: "Web App" },
        { icon: <Globe className="size-4" />, label: "Fintech / Cross-Border Settlements" },
        { icon: <Clock className="size-4" />, label: "Growth phase" },
      ]}
      liveUrl={
        // Original project URL if the product returns: https://www.wctpay.com/
        "https://www.youtube.com/watch?v=_7siOhUzYdM"
      }
      liveLabel="Watch Product Walkthrough"
      thumbnail={{ src: wctThumbnailAsset.src, width: 1488, height: 1050 }}
    >
      <Section title="Project Overview">
        <p className="mb-4">
          When I joined the WCT Pay project, the core challenge wasn’t just
          designing screens; it was making sense of a system that most
          users don’t fully understand. Crypto payments, fiat settlements,
          invoicing, payouts: all of these existed, but they were
          fragmented. Merchants had to mentally connect multiple steps,
          often across different tools. The goal was simple on paper:
        </p>
        <CaseStudyQuote>
          A unified dashboard to manage the full payment lifecycle from
          crypto to fiat with clarity.
        </CaseStudyQuote>
        <p className="mb-4">
          But in reality, this meant solving one of the hardest UX problems
          in fintech:{" "}
          <b>
            making invisible financial complexity feel simple and
            trustworthy.
          </b>
        </p>
        <div className="bg-white my-8">
          <div className="overflow-hidden">
            <Image
              src={wctPreviewAsset.src}
              alt="WCT Pay merchant dashboard and payment journey from requesting crypto to withdrawing fiat"
              width={1440}
              height={960}
              sizes={CASE_STUDY_IMAGE_SIZES}
              className="w-full h-auto"
            />
          </div>
        </div>
      </Section>
      <Section title="Understanding the Problem">
        <p className="mb-4">
          At first, it looked like a typical fintech system: multiple flows,
          multiple features, multiple data points. But after going through
          the product more carefully, I realized the issue wasn’t about what
          was missing.
        </p>
        <p className="mb-4">It was about how everything was connected.</p>
        <p className="mb-4">
          <b>From a user’s perspective,</b> the experience wasn’t one
          journey; it was several disconnected steps. And worse, users had
          to think in two different mental models at the same time: Crypto…
          and fiat.
        </p>
        <p>
          <b>The system expected them to translate</b> between the two,
          understand where their money was, and make decisions confidently,
          all without enough clarity.
        </p>
        <p>
          <b>That gap is subtle,</b> but critical. Because in financial
          products, confusion doesn’t just slow users down. It breaks trust.
        </p>
        <div className="bg-white my-8">
          <div className="overflow-hidden">
            <Image
              src={wctPaperAsset.src}
              alt="Annotated WCT Pay paper prototypes for payouts, invoicing, overview, and payment links"
              width={1440}
              height={1100}
              sizes={CASE_STUDY_IMAGE_SIZES}
              className="w-full h-auto"
            />
          </div>
        </div>
      </Section>
      <Section title="Reframing the Product">
        <p className="mb-4">
          Instead of starting with UI, I stepped back and reframed the
          problem: This isn’t a dashboard. It’s a money lifecycle.
        </p>
        <p className="mb-4">
          Every action (whether it’s invoicing, receiving funds, or
          withdrawing) is just part of one continuous journey:
        </p>

        <CaseStudyQuote>
          Request → Receive → Understand → Withdraw
        </CaseStudyQuote>
        <p className="mb-4">
          That shift changed everything.
          <br /> Instead of designing separate features, I focused on making
          the flow between them feel seamless and predictable.
        </p>
      </Section>

      <Section title="Design Principle: Reduce Thinking">
        <p className="mb-4">
          The biggest opportunity wasn’t adding anything new. It was
          removing the need for users to think too much. One clear example
          was how balances were presented. Users could see multiple
          currencies and tokens, but that didn’t answer their real question:
        </p>
        <CaseStudyQuote>
          How much money do I actually have?
        </CaseStudyQuote>
        <p className="mb-4">
          So I changed the perspective. <br /> Instead of showing crypto and
          fiat as separate concepts, the system translates everything into
          value. Users still see what they hold, but more importantly, they
          understand what it means.
          <br /> It’s a small shift, but it removes constant mental
          calculation. <br /> And that’s where clarity starts.
        </p>
        <div className="rounded-lg border border-gray-200 bg-white p-2 shadow-xs my-8">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            <div className="overflow-hidden rounded-sm">
              <Image
                src={wctSolvingAsset.src}
                alt="WCT Pay discovery notes and sketches of crypto-to-fiat payment workflows"
                width={646}
                height={1020}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>

            <div className="overflow-hidden rounded-sm">
              <Image
                src={wctDiagramAsset.src}
                alt="WCT Pay flowchart connecting crypto receipts, fiat conversion, withdrawals, and transaction tracking"
                width={710}
                height={1020}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section title="Designing for Trust Moments">
        <p className="mb-4">
          Not every part of the product carries the same weight.
          <br /> Some moments matter more than others. I focused heavily on
          the moments where users feel the most uncertainty:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>When they receive payment</li>
          <li>When they send money </li>
          <li>When they withdraw funds </li>
        </ul>
        <p className="mb-4">
          These are not just interactions; they are trust moments. <br />
          Instead of optimizing for speed or visual complexity, I made sure
          these moments feel clear, controlled, and intentional.
          <br /> Sometimes that meant simplifying the interface. Sometimes
          it meant adding friction (like confirmation steps) to help users
          feel more confident before completing an action.
          <br /> Because in fintech, fast doesn’t always mean good.
          Confident does.
        </p>
        <div className="my-8">
          <div className="overflow-hidden ">
            <Image
              src={wctUi1Asset.src}
              alt="WCT Pay invoice layouts, payment QR code, and invoice list"
              width={1440}
              height={975}
              sizes={CASE_STUDY_IMAGE_SIZES}
              className="w-full h-auto"
            />
          </div>
        </div>
      </Section>

      <Section title="From Tool to System">
        <p className="mb-4">
          As the structure became clearer, the product naturally shifted. It
          stopped feeling like a collection of features and started behaving
          like a system. Everything connected back to the same goal: helping
          users move and manage money without confusion. That alignment made
          the experience more predictable, and more importantly, more
          trustworthy.
        </p>
        <div className="my-8">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            <div className="overflow-hidden rounded-sm">
              <Image
                src={wctUi2Asset.src}
                alt="WCT Pay affiliate dashboard with activity metrics, performance chart, and commission earnings"
                width={504}
                height={359}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>

            <div className="overflow-hidden rounded-sm">
              <Image
                src={wctUi3Asset.src}
                alt="WCT Pay admin dashboard showing balances, trading activity, and merchant analytics"
                width={504}
                height={358}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>
            <div className="overflow-hidden rounded-sm">
              <Image
                src={wctUi4Asset.src}
                alt="WCT Pay OTC merchant list with currencies, balances, and account status"
                width={504}
                height={359}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>

            <div className="overflow-hidden rounded-sm">
              <Image
                src={wctUi5Asset.src}
                alt="WCT Pay OTC trade list with payment methods, dates, and transaction status"
                width={504}
                height={359}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>
            <div className="overflow-hidden rounded-sm">
              <Image
                src={wctUi6Asset.src}
                alt="WCT Pay merchant creation form with business details, contact fields, and merchant preview"
                width={504}
                height={357}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>

            <div className="overflow-hidden rounded-sm">
              <Image
                src={wctUi7Asset.src}
                alt="WCT Pay default commission settings with volume tiers and percentage rates"
                width={504}
                height={359}
                sizes={CASE_STUDY_GRID_IMAGE_SIZES}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </Section>
      <Section title="What I Learned">
        <p className="mb-4">
          This project changed how I approach complex products.
        </p>
        <p>
          I learned that clarity doesn’t come from simplifying the system
          itself; it comes from simplifying how users experience it.
        </p>
        <p>
          It’s not about removing complexity; it’s about absorbing it into
          the design so users don’t have to.
        </p>
      </Section>

      <Section>
        <CaseStudyReflection title="Reflection">
          <p className="mb-4">
            If I look back, the most important shift wasn’t visual.
          </p>
          <p className="mb-4">
            It was structural. Once the product was reframed as a single
            lifecycle instead of separate features, the design decisions
            became much more obvious.
          </p>
          <p className="mb-4">
            And that’s something I carry forward: Good product design isn’t
            about adding more. It’s about making everything feel connected,
            clear, and reliable.
          </p>
        </CaseStudyReflection>
      </Section>
    </CaseStudyShell>
  );
}
