import z from "zod";
import { ImageSchema } from "./types";

const formContactBannerSchema = z
    .object({
        background_image: ImageSchema.optional().describe(
            "Optional background image"
        ),
        form_name: z
        .string()
            .optional()
            .describe("Label for input 'Name'")
            .default("Name"),
        form_email: z
            .string()
            .optional()
            .describe("Label for input 'Email'")
            .default("Email"),
        form_phone: z
            .string()
            .optional()
            .describe("Label for input 'Phone'")
            .default("Phone"),
        form_subject: z
            .string()
            .optional()
            .describe("Label for input 'Subject'")
            .default("Subject"),
        form_message: z
            .string()
            .optional()
            .describe("Label for input 'Message'")
            .default("Message"),
        form_button_text: z
            .string()
            .optional()
            .describe("Buton text")
            .default(
                "Send Message"
            ),
        style: z
        .enum(["solid", "image"])
        .default("image")
        .describe("Background "),
    })
    .meta({
        id: "FormContactBanner",
        title: "Form contact Banner",
        description:
        "Attractive form banner for new Smart CMS users with features and CTAs",
        component: FormContactBanner,
    });

    export default function FormContactBanner(
    props: z.infer<typeof formContactBannerSchema>
    ) {
    const {
        background_image,
        form_name,
        form_email,
        form_phone,
        form_subject,
        form_message,
        form_button_text,

        style,
    } = props;

    return (
        <section className="relative h-137.5 mb-138.75">
            <div className="h-137.5">
                {style === "image" && background_image?.source && (
                    <img
                    alt={background_image.alt || "Background"}
                    className="size-full object-cover"
                    height={background_image.height}
                    src={background_image.source}
                    width={background_image.width}
                    />
                )}
            </div>
            <div className="absolute md:max-w-192.5 w-[92%] md:w-full -translate-x-1/2 left-1/2 -bottom-[85%] bg-surface-raised rounded-2xl shadow-md p-10 sm:px-15 sm:pb-16 sm:pt-17.5 z-10">
                <form action="" className="flex flex-col justify-center gap-y-5.5 font-heading max-sm:text-sm text-text-heading tracking-wide font-semibold">
                    <div className="flex-col sm:flex-row between gap-x-5 max-sm:gap-y-5.5">
                        <div className="w-full sm:w-1/2 flex flex-col">
                            <label htmlFor="name" className="mb-2">
                                {form_name}
                            </label>
                            <input type="text" id="name" className="border border-border font-normal rounded-lg h-9.25 sm:h-13.5 pl-3 outline-none focus:ring-1 ring-main" />
                        </div>
                        <div className="w-full sm:w-1/2 flex flex-col">
                            <label htmlFor="email" className="mb-2">
                                {form_email}
                            </label>
                            <input type="email" id="name" inputMode="email" className="border border-border font-normal rounded-lg h-9.25 sm:h-13.5 pl-3 outline-none focus:ring-1 ring-main" />
                        </div>
                    </div>
                    <div className="flex-col sm:flex-row between gap-x-5 max-sm:gap-y-5.5">
                        <div className="w-full sm:w-1/2 flex flex-col">
                            <label htmlFor="phone" className="mb-2">
                                {form_phone}
                            </label>
                            <input type="tel" x-mask="+38099-999-99-99" id="phone" inputMode="tel" className="border border-border font-normal rounded-lg h-9.25 sm:h-13.5 pl-3 outline-none focus:ring-1 ring-main" />
                        </div>
                        <div className="w-full sm:w-1/2 flex flex-col">
                            <label htmlFor="subject" className="mb-2">
                                {form_subject}
                            </label>
                            <input type="text" id="subject" className="border border-border font-normal rounded-lg h-9.25 sm:h-13.5 pl-3 outline-none focus:ring-1 ring-main" />
                        </div>
                    </div>
                    <div className="w-full flex flex-col">
                        <label htmlFor="message" className="mb-2">
                            {form_message}
                        </label>
                        <textarea id="message" rows={5} className="border border-border font-normal rounded-lg p-3 outline-none focus:ring-1 ring-main"></textarea>
                    </div>
                    <button type="submit" aria-label="{form_button_text}" className="mx-auto btnmain w-max rounded-md h-15 px-9 animation">
                        {form_button_text}
                    </button>
                </form>
            </div>
        </section>
    );
}

export { formContactBannerSchema };
