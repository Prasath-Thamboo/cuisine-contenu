import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/**
 * Rendu Markdown minimal et SÛR (aucun HTML injecté) pour les réponses du chatbot :
 * **gras**, *italique*, `code`, [lien](url), URL nues, listes à puces, sauts de ligne.
 */

const SAFE_URL = /^(https?:\/\/|mailto:|tel:|\/(?!\/))/i;

function renderLink(href: string, label: ReactNode, key: string) {
  if (!SAFE_URL.test(href)) return <Fragment key={key}>{label}</Fragment>;
  const cls = "font-semibold underline underline-offset-2 break-words";
  if (href.startsWith("/")) {
    return (
      <Link key={key} href={href} className={cls}>
        {label}
      </Link>
    );
  }
  return (
    <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {label}
    </a>
  );
}

const INLINE =
  /(\*\*([^*]+)\*\*)|(\*([^*\s][^*]*)\*)|(`([^`]+)`)|(\[([^\]]+)\]\(([^)\s]+)\))|(https?:\/\/[^\s<>()]+[^\s<>().,;:!?])/g;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const match of text.matchAll(INLINE)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    const key = `${keyPrefix}-${i++}`;
    if (match[2] !== undefined) nodes.push(<strong key={key}>{match[2]}</strong>);
    else if (match[4] !== undefined) nodes.push(<em key={key}>{match[4]}</em>);
    else if (match[6] !== undefined)
      nodes.push(
        <code key={key} className="rounded bg-ink/10 px-1 py-0.5 text-[0.85em]">
          {match[6]}
        </code>,
      );
    else if (match[8] !== undefined && match[9] !== undefined)
      nodes.push(renderLink(match[9], match[8], key));
    else if (match[10] !== undefined) nodes.push(renderLink(match[10], match[10], key));
    last = index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export function SimpleMarkdown({ text }: { text: string }) {
  const blocks = text.replace(/\r\n/g, "\n").split(/\n{2,}/);
  return (
    <>
      {blocks.map((block, b) => {
        const lines = block.split("\n");
        const isList = lines.every((l) => /^\s*([-*•]|\d+\.)\s+/.test(l));
        if (isList) {
          return (
            <ul key={b} className="my-1 ml-4 list-disc space-y-0.5">
              {lines.map((l, j) => (
                <li key={j}>{renderInline(l.replace(/^\s*([-*•]|\d+\.)\s+/, ""), `${b}-${j}`)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={b} className="[&:not(:first-child)]:mt-2">
            {lines.map((l, j) => (
              <Fragment key={j}>
                {j > 0 ? <br /> : null}
                {renderInline(l, `${b}-${j}`)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}
