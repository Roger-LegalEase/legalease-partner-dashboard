import { AlertTriangle } from "lucide-react";

export function HandoffAlert({ reason }: { reason?: string }) {
  return (
    <div className="mx-4 mb-3 flex items-start gap-3 rounded-lg border border-orange/30 bg-orange/10 px-4 py-3 text-sm text-grayWilma-800 md:mx-5">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
      <div>
        <p className="font-semibold text-navy">I want to make sure you get the right help.</p>
        <p className="mt-1 leading-6">
          This situation may need a licensed attorney or legal aid organization. Wilma can still help you organize your information, but she should not guide this decision.
        </p>
        {reason ? <p className="mt-1 text-xs text-grayWilma-600">Scope note: {reason}</p> : null}
      </div>
    </div>
  );
}
