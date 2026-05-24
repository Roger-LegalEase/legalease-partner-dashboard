"use client";

import { MapPin, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const states = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"], ["CO", "Colorado"],
  ["CT", "Connecticut"], ["DE", "Delaware"], ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"],
  ["IL", "Illinois"], ["IN", "Indiana"], ["IA", "Iowa"], ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"],
  ["ME", "Maine"], ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"],
  ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"], ["NH", "New Hampshire"], ["NJ", "New Jersey"],
  ["NM", "New Mexico"], ["NY", "New York"], ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"], ["OK", "Oklahoma"],
  ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"], ["SD", "South Dakota"],
  ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"], ["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"],
  ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"]
];

export function stateName(code: string) {
  return states.find(([abbr]) => abbr === code)?.[1] ?? code;
}

export function JurisdictionGate({
  value,
  onChange,
  open,
  onClose,
  required = false
}: {
  value: string;
  onChange: (state: string) => void;
  open: boolean;
  onClose: () => void;
  required?: boolean;
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/45 px-4" role="dialog" aria-modal="true" aria-labelledby="jurisdiction-title">
      <div className="w-full max-w-sm rounded-lg border border-grayWilma-200 bg-white p-5 shadow-soft">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-teal">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="jurisdiction-title" className="font-display text-xl font-black text-navy">Where are you located?</h2>
              <p className="mt-1 text-sm text-grayWilma-600">Wilma needs your state to pull the right forms and signing rules.</p>
            </div>
          </div>
          {!required ? (
            <button className="rounded-md p-1 text-grayWilma-600 hover:bg-grayWilma-100" onClick={onClose} aria-label="Close state selector">
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
        <label className="text-xs font-bold uppercase tracking-wide text-grayWilma-600" htmlFor="state-select">State</label>
        <select
          id="state-select"
          className="mt-2 w-full rounded-md border border-grayWilma-200 bg-grayWilma-100 px-3 py-2 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          {states.map(([abbr, name]) => (
            <option key={abbr} value={abbr}>{name}</option>
          ))}
        </select>
        <Button className="mt-4 w-full" onClick={onClose}>Continue with {stateName(value)}</Button>
      </div>
    </div>
  );
}
