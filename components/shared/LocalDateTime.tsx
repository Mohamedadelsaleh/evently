"use client";

import { useEffect, useState } from "react";
import { formatDateTimeInTimeZone } from "@/lib/utils";

type LocalDateTimeProps = {
  date: string | Date;
  variant?: "dateTime" | "dateOnly" | "timeOnly";
  className?: string;
};

/**
 * Renders a stored instant in the visitor's own time zone and locale,
 * with the zone name shown so the clock being read is unambiguous.
 *
 * The server and the first client paint both render UTC, so the markup
 * matches and React does not warn about a hydration mismatch. After mount
 * the component re-renders with the browser's own time zone.
 */
const LocalDateTime = ({ date, variant = "dateTime", className }: LocalDateTimeProps) => {
  const iso = new Date(date).toISOString();

  const [text, setText] = useState(() => formatDateTimeInTimeZone(iso, "UTC")[variant]);

  useEffect(() => {
    setText(formatDateTimeInTimeZone(iso)[variant]);
  }, [iso, variant]);

  return (
    <time
      dateTime={iso}
      title={`${formatDateTimeInTimeZone(iso, "UTC").dateTime} UTC`}
      className={className}
      suppressHydrationWarning
    >
      {text}
    </time>
  );
};

export default LocalDateTime;
