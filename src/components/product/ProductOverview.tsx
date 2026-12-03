import Image from "next/image";
import { SiteImage, SiteText } from "@/components/site-content/SiteContentProvider";

interface ProductOverviewProps {
  image: string;
  title: string;
  description: string;
  features: string[];
  pageKey?: string;
}

export default function ProductOverview({
  image,
  title,
  description,
  features,
  pageKey,
}: ProductOverviewProps) {
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
        {/* Image */}
        <div className="flex items-center justify-center rounded-3xl bg-slate-100 p-10">
          {pageKey ? <SiteImage
            pageKey={pageKey}
            itemKey="about.overview.image"
            defaultSrc={image}
            label="ကုမ္ပဏီအကြောင်း အဓိကပုံ"
            alt={title}
            width={500}
            height={500}
            className="object-contain"
          /> : <Image src={image} alt={title} width={500} height={500} className="object-contain" />}
        </div>

        {/* Content */}
        <div>
          <h2 className="text-4xl font-black text-slate-900">
            {pageKey ? <SiteText pageKey={pageKey} itemKey="about.overview.title" label="ကုမ္ပဏီအကြောင်း ခေါင်းစဉ်" defaultValue={title} /> : title}
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            {pageKey ? <SiteText pageKey={pageKey} itemKey="about.overview.description" label="ကုမ္ပဏီအကြောင်း ရှင်းလင်းချက်" defaultValue={description} /> : description}
          </p>

          <div className="mt-10">
            <h3 className="mb-4 text-2xl font-bold">
              Key Features
            </h3>

            <ul className="space-y-3">
              {features.map((feature, index) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 text-slate-700"
                >
                  <span className="text-green-600">✓</span>
                  {pageKey ? <SiteText pageKey={pageKey} itemKey={`about.overview.feature.${index + 1}`} label={`ကုမ္ပဏီအားသာချက် ${index + 1}`} defaultValue={feature} /> : feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
