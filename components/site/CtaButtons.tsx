"use client";

import { business } from "@/lib/business";
import { trackCta, type CtaLocation } from "@/lib/analytics";
import { WhatsAppIcon, PhoneIcon, MapPinIcon } from "@/components/site/Icons";

export function WhatsAppButton({
  location,
  label = "Book on WhatsApp",
  className = "",
}: {
  location: CtaLocation;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={business.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCta("whatsapp_click", location)}
      className={`btn btn-whatsapp ${className}`}
      aria-label={`${label} — opens WhatsApp chat with ${business.shortName}`}
    >
      <WhatsAppIcon width={20} height={20} />
      <span>{label}</span>
    </a>
  );
}

export function CallButton({
  location,
  label = "Call Now",
  className = "btn-outline",
}: {
  location: CtaLocation;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={business.phoneHref}
      onClick={() => trackCta("call_click", location)}
      className={`btn ${className}`}
      aria-label={`Call ${business.shortName} at ${business.phoneDisplay}`}
    >
      <PhoneIcon width={19} height={19} />
      <span>{label}</span>
    </a>
  );
}

export function MapLink({
  location,
  label = "Get directions",
  className = "btn-outline",
}: {
  location: CtaLocation;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={business.mapsDirections}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCta("map_click", location)}
      className={`btn ${className}`}
      aria-label={`Get directions to ${business.shortName} on Google Maps`}
    >
      <MapPinIcon width={19} height={19} />
      <span>{label}</span>
    </a>
  );
}
