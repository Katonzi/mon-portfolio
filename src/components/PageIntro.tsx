import ScrollReveal from "@/components/ScrollReveal";

type PageIntroProps = {
  title: string;
  intro?: string; // le "?" rend ce texte facultatif
};

export default function PageIntro({ title, intro }: PageIntroProps) {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <ScrollReveal variant="left">
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
          {title}
        </h1>
      </ScrollReveal>
      {intro && (
        <ScrollReveal variant="up" delay={120}>
          <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>
        </ScrollReveal>
      )}
    </div>
  );
}