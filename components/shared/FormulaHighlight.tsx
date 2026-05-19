"use client";

import { Check, Copy } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FormulaHighlightProps {
  formula: string;
  className?: string;
}

type TokenType = "function" | "argument" | "separator" | "string" | "number";

interface FormulaToken {
  value: string;
  type: TokenType;
}

const tokenClassName: Record<TokenType, string> = {
  function: "text-blue-600",
  argument: "text-[#1c1c1e]",
  separator: "text-slate-400",
  string: "text-emerald-700",
  number: "text-orange-600",
};

function tokenizeFormula(formula: string): FormulaToken[] {
  const tokens: FormulaToken[] = [];
  let index = 0;

  while (index < formula.length) {
    const rest = formula.slice(index);
    const stringMatch = rest.match(/^"[^"]*"/);
    const functionMatch = rest.match(/^[A-Z][A-Z0-9_.]*(?=\()/);
    const numberMatch = rest.match(/^\d+(?:\.\d+)?/);
    const separatorMatch = rest.match(/^[=(),:;]/);
    const argumentMatch = rest.match(/^[A-Za-z]+\$?\d+|\$?[A-Za-z]+:\$?[A-Za-z]+|\$?[A-Za-z]+\$?\d*/);

    if (stringMatch) {
      tokens.push({ value: stringMatch[0], type: "string" });
      index += stringMatch[0].length;
    } else if (functionMatch) {
      tokens.push({ value: functionMatch[0], type: "function" });
      index += functionMatch[0].length;
    } else if (numberMatch) {
      tokens.push({ value: numberMatch[0], type: "number" });
      index += numberMatch[0].length;
    } else if (separatorMatch) {
      tokens.push({ value: separatorMatch[0], type: "separator" });
      index += separatorMatch[0].length;
    } else if (argumentMatch) {
      tokens.push({ value: argumentMatch[0], type: "argument" });
      index += argumentMatch[0].length;
    } else {
      tokens.push({ value: formula[index], type: "argument" });
      index += 1;
    }
  }

  return tokens;
}

export function FormulaHighlight({ formula, className }: FormulaHighlightProps) {
  const [copied, setCopied] = useState(false);
  const tokens = useMemo(() => tokenizeFormula(formula), [formula]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formula);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm",
        className,
      )}
    >
      <code className="min-w-0 overflow-x-auto whitespace-nowrap font-mono text-sm">
        {tokens.map((token, tokenIndex) => (
          <span key={`${token.value}-${tokenIndex}`} className={tokenClassName[token.type]}>
            {token.value}
          </span>
        ))}
      </code>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Salin rumus"
        onClick={handleCopy}
        className="text-brand hover:bg-brand-light"
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      </Button>
    </div>
  );
}
