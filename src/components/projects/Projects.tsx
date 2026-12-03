"use client";

// ==========================================
// IMPORTS
// ==========================================

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Zap,
  Sun,
  Battery,
} from "lucide-react";

import SectionTitle from "@/components/common/SectionTitle";
import { getWebsiteProjects } from "@/lib/website-cms-api";
import { usePathname } from "next/navigation";
import { SiteImage, SiteText } from "@/components/site-content/SiteContentProvider";

// ==========================================
// TYPES
// ==========================================

type WebsiteProject = {
  id: string;
  category: string;
  title: string;
  location: string;
  capacity: string;
  panels: string;
  inverter: string;
  battery: string;
  image: string;
  isPublished: boolean;
};

// ==========================================
// IMAGE URL
// ==========================================

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5001"
).replace(/\/+$/, "");

function getImageUrl(
  image: string | null | undefined,
) {
  if (!image) return "";

  if (
    image.startsWith("http://") ||
    image.startsWith("https://")
  ) {
    return image;
  }

  if (
    image.startsWith(
      "/website-cms/uploads/",
    )
  ) {
    return `${API_URL}${image}`;
  }

  return image;
}

// ==========================================
// COMPONENT
// ==========================================

export default function Projects() {
  const pathname = usePathname();
  const pageKey = pathname === "/projects" ? "projects" : "home";
  const [projects, setProjects] = useState<
    WebsiteProject[]
  >([]);

  const [startIndex, setStartIndex] =
    useState(0);

  // ==========================================
  // LOAD CMS PROJECTS
  // ==========================================

  useEffect(() => {
    let mounted = true;

    async function loadProjects() {
      try {
        const data =
          await getWebsiteProjects();

        const publishedProjects =
          data
            .filter(
              (project: WebsiteProject) =>
                project.isPublished,
            )
            .map(
              (
                project: WebsiteProject,
              ) => ({
                ...project,
                image: getImageUrl(
                  project.image,
                ),
              }),
            );

        if (mounted) {
          setProjects(
            publishedProjects,
          );
        }
      } catch (error) {
        console.error(
          "Failed to load website projects:",
          error,
        );
      }
    }

    loadProjects();

    return () => {
      mounted = false;
    };
  }, []);

  // ==========================================
  // RESET ROTATION WHEN PROJECT DATA CHANGES
  // ==========================================

  useEffect(() => {
    setStartIndex(0);
  }, [projects.length]);

  // ==========================================
  // AUTO ROTATE
  // ==========================================

  useEffect(() => {
    if (projects.length <= 3) {
      return;
    }

    const timer = setInterval(() => {
      setStartIndex((prev) => {
        const next = prev + 3;

        return next >= projects.length
          ? 0
          : next;
      });
    }, 8000);

    return () =>
      clearInterval(timer);
  }, [projects.length]);

  // ==========================================
  // SHOW ONLY 3 PROJECTS
  // ==========================================

  const displayProjects = useMemo(() => {
    if (projects.length === 0) {
      return [];
    }

    const list: WebsiteProject[] = [];

    const count = Math.min(
      3,
      projects.length,
    );

    for (let i = 0; i < count; i++) {
      list.push(
        projects[
          (startIndex + i) %
            projects.length
        ],
      );
    }

    return list;
  }, [projects, startIndex]);

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <section
      id="projects"
      className="border-t border-slate-100 bg-white py-24"
    >
      <div className="container mx-auto px-6">

        <SectionTitle
          badge="OUR PROJECTS"
          title="Reliable Energy Solutions Across Myanmar"
          description="From residential rooftops to large-scale commercial and industrial installations, we deliver reliable, efficient, and sustainable energy solutions tailored to every customer's needs."
          pageKey={pageKey}
          itemPrefix="projects"
        />

        <div className="grid gap-8 lg:grid-cols-3">

          {displayProjects.map(
            (project) => {
              const isBackendImage =
                project.image.startsWith(
                  "http://localhost:5001/",
                ) ||
                project.image.startsWith(
                  "https://localhost:5001/",
                );

              return (
                <div
                  key={project.id}
                  className="group overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                >

                  {/* IMAGE */}

                  <div className="relative h-72 overflow-hidden">

                    {isBackendImage ? (
                      <SiteImage
                        pageKey={pageKey}
                        itemKey={`projects.card.${project.id}.image`}
                        defaultSrc={project.image}
                        label={`${project.title} ပုံ`}
                        alt={project.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <SiteImage
                        pageKey={pageKey}
                        itemKey={`projects.card.${project.id}.image`}
                        defaultSrc={project.image}
                        label={`${project.title} ပုံ`}
                        alt={project.title}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-110"
                      />
                    )}

                  </div>

                  {/* CONTENT */}

                  <div className="space-y-5 p-8">

                    <h3 className="text-2xl font-bold text-slate-900">
                      <SiteText pageKey={pageKey} itemKey={`projects.card.${project.id}.title`} label="လုပ်ငန်းအမည်" defaultValue={project.title} />
                    </h3>

                    {/* Location */}

                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">

                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="h-5 w-5 text-slate-500" />
                        <SiteText pageKey={pageKey} itemKey="projects.label.location" label="တည်နေရာ ခေါင်းစဉ်" defaultValue="Location" />
                      </div>

                      <span className="font-medium text-slate-900">
                        <SiteText pageKey={pageKey} itemKey={`projects.card.${project.id}.location`} label={`${project.title} တည်နေရာ`} defaultValue={project.location} />
                      </span>

                    </div>

                    {/* Capacity */}

                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">

                      <div className="flex items-center gap-2 text-slate-600">
                        <Zap className="h-5 w-5 text-green-600" />
                        <SiteText pageKey={pageKey} itemKey="projects.label.capacity" label="စွမ်းအား ခေါင်းစဉ်" defaultValue="Capacity" />
                      </div>

                      <span className="font-semibold text-slate-900">
                        <SiteText pageKey={pageKey} itemKey={`projects.card.${project.id}.capacity`} label={`${project.title} စွမ်းအား`} defaultValue={project.capacity} />
                      </span>

                    </div>

                    {/* Panels */}

                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">

                      <div className="flex items-center gap-2 text-slate-600">
                        <Sun className="h-5 w-5 text-amber-500" />
                        <SiteText pageKey={pageKey} itemKey="projects.label.panels" label="ဆိုလာပြား ခေါင်းစဉ်" defaultValue="Solar Panels" />
                      </div>

                      <span className="font-semibold text-slate-900">
                        <SiteText pageKey={pageKey} itemKey={`projects.card.${project.id}.panels`} label={`${project.title} ဆိုလာပြား`} defaultValue={project.panels} />
                      </span>

                    </div>

                    {/* Inverter */}

                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">

                      <div className="flex items-center gap-2 text-slate-600">
                        <Zap className="h-5 w-5 text-blue-500" />
                        <SiteText pageKey={pageKey} itemKey="projects.label.inverter" label="အင်ဗာတာ ခေါင်းစဉ်" defaultValue="Inverter" />
                      </div>

                      <span className="font-semibold text-slate-900">
                        <SiteText pageKey={pageKey} itemKey={`projects.card.${project.id}.inverter`} label={`${project.title} အင်ဗာတာ`} defaultValue={project.inverter} />
                      </span>

                    </div>

                    {/* Battery */}

                    <div className="flex items-center justify-between">

                      <div className="flex items-center gap-2 text-slate-600">
                        <Battery className="h-5 w-5 text-emerald-500" />
                        <SiteText pageKey={pageKey} itemKey="projects.label.battery" label="ဘက်ထရီ ခေါင်းစဉ်" defaultValue="Battery" />
                      </div>

                      <span className="font-semibold text-slate-900">
                        <SiteText pageKey={pageKey} itemKey={`projects.card.${project.id}.battery`} label={`${project.title} ဘက်ထရီ`} defaultValue={project.battery} />
                      </span>

                    </div>

                  </div>

                </div>
              );
            },
          )}

        </div>

        {/* ========================================== */}
        {/* VIEW ALL BUTTON */}
        {/* ========================================== */}

        <div className="mt-16 flex justify-center">

          <Link
            href="/projects"
            className="inline-flex items-center rounded-full bg-blue-900 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-green-600 hover:shadow-xl"
          >
            <SiteText pageKey={pageKey} itemKey="projects.viewAll" label="လုပ်ငန်းအားလုံးကြည့်ရန် စာသား" defaultValue="View All Projects →" />
          </Link>

        </div>

      </div>
    </section>
  );
}
