import { Link, usePage } from "@inertiajs/react";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import z from "zod";
import { NavigationSchema } from "./types";

export const LinkSchema = z.object({
    title: z.string().describe("Text on the button or link"),
    url: z
        .string()
        .describe("Link to internal page (e.g. /about, /contact)"),
    is_external: z.boolean().optional().default(false),
});

const headerSchema = z
    .object({
        show_search: z.boolean().default(true).describe("Show search input"),
        open_modal_button: z
            .string()
            .describe("Call-to-action button")
            .default ("Contact us"),
        menu1: NavigationSchema.describe("Main menu"),
        modal_heading: z
            .string()
            .describe("Title of modal window")
            .default("Order call"),
        modal_description: z
            .string()
            .describe("Description of modal window")
            .default("Fill out the form and the manager will call you back"),
        modal_input_name: z
            .string()
            .describe("Text in the input field 'Name'")
            .default("Name"),
        modal_input_email: z
            .string()
            .describe("Text in the input field 'Email'")
            .default("Email"),
        modal_input_message: z
            .string()
            .describe("Text in the input field 'Message'")
            .default("Message"),
        modal_button_text: z
            .string()
            .describe("Text send form'")
            .default("Send"),
    })
    .meta({
        id: "Header",
        title: "Header",
        description: "Site header with navigation, search and burger menu",
        component: Header,
    });

