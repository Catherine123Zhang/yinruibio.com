import { activeLocales, isValidLocale  } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import CatalogButton from "@/components/CatalogButton";

export async function generateStaticParams() {
  return activeLocales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = await getDictionary(locale as Locale);

  return (
    <main>
      {/* Hero Section — Split layout: text left, product right */}
      <section className="relative bg-[var(--color-primary)] text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-primary-light)] to-[var(--color-accent)] opacity-90" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:py-36">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            {/* Left: Text */}
            <div>
              <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-sm border border-white/20 mb-6">
                {dict.hero.badge}
              </span>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
                {dict.hero.title}
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl">
                {dict.hero.subtitle}
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href={`/${locale}/contact/?type=distributor`}
                  className="inline-flex items-center justify-center rounded-lg bg-[var(--color-accent)] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg hover:bg-[var(--color-accent-light)] transition-colors"
                >
                  {dict.hero.cta}
                </a>
                <a
                  href={`/${locale}/contact/?type=clinic`}
                  className="inline-flex items-center justify-center rounded-lg bg-white/10 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-sm border border-white/25 hover:bg-white/20 transition-colors"
                >
                  {dict.hero.ctaClinic}
                </a>
              </div>
            </div>

            {/* Right: Product Image */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative">
                {/* Glow effect behind device */}
                <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full scale-75" />
                <Image
                  src="/images/products/carryon-device.webp"
                  alt="CarryOn Portable PCR Analyzer"
                  width={500}
                  height={500}
                  className="relative object-contain drop-shadow-2xl max-h-[450px] w-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-20 bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-center text-[var(--color-primary)] sm:text-4xl">
            {dict.painPoints.title}
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {dict.painPoints.items.map((item, i) => (
              <div
                key={i}
                className="rounded-xl bg-white p-8 shadow-sm border border-[var(--color-border)] hover:shadow-md transition-shadow"
              >
                <div className="text-3xl font-bold text-red-500 mb-3">
                  {item.problem}
                </div>
                <p className="text-[var(--color-text-light)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-center text-[var(--color-primary)] sm:text-4xl">
            {dict.advantages.title}
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {dict.advantages.items.map((item, i) => (
              <div
                key={i}
                className="text-center rounded-xl bg-white p-8 shadow-sm border border-[var(--color-border)] hover:shadow-md transition-shadow"
              >
                <div className="text-4xl font-bold text-[var(--color-accent)] mb-2">
                  {item.stat}
                </div>
                <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
                  {item.title}
                </h3>
                <p className="text-[var(--color-text-light)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Quick Links */}
      <section className="py-12 border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
            <span className="font-medium text-[var(--color-primary)]">
              {locale === "zh" ? "探索产品：" : locale === "ja" ? "製品を見る：" : locale === "vi" ? "Khám phá sản phẩm:" : locale === "pt" ? "Explorar produtos:" : "Explore Products:"}
            </span>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href={`/${locale}/products/carryon-device/`}
                className="inline-flex items-center rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
              >
                {locale === "zh" ? "CarryOn 检测设备" : locale === "ja" ? "CarryOn デバイス" : locale === "vi" ? "Thiết bị CarryOn" : locale === "pt" ? "Dispositivo CarryOn" : "CarryOn Device"}
              </Link>
              <Link
                href={`/${locale}/products/test-chips/`}
                className="inline-flex items-center rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
              >
                {locale === "zh" ? "检测芯片" : locale === "ja" ? "検査チップ" : locale === "vi" ? "Chip xét nghiệm" : locale === "pt" ? "Chips de Teste" : "Test Chips"}
              </Link>
              <Link
                href={`/${locale}/products/accessories/`}
                className="inline-flex items-center rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
              >
                {locale === "zh" ? "配件与耗材" : locale === "ja" ? "アクセサリー" : locale === "vi" ? "Phụ kiện" : locale === "pt" ? "Acessórios" : "Accessories"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Application Scenarios */}
      <section className="py-20 bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-center text-[var(--color-primary)] sm:text-4xl">
            {dict.scenarios.title}
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {dict.scenarios.items.map((item, i) => {
              const scenarioLink = item.icon === "pet"
                ? `/${locale}/products/test-chips/`
                : item.icon === "pathogen"
                  ? `/${locale}/products/test-chips/`
                  : `/${locale}/products/test-chips/`;
              return (
                <Link
                  key={i}
                  href={scenarioLink}
                  className="block rounded-xl bg-white p-8 shadow-sm border border-[var(--color-border)] hover:shadow-md hover:border-[var(--color-accent)]/30 transition-all"
                >
                  <div className="w-14 h-14 rounded-lg bg-[var(--color-accent)]/10 flex items-center justify-center mb-4 text-2xl">
                    {item.icon === "pet" ? "🐾" : item.icon === "pathogen" ? "🦠" : "🥩"}
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[var(--color-text-light)]">
                    {item.description}
                  </p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-[var(--color-accent)]">
                    {locale === "zh" ? "查看检测芯片" : locale === "ja" ? "検査チップを見る" : locale === "vi" ? "Xem chip xét nghiệm" : locale === "pt" ? "Ver chips de teste" : "View Test Chips"}
                    <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 bg-[var(--color-primary)]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center text-white">
            {Object.values(dict.stats).map((stat, i) => (
              <div key={i}>
                <div className="text-2xl sm:text-3xl font-bold">{stat}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Markets */}
      <section className="py-20 bg-[var(--color-bg)]">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-center text-[var(--color-primary)] sm:text-4xl">
            {locale === "zh" ? "全球市场" : locale === "ja" ? "グローバル市場" : locale === "vi" ? "Phục vụ thị trường thú y toàn cầu" : locale === "pt" ? "Atendemos mercados veterinários no mundo todo" : "Serving Veterinary Markets Worldwide"}
          </h2>
          <p className="mt-4 text-center text-[var(--color-text-light)] max-w-2xl mx-auto">
            {locale === "zh" ? "CarryOn便携式PCR诊断面向全球8个重点市场，ISO 13485质量体系，宁波直发。" : locale === "ja" ? "CarryOnポータブルPCR診断は世界8つの主要市場に展開。ISO 13485品質管理システム、寧波から直送。"
                : locale === "vi" ? "Chẩn đoán PCR cầm tay CarryOn tại 8 thị trường trọng điểm. hệ thống chất lượng ISO 13485, vận chuyển từ Ningbo."
                : locale === "pt" ? "Diagnósticos PCR portáteis CarryOn em 8 mercados principais. sistema de qualidade ISO 13485, enviado de Ningbo."
                : "CarryOn portable PCR diagnostics across 8 key markets. ISO 13485 quality system, shipped from Ningbo."}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {[
              { slug: "united-states", name: locale === "zh" ? "美国" : locale === "ja" ? "アメリカ" : locale === "vi" ? "Hoa Kỳ" : locale === "pt" ? "EUA" : "USA", flag: "\u{1F1FA}\u{1F1F8}" },
              { slug: "brazil", name: locale === "zh" ? "巴西" : locale === "ja" ? "ブラジル" : locale === "vi" ? "Brazil" : locale === "pt" ? "Brasil" : "Brazil", flag: "\u{1F1E7}\u{1F1F7}" },
              { slug: "india", name: locale === "zh" ? "印度" : locale === "ja" ? "インド" : locale === "vi" ? "Ấn Độ" : locale === "pt" ? "Índia" : "India", flag: "\u{1F1EE}\u{1F1F3}" },
              { slug: "germany", name: locale === "zh" ? "德国" : locale === "ja" ? "ドイツ" : locale === "vi" ? "Đức" : locale === "pt" ? "Alemanha" : "Germany", flag: "\u{1F1E9}\u{1F1EA}" },
              { slug: "japan", name: locale === "zh" ? "日本" : locale === "ja" ? "日本" : locale === "vi" ? "Nhật Bản" : locale === "pt" ? "Japão" : "Japan", flag: "\u{1F1EF}\u{1F1F5}" },
              { slug: "australia", name: locale === "zh" ? "澳大利亚" : locale === "ja" ? "オーストラリア" : locale === "vi" ? "Úc" : locale === "pt" ? "Austrália" : "Australia", flag: "\u{1F1E6}\u{1F1FA}" },
              { slug: "united-kingdom", name: locale === "zh" ? "英国" : locale === "ja" ? "イギリス" : locale === "vi" ? "Anh" : locale === "pt" ? "Reino Unido" : "UK", flag: "\u{1F1EC}\u{1F1E7}" },
              { slug: "thailand", name: locale === "zh" ? "东南亚" : locale === "ja" ? "東南アジア" : locale === "vi" ? "Đông Nam Á" : locale === "pt" ? "Sudeste Asiático" : "SE Asia", flag: "\u{1F1F9}\u{1F1ED}" },
            ].map((m) => (
              <Link
                key={m.slug}
                href={`/${locale}/markets/${m.slug}/`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-medium text-[var(--color-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors shadow-sm"
              >
                <span>{m.flag}</span>
                {m.name}
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href={`/${locale}/markets/`}
              className="inline-flex items-center text-sm font-semibold text-[var(--color-accent)] hover:underline"
            >
              {locale === "zh" ? "查看所有市场" : locale === "ja" ? "全市場を見る" : locale === "vi" ? "Xem tất cả thị trường" : locale === "pt" ? "Ver todos os mercados" : "View All Markets"}
              <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold text-[var(--color-primary)] sm:text-4xl">
            {dict.cta.title}
          </h2>
          <p className="mt-4 text-lg text-[var(--color-text-light)]">
            {dict.cta.subtitle}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
            <a
              href={`/${locale}/contact/?type=distributor`}
              className="inline-flex items-center justify-center rounded-lg bg-[var(--color-accent)] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg hover:bg-[var(--color-accent-light)] transition-colors"
            >
              {dict.cta.button}
            </a>
            <a
              href={`/${locale}/contact/?type=clinic`}
              className="inline-flex items-center justify-center rounded-lg bg-[var(--color-primary)] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg hover:bg-[var(--color-primary-light)] transition-colors"
            >
              {dict.cta.clinicButton}
            </a>
            <CatalogButton
              label={dict.cta.downloadCatalog}
              className="inline-flex items-center justify-center rounded-lg border-2 border-[var(--color-primary)] px-6 py-3.5 text-sm sm:text-base font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
