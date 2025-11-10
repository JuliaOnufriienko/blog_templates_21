import { Link } from "@inertiajs/react";
import { Rocket, Sparkles, Zap } from "lucide-react";
import z from "zod";
import { Button } from "@/components/ui/button";
import { ImageSchema, LinkSchema } from "./types";

const DELAY = 100;
const stagesAboutBannerSchema = z
    .object({
        pre_title: z
            .string()
            .describe("Welcome banner pretitle")
            .default("HOW WE WORK"),
        title: z
            .string()
            .describe("Welcome banner title")
            .default("I will show you how our team works"),
        description: z
            .string()
            .optional()
            .describe("Description text")
            .default(
                "Bring to the table win-win market strategies to ensure perfect articles. "
    ),
    features: z
    .array(
        z.object({
        index: z.string().describe("Number of step"),
        title: z.string().describe("Feature title"),
        description: z.string().optional().describe("Feature description"),
        link: z
            .object({
            title: z.string().describe("Link text"),
            url: z.string().optional().describe("Link URL"),
            is_external: z.boolean().optional().describe("Open in new tab"),
            })
            .optional()
            .describe("Optional link for the feature"),
        })
    )
    .default([
        {
        index: "01",
        title: "Brainstorming",
        description: "Bring to the table win-win survival strategies to ensure proactive domination. At the end of the day, going forward, a new normal that has evolved from generation X is on the runway heading towards a streamlined cloud solution. User generated",
        link: {
            title: "Learn more",
            url: "#",
        },
        },
        {
        index: "02",
        title: "Analysing",
        description: "Capitalize on low hanging fruit to identify a ballpark value added activity to beta test. Override the digital divide with additional clickthroughs from DevOps. Nanotechnology immersion along the information highway will close the loop on focusing solely on the bottom line solely on the bottom line.",
        link: {
            title: "Learn more",
            url: "#",
        },
        },
        {
        index: "03",
        title: "News Publishing",
        description: "Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall value proposition. Organically grow the holistic world view of disruptive innovation via workplace diversity and empowerment.",
        link: {
            title: "Learn more",
            url: "#",
        },
        },
    ])
    .describe("Feature highlights"),
    })
    .meta({
        id: "StagesAboutBanner",
        title: "Stages About Banner",
        description:
        "Attractive subscribe banner for new Smart CMS users with features and CTAs",
        component: StagesAboutBanner,
    });

    export default function StagesAboutBanner(
    props: z.infer<typeof stagesAboutBannerSchema>
    ) {
    const {
        pre_title,
        title,
        description,
        features,

    } = props;

    return (
        <section className="py-8 sm:pt-15 sm:pb-40 container mx-auto px-5">
            <h2 className="font-heading max-sm:text-sm uppercase font-bold tracking-wide mb-3 sm:mb-8">
                {pre_title}
            </h2>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-24 gap-3">
                <h3 className="heading text-2xl sm:text-4xl lg:text-5xl leading-1.01">
                    {title}
                </h3>
                <p className="opacity-70 max-sm:text-sm leading-1.55">
                    {description}
                </p>
            </div>
            {features && features.length > 0 && (
                <ul className="grid lg:grid-cols-3 gap-4 justify-between">
                    {features.map((feature, index) => {
                        return (
                        <li
                        className="bg-surface-raised hover:bg-main flex-1 flex flex-col items-stretch hover:text-text-accent rounded-xl p-4 sm:p-6 group animation"
                        key={`${feature.title}`}
                        style={{
                            animationDelay: `${index * DELAY}ms`,
                        }}
                        >
                            <p className="font-heading font-bold text-5xl sm:text-6xl md:text-7xl mb-2 opacity-12 group-hover:opacity-100 group-hover:text-text-accent animation">
                                {feature.index}
                            </p>
                            <h2 className="font-heading font-bold text-lg sm:text-xl md:text-2xl mb-2.75 sm:mb-4 text-main group-hover:text-text-accent animation">
                                {feature.title}
                            </h2>
                            {feature.description && (
                                <p className="mb-5.75 sm:mb-8 max-sm:text-sm opacity-70 group-hover:opacity-100 animation">
                                    {feature.description}
                                </p>
                            )}
                            {feature.link && feature.link.url && (
                            <Link
                                href={feature.link.url}
                                target={feature.link.is_external ? "_blank" : "_self"}
                                rel={feature.link.is_external ? "noopener noreferrer" : undefined}
                                className="relative max-sm:text-sm w-max font-bold mt-auto group-hover:text-text-accent after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-text-accent after:transition-all hover:after:w-15 animation"
                            >
                                {feature.link.title}
                            </Link>
                            )}
                        </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}

export { stagesAboutBannerSchema };
