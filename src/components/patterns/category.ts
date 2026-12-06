import { cva } from "class-variance-authority"

/**
 * One hue per agent/category, used for its icon tile, bars, meter and donut slice (design.md §3, §8).
 * Full class strings live here so Tailwind can see them.
 */
export type Category = "blue" | "purple" | "amber" | "green" | "pink"

export const iconTileVariants = cva(
  "flex shrink-0 items-center justify-center rounded-lg [&_svg]:size-[18px]",
  {
    variants: {
      category: {
        blue: "bg-primary-soft text-primary-soft-foreground",
        purple: "bg-chart-2/12 text-chart-2",
        amber: "bg-warning-soft text-warning-text",
        green: "bg-success-soft text-success-text",
        pink: "bg-chart-5/10 text-chart-5",
      },
      size: {
        md: "size-9",
        lg: "size-10",
      },
    },
    defaultVariants: { size: "md" },
  },
)

/** solid fill for bars, meters and dots */
export const categoryFill: Record<Category, string> = {
  blue: "bg-chart-1",
  purple: "bg-chart-2",
  amber: "bg-chart-3",
  green: "bg-chart-4",
  pink: "bg-chart-5",
}

/** CSS color for Recharts */
export const categoryVar: Record<Category, string> = {
  blue: "var(--chart-1)",
  purple: "var(--chart-2)",
  amber: "var(--chart-3)",
  green: "var(--chart-4)",
  pink: "var(--chart-5)",
}
