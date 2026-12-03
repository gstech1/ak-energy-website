"use client";

import Image, { type ImageProps } from "next/image";
import {
  createContext,
  createElement,
  type ElementType,
  type MouseEvent,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

type PageValues = Record<string, string>;
type SiteContent = Record<string, PageValues>;

type EditorMessage = {
  type?: string;
  pageKey?: string;
  values?: PageValues;
};

type SiteContentContextValue = {
  content: SiteContent;
  preview: boolean;
};

const SiteContentContext = createContext<SiteContentContextValue>({
  content: {},
  preview: false,
});

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001").replace(/\/+$/, "");
const EDITOR_ORIGIN = process.env.NEXT_PUBLIC_PAGE_EDITOR_ORIGIN || "https://dashboard.suntreemyanmar.com";

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>({});
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    const previewEnabled = new URLSearchParams(window.location.search).get("siteEditorPreview") === "1";
    setPreview(previewEnabled);

    if (!previewEnabled) {
      fetch(`${API_URL}/website-cms/pages/public`, { cache: "no-store" })
        .then(async (response) => {
          if (!response.ok) throw new Error("Website content is unavailable");
          return response.json() as Promise<SiteContent>;
        })
        .then(setContent)
        .catch((error) => console.error("Failed to load published website content:", error));
      return;
    }

    const handleMessage = (event: MessageEvent<EditorMessage>) => {
      if (event.origin !== EDITOR_ORIGIN || event.source !== window.parent) return;
      const message = event.data;
      if (message?.type !== "WEBSITE_EDITOR_SET_CONTENT" || !message.pageKey || !message.values) return;
      setContent((current) => ({ ...current, [message.pageKey!]: message.values! }));
    };

    window.addEventListener("message", handleMessage);
    window.parent.postMessage({ type: "WEBSITE_EDITOR_READY" }, EDITOR_ORIGIN);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <SiteContentContext.Provider value={{ content, preview }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function SiteText({
  pageKey,
  itemKey,
  defaultValue,
  label,
  as = "span",
  className,
}: {
  pageKey: string;
  itemKey: string;
  defaultValue: string;
  label: string;
  as?: ElementType;
  className?: string;
}) {
  const { content, preview } = useContext(SiteContentContext);
  const value = content[pageKey]?.[itemKey] ?? defaultValue;

  function select(event: MouseEvent<HTMLElement>) {
    if (!preview) return;
    event.preventDefault();
    event.stopPropagation();
    window.parent.postMessage(
      { type: "WEBSITE_EDITOR_SELECT", pageKey, itemKey, itemType: "text", label, value },
      EDITOR_ORIGIN,
    );
  }

  return createElement(as, {
    className,
    onClick: preview ? select : undefined,
    "data-site-editor-key": preview ? itemKey : undefined,
    title: preview ? `ပြင်ရန်နှိပ်ပါ · ${label}` : undefined,
    style: preview ? { cursor: "pointer", outline: "1px dashed rgba(16, 185, 129, .45)", outlineOffset: "2px" } : undefined,
    children: value,
  });
}

type SiteImageProps = Omit<ImageProps, "src" | "alt"> & {
  pageKey: string;
  itemKey: string;
  defaultSrc: string;
  alt: string;
  label: string;
};

export function SiteImage({ pageKey, itemKey, defaultSrc, alt, label, ...imageProps }: SiteImageProps) {
  const { content, preview } = useContext(SiteContentContext);
  const value = content[pageKey]?.[itemKey] || defaultSrc;
  const src = value.startsWith("/website-cms/uploads/") ? `${API_URL}${value}` : value;

  function select(event: MouseEvent<HTMLImageElement>) {
    if (!preview) return;
    event.preventDefault();
    event.stopPropagation();
    window.parent.postMessage(
      { type: "WEBSITE_EDITOR_SELECT", pageKey, itemKey, itemType: "image", label, value },
      EDITOR_ORIGIN,
    );
  }

  return (
    <Image
      {...imageProps}
      src={src}
      alt={alt}
      unoptimized
      onClick={preview ? select : undefined}
      data-site-editor-key={preview ? itemKey : undefined}
      title={preview ? `ပုံပြင်ရန်နှိပ်ပါ · ${label}` : undefined}
      style={preview ? { ...imageProps.style, cursor: "pointer", outline: "1px dashed rgba(16, 185, 129, .45)", outlineOffset: "2px" } : imageProps.style}
    />
  );
}
