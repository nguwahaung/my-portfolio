import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { Testimonials } from "../components/Testimonials";

vi.mock("next/image", async () => (await import("./test-utils/mocks")).nextImageMock);

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

afterEach(() => vi.unstubAllGlobals());

describe("Testimonials", () => {
  it("renders all 4 testimonial author names", () => {
    render(<Testimonials />);
    expect(screen.getByText("Zayar Zy")).toBeInTheDocument();
    expect(screen.getByText("Thet Maung Chaw")).toBeInTheDocument();
    expect(screen.getByText("Zin Thant")).toBeInTheDocument();
    expect(screen.getByText("Thiri Aung")).toBeInTheDocument();
  });

  it("renders quotes, author names, and the source for the excerpt", () => {
    render(<Testimonials />);
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(4);
    const authors = ["Zayar Zy", "Thet Maung Chaw", "Zin Thant", "Thiri Aung"];
    cards.forEach((card, index) => {
      expect(within(card).getByRole("img", { name: authors[index] })).toBeInTheDocument();
      const rating = within(card).getByLabelText("5 out of 5 stars");
      expect(rating.querySelectorAll("svg.lucide-star")).toHaveLength(5);
    });
    expect(within(cards[2]).getByText(/she takes initiative, thinks critically/)).toBeInTheDocument();
    expect(within(cards[3]).getByText(/Ngu Wah Aung has experience.*Her ability to collaborate with cross-functional teams/)).toBeInTheDocument();
    const source = within(cards[3]).getByRole("link", { name: "Full recommendation on LinkedIn" });
    expect(source).toHaveAttribute("href", "https://www.linkedin.com/in/nguwah106/details/recommendations/");
    expect(source).toHaveAttribute("target", "_blank");
  });
});
