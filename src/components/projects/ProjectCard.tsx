import { Battery, MapPin, Sun, Zap } from "lucide-react";
import { SiteImage, SiteText } from "@/components/site-content/SiteContentProvider";

interface ProjectCardProps {
  project: {
    id: string | number;
    category: string;
    title: string;
    location: string;
    capacity: string;
    panels: string;
    inverter: string;
    battery: string;
    image: string;
  };
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const isBackendImage =
    project.image.startsWith(
      "http://localhost:5001/",
    ) ||
    project.image.startsWith(
      "https://localhost:5001/",
    );

  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        {isBackendImage ? (
          <SiteImage
            pageKey="projects"
            itemKey={`projects.card.${project.id}.image`}
            defaultSrc={project.image}
            label={`${project.title} ပုံ`}
            alt={project.title}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />
        ) : (
          <SiteImage
            pageKey="projects"
            itemKey={`projects.card.${project.id}.image`}
            defaultSrc={project.image}
            label={`${project.title} ပုံ`}
            alt={project.title}
            fill
            className="object-cover transition duration-700 group-hover:scale-110"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <span className="absolute left-5 top-5 rounded-full bg-green-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
          <SiteText pageKey="projects" itemKey={`projects.card.${project.id}.category`} label="လုပ်ငန်းအမျိုးအစား" defaultValue={project.category} />
        </span>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-2xl font-bold text-white drop-shadow-lg">
            <SiteText pageKey="projects" itemKey={`projects.card.${project.id}.title`} label="လုပ်ငန်းအမည်" defaultValue={project.title} />
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">

        <div className="mb-6 flex items-center gap-2 text-slate-500">
          <MapPin className="h-5 w-5" />
          <span><SiteText pageKey="projects" itemKey={`projects.card.${project.id}.location`} label="လုပ်ငန်းတည်နေရာ" defaultValue={project.location} /></span>
        </div>

        <div className="space-y-4">

          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-green-600" />
              <SiteText pageKey="projects" itemKey="projects.label.capacity" label="စွမ်းအား ခေါင်းစဉ်" defaultValue="Capacity" />
            </div>

            <span className="font-semibold text-slate-900">
              <SiteText pageKey="projects" itemKey={`projects.card.${project.id}.capacity`} label="လုပ်ငန်းစွမ်းအား" defaultValue={project.capacity} />
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Sun className="h-5 w-5 text-yellow-500" />
              <SiteText pageKey="projects" itemKey="projects.label.panels" label="ဆိုလာပြား ခေါင်းစဉ်" defaultValue="Solar Panels" />
            </div>

            <span className="font-semibold text-slate-900">
              <SiteText pageKey="projects" itemKey={`projects.card.${project.id}.panels`} label="ဆိုလာပြားအချက်အလက်" defaultValue={project.panels} />
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-blue-600" />
              <SiteText pageKey="projects" itemKey="projects.label.inverter" label="အင်ဗာတာ ခေါင်းစဉ်" defaultValue="Inverter" />
            </div>

            <span className="max-w-[180px] text-right font-semibold text-slate-900">
              <SiteText pageKey="projects" itemKey={`projects.card.${project.id}.inverter`} label="အင်ဗာတာအချက်အလက်" defaultValue={project.inverter} />
            </span>
          </div>

          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <Battery className="mt-1 h-5 w-5 text-emerald-600" />
              <SiteText pageKey="projects" itemKey="projects.label.battery" label="ဘက်ထရီ ခေါင်းစဉ်" defaultValue="Battery" />
            </div>

            <span className="max-w-[180px] break-words text-right font-semibold leading-6 text-slate-900">
              <SiteText pageKey="projects" itemKey={`projects.card.${project.id}.battery`} label="ဘက်ထရီအချက်အလက်" defaultValue={project.battery} />
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
