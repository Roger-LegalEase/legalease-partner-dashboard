"use client";

import { useState } from "react";
import { FileText, Loader2, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { GeneratedDocument, MatterId } from "@/types";

export function DocumentPreview({
  matter,
  jurisdiction,
  documentReady,
  facts
}: {
  matter: MatterId;
  jurisdiction: string;
  documentReady: boolean;
  facts: Record<string, unknown>;
}) {
  const [document, setDocument] = useState<GeneratedDocument | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function generate() {
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/document", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ matter, jurisdiction, facts })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Wilma could not generate this preview yet.");
      }
      setDocument(data);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Wilma could not generate this preview yet.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-grayWilma-200 bg-grayWilma-100 px-4 py-3">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-teal" aria-hidden="true" />
          <h3 className="text-sm font-bold text-navy">Document preview</h3>
        </div>
        <Badge tone={documentReady ? "teal" : "neutral"}>{documentReady ? "Ready" : "Collecting facts"}</Badge>
      </div>
      <div className="space-y-3 p-4 text-sm text-grayWilma-600">
        {!document ? (
          <>
            <p>{documentReady ? "Wilma has enough confirmed details to draft a plain-text preview." : "Answer Wilma guided questions and the document card will unlock when the required facts are present."}</p>
            <div className="flex flex-wrap gap-2">
              <Button disabled={!documentReady || pending} onClick={generate}>
                {pending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <FileText className="h-4 w-4" aria-hidden="true" />}
                Generate document
              </Button>
              <Button variant="secondary" type="button">Review signing rules</Button>
            </div>
            {error ? (
              <div className="rounded-md border border-danger/25 bg-danger/10 p-3 text-sm text-danger">
                <p>{error}</p>
                <button className="mt-2 inline-flex items-center gap-1 font-semibold" onClick={generate}>
                  <RotateCcw className="h-3 w-3" aria-hidden="true" /> Try again
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <div className="space-y-4">
            <div>
              <h4 className="font-display text-xl font-black text-navy">{document.title}</h4>
              <p className="text-xs font-semibold uppercase tracking-wide text-grayWilma-400">{document.subtitle}</p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <RequirementList title="Execution" items={document.executionRequirements} />
              <RequirementList title="Filing" items={document.filingRequirements} />
            </div>
            {document.warnings.length ? <RequirementList title="Wilma notes" items={document.warnings} tone="orange" /> : null}
            <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-md border border-grayWilma-200 bg-cream p-4 text-xs leading-6 text-grayWilma-800">
              {document.documentText}
            </pre>
          </div>
        )}
      </div>
    </Card>
  );
}

function RequirementList({ title, items, tone = "teal" }: { title: string; items: string[]; tone?: "teal" | "orange" }) {
  return (
    <div className="rounded-md border border-grayWilma-200 bg-white p-3">
      <p className={tone === "orange" ? "text-xs font-bold uppercase tracking-wide text-orange" : "text-xs font-bold uppercase tracking-wide text-teal"}>{title}</p>
      <ul className="mt-2 space-y-1 text-xs leading-5 text-grayWilma-600">
        {items.map((item) => <li key={item}>- {item}</li>)}
      </ul>
    </div>
  );
}
