import { Link } from "@inertiajs/react";
import { X } from "lucide-react";
import { useState, useEffect } from "react";
import z from "zod";

const LinkSchema = z.object({
  title: z.string(),
  url: z.string(),
  is_external: z.boolean().optional().default(false),
});

const ImageSchema = z.object({
  source: z.string(),
  alt: z.string().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
});

const SocialSchema = z.object({
  url: LinkSchema,
  icon: ImageSchema.optional(),
});

const footerSchema = z
  .object({
    image: ImageSchema.optional().describe(
        "Optional background image"
    ),
    host: LinkSchema.describe("Home page link"),
    menu: z
      .array(LinkSchema)
      .describe("Footer navigation menu items")
      .default([
        { title: "Home", url: "/", is_external: false },
        { title: "Products", url: "/products", is_external: false },
        { title: "Services", url: "/services", is_external: false },
        { title: "About", url: "/about", is_external: false },
        { title: "Contact", url: "/contact", is_external: false },
      ]),
    socials: z
      .array(SocialSchema)
      .describe("Social media links")
      .default([]),
    modal_heading: z.string().default("Get in Touch"),
    modal_description: z
      .string()
      .default("We'd love to hear from you. Send us a message!"),
    modal_input_name: z.string().default("Your Name"),
    modal_input_email: z.string().default("Your Email"),
    modal_input_message: z.string().default("Your Message"),
    modal_button_text: z.string().default("Send Message"),
  })
  .meta({
    id: "Footer",
    title: "Footer",
    description: "Site footer with navigation, socials and contact modal",
    component: Footer,
  });

export default function Footer(props: z.infer<typeof footerSchema>) {
  const {
    image,
    host,
    menu,
    socials,
    modal_heading,
    modal_description,
    modal_input_name,
    modal_input_email,
    modal_input_message,
    modal_button_text,
  } = props;

  const [showContactModal, setShowContactModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const currentUrl =
    typeof window !== "undefined" ? window.location.pathname : "";

  const openContactModal = () => {
    setShowContactModal(true);
    document.body.style.overflow = "hidden";
  };

  const closeContactModal = () => {
    setShowContactModal(false);
    document.body.style.overflow = "";
  };

  const isActive = (url: string) => {
    const normalizedUrl = url.replace(/\/$/, "");
    const normalizedCurrent = currentUrl.replace(/\/$/, "");
    return normalizedUrl === normalizedCurrent;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
    closeContactModal();
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  // Listen for custom event to open modal
  useEffect(() => {
    const handleOpenModal = () => openContactModal();
    window.addEventListener("open-contact-modal", handleOpenModal);
    return () => window.removeEventListener("open-contact-modal", handleOpenModal);
  }, []);

  // Handle ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && showContactModal) {
        closeContactModal();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [showContactModal]);

  return (
    <>
      <footer className="bg-surface-raised py-9 sm:py-13 text-text-heading font-heading">
        <div className="container mx-auto px-5 flex flex-col gap-y-7 sm:gap-y-10 items-center">
          {/* Logo */}
          {isActive(host.url) ? (
            <span className="h-8 sm:h-11">

            {image?.source && (
                <img
                    alt={image.alt || "Background"}
                    className="h-full object-contain"
                    height={image.height}
                    src={image.source}
                    width={image.width}
                />
            )}
            </span>
          ) : (
            <Link
              href={host.url}
              className="h-8 sm:h-11 group"
              target={host.is_external ? "_blank" : undefined}
              rel={host.is_external ? "noopener noreferrer" : undefined}
            >


            {image?.source && (
                <img
                    alt={image.alt || "Background"}
                    className="h-full object-contain group-hover:scale-105 transition-all"
                    height={image.height}
                    src={image.source}
                    width={image.width}
                />
            )}
            </Link>
          )}

          {/* Menu */}
          <ul className="flex flex-wrap justify-center max-sm:text-sm gap-y-2 gap-x-5 sm:gap-x-11">
            {menu.map((item, index) => (
              <li key={index}>
                {isActive(item.url) ? (
                  <span className="select-none opacity-50">{item.title}</span>
                ) : (
                  <Link
                    href={item.url}
                    className="cursor-pointer hover:text-heading transition-all"
                    target={item.is_external ? "_blank" : undefined}
                    rel={item.is_external ? "noopener noreferrer" : undefined}
                  >
                    {item.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Socials */}
          {socials.length > 0 && (
            <ul className="flex gap-x-2.5 sm:gap-x-4 max-sm:text-sm">
              {socials.map((social, index) => (
                <li key={index}>
                  <Link
                    href={social.url.url}
                    className="text-text-accent btnmain rounded-full flex items-center justify-center size-7 sm:size-10 overflow-hidden transition-all"
                    target={social.url.is_external ? "_blank" : undefined}
                    rel={
                      social.url.is_external ? "noopener noreferrer" : undefined
                    }
                  >
                    {social.icon ? (
                      <img
                        src={social.icon.source}
                        alt={social.icon.alt || "Social icon"}
                        className="size-4 sm:size-5"
                      />
                    ) : (
                      <span className="text-xs sm:text-sm">
                        {social.url.title?.[0] || "S"}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {/* Divider */}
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

      {/* Contact Modal */}
      {showContactModal && (
        <div className="modal-wrapper fixed inset-0 z-50 flex items-center justify-center">
          {/* Overlay */}
          <div
            onClick={closeContactModal}
            className="modal-overlay fixed inset-0 bg-black/50"
          ></div>

          {/* Modal Content */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="p-5 sm:p-6 bg-white z-50 w-3/4 sm:w-1/2 xl:w-1/3 rounded-lg shadow-xl relative"
          >
            {/* Close Button */}
            <button
              onClick={closeContactModal}
              type="button"
              className="text-text-normal hover:text-main absolute top-0 right-0 cursor-pointer transition-all"
              aria-label="Close modal"
            >
              <X className="size-6" />
            </button>

            {/* Modal Header */}
            <h2 className="font-sans text-2xl sm:text-3xl font-semibold mb-3 text-text-heading">
              {modal_heading}
            </h2>
            <p className="text-text-normal max-md:text-sm mb-8">
              {modal_description}
            </p>

            {/* Contact Form */}
            <div className="flex flex-col gap-4 text-left w-full">
              {/* Name Input */}
              <div>
                <label htmlFor="name" className="sr-only">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder={modal_input_name}
                  className="w-full rounded-lg border border-border bg-surface-raised px-3.5 py-2 outline-none focus:ring-1 ring-main"
                />
              </div>

              {/* Email Input */}
              <div>
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={modal_input_email}
                  inputMode="email"
                  className="w-full rounded-lg border border-border bg-surface-raised px-3.5 py-2 outline-none focus:ring-1 ring-main"
                />
              </div>

              {/* Message Textarea */}
              <div>
                <label htmlFor="message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={modal_input_message}
                  className="w-full rounded-lg border border-border bg-surface-raised px-3.5 py-2 outline-none focus:ring-1 ring-main"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handleSubmit}
                className="font-semibold font-heading btnmain h-13.5 center px-7.5 xl:px-11.5 rounded-lg animation"
              >
                {modal_button_text}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export { footerSchema };
