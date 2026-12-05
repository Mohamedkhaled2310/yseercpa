"use client"

import React, { useEffect, useId, useRef, useState } from "react"
import { AlertCircle, ArrowLeft, ArrowRight, Check, ChevronDown, Clock3, FileText, Loader2, MessageCircle, Phone, RotateCcw, Search, UploadCloud, X } from "lucide-react"
import { tx, useLanguage } from "@/components/language-provider"
import { services } from "@/components/service-list"
import { CITIES, CV_ACCEPT, EXPERIENCE, LIMITS, validateCv, validateForm, type FieldErrors, type FormKind } from "@/lib/form-validation"
import { COUNTRIES, countryByIso, DEFAULT_COUNTRY, flagEmoji, nationalDigits, parseInternational, phonePlaceholder, PREFERRED, toE164 } from "@/lib/phone"
import { EmailJSError, referenceNumber, sendEmail } from "@/lib/emailjs"

type Status = "idle" | "sending" | "success" | "error"

const WHATSAPP = "https://wa.me/966537177706"

/* ------------------------------------------------------------------ */
/* Form state: values, inline validation, submission                   */
/* ------------------------------------------------------------------ */

function useContactForm(kind: FormKind, initial: Record<string, string>) {
  const { language } = useLanguage()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [status, setStatus] = useState<Status>("idle")
  const [serverError, setServerError] = useState("")
  const [reference, setReference] = useState("")
  const [cv, setCvState] = useState<File | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const cvMeta = cv ? { name: cv.name, size: cv.size } : null

  function setCv(file: File | null) {
    setCvState(file)
    setTouched((prev) => ({ ...prev, cv: true }))
    setErrors((prev) => withField(prev, "cv", validateCv(file ? { name: file.name, size: file.size } : null)))
  }

  function setValue(name: string, value: string) {
    // The phone's country code is validated together with the phone number
    const field = name === "phoneCountry" ? "phone" : name
    setValues((prev) => {
      const next = { ...prev, [name]: value }
      // Once a field has been visited, re-check it live so the error clears as soon as it's fixed
      if (touched[field]) setErrors((errs) => withField(errs, field, validateForm(kind, next, cvMeta)[field]))
      return next
    })
  }

  function blur(name: string) {
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => withField(prev, name, validateForm(kind, values, cvMeta)[name]))
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return

    const found = validateForm(kind, values, cvMeta)
    setErrors(found)
    setTouched(Object.fromEntries(Object.keys(values).map((key) => [key, true])))
    setServerError("")
    if (Object.keys(found).length) {
      // Move focus to the first invalid field so the visitor sees what to fix
      const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
      first?.focus()
      first?.scrollIntoView({ behavior: "smooth", block: "center" })
      return
    }

    setStatus("sending")
    const website = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? ""
    const ref = referenceNumber()
    // Honeypot: real visitors never see or fill this field. Pretend success so bots learn nothing.
    if (website.trim()) {
      setReference(ref)
      setStatus("success")
      return
    }

    const trimmed = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]))
    const params: Record<string, string> = {
      reference: ref,
      name: kind === "quote" ? `${trimmed.firstName} ${trimmed.lastName}`.trim() : trimmed.name,
      phone: toE164(trimmed.phoneCountry || DEFAULT_COUNTRY, trimmed.phone),
      email: trimmed.email,
      details: trimmed.details,
      language: language === "ar" ? "العربية" : "English",
      ...(kind === "quote"
        ? { company: trimmed.company, service: trimmed.service }
        : { city: trimmed.city, position: trimmed.position, experience: trimmed.experience, cv_name: cv ? `مرفقة: ${cv.name}` : "لم تُرفق" }),
    }

    try {
      // Job applications carry the CV, which reaches the template's "cv" variable attachment
      await sendEmail(kind, params, kind === "career" && cv ? { cv } : {})
      setReference(ref)
      setStatus("success")
    } catch (error) {
      const status = error instanceof EmailJSError ? error.status : 0
      setServerError(
        status === 413
          ? tx(language, "حجم الملف المرفق كبير جدًا، ارفع ملفًا أصغر", "The attached file is too large, upload a smaller file")
          : status === 429
          ? tx(language, "تم إرسال عدة طلبات خلال وقت قصير، فضلاً حاول مرة أخرى بعد دقائق", "Too many requests in a short time. Please try again in a few minutes")
          : status
          ? tx(language, "تعذّر إرسال طلبك حاليًا بسبب خلل تقني", "We couldn’t send your request due to a technical issue")
          : tx(language, "تعذّر الاتصال، تأكد من اتصالك بالإنترنت وحاول مرة أخرى", "Connection failed. Check your internet connection and try again")
      )
      setStatus("error")
    }
  }

  function reset() {
    setValues(initial)
    setCvState(null)
    setErrors({})
    setTouched({})
    setServerError("")
    setReference("")
    setStatus("idle")
  }

  const fieldProps = (name: string) => ({
    name,
    value: values[name] ?? "",
    error: errors[name] ? tx(language, errors[name].ar, errors[name].en) : "",
    onChange: (value: string) => setValue(name, value),
    onBlur: () => blur(name),
  })

  const cvError = errors.cv ? tx(language, errors.cv.ar, errors.cv.en) : ""

  return { values, status, serverError, reference, formRef, submit, reset, fieldProps, setValue, language, cv, setCv, cvError }
}

