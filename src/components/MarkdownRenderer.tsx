import React from 'react';

interface MarkdownRendererProps {
  content: string;
  isFa?: boolean;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, isFa = true }) => {
  if (!content) return null;

  // Split lines
  const lines = content.split('\n');
  const renderedElements: React.ReactNode[] = [];

  let tableRows: string[][] = [];
  let inTable = false;
  let listItems: string[] = [];
  let inList = false;

  const flushTable = (keyIndex: number) => {
    if (tableRows.length > 0) {
      const headerRow = tableRows[0];
      const dataRows = tableRows.slice(1);
      renderedElements.push(
        <div key={`table-${keyIndex}`} className="overflow-x-auto my-6 rounded-2xl border border-white/15 bg-black/40">
          <table className="w-full text-xs md:text-sm text-right border-collapse">
            <thead>
              <tr className="bg-white/10 border-b border-white/15 text-[#b3c5ff] font-mono-tech">
                {headerRow.map((cell, idx) => (
                  <th key={idx} className="p-3.5 font-bold text-white">
                    {cell.trim()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {dataRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-white/5 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="p-3.5 text-[#e4e2e1]">
                      {parseInlineFormatting(cell.trim())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      tableRows = [];
      inTable = false;
    }
  };

  const flushList = (keyIndex: number) => {
    if (listItems.length > 0) {
      renderedElements.push(
        <ul key={`list-${keyIndex}`} className="space-y-2.5 my-4 pr-5 list-disc text-[#e4e2e1]">
          {listItems.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {parseInlineFormatting(item)}
            </li>
          ))}
        </ul>
      );
      listItems = [];
      inList = false;
    }
  };

  const parseInlineFormatting = (text: string): React.ReactNode => {
    // Process bold (**bold**) and inline code (`code`)
    const parts: React.ReactNode[] = [];
    const regex = /(\*\*.*?\*\*|`.*?`)/g;
    let lastIdx = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIdx) {
        parts.push(text.substring(lastIdx, match.index));
      }
      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        parts.push(
          <strong key={`b-${match.index}`} className="text-white font-bold">
            {token.slice(2, -2)}
          </strong>
        );
      } else if (token.startsWith('`') && token.endsWith('`')) {
        parts.push(
          <code
            key={`c-${match.index}`}
            className="px-2 py-0.5 rounded bg-white/10 text-[#0066FF] font-mono-tech text-xs"
          >
            {token.slice(1, -1)}
          </code>
        );
      }
      lastIdx = regex.lastIndex;
    }

    if (lastIdx < text.length) {
      parts.push(text.substring(lastIdx));
    }

    return parts.length > 0 ? parts : text;
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    // Table line
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      if (inList) flushList(index);
      // Skip markdown divider row | :--- | :--- |
      if (trimmed.includes('---')) {
        return;
      }
      const cells = trimmed
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());
      tableRows.push(cells);
      inTable = true;
      return;
    } else if (inTable) {
      flushTable(index);
    }

    // List item
    if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
      if (inTable) flushTable(index);
      inList = true;
      listItems.push(trimmed.slice(2));
      return;
    } else if (/^\d+\.\s/.test(trimmed)) {
      if (inTable) flushTable(index);
      if (inList) flushList(index);
      const contentText = trimmed.replace(/^\d+\.\s/, '');
      renderedElements.push(
        <div key={index} className="flex items-start gap-3 my-2.5">
          <span className="w-6 h-6 rounded-full bg-[#0066FF]/20 text-[#0066FF] border border-[#0066FF]/40 text-xs font-mono-tech font-bold flex items-center justify-center shrink-0 mt-0.5">
            {trimmed.match(/^\d+/)?.[0]}
          </span>
          <div className="leading-relaxed text-[#e4e2e1]">
            {parseInlineFormatting(contentText)}
          </div>
        </div>
      );
      return;
    } else if (inList) {
      flushList(index);
    }

    // Horizontal rule
    if (trimmed === '---' || trimmed === '***') {
      renderedElements.push(
        <hr key={index} className="border-white/10 my-8" />
      );
      return;
    }

    // Headings
    if (trimmed.startsWith('### ')) {
      renderedElements.push(
        <h3
          key={index}
          className="text-lg md:text-xl font-bold text-white mt-8 mb-4 flex items-center gap-2 border-r-4 border-[#0066FF] pr-3"
        >
          {parseInlineFormatting(trimmed.slice(4))}
        </h3>
      );
      return;
    }
    if (trimmed.startsWith('## ')) {
      renderedElements.push(
        <h2
          key={index}
          className="text-xl md:text-2xl font-black text-white mt-10 mb-4 border-b border-white/10 pb-3"
        >
          {parseInlineFormatting(trimmed.slice(3))}
        </h2>
      );
      return;
    }
    if (trimmed.startsWith('# ')) {
      renderedElements.push(
        <h1 key={index} className="text-2xl md:text-3xl font-black text-white mt-8 mb-4">
          {parseInlineFormatting(trimmed.slice(2))}
        </h1>
      );
      return;
    }

    // Callout / Blockquote
    if (trimmed.startsWith('> ')) {
      renderedElements.push(
        <div
          key={index}
          className="my-5 p-4 rounded-2xl bg-[#0066FF]/10 border-r-4 border-[#0066FF] border-y border-l border-white/10 text-sm text-[#e4e2e1] leading-relaxed flex items-start gap-3"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#0066FF] mt-2 shrink-0 animate-pulse" />
          <div>{parseInlineFormatting(trimmed.slice(2))}</div>
        </div>
      );
      return;
    }

    // Empty line
    if (!trimmed) {
      return;
    }

    // Normal paragraph
    renderedElements.push(
      <p key={index} className="my-3.5 leading-relaxed text-[#c4c7c7] text-sm md:text-base">
        {parseInlineFormatting(trimmed)}
      </p>
    );
  });

  // Flush remaining
  if (inTable) flushTable(lines.length);
  if (inList) flushList(lines.length);

  return <div className="space-y-1">{renderedElements}</div>;
};
