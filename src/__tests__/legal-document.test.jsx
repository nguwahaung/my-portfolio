import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LegalDocument } from "@/components/LegalDocument";

describe("legal document rendering", () => {
  it("renders privacy headings, lists, inline code, and links from the source document", async () => {
    render(await LegalDocument({ file: "legal/privacy-policy.md" }));
    const main = screen.getByRole("main");
    expect(main).toHaveAttribute("id", "main-content");
    expect(within(main).getByRole("link", { name: "Back to portfolio" })).toHaveAttribute("href", "/");
    expect(within(main).getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeInTheDocument();
    expect(within(main).getByRole("heading", { level: 2, name: "What Data We Collect" })).toBeInTheDocument();
    expect(within(main).getAllByRole("listitem")).toHaveLength(7);
    expect(within(main).getByText("_GRECAPTCHA").tagName).toBe("CODE");
    expect(within(main).getByRole("link", { name: "contact form" })).toHaveAttribute("href", "/contact-me");
    const vendor = within(main).getByRole("link", { name: "EmailJS privacy policy" });
    expect(vendor).toHaveAttribute("href", "https://www.emailjs.com/legal/privacy-policy/");
    expect(vendor).not.toHaveAttribute("target");
  });

  it("keeps the sentence punctuation outside the Terms contact link", async () => {
    render(await LegalDocument({ file: "app/legal/terms/page.mdx" }));
    expect(screen.getByRole("heading", { level: 1, name: "Terms of Service" })).toBeInTheDocument();
    const contact = screen.getByRole("link", { name: "https://nguwahaung.com/contact-me" });
    expect(contact).toHaveAttribute("href", "/contact-me");
    expect(contact.parentElement.textContent).toMatch(/contact-me\.$/);
  });

  it.each(["legal/privacy-policy.md", "app/legal/terms/page.mdx"])("links both contents menus to the document sections in %s", async file => {
    render(await LegalDocument({ file }));
    const main = screen.getByRole("main");
    const headings = within(main).getAllByRole("heading", { level: 2 });
    expect(new Set(headings.map(heading => heading.id)).size).toBe(headings.length);
    const menus = main.querySelectorAll('nav[aria-label="Document sections"]');
    expect(menus).toHaveLength(2);
    for (const navigation of menus) {
      const links = [...navigation.querySelectorAll("a")];
      expect(links.map(link => document.getElementById(link.hash.slice(1)))).toEqual(headings);
      expect(links.map(link => link.textContent)).toEqual(headings.map(heading => heading.textContent));
    }
  });
});
