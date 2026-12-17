import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { BetterHRPage } from "../views/BetterHRPage";
import { KBZBankPage } from "../views/KBZBankPage";
import { UniLinksPage } from "../views/UniLinksPage";
import { WctPage } from "../views/WctPage";

vi.mock("next/image", async () => (await import("./test-utils/mocks")).nextImageMock);

vi.mock("@/components/Header", () => ({ Header: () => null }));
vi.mock("@/components/Footer", () => ({ Footer: () => null }));
vi.mock("@/components/CaseStudyAuthor", () => ({ CaseStudyAuthor: () => null }));

vi.mock("lucide-react", () => ({
  Clock: () => <svg />,
  Globe: () => <svg />,
  ExternalLink: () => <svg />,
  TabletSmartphone: () => <svg />,
  Briefcase: () => <svg />,
}));

describe("Case-study project links", () => {
  it.each([
    [BetterHRPage, "https://betterhr.com/", "Live Project"],
    [KBZBankPage, "https://selfservice.kbzbank.com/", "Live Project"],
    [UniLinksPage, "https://unilinks.co/", "Live Project"],
    [WctPage, "https://www.youtube.com/watch?v=_7siOhUzYdM", "Watch Product Walkthrough"],
  ])("opens %s in a new tab without an opening notice", (Page, href, name) => {
    render(<Page />);
    const link = screen.getByRole("link", { name });
    expect(link).toHaveTextContent(name);
    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).not.toHaveAttribute("title");
    expect(link).not.toHaveAccessibleDescription();
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
