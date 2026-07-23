import { business } from "@/lib/business";
import { WhatsAppButton, CallButton, MapLink } from "@/components/site/CtaButtons";
import { MapPinIcon, PhoneIcon, ClockIcon } from "@/components/site/Icons";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 md:scroll-mt-20 py-section">
      <div className="container-site">
        <header className="hairline flex flex-wrap items-end justify-between gap-x-6 gap-y-1 pt-2">
          <h2 className="font-serif text-4xl font-bold leading-[1.02] text-ink sm:text-6xl">
            Your chair is <span className="italic text-gradient">ready.</span>
          </h2>
          <p className="inline-flex items-center gap-2 pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
            <span aria-hidden className="h-1 w-1 rounded-full bg-brand-500" />
            walk in, or message ahead
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Details */}
          <div className="rounded-lg border border-border bg-surface p-6 shadow-sm sm:p-8">
            <dl className="space-y-6">
              <div className="flex gap-4">
                <span className="mt-0.5 shrink-0 text-brand-600">
                  <MapPinIcon width={22} height={22} />
                </span>
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wide text-ink-mute">
                    Address
                  </dt>
                  <dd className="mt-1 text-ink">
                    {business.address.line1}
                    <br />
                    {business.address.line2}
                    <br />
                    {business.address.city}, {business.address.state} {business.address.postalCode}
                  </dd>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="mt-0.5 shrink-0 text-brand-600">
                  <PhoneIcon width={22} height={22} />
                </span>
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wide text-ink-mute">
                    Phone
                  </dt>
                  <dd className="mt-1">
                    <a href={business.phoneHref} className="font-medium text-ink hover:text-brand-600">
                      {business.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="mt-0.5 shrink-0 text-brand-600">
                  <ClockIcon width={22} height={22} />
                </span>
                <div className="w-full">
                  <dt className="text-sm font-semibold uppercase tracking-wide text-ink-mute">
                    Hours
                  </dt>
                  <dd className="mt-1">
                    <table className="w-full max-w-xs text-sm">
                      <tbody>
                        {business.hours.map((h) => (
                          <tr key={h.days} className="align-top">
                            <th scope="row" className="py-1 pr-4 text-left font-medium text-ink">
                              {h.days}
                            </th>
                            <td className="py-1 text-right text-ink-soft tabular-nums">{h.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppButton location="contact" />
              <CallButton location="contact" />
              <MapLink location="contact" />
            </div>
          </div>

          {/* Map embed — reserved aspect ratio, lazy-loaded (no CLS) */}
          <div className="overflow-hidden rounded-lg border border-border shadow-sm">
            <iframe
              title={`Map to ${business.name}`}
              src={business.mapsEmbedFallback}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full"
              style={{ border: 0 }}
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
