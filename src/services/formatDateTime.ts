import type { AppLanguageType } from "@/types";

export function formatDateTime(date: Date, lang: AppLanguageType) {
  const isFa = lang === "fa";
  const sep = isFa ? "," : ".";

  const formatter = new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US", {
    calendar: isFa ? "persian" : "gregory",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  type DateParts = Partial<Record<Intl.DateTimeFormatPartTypes, string>>;

  const parts = formatter.formatToParts(date).reduce<DateParts>((acc, p) => {
    acc[p.type] = p.value;
    return acc;
  }, {});

  const minute = (parts.minute ?? "").padStart(2, "0");
  return `${parts.hour ?? ""}:${minute} ${sep} ${parts.weekday ?? ""} ${parts.day ?? ""} ${parts.month ?? ""} ${parts.year ?? ""}`;
}
