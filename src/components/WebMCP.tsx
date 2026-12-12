"use client";

import { useEffect } from "react";
import { programmes } from "@/lib/programmes";
import { defaultWaMessage, site, waLink } from "@/lib/site";

type Tool = {
  name: string;
  description: string;
  inputSchema: object;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>) => unknown;
};

type ModelContext = {
  registerTool?: (tool: Tool, options?: { signal?: AbortSignal }) => void;
  unregisterTool?: (name: string) => void;
};

const text = (value: unknown) => ({
  content: [
    {
      type: "text",
      text: typeof value === "string" ? value : JSON.stringify(value, null, 2),
    },
  ],
});

const slugs = programmes.map((p) => p.slug);

const tools: Tool[] = [
  {
    name: "list_programmes",
    description:
      "List every programme World Inventure Academy offers, with a one-line summary, who it is for, and its page URL.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: () =>
      text(
        programmes.map((p) => ({
          slug: p.slug,
          title: p.title,
          summary: p.summary,
          audience: p.audience,
          url: `${location.origin}/programmes/${p.slug}`,
        })),
      ),
  },
  {
    name: "get_programme",
    description:
      "Get full details of one programme: description, what it covers, who it is for, and a WhatsApp enquiry link.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", enum: slugs, description: "Programme slug." },
      },
      required: ["slug"],
    },
    annotations: { readOnlyHint: true },
    execute: ({ slug }) => {
      const p = programmes.find((x) => x.slug === slug);
      if (!p) return text(`Unknown programme. Valid slugs: ${slugs.join(", ")}`);
      return text({
        title: p.title,
        summary: p.summary,
        description: p.intro,
        covers: p.covers,
        audience: p.audience,
        url: `${location.origin}/programmes/${p.slug}`,
        whatsappEnquiryUrl: waLink(p.message),
      });
    },
  },
  {
    name: "get_contact_details",
    description:
      "Get the academy's phone number, WhatsApp link and opening hours. Enquiries and enrolment happen over WhatsApp.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: () =>
      text({
        name: site.name,
        founder: site.founder.name,
        phone: site.phoneDisplay,
        whatsapp: waLink(defaultWaMessage),
        hours: `${site.hours.days}, ${site.hours.time} (India Standard Time)`,
      }),
  },
  {
    name: "compose_whatsapp_enquiry",
    description:
      "Compose a WhatsApp enquiry to Bhashini and return a click-to-chat link. Nothing is sent: the person must open the link and press send in WhatsApp themselves.",
    inputSchema: {
      type: "object",
      properties: {
        programme: {
          type: "string",
          enum: slugs,
          description: "Programme the person is asking about (optional).",
        },
        message: {
          type: "string",
          description:
            "The enquiry in the person's own words. If omitted, the programme's standard enquiry is used.",
        },
      },
    },
    annotations: { readOnlyHint: true },
    execute: ({ programme, message }) => {
      const p = programmes.find((x) => x.slug === programme);
      const body =
        typeof message === "string" && message.trim()
          ? message.trim().slice(0, 1000)
          : (p?.message ?? defaultWaMessage);
      return text({ message: body, url: waLink(body) });
    },
  },
];

/**
 * WebMCP: exposes the site's content and the WhatsApp enquiry flow as tools
 * that in-browser AI agents can call, where the browser supports it.
 */
export function WebMCP() {
  useEffect(() => {
    const mc = (navigator as Navigator & { modelContext?: ModelContext })
      .modelContext;
    if (!mc?.registerTool) return;

    const controller = new AbortController();
    const registered: string[] = [];
    for (const tool of tools) {
      try {
        mc.registerTool(tool, { signal: controller.signal });
        registered.push(tool.name);
      } catch {
        // Already registered or unsupported shape: skip quietly.
      }
    }
    return () => {
      controller.abort();
      for (const name of registered) {
        try {
          mc.unregisterTool?.(name);
        } catch {
          // Nothing to clean up.
        }
      }
    };
  }, []);

  return null;
}
