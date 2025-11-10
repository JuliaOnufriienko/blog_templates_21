import { Link } from "@inertiajs/react";
import { Rocket, Sparkles, Zap } from "lucide-react";
import z from "zod";
import { Button } from "@/components/ui/button";
import { ImageSchema, LinkSchema } from "./types";

const mainAboutBannerSchema = z
    .object({
        pre_title: z
        .string()
        .describe("Welcome banner pretitle")
        .default("ABOUT US"),
        title: z
        .string()
        .describe("Welcome banner title")
        .default("Creative Blog Writting and publishing site"),
        description: z
        .string()
        .optional()
        .describe("Description text")
        .default(
            "Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall value proposition. Organically grow the holistic world view of disruptive innovation via workplace diversity and empowerment.."
        ),
        image: ImageSchema.optional().describe(
        "Optional background image"
        ),
        style: z
            .enum(["solid", "image"])
            .default("image")
            .describe("Background style variant"),

    })
    .meta({
        id: "MainAboutBanner",
        title: "Main About Banner",
        description:
        "Attractive subscribe banner for new Smart CMS users with features and CTAs",
        component: MainAboutBanner,
    });
const iconMap = {
    sparkles: Sparkles,
    zap: Zap,
    rocket: Rocket,
};

export default function MainAboutBanner(
  props: z.infer<typeof mainAboutBannerSchema>
) {
  const {
    pre_title,
    title,
    description,
    image,
    style,

  } = props;

  return (
    <section className="py-10 sm:py-16 container mx-auto px-5">
        <div className="text-center max-w-252 w-full mx-auto mb-14">
            <h1 className="font-heading max-sm:text-sm uppercase font-bold tracking-wide mb-4.5 sm:mb-6">
                {pre_title}
            </h1>
            <h2 className="heading leading-[1.33] text-3xl sm:text-4xl md:text-5xl mb-6 max-w-180 mx-auto">
                {title}
            </h2>
            <p className="max-sm:text-sm">
                {description}
            </p>
        </div>
        {/* <x-kit-image :options="$image" className="size-full object-cover max-h-180 rounded-2xl"/> */}
        {style === "image" && image?.source && (
            <img
            alt={image.alt || "Background"}
            className="size-full object-cover max-h-180 rounded-2xl"
            height={image.height}
            src={image.source}
            width={image.width}
            />
        )}
    </section>
  );
}

export { mainAboutBannerSchema };
