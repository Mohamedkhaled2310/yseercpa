"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, Users } from "lucide-react"
import { FaqSection, PageHero, SectionHeading, services } from "@/components/site"
import { tx, useLanguage } from "@/components/language-provider"
import { localizedHref, publicPath } from "@/lib/seo"
import { getServiceByNumber, servicePages, servicePath } from "@/lib/services"

/** One page per service: keyword-rich H1, intro, what's included, who it's for, FAQ, related services. */
export function ServicePageContent({ number }: { number: string }) {
  const { language } = useLanguage()
  const t = (ar: string, en: string) => tx(language, ar, en)
  const service = getServiceByNumber(number)
  const card = services.find((item) => item.number === number)
  if (!service || !card) return null

  const Icon = card.icon
  const Arrow = language === "ar" ? ArrowLeft : ArrowRight
  const related = servicePages.filter((item) => item.number !== number)

  return (
    <>
      <PageHero
        eyebrow={t(card.title, card.titleEn)}
        title={service.h1[language]}
        description={service.description[language]}
        image={service.image}
        imageAlt={service.imageAlt[language]}
        imagePosition="center 40%"
        parent={{ label: t("خدماتنا", "Our services"), href: localizedHref("/خدماتنا", language) }}
      />

      <section className="inner-section service-detail" id="overview">
        <div className="container service-detail-grid">
          <div>
            <SectionHeading eyebrow={t("عن الخدمة", "About this service")} title={t(card.title, card.titleEn)} />
            <p className="body-copy service-detail-intro">{service.intro[language]}</p>

            <h2 className="service-detail-subtitle" id="includes">
              {t(`ماذا تشمل خدمة ${card.title}؟`, `What does ${card.titleEn} include?`)}
            </h2>
            <ul className="service-detail-list">
              {service.includes[language].map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>

            <Link className="button button-primary service-detail-cta" href={localizedHref("/تواصل-معنا", language)}>
              {t("اطلب عرض سعر لهذه الخدمة", "Request a quote for this service")} <Arrow size={16} />
            </Link>
          </div>

          <aside className="service-detail-aside">
            <figure className="service-detail-photo">
              <Image
                src={service.image}
                alt={service.imageAlt[language]}
                title={service.imageAlt[language]}
                fill
                sizes="(max-width: 820px) 100vw, 40vw"
                quality={85}
              />
              <figcaption className="service-detail-photo-icon" aria-hidden="true">
                <Icon size={30} />
              </figcaption>
            </figure>

            <div className="service-detail-audience" id="audience">
              <h2 className="service-detail-subtitle">
                <Users aria-hidden="true" /> {t("لمن هذه الخدمة؟", "Who is this service for?")}
              </h2>
              <ul className="service-detail-list">
                {service.audience[language].map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
              <p className="service-detail-area">
                {t(
                  "نخدم المنشآت في بريدة وعنيزة والرس وجميع مدن القصيم، وفي الرياض وباقي مناطق المملكة عن بُعد ومع زيارات ميدانية عند الحاجة",
                  "We serve businesses in Buraydah, Unaizah, Ar Rass and all of Al Qassim, and in Riyadh and the rest of the Kingdom remotely, with on-site visits when needed"
                )}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <FaqSection
        items={service.faqs}
        title={t(`أسئلة شائعة عن ${card.title}`, `${card.titleEn}: frequently asked questions`)}
        subtitle={t(
          "إجابات مختصرة لأكثر ما يسألنا عنه أصحاب المنشآت حول هذه الخدمة",
          "Short answers to what business owners ask us most about this service"
        )}
      />

      <section className="inner-section service-related" id="related-services">
        <div className="container">
          <SectionHeading
            eyebrow={t("خدمات أخرى", "More services")}
            title={t("خدمات قد تحتاجها أيضًا", "Services you may also need")}
          />
          <nav className="service-related-grid" aria-label={t("خدمات يسير الأخرى", "Other Yseer services")}>
            {related.map((item) => {
              const other = services.find((s) => s.number === item.number)
              if (!other) return null
              const OtherIcon = other.icon
              return (
                <Link key={item.number} className="service-related-card" href={publicPath(servicePath(item, language))}>
                  <OtherIcon size={26} aria-hidden="true" />
                  <span>{item.h1[language]}</span>
                  <Arrow size={16} aria-hidden="true" />
                </Link>
              )
            })}
          </nav>
        </div>
      </section>

      <section className="inner-cta">
        <div className="container inner-cta-row">
          <div>
            <span className="eyebrow eyebrow-light">
              <i /> {t("ابدأ الآن", "Get started")}
            </span>
            <h2>{t(`تحتاج ${card.title}؟ تحدث مع فريقنا اليوم`, `Need ${card.titleEn}? Talk to our team today`)}</h2>
          </div>
          <Link className="button button-lime" href={localizedHref("/تواصل-معنا", language)}>
            {t("تواصل معنا", "Contact us")} <Arrow size={17} />
          </Link>
        </div>
      </section>
    </>
  )
}
