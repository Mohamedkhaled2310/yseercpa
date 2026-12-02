/**
 * International phone numbers: country dial codes + per-country length rules.
 * Shared by the phone field (client) and /api/contact (server).
 * Country names come from Intl.DisplayNames, so no translations are stored here.
 */

/** ISO 3166-1 alpha-2 → dial code (without +). Order matters only for shared codes (first wins when parsing). */
const DIAL_CODES =
  'SA966 AE971 KW965 QA974 BH973 OM968 EG20 JO962 US1 RU7 IT39 ' +
  'AF93 AL355 DZ213 AD376 AO244 AG1268 AR54 AM374 AW297 AU61 AT43 AZ994 BS1242 BD880 BB1246 BY375 BE32 BZ501 BJ229 ' +
  'BM1441 BT975 BO591 BA387 BW267 BR55 BN673 BG359 BF226 BI257 KH855 CM237 CA1 CV238 KY1345 CF236 TD235 CL56 CN86 CO57 ' +
  'KM269 CG242 CD243 CR506 CI225 HR385 CU53 CY357 CZ420 DK45 DJ253 DM1767 DO1809 EC593 SV503 GQ240 ER291 EE372 SZ268 ' +
  'ET251 FJ679 FI358 FR33 GF594 PF689 GA241 GM220 GE995 DE49 GH233 GI350 GR30 GL299 GD1473 GP590 GU1671 GT502 GN224 ' +
  'GW245 GY592 HT509 HN504 HK852 HU36 IS354 IN91 ID62 IR98 IQ964 IE353 IL972 JM1876 JP81 KZ7 KE254 KI686 KG996 LA856 ' +
  'LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 ' +
  'YT262 MX52 FM691 MD373 MC377 MN976 ME382 MA212 MZ258 MM95 NA264 NR674 NP977 NL31 NC687 NZ64 NI505 NE227 NG234 ' +
  'KP850 MK389 NO47 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PH63 PL48 PT351 PR1787 RE262 RO40 RW250 KN1869 LC1758 ' +
  'VC1784 WS685 SM378 ST239 SN221 RS381 SC248 SL232 SG65 SK421 SI386 SB677 SO252 ZA27 KR82 SS211 ES34 LK94 SD249 ' +
  'SR597 SE46 CH41 SY963 TW886 TJ992 TZ255 TH66 TL670 TG228 TO676 TT1868 TN216 TR90 TM993 TC1649 TV688 UG256 UA380 ' +
  'GB44 UY598 UZ998 VU678 VE58 VN84 VG1284 VI1340 YE967 ZM260 ZW263 XK383'

export type Country = { iso: string; dial: string }

export const COUNTRIES: Country[] = DIAL_CODES.split(' ').map((entry) => ({ iso: entry.slice(0, 2), dial: entry.slice(2) }))

/** Shown first in the picker (most Yseer clients). */
export const PREFERRED = ['SA', 'AE', 'KW', 'QA', 'BH', 'OM', 'EG', 'JO']

export const DEFAULT_COUNTRY = 'SA'

/** National-number rules (digits after the dial code, without the trunk 0). Others: 6–14 digits. */
const RULES: Record<string, RegExp> = {
  SA: /^(?:5\d{8}|1\d{8}|9200\d{5}|800\d{7})$/,
  AE: /^(?:5\d{8}|[2-9]\d{7})$/,
  KW: /^\d{8}$/,
  QA: /^\d{8}$/,
  BH: /^\d{8}$/,
  OM: /^\d{8}$/,
  EG: /^(?:1\d{9}|[2-9]\d{7,8})$/,
  JO: /^(?:7\d{8}|[2-6]\d{7})$/,
  IQ: /^\d{9,10}$/,
  SY: /^\d{8,9}$/,
  YE: /^\d{7,9}$/,
  SD: /^\d{9}$/,
  LB: /^\d{7,8}$/,
  PS: /^\d{8,9}$/,
  LY: /^\d{9,10}$/,
  MA: /^\d{9}$/,
  DZ: /^\d{8,9}$/,
  TN: /^\d{8}$/,
  US: /^[2-9]\d{9}$/,
  CA: /^[2-9]\d{9}$/,
  GB: /^\d{9,10}$/,
  IN: /^[6-9]\d{9}$/,
  PK: /^\d{9,10}$/,
  BD: /^\d{9,10}$/,
  PH: /^\d{9,10}$/,
  TR: /^\d{10}$/,
  FR: /^\d{9}$/,
}

/** Placeholder digits per country (e.g. "5X XXX XXXX" for Saudi Arabia). */
const PLACEHOLDERS: Record<string, string> = {
  SA: '5X XXX XXXX',
  AE: '5X XXX XXXX',
  KW: 'XXXX XXXX',
  QA: 'XXXX XXXX',
  BH: 'XXXX XXXX',
  OM: 'XXXX XXXX',
  EG: '1X XXXX XXXX',
  JO: '7X XXX XXXX',
  US: 'XXX XXX XXXX',
  CA: 'XXX XXX XXXX',
  GB: 'XXXX XXXXXX',
}

export function phonePlaceholder(iso: string) {
  return PLACEHOLDERS[iso] ?? 'XXX XXX XXXX'
}

export function countryByIso(iso: string) {
  return COUNTRIES.find((c) => c.iso === iso)
}

/** 🇸🇦 from "SA" */
export function flagEmoji(iso: string) {
  return String.fromCodePoint(...[...iso.toUpperCase()].map((c) => 0x1f1a5 + c.charCodeAt(0)))
}

/** Arabic-Indic / Persian digits → Latin */
export function toLatinDigits(value: string) {
  return value
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
}

/** Digits only, without the trunk prefix 0 (e.g. "055 123 4567" → "551234567"). */
export function nationalDigits(value: string) {
  return toLatinDigits(value).replace(/\D/g, '').replace(/^0+/, '')
}

/**
 * If the visitor pastes a full international number (+20…, 00971…), return the matching
 * country and the rest of the number. Longest dial code wins.
 */
export function parseInternational(value: string): { iso: string; national: string } | null {
  const raw = toLatinDigits(value).trim()
  if (!/^(\+|00)/.test(raw)) return null
  const digits = raw.replace(/^00/, '').replace(/\D/g, '')
  const match = COUNTRIES.filter((c) => digits.startsWith(c.dial)).sort((a, b) => b.dial.length - a.dial.length)[0]
  return match ? { iso: match.iso, national: digits.slice(match.dial.length) } : null
}

export function isValidNationalNumber(iso: string, national: string) {
  const country = countryByIso(iso)
  if (!country) return false
  const digits = nationalDigits(national)
  const rule = RULES[iso] ?? /^\d{6,14}$/
  return rule.test(digits) && country.dial.length + digits.length <= 15
}

/** "+966551234567" */
export function toE164(iso: string, national: string) {
  const country = countryByIso(iso)
  return country ? `+${country.dial}${nationalDigits(national)}` : nationalDigits(national)
}
