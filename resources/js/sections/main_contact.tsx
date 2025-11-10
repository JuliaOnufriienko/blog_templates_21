import { Link } from "@inertiajs/react";
import { Rocket, Sparkles, Zap } from "lucide-react";
import z from "zod";
import { Button } from "@/components/ui/button";
import { ImageSchema, LinkSchema } from "./types";

const DELAY = 100;

const mainContactBannerSchema = z
    .object({
        title: z
            .string()
            .describe("Welcome banner title")
            .default("Get in Touch."),
        description: z
            .string()
            .optional()
            .describe("Description text")
            .default("Contact us to publish your content and show ads to our website and get a good reach."),
        features: z
        .array(
            z.object({
                icon: z
                    .enum(["sparkles", "zap", "rocket"])
                    .default("sparkles")
                    .describe("Feature icon"),
                title: z.string().describe("Feature title"),
                address: z.string().optional().describe("Address of the contact"),
                phone: z.string().optional().describe("Phone number of the contact"),
                email: z.string().optional().describe("Email address of the contact"),
            })
        )
        .default([
            {
                icon: "sparkles" as const,
                title: "Office",
                address: "Victoria Street, London, UK",
                phone: "",
                email: "",
            },
            {
                icon: "sparkles" as const,
                title: "Email",
                address: "",
                phone: "",
                email: "hello@zarrin.com",
            },
            {
                icon: "zap" as const,
                title: "Phone",
                address: "",
                phone: "(001) 2342 3451",
                email: "",
            },
        ])
        .describe("Feature highlights"),
    })
    .meta({
        id: "MainContactBanner",
        title: "Main Contact Banner",
        description: "Main Contact Banner",
        component: MainContactBanner,
    });

const iconMap = {
    sparkles: Sparkles,
    zap: Zap,
    rocket: Rocket,
};

export default function MainContactBanner(
    props: z.infer<typeof mainContactBannerSchema>
) {
    const {
        title,
        description,
        features
    } = props;

    return (
        <section className="mt-5.5 sm:mt-15 mb-18 sm:mb-23 md:my-25 container mx-auto px-5">
            <div className="text-center max-w-112.5 w-full mx-auto mb-11.25 sm:mb-14">
                <h1 className="heading text-3xl sm:text-4xl md:text-5xl mb-4">
                    {title}
                </h1>
                {description && (
                <p className="font-heading max-sm:text-sm">{description}</p>
                )}
            </div>
            {features && features.length > 0 && (
                <ul className="max-sm:px-8 grid sm:grid-cols-3 sm:h-65 gap-7.5 sm:gap-2 md:gap-5 max-sm:text-sm ">
                {features.map((feature, index) => {
                    const IconComponent = iconMap[feature.icon] || Sparkles;
                    return (
                    <li
                        key={`${feature.icon}-${feature.title}`}
                        className="flex-1 w-full bg-surface-raised rounded-2xl shadow-sm py-9.5 px-5 md:px-7.25 sm:pb-11 text-center"
                        style={{
                        animationDelay: `${index * DELAY}ms`,
                        }}
                    >
                        <div className="bg-main rounded-full size-17.5 text-text-accent center mb-5 mx-auto">
                            <IconComponent className="size-6" />
                        </div>
                        <h3 className="font-heading text-main font-bold text-sm sm:text-xl text-center tracking-wide mb-5.25">
                            {feature.title}
                        </h3>
                        {feature.address && (
                        <address className="max-sm:text-sm font-heading text-text-heading not-italic font-medium tracking-wide">
                            {feature.address}
                        </address>
                        )}
                        {feature.phone && (
                        <a
                            href={`tel:${feature.phone}`}
                            className="max-sm:text-sm font-heading text-text-heading hover:text-main animation font-medium tracking-wide"
                            title="Позвонить"
                        >
                            {feature.phone}
                        </a>
                        )}
                        {feature.email && (
                        <a
                            href={`mailto:${feature.email}`}
                            className="max-sm:text-sm font-heading text-text-heading hover:text-main animation font-medium tracking-wide"
                            title="{feature.email}"
                        >
                            {feature.email}
                        </a>
                        )}
                    </li>
                    );
                })}
                </ul>
            )}
        </section>
    );
}

export { mainContactBannerSchema };
