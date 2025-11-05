import { Link } from "@inertiajs/react";
import { Rocket, Sparkles, Zap } from "lucide-react";
import z from "zod";
import { Button } from "@/components/ui/button";
import { ImageSchema, LinkSchema } from "./types";

const DELAY = 100;
const welcomeBannerSchema = z
  .object({
    title: z
      .string()
      .describe("Welcome banner title")
      .default("404"),
    subtitle: z
      .string()
      .optional()
      .describe("Subtitle or description text")
      .default(
        "Sorry! The link is broken, try to refresh or go to home"
      ),
    primary_cta: LinkSchema.describe("Primary call-to-action button").default({
      title: "Get Started",
      url: "/dashboard",
      is_external: false,
    }),
    secondary_cta: LinkSchema.optional()
      .describe("Secondary call-to-action button")
      .default({
        title: "Learn More",
        url: "/docs",
        is_external: false,
      }),
    background_image: ImageSchema.optional().describe(
      "Optional background image"
    ),
    features: z
      .array(
        z.object({
          icon: z
            .enum(["sparkles", "zap", "rocket"])
            .default("sparkles")
            .describe("Feature icon"),
          title: z.string().describe("Feature title"),
          description: z.string().optional().describe("Feature description"),
        })
      )
      .default([
        {
          icon: "sparkles" as const,
          title: "Easy to Use",
          description: "Intuitive block-based editor",
        },
        {
          icon: "zap" as const,
          title: "Fast & Powerful",
          description: "Built with modern technology",
        },
        {
          icon: "rocket" as const,
          title: "Flexible",
          description: "Customize everything you need",
        },
      ])
      .describe("Feature highlights"),
    style: z
      .enum(["gradient", "solid", "image"])
      .default("gradient")
      .describe("Background style variant"),
  })
  .meta({
    id: "WelcomeBanner",
    title: "Welcome Banner",
    description:
      "Attractive welcome banner for new Smart CMS users with features and CTAs",
    component: WelcomeBanner,
  });

const iconMap = {
  sparkles: Sparkles,
  zap: Zap,
  rocket: Rocket,
};

export default function WelcomeBanner(
  props: z.infer<typeof welcomeBannerSchema>
) {
  const {
    title,
    subtitle,
    primary_cta,
    secondary_cta,
    background_image,
    features,
    style,
  } = props;

  const backgroundClasses = {
    gradient:
      "bg-gradient-to-br from-primary via-primary/90 to-muted text-primary-foreground",
    solid: "bg-primary text-primary-foreground",
    image: "bg-primary/95 text-primary-foreground relative",
  };

  return (
    <section
      className={`relative overflow-hidden py-20 md:py-32 ${backgroundClasses[style]}`}
    >
      {style === "image" && background_image?.source && (
        <div className="absolute inset-0 z-0">
          <img
            alt={background_image.alt || "Background"}
            className="object-cover w-full h-full opacity-20"
            height={background_image.height}
            src={background_image.source}
            width={background_image.width}
          />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
      )}

      <div className="container relative z-10 px-4 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Content */}
          <div className="mb-12 space-y-6 duration-700 fade-in-up animate-in">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              {title}
            </h1>
            {subtitle && (
              <p className="max-w-2xl mx-auto text-lg leading-relaxed opacity-90 md:text-xl">
                {subtitle}
              </p>
            )}
          </div>

          {/* Feature Highlights */}
          {features && features.length > 0 && (
            <div className="grid gap-6 mb-12 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => {
                const IconComponent = iconMap[feature.icon] || Sparkles;
                return (
                  <div
                    className="p-6 transition-all duration-300 rounded-lg group bg-background/10 backdrop-blur-sm hover:scale-105 hover:bg-background/20"
                    key={`${feature.icon}-${feature.title}`}
                    style={{
                      animationDelay: `${index * DELAY}ms`,
                    }}
                  >
                    <div className="inline-flex p-3 mb-4 rounded-lg bg-background/20">
                      <IconComponent className="text-current size-6" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold">
                      {feature.title}
                    </h3>
                    {feature.description && (
                      <p className="text-sm opacity-80">
                        {feature.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Call-to-Action Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            {primary_cta && (
              <Button asChild className="gap-2" size="lg" variant="default">
                <Link
                  href={primary_cta.url}
                  rel={
                    primary_cta.is_external ? "noopener noreferrer" : undefined
                  }
                  target={primary_cta.is_external ? "_blank" : "_self"}
                >
                  {primary_cta.title}
                  <Rocket className="size-4" />
                </Link>
              </Button>
            )}
            {secondary_cta && (
              <Button
                asChild
                className="gap-2 text-current border-background/30 bg-background/10 backdrop-blur-sm hover:bg-background/20"
                size="lg"
                variant="outline"
              >
                <Link
                  href={secondary_cta.url}
                  rel={
                    secondary_cta.is_external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  target={secondary_cta.is_external ? "_blank" : "_self"}
                >
                  {secondary_cta.title}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute rounded-full -top-40 -right-40 size-80 bg-accent/20 blur-3xl" />
        <div className="absolute rounded-full -bottom-40 -left-40 size-80 bg-secondary/20 blur-3xl" />
      </div>
    </section>
  );
}

export { welcomeBannerSchema };
