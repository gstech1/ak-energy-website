import Header from "@/components/layout/Header";
import Hero from "@/components/hero/Hero";
import FeaturedProducts from "@/components/products/FeaturedProducts";
import Projects from "@/components/projects/Projects";
import About from "@/components/about/About";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import WarrantyCenter from "@/components/warranty/WarrantyCenter";
import CTA from "@/components/contact/CTA";
import { SiteText } from "@/components/site-content/SiteContentProvider";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />

      <FeaturedProducts />

      <Projects />

      <About />

      <WhyChooseUs />

      <CTA />

      <WarrantyCenter />

      {/* Footer Credit */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm text-slate-500">
            <SiteText pageKey="home" itemKey="footer.copyright" label="အောက်ခြေ မူပိုင်ခွင့်စာ" defaultValue="© 2026 Arkar Min Thu Kha Electro Trading Co., Ltd. All Rights Reserved." />
          </p>

          <p className="mt-2 text-sm text-slate-500">
            <SiteText pageKey="home" itemKey="footer.credit.label" label="Website ဖန်တီးမှု credit" defaultValue="Website Designed & Developed by" />
          </p>

          <p className="text-sm font-semibold text-emerald-600">
            <SiteText pageKey="home" itemKey="footer.credit.name" label="အောက်ခြေ credit အမည်" defaultValue="GS Creative - Art & Management" />
          </p>

          <p className="text-xs text-slate-500">
            <SiteText pageKey="home" itemKey="footer.credit.role" label="အောက်ခြေ credit ဖော်ပြချက်" defaultValue="Software Development Team" />
          </p>
        </div>
      </footer>
    </>
  );
}
