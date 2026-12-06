"use client";

import { useState } from "react";

import { trackEvent } from "@/lib/analytics";

type Props = {
  title: string;
  summary: string;
  url?: string;
};

export default function ShareResult({ title, summary, url }: Props) {
  const [copied, setCopied] = useState(false);

  const shareUrl = url ?? (typeof window !== "undefined" ? window.location.href : "");
  const shareText = `${title}\n${summary}\n\n${shareUrl}`;

  const handleCopy = async () => {
    trackEvent("share_clicked", { share_method: "copy_link" });
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link manually:", shareUrl);
    }
  };

  const handleWhatsApp = () => {
    trackEvent("share_clicked", { share_method: "whatsapp" });
    const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleDownload = () => {
    trackEvent("share_clicked", { share_method: "download" });
    const blob = new Blob([shareText], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    const safeTitle = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    link.download = `${safeTitle || "calculation-result"}-result.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm font-medium text-content-primary">Share this result</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={handleCopy} className="btn btn-secondary btn-sm">
          {copied ? "Copied!" : "Copy link"}
        </button>
        <button type="button" onClick={handleWhatsApp} className="btn btn-secondary btn-sm">
          WhatsApp
        </button>
        <button type="button" onClick={handleDownload} className="btn btn-ghost btn-sm">
          Download TXT
        </button>
      </div>
    </div>
  );
}
