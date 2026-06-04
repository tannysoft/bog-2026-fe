import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full font-medium transition-colors",
  {
    variants: {
      variant: {
        ember: "bg-ember-tint text-ember-deep",
        ink: "bg-ink text-white",
        outline: "border border-line-strong text-muted",
        soft: "bg-surface-2 text-slate",
      },
      size: {
        sm: "px-2.5 py-1 text-[0.7rem]",
        md: "px-3.5 py-1.5 text-xs",
      },
    },
    defaultVariants: { variant: "ember", size: "md" },
  }
);

function Badge({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant, size, className }))} {...props} />;
}

export { Badge, badgeVariants };
