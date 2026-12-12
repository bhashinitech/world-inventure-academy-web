import { site } from "@/lib/site";
import { WhatsAppLink } from "./WhatsAppLink";

type Props = {
  heading?: string;
  body?: string;
  message?: string;
};

export function ClosingCta({
  heading = "Tell Bhashini about your learner.",
  body = "One WhatsApp message is enough to start. Say who the classes are for and what you would like help with, and she will reply with the next step.",
  message,
}: Props) {
  return (
    <section className="bg-butter">
      <div className="shell grid gap-8 py-16 md:grid-cols-12 md:items-end md:py-24">
        <div className="md:col-span-8">
          <h2 className="max-w-[18ch] text-[clamp(2rem,6vw,3.5rem)] leading-[1.08]">
            {heading}
          </h2>
          <p className="mt-5 max-w-[54ch] text-lg">{body}</p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <WhatsAppLink message={message} className="btn btn-wa w-full sm:w-auto" />
          <p className="mt-4 text-[0.95rem]">
            {site.hours.days}, {site.hours.time}
            <br />
            <a href={`tel:${site.phoneE164}`} className="link-underline inline-flex min-h-11 items-center">
              {site.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