function withField(errors: FieldErrors, name: string, error: FieldErrors[string] | undefined) {
  const next = { ...errors }
  if (error) next[name] = error
  else delete next[name]
  return next
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                      */
/* ------------------------------------------------------------------ */

type FieldProps = {
  name: string
  label: string
  value: string
  error: string
  onChange: (value: string) => void
  onBlur: () => void
  required?: boolean
  optionalLabel?: string
  hint?: string
  type?: string
  placeholder?: string
  autoComplete?: string
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"]
  dir?: "ltr" | "rtl" | "auto"
  multiline?: boolean
  maxLength?: number
  counter?: boolean
  className?: string
}

function Field({ name, label, value, error, onChange, onBlur, required, optionalLabel, hint, multiline, maxLength, counter, className, ...input }: FieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : "", hint && !error ? hintId : ""].filter(Boolean).join(" ") || undefined
  const shared = {
    id,
    name,
    value,
    required,
    maxLength,
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby": describedBy,
    onBlur,
  }

  return (
    <div className={`yf-field${error ? " has-error" : ""}${value && !error ? " is-filled" : ""}${className ? ` ${className}` : ""}`}>
      <label htmlFor={id} className="yf-label">
        {label}
        {required ? (
          <span className="yf-required" aria-hidden="true">*</span>
        ) : (
          optionalLabel && <span className="yf-optional">{optionalLabel}</span>
        )}
      </label>
      <div className="yf-control">
        {multiline ? (
          <textarea {...shared} rows={4} placeholder={input.placeholder} onChange={(e) => onChange(e.target.value)} />
        ) : (
          <input {...shared} {...input} onChange={(e) => onChange(e.target.value)} />
        )}
        {value && !error && !multiline && <Check className="yf-valid-icon" size={16} aria-hidden="true" />}
      </div>
      <div className="yf-meta">
        {error ? (
          <p className="yf-error" id={errorId} role="alert">
            <AlertCircle size={14} aria-hidden="true" /> {error}
          </p>
        ) : hint ? (
          <p className="yf-hint" id={hintId}>{hint}</p>
        ) : (
          <span />
        )}
        {counter && maxLength && (
          <span className={`yf-counter${value.length > maxLength * 0.9 ? " is-near" : ""}`} dir="ltr">
            {value.length}/{maxLength}
          </span>
        )}
      </div>
    </div>
  )
}

type SelectOption = { value: string; label: string; icon?: React.ComponentType<{ size?: number }> | null }

