"use client";
import { useEffect, useState } from "react";
import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Country = { value: string; label: string };

/** Every country with its dialling code, by name. Built in the browser: server and browser country names can differ. */
function listCountries(): Country[] {
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  return getCountries()
    .map((code) => ({ code, name: names.of(code) ?? code }))
    .sort((a, b) => a.name.localeCompare(b.name, "en"))
    .map(({ code, name }) => ({ value: code, label: `${name} (+${getCountryCallingCode(code)})` }));
}

/** Contact form phone: pick a country first, then the number box unlocks. Both are required. */
export function PhoneField({
  country, onCountry, defaultNumber, countryError, numberError, labels, className,
}: {
  country: string;
  onCountry: (code: string) => void;
  defaultNumber?: string;
  countryError?: string;
  numberError?: string;
  labels: { country: string; number: string; locked: string };
  className: string;
}) {
  const [countries, setCountries] = useState<Country[]>([]);
  useEffect(() => setCountries(listCountries()), []);

  return (
    <div className="grid grid-cols-[minmax(0,42%)_minmax(0,1fr)] items-start gap-3">
      <div>
        {/* shadcn Select. It writes a hidden input named "country", so the form still posts the code. */}
        <Select name="country" required items={countries} value={country || null}
          onValueChange={(code) => onCountry((code as string | null) ?? "")}>
          <SelectTrigger data-field="country" aria-label={labels.country} aria-invalid={Boolean(countryError)}
            aria-describedby={countryError ? "err-country" : undefined}
            className="h-auto w-full cursor-pointer rounded-xl border-transparent bg-card2 px-4 py-3.5 text-sm ring-1 ring-transparent hover:bg-card2 focus-visible:border-transparent focus-visible:ring-1 focus-visible:ring-accent aria-invalid:border-transparent aria-invalid:ring-1 aria-invalid:ring-red-400 data-[size=default]:h-auto dark:bg-card2 dark:hover:bg-card2 dark:aria-invalid:border-transparent dark:aria-invalid:ring-red-400">
            <SelectValue placeholder={labels.country} className="truncate" />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} align="start" data-lenis-prevent
            className="modal-scroll country-list max-h-72 min-w-72 rounded-xl bg-card2 text-white ring-white/10">
            {countries.map((c) => (
              <SelectItem key={c.value} value={c.value} className="rounded-lg py-2">{c.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {countryError && <p id="err-country" className="mt-1.5 text-xs text-red-400">{countryError}</p>}
      </div>
      <div>
        <input name="phone" type="tel" autoComplete="tel-national" inputMode="tel" required disabled={!country}
          aria-label={labels.number} placeholder={country ? labels.number : labels.locked} defaultValue={defaultNumber}
          aria-invalid={Boolean(numberError)} aria-describedby={numberError ? "err-phone" : undefined}
          className={`${className} disabled:cursor-not-allowed disabled:opacity-50`} />
        {numberError && <p id="err-phone" className="mt-1.5 text-xs text-red-400">{numberError}</p>}
      </div>
    </div>
  );
}
