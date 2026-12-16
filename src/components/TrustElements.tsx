import React from "react";
import { ShieldCheck, Award, Star } from "@/components/icons";
import { BUSINESS_CONFIG, isOwnerValueSet } from "@/lib/config";

export function TrustStrip() {
  const hasFssai = isOwnerValueSet(BUSINESS_CONFIG.fssaiNumber);
  const hasGstin = isOwnerValueSet(BUSINESS_CONFIG.gstin);

  // Hard rule: Hide strip until real values are provided by the owner
  if (!hasFssai && !hasGstin) {
    return null;
  }

  return (
    <div className="py-3 my-6 flex flex-wrap items-center justify-center gap-6 text-xs text-stone-700 dark:text-stone-300 font-medium">
      {hasFssai && (
        <div className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>FSSAI Lic. No. <strong>{BUSINESS_CONFIG.fssaiNumber}</strong></span>
        </div>
      )}
      {hasGstin && (
        <div className="inline-flex items-center gap-1.5">
          <Award className="w-4 h-4 text-amber-700 dark:text-amber-400" />
          <span>GSTIN <strong>{BUSINESS_CONFIG.gstin}</strong></span>
        </div>
      )}
    </div>
  );
}

export function GoogleReviewsBadge() {
  const hasGbp = isOwnerValueSet(BUSINESS_CONFIG.googleBusinessProfileUrl);
  if (!hasGbp) return null;

  return (
    <a
      href={BUSINESS_CONFIG.googleBusinessProfileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-stone-900 transition-colors"
      aria-label="Read our verified reviews on Google"
    >
      <span className="inline-flex items-center gap-1 font-medium"><Star className="h-3.5 w-3.5 text-amber-600" /> 5.0</span>
      <span>Read our reviews on Google</span>
    </a>
  );
}
