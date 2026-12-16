import * as React from "react";
import { cn } from "@/lib/utils";

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("px-6", className)} {...props} />;
}

/** Glass-effect card. The SVG filter is defined once per card and referenced by id. */
function LiquidCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className="flex h-full">
      <div
        data-slot="card"
        style={{ backdropFilter: 'url("#container-glass")' }}
        className={cn(
          "flex h-full flex-col gap-6 rounded-xl border border-stone-200/80 bg-white/60 py-6 text-stone-900 transition-all dark:border-stone-700 dark:bg-stone-900/60 dark:text-stone-100",
          "shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.06),inset_0_0_6px_6px_rgba(255,255,255,0.5),0_0_12px_rgba(255,255,255,0.15)]",
          className,
        )}
        {...props}
      />
      <GlassFilter />
    </div>
  );
}

function GlassFilter() {
  return (
    <svg className="hidden" aria-hidden="true">
      <defs>
        <filter id="container-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.02" numOctaves="1" seed="1" result="turbulence" />
          <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
          <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="120" xChannelSelector="R" yChannelSelector="B" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

export { CardContent, LiquidCard };
export default LiquidCard;
