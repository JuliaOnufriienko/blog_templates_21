import { Link, usePage } from "@inertiajs/react";
import z from "zod";
import { NavigationSchema, SocialsSchema } from "./types";

const footerSchema = z
    .object({
        menu1: NavigationSchema.describe("Main menu"),
        socials: SocialsSchema.describe("Social menu"),

    })
    .meta({
        id: "Footer",
        title: "Footer",
        description: "Site footer with navigation, socials and contact modal",
        component: Footer,
    });

export default function Footer(props: z.infer<typeof footerSchema>) {
    const {
        menu1,
        socials,
    } = props;

    const {logo,host} = usePage().props

    const isActive = (url: string | { url: string }) => {
    const itemUrl = typeof url === 'string' ? url : url.url;
    const normalizedItemUrl = itemUrl.replace(/\/$/, '');
    const normalizedCurrentUrl = window.location.pathname.replace(/\/$/, '');
    return normalizedItemUrl === normalizedCurrentUrl;
    }

    return (
    <>
    <footer className="bg-surface-raised py-9 sm:py-13 text-text-heading font-heading">
        <div className="container mx-auto px-5 flex flex-col gap-y-7 sm:gap-y-10 items-center">
        {/* Logo */}
                <Link
                    href={host.url}
                    className="h-8 sm:h-14 group"
                    target={host.is_external ? "_blank" : undefined}
                    rel={host.is_external ? "noopener noreferrer" : undefined}
                >
                    {logo?.source && (
                        <img
                            alt={logo.alt || "Background"}
                            className="group-hover:scale-105 transition-all"
                            height={logo.height}
                            src={logo.source}
                            width={logo.width}
                        />
                    )}
                </Link>
        {/* Menu */}
            <ul className="flex flex-wrap justify-center max-sm:text-sm gap-y-2 gap-x-5 sm:gap-x-11">
                {menu1.map((item, index) => (
                    <li key={index}>
                        {isActive(item.url) ? (
                        <span className="select-none opacity-50">
                            {item.title}
                        </span>
                        ) : (
                        <a
                            href={typeof item.url === 'string' ? item.url : item.url.url}
                            className="cursor-pointer hover:text-main transition-all"
                        >
                            {item.title}
                        </a>
                        )}
                    </li>
                ))}
            </ul>

          {/* Socials */}
            <ul className="flex gap-x-2.5 sm:gap-x-4 max-sm:text-sm">
                {socials.map((social, index) => (
                    <li key={index}>
                        <a
                            href={typeof social.url === 'string' ? social.url : social.url.url}
                            className="text-text-accent btnmain rounded-full center size-7 sm:size-9.5 overflow-hidden animation"
                        >
                            {social.icon}
                        </a>
                    </li>
                ))}
            </ul>
            <div className="w-full border-b border-main"></div>
        {/* Copyright */}
            <p className="max-md:text-xs text-sm text-center">
                Copyright{" "}
                <a
                    href="https://divotek.com.ua"
                    title="Divotek"
                    className="hover:text-main transition-all"
                >
                    Divotek
                </a>{" "}
                Inc © 2025. All Right Reserved
            </p>
        </div>
    </footer>
    </>
);
}

export { footerSchema };
