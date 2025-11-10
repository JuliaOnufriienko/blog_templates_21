import z from "zod";
import { ImageSchema } from "./types";

const subscribeBannerSchema = z
  .object({
    title: z
      .string()
      .describe("Welcome banner title")
      .default("Get our stories delivered From us to your inbox weekly."),
    form_description: z
      .string()
      .optional()
      .describe("Description text")
      .default(
        "Get a response tomorrow if you submit by 9pm today. If we received after 9pm will get a reponse the following day."
      ),
    button_text: z
      .string()
      .optional()
      .describe("Button text")
      .default("Get started"),
    input_text: z
      .string()
      .optional()
      .describe("Input text")
      .default("Email"),
    background_image_1: ImageSchema.optional().describe(
      "Optional background image"
    ),
    background_image_2: ImageSchema.optional().describe(
      "Optional background image"
    ),
    style: z
      .enum(["solid", "image"])
      .default("image")
      .describe("Background style variant"),
  })
  .meta({
    id: "SubscribeBanner",
    title: "Subscribe Banner",
    description:
      "Attractive subscribe banner for new Smart CMS users with features and CTAs",
    component: SubscribeBanner,
  });

export default function SubscribeBanner(
  props: z.infer<typeof subscribeBannerSchema>
) {
  const {
    title,
    form_description,
    button_text,
    input_text,
    background_image_1,
    background_image_2,

    style,
  } = props;

  return (

    <section className="relative overflow-hidden bg-main py-11 md:py-17 lg:pt-30.5 lg:pb-35">
      {style === "image" && background_image_1?.source && (
        <img
        alt={background_image_1.alt || "Background"}
        className="-top-40 -left-8 absolute z-0 max-md:hidden"
        height={background_image_1.height}
        src={background_image_1.source}
        width={background_image_1.width}
        />
      )}
      <div className="relative z-10 mx-auto flex max-w-240 flex-col items-center px-5 text-center font-heading text-text-accent">
        <h2 className="mb-8.75 font-bold text-3xl leading-[1.44] sm:mb-12 sm:text-4xl sm:leading-[0.95] lg:text-5xl">
          {title}
        </h2>
        <form className="center mb-6 flex-col gap-2 gap-x-1 sm:flex-row">
           <label className="hidden" htmlFor="submit" />
          <input
            className="h-9.25 w-full rounded-md bg-surface-raised px-3 text-text-heading outline-none ring-main focus:ring-1 max-sm:text-sm sm:h-14 sm:w-80 sm:rounded-lg"
            id="submit"
            placeholder={input_text}
            type="email"
          />
          <button
            aria-label={button_text}
            className="center animation h-9.5 text-nowrap rounded-md border border-surface-raised px-8.5 font-bold text-sm hover:bg-surface-raised hover:text-main max-sm:w-full sm:h-14 sm:rounded-lg sm:text-lg"
            type="submit"
          >
            {button_text}
          </button>
        </form>
        <p className="max-w-140 leading-[1.75] max-sm:text-sm">
          {form_description}
        </p>
      </div>

      {style === "image" && background_image_2?.source && (
        <div className="-bottom-21 absolute right-0 z-0 max-md:w-[60%]">
          <img
            alt={background_image_2.alt || "Background"}
            className=""
            height={background_image_2.height}
            src={background_image_2.source}
            width={background_image_2.width}
          />
        </div>
      )}
    </section>
  );
}

export { subscribeBannerSchema };
