import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Fragment } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { DEFAULT_SITE_URL, SITE_URL } from "@/config/site";
import styles from "./LegalDocument.module.css";
import { LegalContents } from "./LegalContents";

const siteOrigins = new Set([new URL(SITE_URL).origin, new URL(DEFAULT_SITE_URL).origin]);

function renderLink(label, href, fallback, key) {
  let url;
  try {
    url = new URL(href, SITE_URL);
  } catch {
    return fallback;
  }

  if (url.protocol === "mailto:") return <a key={key} href={href}>{label}</a>;
  if (url.protocol !== "https:" && url.protocol !== "http:") return fallback;
  if (siteOrigins.has(url.origin)) {
    return <Link key={key} href={url.pathname + url.search + url.hash}>{label}</Link>;
  }

  return (
    <a key={key} href={href}>
      {label}<ExternalLink className={styles.externalIcon} aria-hidden="true" />
    </a>
  );
}

function renderInline(text) {
  const tokens = /\\([\\\x60*_{}[\]<>|])|\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\x60([^\x60]+)\x60|(https?:\/\/[^\s<]+)/g;
  const content = [];
  let cursor = 0;

  for (const match of text.matchAll(tokens)) {
    const [source, escaped, label, href, strong, code, bareLink] = match;
    const offset = match.index;
    content.push(text.slice(cursor, offset));

    if (escaped) content.push(escaped);
    else if (label) content.push(renderLink(label, href, source, offset));
    else if (strong) content.push(<strong key={offset}>{strong}</strong>);
    else if (code) content.push(<code key={offset}>{code}</code>);
    else {
      const bareHref = bareLink.replace(/[.,;!?]+$/, "");
      content.push(renderLink(bareHref, bareHref, bareHref, offset), bareLink.slice(bareHref.length));
    }

    cursor = offset + source.length;
  }

  content.push(text.slice(cursor));
  return content;
}

function renderBlock(block, id) {
  const heading = /^(#{1,2}) +(.+)$/.exec(block);
  if (heading) {
    return heading[1] === "#"
      ? <h1>{renderInline(heading[2])}</h1>
      : <h2 id={id} tabIndex={-1}>{renderInline(heading[2])}</h2>;
  }

  if (block.startsWith("- ")) {
    const items = block.slice(2).split(/\n- +/);
    return (
      <ul>
        {items.map(item => <li key={item}>{renderInline(item.replace(/\n\s*/g, " "))}</li>)}
      </ul>
    );
  }

  return <p>{renderInline(block.replace(/\n\s*/g, " "))}</p>;
}

export async function LegalDocument({ file }) {
  const markdown = await readFile(join(process.cwd(), file), "utf8");
  // These documents use headings, paragraphs, flat lists, and inline Markdown.
  const blocks = markdown.trim().replace(/\r\n/g, "\n").split(/\n(?:[ \t]*\n)+/);
  const sections = [];
  const ids = new Set();
  function inlineText(value) {
    if (Array.isArray(value)) return value.map(inlineText).join("");
    return typeof value === "string" ? value : inlineText(value?.props?.children ?? "");
  }
  const entries = blocks.map(block => {
    const heading = /^## +(.+)$/.exec(block);
    if (!heading) return { block };
    const label = inlineText(renderInline(heading[1]));
    const base = label.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "section";
    let id = base;
    for (let suffix = 2; ids.has(id); suffix++) id = `${base}-${suffix}`;
    ids.add(id);
    sections.push({ id, label });
    return { block, id };
  });

  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <div className={styles.layout}>
        <LegalContents sections={sections} />
        <article className={styles.document}>
          <Link href="/" className={styles.back}>
            <span aria-hidden="true">←</span><span>Back to portfolio</span>
          </Link>
          {entries.map(({ block, id }, index) => <Fragment key={index}>
            {id === sections[0]?.id && id && <LegalContents sections={sections} mobile />}
            {renderBlock(block, id)}
          </Fragment>)}
        </article>
      </div>
    </main>
  );
}
