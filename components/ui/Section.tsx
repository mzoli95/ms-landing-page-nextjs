import { cn } from "../lib/utils";
import { Container } from "./Container";
import styles from "./Section.module.css";

export function Section({
  heading = "h2",
  eyebrow,
  title,
  description,
  children,
  className,
  containerClassName,
  visual,
  tone,
}: {
  heading?: "h1" | "h2";
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  visual?: React.ReactNode;
  tone?: "cool" | "slate" | "warm" | "band" | "plain";
}) {
  const Heading = heading;
  return (
    <section
      data-tone={tone ?? (heading === "h1" ? "cool" : "plain")}
      className={cn(styles.section, "py-12 sm:py-20", className)}
    >
      <Container className={containerClassName}>
        <div
          className={
            visual
              ? "grid items-center gap-6 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] md:gap-10"
              : undefined
          }
        >
          <div className="max-w-3xl">
            {eyebrow && (
              <div
                className={cn(
                  heading === "h1" && styles.pageEyebrow,
                  "text-xs font-semibold tracking-widest text-slate-500 uppercase",
                )}
              >
                {eyebrow}
              </div>
            )}
            <Heading
              className={cn(
                heading === "h1"
                  ? styles.pageTitle + " sm:text-5xl"
                  : "sm:text-4xl",
                "mt-3 text-3xl font-bold tracking-tight text-balance text-slate-900",
              )}
            >
              {title}
            </Heading>
            {description && (
              <p className="mt-4 text-base leading-7 text-slate-600">
                {description}
              </p>
            )}
          </div>
          {visual}
        </div>
        {children && <div className="mt-7 sm:mt-10">{children}</div>}
      </Container>
    </section>
  );
}
