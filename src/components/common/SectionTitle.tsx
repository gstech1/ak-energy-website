import { SiteText } from "@/components/site-content/SiteContentProvider";

type SectionTitleProps = {
  badge: string;
  title: string;
  description: string;
  pageKey?: string;
  itemPrefix?: string;
};

export default function SectionTitle({
  badge,
  title,
  description,
  pageKey,
  itemPrefix,
}: SectionTitleProps) {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">
      <span className="text-sm font-bold uppercase tracking-[0.3em] text-green-600">
        {pageKey && itemPrefix ? (
          <SiteText pageKey={pageKey} itemKey={`${itemPrefix}.badge`} label={`${title} အပေါ်စာတန်း`} defaultValue={badge} />
        ) : badge}
      </span>

      <h2 className="mt-4 text-4xl font-extrabold text-slate-900 md:text-5xl">
        {pageKey && itemPrefix ? (
          <SiteText pageKey={pageKey} itemKey={`${itemPrefix}.title`} label={`${title} ခေါင်းစဉ်`} as="span" defaultValue={title} />
        ) : title}
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">
        {pageKey && itemPrefix ? (
          <SiteText pageKey={pageKey} itemKey={`${itemPrefix}.description`} label={`${title} ရှင်းလင်းချက်`} as="span" defaultValue={description} />
        ) : description}
      </p>
    </div>
  );
}
