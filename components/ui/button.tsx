import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-heading font-bold transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.15em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-ember text-white shadow-[0_12px_30px_-12px_rgba(255,81,0,0.7)] hover:bg-ember-deep hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-14px_rgba(255,81,0,0.8)]",
        ink: "bg-ink text-white hover:bg-ink-3 hover:-translate-y-0.5",
        outline:
          "border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-white",
        ghost: "text-ink hover:bg-surface-2",
        light:
          "bg-white text-ink border border-line hover:border-ember hover:text-ember-deep",
      },
      size: {
        sm: "h-10 px-5 text-base",
        md: "h-12 px-7 text-lg",
        lg: "h-14 px-9 text-xl",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
  );
}

export { Button, buttonVariants };
