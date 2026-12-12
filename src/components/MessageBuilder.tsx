"use client";

import { useMemo, useState } from "react";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppLink";

const roles = [
  { id: "parent", label: "A parent", phrase: "I am a parent" },
  { id: "homeschool", label: "A home-schooling family", phrase: "We home school our child" },
  { id: "teacher", label: "A teacher", phrase: "I am a teacher" },
  { id: "school", label: "A school or preschool", phrase: "I am writing on behalf of a school" },
  { id: "learner", label: "A learner", phrase: "I would like to learn myself" },
];

const asks = [
  { id: "details", label: "Details and fees", phrase: "Could you share the details, timings and fees?" },
  { id: "start", label: "When I can start", phrase: "When could we start?" },
  { id: "call", label: "A time to talk", phrase: "Could we arrange a time to talk?" },
];

type Option = { slug: string; shortTitle: string; title: string };

const chip =
  "min-h-11 rounded-full px-4 py-2 text-[0.98rem] font-bold transition-colors ring-[1.5px] ring-inset";
const chipOff = "ring-ink/25 hover:ring-ink";
const chipOn = "bg-ink text-paper ring-ink";

/**
 * Builds a WhatsApp message from three taps and an optional note.
 * There is no backend: the result is a wa.me link the visitor sends themselves.
 */
export function MessageBuilder({ programmes }: { programmes: Option[] }) {
  const [role, setRole] = useState("parent");
  const [programme, setProgramme] = useState("");
  const [ask, setAsk] = useState("details");
  const [note, setNote] = useState("");

  const message = useMemo(() => {
    const r = roles.find((x) => x.id === role)!;
    const p = programmes.find((x) => x.slug === programme);
    const a = asks.find((x) => x.id === ask)!;
    return [
      "Hello Bhashini ma'am, I found World Inventure Academy's website.",
      `${r.phrase} and I am interested in ${p ? p.title : "your classes"}.`,
      a.phrase,
      note.trim(),
    ]
      .filter(Boolean)
      .join(" ");
  }, [role, programme, ask, note, programmes]);

  const href = waLink(message);

  return (
    <form
      className="grid gap-10 lg:grid-cols-12 lg:gap-16"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(href, "_blank", "noopener,noreferrer");
      }}
      {...{
        toolname: "compose_whatsapp_enquiry_form",
        tooldescription:
          "Compose a WhatsApp enquiry to Bhashini at World Inventure Academy. Submitting opens WhatsApp with the message filled in; the visitor presses send.",
      }}
    >
      <div className="space-y-9 lg:col-span-7">
        <fieldset>
          <legend className="font-display text-2xl">I am…</legend>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {roles.map((r) => (
              <label key={r.id} className={`${chip} ${role === r.id ? chipOn : chipOff} flex cursor-pointer items-center has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sky`}>
                <input
                  type="radio"
                  name="role"
                  value={r.id}
                  checked={role === r.id}
                  onChange={() => setRole(r.id)}
                  className="sr-only"
                />
                {r.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="programme" className="font-display text-2xl">
            Interested in
          </label>
          <select
            id="programme"
            name="programme"
            value={programme}
            onChange={(e) => setProgramme(e.target.value)}
            className="select-field mt-4 block min-h-12 w-full max-w-md appearance-none rounded-lg bg-white py-2 pr-12 pl-4 text-base ring-[1.5px] ring-ink/25 ring-inset"
          >
            <option value="">Not sure yet</option>
            {programmes.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="font-display text-2xl">I would like</legend>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {asks.map((a) => (
              <label key={a.id} className={`${chip} ${ask === a.id ? chipOn : chipOff} flex cursor-pointer items-center has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sky`}>
                <input
                  type="radio"
                  name="ask"
                  value={a.id}
                  checked={ask === a.id}
                  onChange={() => setAsk(a.id)}
                  className="sr-only"
                />
                {a.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="note" className="font-display text-2xl">
            Anything to add?{" "}
            <span className="font-sans text-base text-ink-soft">Optional</span>
          </label>
          <textarea
            id="note"
            name="note"
            rows={3}
            maxLength={400}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="For example: my daughter is 6 and in class 1."
            className="mt-4 block w-full max-w-xl rounded-lg bg-white px-3 py-3 text-base ring-[1.5px] ring-ink/25 ring-inset placeholder:text-ink-soft"
          />
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <p className="font-display text-2xl">Your message</p>
          <p
            aria-live="polite"
            className="mt-4 rounded-2xl rounded-br-sm bg-[#dff6d8] px-4 py-3.5 text-[1.02rem] leading-relaxed text-[#12301c] ring-1 ring-leaf/20"
          >
            {message}
          </p>
          <button type="submit" className="btn btn-wa mt-5 w-full">
            <WhatsAppIcon />
            Chat with Us
          </button>
          <p className="mt-3 text-[0.95rem] text-ink-soft">
            Nothing is sent from this page. WhatsApp opens with the message
            ready, and you press send.
          </p>
        </div>
      </div>
    </form>
  );
}