export default function Header(props: z.infer<typeof headerSchema>) {
    const {
        menu1,
        show_search,
        open_modal_button,
        modal_heading,
        modal_description,
        modal_input_name,
        modal_input_email,
        modal_input_message,
        modal_button_text
    } = props;
    const {logo,host} = usePage().props
    const [showBurger, setShowBurger] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [showContactModal, setShowContactModal] = useState(false);

    const openBurger = () => {
        setShowBurger(true);
        document.body.style.overflow = "hidden";
    };
    const closeBurger = () => {
        setShowBurger(false);
        document.body.style.overflow = "";
    };
    const openContactModal = () => {
        setShowContactModal(true);
        document.body.style.overflow = "hidden";
    };
    const closeContactModal = () => {
        setShowContactModal(false);
        document.body.style.overflow = "";
    };
    const isActive = (url: string | { url: string }) => {
    const itemUrl = typeof url === 'string' ? url : url.url;
    const normalizedItemUrl = itemUrl.replace(/\/$/, '');
    const normalizedCurrentUrl = window.location.pathname.replace(/\/$/, '');
    return normalizedItemUrl === normalizedCurrentUrl;

};

return (
    <div>
        <header className="bg-surface-raised py-5 shadow-sm font-sans">
        <div className="container mx-auto px-5 between">
        {/* Logo */}
        {isActive(host.url) ? (
            <span className="h-8 sm:h-14">
                {logo?.source && (
                    <img
                        alt={logo.alt || "Background"}
                        className="h-full object-contain"
                        height={logo.height}
                        src={logo.source}
                        width={logo.width}
                    />
                )}
            </span>
        ) : (
            <Link
                href={host.url}
                className="h-8 sm:h-14 group"
                target={host.is_external ? "_blank" : undefined}
                rel={host.is_external ? "noopener noreferrer" : undefined}
            >
                {logo?.source && (
                    <img
                        alt={logo.alt || "Background"}
                        className="h-full object-contain group-hover:scale-105 transition-all"
                        height={logo.height}
                        src={logo.source}
                        width={logo.width}
                    />
                )}
            </Link>
        )}

        {/* Desktop Menu */}
        <div className="max-md:hidden flex items-center gap-10">
            {/* Navigation */}
            <nav>
                <ul className="flex items-center gap-6 lg:gap-14 font-medium text-text-heading">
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
            </nav>
            {/* Search */}
            {show_search && (
                <div className="relative">
                    <button
                    onClick={() => setShowSearch(!showSearch)}
                    aria-label="Search"
                    className="pt-2 text-text-heading cursor-pointer hover:text-main transition-all"
                    >
                    <Search className="w-6 h-6" />
                    </button>
                    {showSearch && (
                    <form className="absolute -bottom-16 right-0">
                        <input
                        type="text"
                        placeholder="Search..."
                        className="px-3 py-2 bg-surface-raised border border-main h-9 text-sm outline-none focus:ring-1 ring-main"
                        />
                    </form>
                    )}
                </div>
            )}
            <button
                onClick={openContactModal}
                aria-label="Search"
                className="font-semibold btnmain h-13.5 center px-7.5 xl:px-11.5 rounded-lg cursor-pointer animation"
                >
                    {open_modal_button}
            </button>
            </div>
            {/* Mobile Burger Button */}
            <button
                onClick={openBurger}
                className="md:hidden hover:opacity-60 transition-all"
                aria-label="Mobile menu"
            >
                <Menu className="size-6" />
            </button>
        </div>
        </header>
        {/* Burger Menu */}
        {showBurger && (
            <div
                className="fixed inset-0 z-50 overflow-y-auto"
                onKeyDown={(e) => e.key === "Escape" && closeBurger()}
            >
                {/* Overlay */}
                <div
                    onClick={closeBurger}
                    className="modal-overlay"
                />
                {/* Menu Panel */}
                <div className="burger-container font-heading w-full max-w-110 bg-surface-default text-text-secondary p-8 inset-y-0 absolute top-0 right-0">
                    <div className="burger-content flex flex-col justify-between h-full">
                        {/* Header */}
                        <div className="flex items-center justify-between pb-7 border-b">
                            {/* Logo */}
                            {isActive(host.url) ? (
                                <span className="h-8 sm:h-14">
                                    {logo?.source && (
                                        <img
                                            alt={logo.alt || "Background"}
                                            className=""
                                            height={logo.height}
                                            src={logo.source}
                                            width={logo.width}
                                        />
                                    )}
                                </span>
                            ) : (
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
                            )}
                            <button
                            onClick={closeBurger}
                            className="modal-close text-text-normal cursor-pointer flex ml-auto hover:text-main transition-all"
                            aria-label="Close menu"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        {/* Navigation */}
                        <ul className="flex flex-col text-lg gap-3 mt-8 text-text-heading">
                            {menu1.map((item, index) => (
                                <li key={index}>
                                    {isActive(item.url) ? (
                                    <span className="select-none opacity-50">
                                        {item.title}
                                    </span>
                                    ) : (
                                    <a
                                        href={typeof item.url === 'string' ? item.url : item.url.url}
                                        className="cursor-pointer after:block after:h-0.5 after:bg-main after:w-0 after:transition-all hover:after:w-full transition-all"
                                    >
                                        {item.title}
                                    </a>
                                    )}
                                </li>
                            ))}
                        </ul>
                        <div className=" mt-auto flex flex-col gap-4">
                            {/* Modal button */}
                            <button
                                onClick={openContactModal}
                                aria-label="Search"
                                className="font-semibold btnmain h-12 center px-7.5 rounded-md cursor-pointer animation"
                                >
                                    {open_modal_button}
                            </button>
                            {/* Search Form */}
                            {show_search && (
                                <form className="w-full h-12 relative">
                                    <input
                                        type="text"
                                        placeholder="Search here..."
                                        className="peer bg-main/10 text-base focus:pl-2 pl-11 size-full outline-none focus:ring-1 ring-main"
                                    />
                                    <Search className="size-6 absolute left-4 -translate-y-1/2 top-1/2 transition-opacity duration-200 peer-focus:opacity-0" />
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        )}
        {/* {{-- modal --}} */}
        {showContactModal && (
            <div
                className="fixed inset-0 z-50 overflow-y-auto"
                onKeyDown={(e) => e.key === "Escape" && closeContactModal()}
            >
                {/* Overlay */}
                <div
                    onClick={closeContactModal}
                    className="modal-overlay"
                />
                {/* <!-- Modal Container --> */}
                <div
                    className="burger-container absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 p-5 sm:p-6 bg-surface-default z-50 w-3/4 sm:w-1/2 xl:w-1/3">
                    <div className="burger-content flex flex-col items-start justify-between h-full relative">
                        <button
                            onClick={closeContactModal}
                            className="text-text-normal hover:text-main absolute top-0 right-0 cursor-pointer transition-all"
                            aria-label="Close menu"
                            >
                            <X className="w-6 h-6" />
                        </button>
                        <h2 className="font-heading text-2xl sm:text-3xl font-semibold mb-3 text-text-heading">
                            {modal_heading}
                        </h2>
                        <p className="text-text-normal max-md:text-sm mb-8">
                            {modal_description}
                        </p>
                        <form className="flex flex-col gap-4 text-left w-full">
                            <div>
                                <label htmlFor="name" className="hidden"></label>
                                <input type="text" id="name" placeholder={modal_input_name}
                                    className="w-full rounded-lg border border-border bg-surface-raised px-3.5 py-2 outline-none focus:ring-1 ring-main" />
                            </div>
                            <div>
                                <label htmlFor="email" className="hidden"></label>
                                <input type="email" id="email" placeholder={modal_input_email}
                                    className="w-full rounded-lg border border-border bg-surface-raised px-3.5 py-2 outline-none focus:ring-1 ring-main" />
                            </div>
                            <div>
                                <label htmlFor="message" className="hidden"></label>
                                <textarea id="message" rows={4} placeholder={modal_input_message}
                                    className="w-full rounded-lg border border-border bg-surface-raised px-3.5 py-2 outline-none focus:ring-1 ring-main"></textarea>
                            </div>
                            <button type="submit"
                                className="font-semibold font-heading btnmain h-13.5 center px-7.5 xl:px-11.5 rounded-lg animation">
                                {modal_button_text}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
}

export { headerSchema };
