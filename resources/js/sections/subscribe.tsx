import { Link } from "@inertiajs/react";
import { Rocket, Sparkles, Zap } from "lucide-react";
import z from "zod";
import { Button } from "@/components/ui/button";
import { ImageSchema, LinkSchema } from "./types";

const DELAY = 100;
const subscribeBannerSchema = z
  .object({
    title: z
      .string()
      .describe("Welcome banner title")
      .default("Get our stories delivered From us to your inbox weekly."),
    form_description: z
      .string()
      .optional()
      .describe("Subtitle or description text")
      .default(
        "Get a response tomorrow if you submit by 9pm today. If we received after 9pm will get a reponse the following day."
      ),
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

const iconMap = {
  sparkles: Sparkles,
  zap: Zap,
  rocket: Rocket,
};

export default function SubscribeBanner(
  props: z.infer<typeof subscribeBannerSchema>
) {
  const {
    title,
    form_description,
    background_image_1,
    background_image_2,

    style,
  } = props;

  const backgroundClasses = {
    gradient:
      "bg-gradient-to-br from-primary via-primary/90 to-muted text-primary-foreground",
    solid: "bg-primary text-primary-foreground",
    image: "bg-primary/95 text-primary-foreground relative",
  };

  return (
    <section className="bg-main relative py-11 md:py-17 lg:pt-30.5 lg:pb-35 overflow-hidden">
    {/* <x-kit-image :options="$background_image_2" className="absolute z-0 max-md:hidden -top-40 -left-8"/> */}
        {style === "image" && background_image_1?.source && (
            <div className="absolute inset-0 z-0">
            <img
                alt={background_image_1.alt || "Background"}
                className="absolute z-0 max-md:hidden -top-40 -left-8"
                height={background_image_1.height}
                src={background_image_1.source}
                width={background_image_1.width}
            />
            <div className="absolute inset-0 bg-main/80" />
            </div>
        )}
    <div className="relative z-10 flex flex-col items-center px-5 mx-auto text-center max-w-240 text-text-accent font-heading">
        <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.44] sm:leading-[0.95] mb-8.75 sm:mb-12">
            {title}
        </h2>
        {/* <form className="flex-col gap-2 mb-6 center gap-x-1 sm:flex-row">
            <label for="submit" className="hidden"></label>
            <input id="submit" type="email" className="text-text-heading bg-surface-raised max-sm:text-sm rounded-md sm:rounded-lg w-full sm:w-80 h-9.25 sm:h-14 px-3 outline-none focus:ring-1 ring-main"
            placeholder="{{$input_text}}">
            <button aria-label="{{$button_text}}" type="submit" className="text-sm sm:text-lg text-nowrap font-bold center h-9.5 sm:h-14 max-sm:w-full px-8.5 border border-surface-raised rounded-md sm:rounded-lg hover:bg-surface-raised hover:text-main animation">
                {button_text}
            </button>
        </form> */}
        <p className="leading-[1.75] max-sm:text-sm max-w-140">
            {form_description}
        </p>
    </div>
    {/* <x-kit-image :options="$background_image_3" className="max-md:w-[60%] absolute z-0 -bottom-21 right-0"/> */}
            {style === "image" && background_image_2?.source && (
            <div className="max-md:w-[60%] absolute z-0 -bottom-21 right-0">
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
    // <section
    //   className={`relative overflow-hidden py-20 md:py-32 ${backgroundClasses[style]}`}
    // >
    //   {style === "image" && background_image?.source && (
    //     <div className="absolute inset-0 z-0">
    //       <img
    //         alt={background_image.alt || "Background"}
    //         className="object-cover w-full h-full opacity-20"
    //         height={background_image.height}
    //         src={background_image.source}
    //         width={background_image.width}
    //       />
    //       <div className="absolute inset-0 bg-primary/80" />
    //     </div>
    //   )}

    //   <div className="container relative z-10 px-4 mx-auto">
    //     <div className="max-w-4xl mx-auto text-center">
    //       {/* Main Content */}
    //       <div className="mb-12 space-y-6 duration-700 fade-in-up animate-in">
    //         <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
    //           {title}
    //         </h1>
    //         {subtitle && (
    //           <p className="max-w-2xl mx-auto text-lg leading-relaxed opacity-90 md:text-xl">
    //             {subtitle}
    //           </p>
    //         )}
    //       </div>

    //       {/* Feature Highlights */}
    //       {features && features.length > 0 && (
    //         <div className="grid gap-6 mb-12 sm:grid-cols-2 lg:grid-cols-3">
    //           {features.map((feature, index) => {
    //             const IconComponent = iconMap[feature.icon] || Sparkles;
    //             return (
    //               <div
    //                 className="p-6 transition-all duration-300 rounded-lg group bg-background/10 backdrop-blur-sm hover:scale-105 hover:bg-background/20"
    //                 key={`${feature.icon}-${feature.title}`}
    //                 style={{
    //                   animationDelay: `${index * DELAY}ms`,
    //                 }}
    //               >
    //                 <div className="inline-flex p-3 mb-4 rounded-lg bg-background/20">
    //                   <IconComponent className="text-current size-6" />
    //                 </div>
    //                 <h3 className="mb-2 text-lg font-semibold">
    //                   {feature.title}
    //                 </h3>
    //                 {feature.description && (
    //                   <p className="text-sm opacity-80">
    //                     {feature.description}
    //                   </p>
    //                 )}
    //               </div>
    //             );
    //           })}
    //         </div>
    //       )}

    //       {/* Call-to-Action Buttons */}
    //       <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
    //         {primary_cta && (
    //           <Button asChild className="gap-2" size="lg" variant="default">
    //             <Link
    //               href={primary_cta.url}
    //               rel={
    //                 primary_cta.is_external ? "noopener noreferrer" : undefined
    //               }
    //               target={primary_cta.is_external ? "_blank" : "_self"}
    //             >
    //               {primary_cta.title}
    //               <Rocket className="size-4" />
    //             </Link>
    //           </Button>
    //         )}
    //         {secondary_cta && (
    //           <Button
    //             asChild
    //             className="gap-2 text-current border-background/30 bg-background/10 backdrop-blur-sm hover:bg-background/20"
    //             size="lg"
    //             variant="outline"
    //           >
    //             <Link
    //               href={secondary_cta.url}
    //               rel={
    //                 secondary_cta.is_external
    //                   ? "noopener noreferrer"
    //                   : undefined
    //               }
    //               target={secondary_cta.is_external ? "_blank" : "_self"}
    //             >
    //               {secondary_cta.title}
    //             </Link>
    //           </Button>
    //         )}
    //       </div>
    //     </div>
    //   </div>

    //   {/* Decorative Elements */}
    //   <div className="absolute inset-0 overflow-hidden -z-10">
    //     <div className="absolute rounded-full -top-40 -right-40 size-80 bg-accent/20 blur-3xl" />
    //     <div className="absolute rounded-full -bottom-40 -left-40 size-80 bg-secondary/20 blur-3xl" />
    //   </div>
    // </section>
  );
}

export { subscribeBannerSchema };
