"use client";
import { useEffect, useState, type Ref } from "react";
import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";

type Country = { code: string; label: string };

/** Every country with its dialling code, by name. Built in the browser: server and browser country names can differ. */
function listCountries(): Country[] {
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  return getCountries()
    .map((code) => ({ code, name: names.of(code) ?? code }))
    .sort((a, b) => a.name.localeCompare(b.name, "en"))
    .map(({ code, name }) => ({ code, label: `${name} (+${getCountryCallingCode(code)})` }));
}

/** Contact form phone: pick a country first, then the number box unlocks. Both are required. */
export function PhoneField({
  country, onCountry, selectRef, defaultNumber, countryError, numberError, labels, className,
}: {
  country: string;
  onCountry: (code: string) => void;
  selectRef: Ref<HTMLSelectElement>;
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
        <select ref={selectRef} name="country" autoComplete="country" required aria-label={labels.country} defaultValue=""
          onChange={(e) => onCountry(e.target.value)} aria-invalid={Boolean(countryError)} aria-describedby={countryError ? "err-country" : undefined}
          className={`${className} cursor-pointer truncate ${country ? "" : "text-mute/70"}`}>
          <option value="" disabled>{labels.country}</option>
          {countries.map((c) => <option key={c.code} value={c.code} className="bg-card2 text-white">{c.label}</option>)}
        </select>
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
