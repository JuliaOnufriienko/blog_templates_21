import { Link } from "@inertiajs/react";
import { Rocket, Sparkles, Zap } from "lucide-react";
import z from "zod";
import { Button } from "@/components/ui/button";
import { ImageSchema, LinkSchema } from "./types";
import { error } from "console";

const DELAY = 100;
const errorSchema = z
  .object({
    error: z
      .string()
      .describe("Welcome banner title")
      .default("Welcome to Smart CMS"),
    description: z
      .string()
      .optional()
      .describe("Subtitle or description text")
      .default(
        "Sorry! The link is broken, try to refresh or go to home"
      ),
    background_image: ImageSchema.optional().describe(
      "Optional background image"
    ),
    primary_cta: LinkSchema.describe("Primary call-to-action button").default({
      title: "Get Started",
      url: "/dashboard",
      is_external: false,
    }),

    style: z
      .enum(["solid", "image"])
      .default("image")
      .describe("Background style variant"),
  })
  .meta({
    id: "ErrorBanner",
    title: "Error Banner",
    description:
      "Attractive error banner for new Smart CMS users with features and CTAs",
    component: ErrorBanner,
  });

const iconMap = {
  sparkles: Sparkles,
  zap: Zap,
  rocket: Rocket,
};

export default function ErrorBanner(
    props: z.infer<typeof errorSchema>
    ) {
    const {
        error,
        description,
        primary_cta,
        background_image,
        style,
    } = props;

        const backgroundClasses = {

        solid: "bg-main inset-x-0 top-0 -translate-x-1/2 left-1/2",
        image: "absolute inset-x-0 top-0 -translate-x-1/2 left-1/2",
    };

    return (

    <section className=" my-15 sm:mt-28.5 sm:mb-37.5 px-5 text-text-accent">
        <div className="relative max-w-204 mx-auto w-full rounded-2xl bg-main bg-b pt-15 md:pt-20.5 pb-11 md:pb-13.5 px-7.5 sm:px-17.5 lg:px-27 flex flex-col items-center">
            {style === "image" && background_image?.source && (
                <img
                    alt={background_image.alt || "Background"}
                    className="absolute inset-x-0 top-0 -translate-x-1/2 left-1/2"
                    height={background_image.height}
                    src={background_image.source}
                    width={background_image.width}
                />
            )}
            <svg className="mb-8.75 md:mb-14.5 w-full" width="283" height="113" viewBox="0 0 283 113" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M47.0295 110.845V85.7099H0.349609V66.9755L53.5865 0H67.9496V66.8194H81.6881V85.7099H67.9496V110.845H47.0295ZM21.4258 66.8194H49.3713V31.5362L21.4258 66.8194Z" fill="white" />
                <path d="M142.409 112.406C134.499 112.302 127.526 110.533 121.489 107.098C115.556 103.56 110.561 99.0842 106.501 93.672C102.442 88.1558 99.372 82.1191 97.2904 75.5621C95.3129 68.901 94.3241 62.448 94.3241 56.2032C94.3241 49.5421 95.417 42.881 97.6026 36.2198C99.8924 29.4546 103.119 23.418 107.282 18.1099C111.445 12.6978 116.493 8.3264 122.426 4.99584C128.358 1.66528 135.019 0 142.409 0C150.319 0 157.292 1.8214 163.329 5.46421C169.366 9.00292 174.414 13.5304 178.473 19.0466C182.532 24.5629 185.55 30.6516 187.528 37.3127C189.609 43.8697 190.65 50.1666 190.65 56.2032C190.65 62.9684 189.505 69.6816 187.215 76.3427C185.03 83.0038 181.855 89.0404 177.692 94.4526C173.529 99.7607 168.481 104.08 162.549 107.411C156.616 110.741 149.903 112.406 142.409 112.406ZM116.025 56.2032C116.129 60.5746 116.701 64.9459 117.742 69.3173C118.887 73.6887 120.5 77.6957 122.582 81.3385C124.768 84.8772 127.474 87.7915 130.7 90.0812C134.031 92.2669 137.934 93.3598 142.409 93.3598C147.093 93.3598 151.1 92.1628 154.43 89.769C157.761 87.3752 160.467 84.3568 162.549 80.714C164.734 76.9672 166.347 72.9601 167.388 68.6928C168.429 64.3214 168.949 60.1582 168.949 56.2032C168.949 51.8318 168.377 47.4605 167.232 43.0891C166.087 38.7178 164.422 34.7627 162.236 31.224C160.051 27.5812 157.293 24.667 153.962 22.4813C150.631 20.1915 146.78 19.0466 142.409 19.0466C137.83 19.0466 133.874 20.2436 130.544 22.6374C127.213 25.0312 124.455 28.1016 122.27 31.8485C120.188 35.4913 118.627 39.4984 117.586 43.8697C116.545 48.2411 116.025 52.3522 116.025 56.2032Z" fill="white" />
                <path d="M247.973 110.845V85.7099H201.293V66.9755L254.53 0H268.893V66.8194H282.632V85.7099H268.893V110.845H247.973ZM222.369 66.8194H250.315V31.5362L222.369 66.8194Z" fill="white" />
            </svg>
            <div className="text-xl text-center font-heading sm:text-2xl mb-9">
                <h1>
                    {error}
                </h1>
                <p>
                    {description}
                </p>
            </div>
            {primary_cta && (
                <Button asChild className="bg-surface-raised rounded-md h-13.5 px-11.5 text-text-heading font-heading font-semibold center border border-surface-raised hover:bg-main hover:text-text-accent animation" size="lg" variant="default">
                    <Link
                    href={primary_cta.url}
                    rel={
                        primary_cta.is_external ? "noopener noreferrer" : undefined
                    }
                    target={primary_cta.is_external ? "_blank" : "_self"}
                    className="bg-surface-raised rounded-md h-13.5 px-11.5 text-text-heading font-heading font-semibold center border border-surface-raised hover:bg-main hover:text-text-accent animation"
                    >
                    {primary_cta.title}
                    </Link>
                </Button>
            )}
        </div>
    </section>
);
}
export { errorSchema };
