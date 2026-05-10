import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl space-y-4", align === "center" && "mx-auto text-center")}>
      <Badge variant="gold" className={cn(align === "center" && "mx-auto w-fit")}>
        {eyebrow}
      </Badge>
      <div className="space-y-3">
        <h2 className="font-display text-[2.9rem] uppercase leading-[0.94] sm:text-5xl">{title}</h2>
        <p className="text-base leading-7 text-muted-foreground sm:text-[1.05rem]">{description}</p>
      </div>
    </div>
  );
}