/** Accessible custom dropdown (mouse + keyboard): services, cities, years of experience. */
function SelectField({
  label,
  value,
  onChange,
  onBlur,
  options,
  placeholder,
  required,
  error = "",
  showIcons = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  options: SelectOption[]
  placeholder: string
  required?: boolean
  error?: string
  showIcons?: boolean
}) {
  const { language } = useLanguage()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const wasOpen = useRef(false)
  const id = useId()
  const errorId = `${id}-error`
  const current = options.find((o) => o.value === value)

  useEffect(() => {
    function onDocDown(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onDocDown)
    return () => document.removeEventListener("mousedown", onDocDown)
  }, [])

  // Closing the list counts as leaving the field (shows "please select" if nothing was picked)
  useEffect(() => {
    if (wasOpen.current && !open) onBlur?.()
    wasOpen.current = open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    if (open) listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" })
  }, [active, open])

  function choose(index: number) {
    onChange(options[index].value)
    setOpen(false)
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (!open && ["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
      event.preventDefault()
      setActive(Math.max(0, options.findIndex((o) => o.value === value)))
      setOpen(true)
      return
    }
    if (!open) return
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActive((i) => (i + 1) % options.length)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActive((i) => (i - 1 + options.length) % options.length)
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      choose(active)
    } else if (event.key === "Escape" || event.key === "Tab") {
      setOpen(false)
    }
  }

  const CurrentIcon = showIcons ? current?.icon : null

  return (
    <div className={`yf-field${error ? " has-error" : ""}`} ref={ref}>
      <span className="yf-label" id={`${id}-label`}>
        {label}
        {required ? (
          <span className="yf-required" aria-hidden="true">*</span>
        ) : (
          <span className="yf-optional">{tx(language, "اختياري", "Optional")}</span>
        )}
      </span>
      <div className="yf-select">
        <button
          type="button"
          className={`yf-select-trigger${open ? " is-open" : ""}${current ? "" : " is-placeholder"}`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={`${id}-label ${id}-value`}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onClick={() => setOpen((o) => !o)}
          onKeyDown={onKeyDown}
        >
          <span className="yf-select-value" id={`${id}-value`}>
            {CurrentIcon && (
              <span className="yf-select-icon">
                <CurrentIcon size={16} />
              </span>
            )}
            {current?.label ?? placeholder}
          </span>
          <ChevronDown size={16} className="yf-select-chevron" aria-hidden="true" />
        </button>
        {open && (
          <ul className="yf-select-list" role="listbox" aria-labelledby={`${id}-label`} ref={listRef}>
            {options.map((option, index) => {
              const Icon = option.icon
              const selected = option.value === value
              return (
                <li
                  key={option.value}
                  data-index={index}
                  role="option"
                  aria-selected={selected}
                  className={`yf-select-option${selected ? " is-selected" : ""}${index === active ? " is-active" : ""}`}
                  onMouseEnter={() => setActive(index)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(index)}
                >
                  {showIcons && <span className="yf-select-icon">{Icon ? <Icon size={16} /> : <MessageCircle size={16} />}</span>}
                  <span className="yf-select-option-label">{option.label}</span>
                  {selected && <Check size={15} className="yf-select-check" aria-hidden="true" />}
                </li>
              )
            })}
          </ul>
        )}
      </div>
      <div className="yf-meta">
        {error ? (
          <p className="yf-error" id={errorId} role="alert">
            <AlertCircle size={13} aria-hidden="true" /> {error}
          </p>
        ) : (
          <span />
        )}
      </div>
    </div>
  )
}

function ServiceSelect({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const { language } = useLanguage()
  const options: SelectOption[] = [
    ...services.map((s) => ({ value: s.title, label: tx(language, s.title, s.titleEn), icon: s.icon })),
    { value: "غير متأكد – أحتاج استشارة", label: tx(language, "غير متأكد – أحتاج استشارة", "Not sure – I need advice"), icon: null },
  ]
  return (
    <SelectField
      label={label}
      value={value}
      onChange={onChange}
      options={options}
      placeholder={tx(language, "اختر الخدمة المطلوبة", "Select a service")}
      showIcons
    />
  )
}

/** CV upload: click or drag & drop, PDF / Word up to 4 MB. */
function CvUpload({ file, error, onChange }: { file: File | null; error: string; onChange: (file: File | null) => void }) {
  const { language } = useLanguage()
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const id = useId()
  const errorId = `${id}-error`

  const sizeLabel = (bytes: number) =>
    bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`

  function pick(list: FileList | null) {
    const next = list?.[0]
    if (next) onChange(next)
  }

  return (
    <div className={`yf-field${error ? " has-error" : ""}`}>
      <span className="yf-label" id={`${id}-label`}>
        {tx(language, "السيرة الذاتية", "CV / Résumé")}
        <span className="yf-required" aria-hidden="true">*</span>
      </span>

      {file ? (
        <div className={`yf-file${error ? " is-invalid" : ""}`}>
          <span className="yf-file-icon" aria-hidden="true">
            <FileText size={18} />
          </span>
          <span className="yf-file-info">
            <span className="yf-file-name" dir="auto">{file.name}</span>
            <span className="yf-file-size" dir="ltr">{sizeLabel(file.size)}</span>
          </span>
          <button
            type="button"
            className="yf-file-remove"
            onClick={() => {
              onChange(null)
              if (inputRef.current) inputRef.current.value = ""
            }}
            aria-label={tx(language, "إزالة الملف", "Remove file")}
          >
            <X size={15} />
          </button>
        </div>
      ) : (
        <label
          htmlFor={id}
          className={`yf-drop${dragging ? " is-dragging" : ""}`}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            pick(e.dataTransfer.files)
          }}
        >
          <UploadCloud size={22} aria-hidden="true" />
          <span className="yf-drop-title">
            {tx(language, "اسحب الملف هنا أو ", "Drag your file here or ")}
            <strong>{tx(language, "اضغط للاختيار", "browse")}</strong>
          </span>
          <span className="yf-drop-hint">{tx(language, "PDF أو Word", "PDF or Word — up to 4 MB")}</span>
        </label>
      )}
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={CV_ACCEPT}
        className="yf-file-input"
        aria-labelledby={`${id}-label`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(e) => pick(e.target.files)}
      />
      <div className="yf-meta">
        {error ? (
          <p className="yf-error" id={errorId} role="alert">
            <AlertCircle size={13} aria-hidden="true" /> {error}
          </p>
        ) : (
          <span />
        )}
      </div>
    </div>
  )
}

/** Phone number with a searchable country-code picker (all countries, Saudi Arabia by default). */
function PhoneField({
  label,
  country,
  value,
  error,
  onCountryChange,
  onChange,
  onBlur,
}: {
  label: string
  country: string
  value: string
  error: string
  onCountryChange: (iso: string) => void
  onChange: (value: string) => void
  onBlur: () => void
}) {
  const { language } = useLanguage()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const id = useId()
  const errorId = `${id}-error`
  const current = countryByIso(country) ?? countryByIso(DEFAULT_COUNTRY)!

  const names = React.useMemo(() => {
    try {
      return new Intl.DisplayNames([language], { type: "region" })
    } catch {
      return null
    }
  }, [language])
  const nameOf = (iso: string) => names?.of(iso) ?? iso

  const list = React.useMemo(() => {
    const collator = new Intl.Collator(language)
    const preferred = PREFERRED.map((iso) => countryByIso(iso)!).filter(Boolean)
    const rest = COUNTRIES.filter((c) => !PREFERRED.includes(c.iso)).sort((a, b) => collator.compare(nameOf(a.iso), nameOf(b.iso)))
    const all = [...preferred, ...rest]
    const q = query.trim().toLowerCase().replace(/^\+/, "")
    if (!q) return all
    return all.filter((c) => nameOf(c.iso).toLowerCase().includes(q) || c.iso.toLowerCase() === q || c.dial.startsWith(q))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, language, names])

  useEffect(() => {
    function onDocDown(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onDocDown)
    return () => document.removeEventListener("mousedown", onDocDown)
  }, [])

  useEffect(() => {
    if (open) {
      setQuery("")
      setActive(0)
      requestAnimationFrame(() => searchRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" })
  }, [active])

  function choose(iso: string) {
    onCountryChange(iso)
    setOpen(false)
    requestAnimationFrame(() => inputRef.current?.focus())
  }

  function onSearchKey(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActive((i) => Math.min(i + 1, list.length - 1))
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (event.key === "Enter") {
      event.preventDefault()
      if (list[active]) choose(list[active].iso)
    } else if (event.key === "Escape") {
      setOpen(false)
    }
  }

  function handleInput(raw: string) {
    // A pasted full number (+20 10…, 00971 5…) switches the country automatically
    const parsed = parseInternational(raw)
    if (parsed) {
      onCountryChange(parsed.iso)
      onChange(parsed.national)
      return
    }
    onChange(raw.replace(/[^\d٠-٩۰-۹\s-]/g, ""))
  }

  const valid = value && !error && nationalDigits(value).length > 0

  return (
    <div className={`yf-field${error ? " has-error" : ""}${valid ? " is-filled" : ""}`} ref={ref}>
      <label htmlFor={id} className="yf-label">
        {label}
        <span className="yf-required" aria-hidden="true">*</span>
      </label>
      <div className="yf-phone" dir="ltr">
        <button
          type="button"
          className={`yf-phone-country${open ? " is-open" : ""}`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={tx(language, `مفتاح الدولة: ${nameOf(current.iso)} +${current.dial}`, `Country code: ${nameOf(current.iso)} +${current.dial}`)}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="yf-flag" aria-hidden="true">{flagEmoji(current.iso)}</span>
          <span className="yf-dial">+{current.dial}</span>
          <ChevronDown size={14} aria-hidden="true" />
        </button>
        <input
          ref={inputRef}
          id={id}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          required
          maxLength={20}
          value={value}
          placeholder={phonePlaceholder(current.iso)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => handleInput(e.target.value)}
          onBlur={onBlur}
        />
        {valid && <Check className="yf-valid-icon" size={15} aria-hidden="true" />}

        {open && (
          <div className="yf-phone-menu" dir={language === "ar" ? "rtl" : "ltr"}>
            <div className="yf-phone-search">
              <Search size={15} aria-hidden="true" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActive(0)
                }}
                onKeyDown={onSearchKey}
                placeholder={tx(language, "ابحث باسم الدولة أو المفتاح", "Search country or code")}
                aria-label={tx(language, "ابحث عن دولة", "Search for a country")}
              />
            </div>
            <ul className="yf-phone-list" role="listbox" ref={listRef}>
              {list.length === 0 && <li className="yf-phone-empty">{tx(language, "لا توجد نتائج", "No results")}</li>}
              {list.map((c, index) => (
                <li
                  key={c.iso}
                  data-index={index}
                  role="option"
                  aria-selected={c.iso === current.iso}
                  className={`yf-phone-option${c.iso === current.iso ? " is-selected" : ""}${index === active ? " is-active" : ""}${
                    !query && index === PREFERRED.length - 1 ? " is-divider" : ""
                  }`}
                  onMouseEnter={() => setActive(index)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(c.iso)}
                >
                  <span className="yf-flag" aria-hidden="true">{flagEmoji(c.iso)}</span>
                  <span className="yf-phone-name">{nameOf(c.iso)}</span>
                  <span className="yf-phone-code" dir="ltr">+{c.dial}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="yf-meta">
        {error ? (
          <p className="yf-error" id={errorId} role="alert">
            <AlertCircle size={13} aria-hidden="true" /> {error}
          </p>
        ) : (
          <span />
        )}
      </div>
    </div>
  )
}

/** Hidden field that only bots fill in. */
function Honeypot() {
  return (
    <div className="yf-hp" aria-hidden="true">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )
}

function SubmitButton({ sending, label }: { sending: boolean; label: string }) {
  const { language } = useLanguage()
  const Arrow = language === "ar" ? ArrowLeft : ArrowRight
  return (
    <button type="submit" className="yf-submit" disabled={sending} aria-busy={sending}>
      {sending ? (
        <>
          <Loader2 size={18} className="yf-spin" aria-hidden="true" /> {tx(language, "جارٍ الإرسال…", "Sending…")}
        </>
      ) : (
        <>
          {label} <Arrow size={18} aria-hidden="true" />
        </>
      )}
    </button>
  )
}

function ServerError({ message }: { message: string }) {
  const { language } = useLanguage()
  return (
    <div className="yf-alert" role="alert">
      <AlertCircle size={20} aria-hidden="true" />
      <div>
        <strong>{message}</strong>
        <p>
          {tx(language, "حاول مرة أخرى، أو تواصل معنا مباشرة على ", "Please try again, or reach us directly at ")}
          <a href="tel:920031899" dir="ltr">920031899</a>
          {tx(language, " أو عبر ", " or via ")}
          <a href={WHATSAPP} target="_blank" rel="noreferrer">{tx(language, "واتساب", "WhatsApp")}</a>
        </p>
      </div>
    </div>
  )
}

function FormSuccess({
  kind,
  name,
  phone,
  email,
  reference,
  onReset,
}: {
  kind: FormKind
  name: string
  phone: string
  email: string
  reference: string
  onReset: () => void
}) {
  const { language } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    ref.current?.focus()
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" })
  }, [])

  const firstName = name.trim().split(/\s+/)[0]

  return (
    <div className="yf-success" role="status" aria-live="polite" tabIndex={-1} ref={ref}>
      <div className="yf-success-badge" aria-hidden="true">
        <svg viewBox="0 0 52 52">
          <circle className="yf-success-circle" cx="26" cy="26" r="24" />
          <path className="yf-success-check" d="M15 27.5l7.2 7.2L37.5 19" />
        </svg>
      </div>

      <h3 className="yf-success-title">
        {kind === "quote"
          ? tx(language, "تم إرسال طلبك بنجاح", "Your request has been sent")
          : tx(language, "تم استلام طلب التقديم بنجاح", "Your application has been received")}
      </h3>

      <p className="yf-success-text">
        {kind === "quote"
          ? tx(
              language,
              `شكرًا لتواصلك مع يسير للاستشارات المهنية${firstName ? ` يا ${firstName}` : ""}. استلمنا طلبك وسيقوم أحد مستشارينا بدراسته والتواصل معك على الرقم ${phone} خلال يوم عمل واحد`,
              `Thank you for contacting Yseer Professional Consulting${firstName ? `, ${firstName}` : ""}. We have received your request and one of our advisors will review it and call you on ${phone} within one business day`
            )
          : tx(
              language,
              `شكرًا لاهتمامك بالانضمام إلى فريق يسير${firstName ? ` يا ${firstName}` : ""}. سيراجع فريقنا طلبك بعناية، وسنتواصل معك عند توفر فرصة تتناسب مع خبراتك`,
              `Thank you for your interest in joining Yseer${firstName ? `, ${firstName}` : ""}. Our team will review your application carefully and contact you when a suitable opportunity arises`
            )}
      </p>

      {reference && (
        <p className="yf-success-ref">
          {tx(language, "رقم الطلب", "Reference")}: <strong dir="ltr">{reference}</strong>
        </p>
      )}

      <ul className="yf-success-info">
        <li>
          <Clock3 size={16} aria-hidden="true" />
          {tx(language, "أوقات العمل: الأحد – الخميس، 8:00 ص – 4:00 م", "Business hours: Sun – Thu, 8:00 AM – 4:00 PM")}
        </li>
        {email && (
          <li>
            <Check size={16} aria-hidden="true" />
            {tx(language, `سيصلك تأكيد على بريدك ${email}`, `You’ll receive a confirmation at ${email}`)}
          </li>
        )}
      </ul>

      <div className="yf-success-actions">
        <a className="yf-success-whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer">
          <Phone size={16} aria-hidden="true" /> {tx(language, "للطلبات العاجلة: واتساب", "Urgent? Message us on WhatsApp")}
        </a>
        <button type="button" className="yf-success-reset" onClick={onReset}>
          <RotateCcw size={15} aria-hidden="true" />
          {kind === "quote" ? tx(language, "إرسال طلب آخر", "Send another request") : tx(language, "إرسال طلب آخر", "Submit another application")}
        </button>
      </div>
    </div>
  )
}

function PrivacyNote() {
  const { language } = useLanguage()
  return (
    <p className="yf-privacy">
      {tx(
        language,
        "بياناتك سرية ولن تُستخدم إلا للتواصل معك بخصوص طلبك",
        "Your details are kept confidential and used only to respond to your request"
      )}
    </p>
  )
}

/* ------------------------------------------------------------------ */
/* The two forms                                                        */
/* ------------------------------------------------------------------ */

/** "+966 551234567", isolated so it reads left-to-right inside Arabic text */
function displayPhone(values: Record<string, string>) {
  const country = countryByIso(values.phoneCountry) ?? countryByIso(DEFAULT_COUNTRY)!
  return `\u2066+${country.dial}\u00A0${nationalDigits(values.phone)}\u2069`
}

function PhoneInput({ form, label }: { form: ReturnType<typeof useContactForm>; label: string }) {
  const props = form.fieldProps("phone")
  return (
    <PhoneField
      label={label}
      country={form.values.phoneCountry || DEFAULT_COUNTRY}
      value={props.value}
      error={props.error}
      onChange={props.onChange}
      onBlur={props.onBlur}
      onCountryChange={(iso) => form.setValue("phoneCountry", iso)}
    />
  )
}

const QUOTE_INITIAL = { firstName: "", lastName: "", phone: "", phoneCountry: DEFAULT_COUNTRY, email: "", company: "", service: "", details: "" }

export function QuoteForm() {
  const form = useContactForm("quote", QUOTE_INITIAL)
  const { language, values } = form
  const t = (ar: string, en: string) => tx(language, ar, en)
  const optional = t("اختياري", "Optional")

  if (form.status === "success") {
    return (
      <FormSuccess
        kind="quote"
        name={`${values.firstName} ${values.lastName}`}
        phone={displayPhone(values)}
        email={values.email}
        reference={form.reference}
        onReset={form.reset}
      />
    )
  }

  return (
    <form ref={form.formRef} onSubmit={form.submit} noValidate className="yf-form" aria-label={t("نموذج طلب عرض سعر", "Request a quote form")}>
      <div className="yf-grid">
        <Field {...form.fieldProps("firstName")} label={t("الاسم الأول", "First name")} required autoComplete="given-name" placeholder={t("مثال: محمد", "e.g. Mohammed")} maxLength={LIMITS.name} />
        <Field {...form.fieldProps("lastName")} label={t("اسم العائلة", "Family name")} optionalLabel={optional} autoComplete="family-name" placeholder={t("مثال: العتيبي", "e.g. Alotaibi")} maxLength={LIMITS.name} />
        <PhoneInput form={form} label={t("رقم الجوال", "Phone number")} />
        <Field
          {...form.fieldProps("email")}
          label={t("البريد الإلكتروني", "Email address")}
          optionalLabel={optional}
          type="email"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          placeholder="name@company.com"
          maxLength={LIMITS.email}
        />
        <Field {...form.fieldProps("company")} label={t("اسم المنشأة", "Company name")} optionalLabel={optional} autoComplete="organization" placeholder={t("اسم الشركة أو المؤسسة", "Company or establishment")} maxLength={LIMITS.company} />
        <ServiceSelect label={t("الخدمة المطلوبة", "Service needed")} value={values.service} onChange={(value) => form.setValue("service", value)} />
      </div>
      <Field
        {...form.fieldProps("details")}
        label={t("تفاصيل الطلب", "Request details")}
        required
        multiline
        counter
        maxLength={LIMITS.details}
        placeholder={t("اكتب نبذة عن نشاط منشأتك واحتياجك، مثل: نحتاج قوائم مالية معتمدة للبنك", "Tell us about your business and what you need, e.g. audited statements for a bank")}
      />
      <Honeypot />
      {form.status === "error" && <ServerError message={form.serverError} />}
      <div className="yf-footer">
        <SubmitButton sending={form.status === "sending"} label={t("أرسل الطلب", "Send request")} />
        <PrivacyNote />
      </div>
    </form>
  )
}

const CAREER_INITIAL = { name: "", phone: "", phoneCountry: DEFAULT_COUNTRY, email: "", city: "", position: "", experience: "", details: "" }

export function CareerForm() {
  const form = useContactForm("career", CAREER_INITIAL)
  const { language, values } = form
  const t = (ar: string, en: string) => tx(language, ar, en)
  const optional = t("اختياري", "Optional")
  const city = form.fieldProps("city")
  const experience = form.fieldProps("experience")

  if (form.status === "success") {
    return <FormSuccess kind="career" name={values.name} phone={displayPhone(values)} email={values.email} reference={form.reference} onReset={form.reset} />
  }

  return (
    <form ref={form.formRef} onSubmit={form.submit} noValidate className="yf-form" aria-label={t("نموذج طلب توظيف", "Job application form")}>
      <div className="yf-grid">
        <Field {...form.fieldProps("name")} label={t("الاسم الكامل", "Full name")} required autoComplete="name" placeholder={t("اكتب اسمك الثلاثي", "Your full name")} maxLength={LIMITS.name} />
        <PhoneInput form={form} label={t("رقم الجوال", "Phone number")} />
        <Field
          {...form.fieldProps("email")}
          label={t("البريد الإلكتروني", "Email address")}
          required
          type="email"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          placeholder="name@email.com"
          maxLength={LIMITS.email}
        />
        <SelectField
          label={t("المدينة", "City")}
          required
          value={city.value}
          error={city.error}
          onChange={city.onChange}
          onBlur={city.onBlur}
          placeholder={t("اختر مدينتك", "Select your city")}
          options={CITIES.map((c) => ({ value: c.ar, label: t(c.ar, c.en) }))}
        />
        <Field {...form.fieldProps("position")} label={t("الوظيفة المتقدم لها", "Position applied for")} required placeholder={t("مثال: محاسب، مراجع حسابات", "e.g. Accountant, Auditor")} maxLength={LIMITS.service} />
        <SelectField
          label={t("سنوات الخبرة", "Years of experience")}
          required
          value={experience.value}
          error={experience.error}
          onChange={experience.onChange}
          onBlur={experience.onBlur}
          placeholder={t("اختر سنوات الخبرة", "Select years of experience")}
          options={EXPERIENCE.map((e) => ({ value: e.ar, label: t(e.ar, e.en) }))}
        />
      </div>
      <Field
        {...form.fieldProps("details")}
        label={t("نبذة مختصرة", "Short summary")}
        optionalLabel={optional}
        className="yf-field--short"
        multiline
        counter
        maxLength={LIMITS.details}
        placeholder={t("المؤهل، الشهادات المهنية (SOCPA، CMA…) وأبرز خبراتك", "Qualifications, certifications (SOCPA, CMA…) and key experience")}
      />
      <CvUpload file={form.cv} error={form.cvError} onChange={form.setCv} />
      <Honeypot />
      {form.status === "error" && <ServerError message={form.serverError} />}
      <div className="yf-footer">
        <SubmitButton sending={form.status === "sending"} label={t("إرسال طلب التقديم", "Submit application")} />
        <PrivacyNote />
      </div>
    </form>
  )
}
