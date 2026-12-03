import Link from "next/link";
import { SiteText } from "@/components/site-content/SiteContentProvider";

export default function HeroContent() {
  return (
    <>
      {/* Badge */}

      <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur">
        <span className="text-xs font-semibold uppercase tracking-wider text-white">
          <SiteText pageKey="home" itemKey="hero.eyebrow" label="ပင်မစာမျက်နှာ အပေါ်စာတန်း" defaultValue="SUNTREE AUTHORIZED DISTRIBUTOR • MYANMAR" />
        </span>
      </div>

      {/* Heading */}

      <h1 className="mt-8 text-5xl font-black leading-tight text-white lg:text-7xl">
        <SiteText pageKey="home" itemKey="hero.heading.first" label="ပင်မခေါင်းစဉ် ပထမစာကြောင်း" defaultValue="Powering" />
        <br />
        <span className="text-amber-400"><SiteText pageKey="home" itemKey="hero.heading.highlight" label="ပင်မခေါင်းစဉ် အရောင်ပြစာကြောင်း" defaultValue="Myanmar's Future" /></span>
        <br />
        <SiteText pageKey="home" itemKey="hero.heading.last" label="ပင်မခေါင်းစဉ် နောက်ဆုံးစာကြောင်း" defaultValue="With Clean Energy" />
      </h1>

      {/* Description */}

      <p className="mt-8 max-w-2xl text-lg leading-9 text-slate-300">
        <SiteText pageKey="home" itemKey="hero.description" label="ပင်မစာမျက်နှာ မိတ်ဆက်စာ" as="span" defaultValue="ArkarMinThuKha Energy is Myanmar's trusted provider of solar power systems, circuit protection devices, battery backup solutions and nationwide digital warranty management for residential, commercial and industrial customers." />
      </p>

      {/* Buttons */}

      <div className="mt-10 flex flex-wrap gap-5">
        <Link
          href="#contact"
          className="rounded-xl bg-amber-400 px-8 py-4 text-base font-bold text-slate-900 transition hover:bg-amber-300"
        >
          <SiteText pageKey="home" itemKey="hero.contactButton" label="ဆက်သွယ်ရန် ခလုတ်စာသား" defaultValue="Contact Us" />
        </Link>

        <Link
          href="#projects"
          className="rounded-xl border border-white/20 bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur transition hover:bg-white/20"
        >
          <SiteText pageKey="home" itemKey="hero.projectsButton" label="လုပ်ငန်းများကြည့်ရန် ခလုတ်စာသား" defaultValue="View Projects" />
        </Link>
      </div>

      {/* Features */}

      <div className="mt-12 flex flex-wrap gap-8 text-sm text-white">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-emerald-400"></span>
          <SiteText pageKey="home" itemKey="hero.feature.distributor" label="ပင်မစာမျက်နှာ အားသာချက် ၁" defaultValue="Authorized Suntree Distributor" />
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-amber-400"></span>
          <SiteText pageKey="home" itemKey="hero.feature.genuine" label="ပင်မစာမျက်နှာ အားသာချက် ၂" defaultValue="Genuine Products" />
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-sky-400"></span>
          <SiteText pageKey="home" itemKey="hero.feature.warranty" label="ပင်မစာမျက်နှာ အားသာချက် ၃" defaultValue="Nationwide Warranty Support" />
        </div>
      </div>
    </>
  );
}
