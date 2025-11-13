import { usePage } from "@inertiajs/react";
import z from "zod";
import type { PageProps } from "@/types";

const basicBlogBannerSchema = z
  .object({
    title: z
      .string()
      .describe("Welcome banner title")
      .default("I will show you how our team works"),
  })
  .meta({
    id: "BasicBlogBanner",
    title: "Basic Blog Banner",
    description: "Attractive subscribe banner for new Smart CMS users with features and CTAs",
    component: BasicBlogBanner,
  });

export default function BasicBlogBanner(
  props: z.infer<typeof basicBlogBannerSchema>
) {
  const { title } = props;

  // Получаем данные страницы из Inertia
  const { props: pageProps } = usePage<any>();
  const page = pageProps.page;
  const pageContent = page.content;
const parentCategory =
    props?.parent?.title || props?.parent_title || "Без категории";
  console.log(props.category);

    return (
        <section className="my-15 md:mt-21 md:mb-33.5">
            <div className="container mx-auto px-5">
                <div className="max-w-5xl w-full mx-auto">
                    <div className="flex items-center gap-2 text-xs mb-4">
                        {/* <p className="font-bold text-text-heading uppercase">
                            {{$page->parent->name}}
                        </p>
                        <time :datetime="{{ $page->updated_at->format('d.m.Y') }}" className="text-text-quiet font-medium">
                            {{ $page->updated_at->format('m.d.Y') }}
                        </time> */}
                    </div>
                    <h1 className="heading leading-[1.33] text-2xl sm:text-4xl md:text-5xl mb-8 sm:mb-10 md:mb-14">
                        {title}
                    </h1>
                    <p>
                        {parentCategory}

                    </p>
                </div>
                {/* <x-kit-image :options="$page->image" className="rounded-xl max-h-160 object-cover md:rounded-2xl mb-8 sm:mb-15"/> */}
                <div className="max-w-5xl w-full mx-auto">
                    <div className="prose">
                          {/* <div dangerouslySetInnerHTML={{ __html: content }} /> */}
                                {/* Use page-specific props */}
      {pageContent && (
        <div dangerouslySetInnerHTML={{ __html: pageContent }} />
      )}
                    </div>
                </div>
            </div>
        </section>
    );
}

export { basicBlogBannerSchema };
