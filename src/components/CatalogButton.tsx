"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { trackEvent, getUtmParams } from "@/lib/analytics";
import { isValidLocale, defaultLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

const CATALOG_PDF_URL = "/downloads/inarray-product-brochure-2026.pdf";

interface CatalogButtonProps {
  label: string;
  className?: string;
  locale?: Locale;
}

const COPY: Record<
  Locale,
  {
    modalTitle: string;
    modalSubtitle: string;
    emailLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    submitLabel: string;
    thankYou: string;
    readyMsg: string;
    downloadNow: string;
    close: string;
    errorPrefix: string;
    contactLink: string;
    errorSuffix: string;
  }
> = {
  en: {
    modalTitle: "Download Product Catalog (PDF)",
    modalSubtitle: "Enter your work email to unlock instant download of the 2026 CarryOn & Test Chips brochure.",
    emailLabel: "Work Email *",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    companyLabel: "Company / Organization",
    companyPlaceholder: "Distributor, clinic, or farm name",
    submitLabel: "Unlock Instant PDF Download",
    thankYou: "Your catalog is ready!",
    readyMsg: "Download the 2026 product brochure below. Our team will also follow up if you need distributor pricing.",
    downloadNow: "Download Product Catalog (PDF)",
    close: "Close",
    errorPrefix: "Submission failed — please use our ",
    contactLink: "contact form",
    errorSuffix: ".",
  },
  zh: {
    modalTitle: "下载产品目录手册（PDF）",
    modalSubtitle: "填写邮箱即可立即下载 2026 版 CarryOn 便携 PCR 及检测芯片完整目录。",
    emailLabel: "工作邮箱 *",
    nameLabel: "姓名",
    namePlaceholder: "您的姓名",
    companyLabel: "公司 / 机构",
    companyPlaceholder: "公司、诊所或渠道商名称",
    submitLabel: "提交并立即下载 PDF",
    thankYou: "产品目录已就绪！",
    readyMsg: "请点击下方按钮直接下载 2026 产品目录；如需经销报价或样机政策，我们也可安排跟进。",
    downloadNow: "立即下载产品目录 (PDF)",
    close: "关闭",
    errorPrefix: "提交失败，请前往",
    contactLink: "联系表单",
    errorSuffix: "提交需求。",
  },
  ja: {
    modalTitle: "製品カタログをダウンロード（PDF）",
    modalSubtitle: "メールアドレスをご入力いただくと、2026年版 CarryOn 製品カタログをすぐにダウンロードできます。",
    emailLabel: "メールアドレス *",
    nameLabel: "お名前",
    namePlaceholder: "お名前",
    companyLabel: "貴社名・施設名",
    companyPlaceholder: "代理店・動物病院名など",
    submitLabel: "PDFダウンロードを開く",
    thankYou: "カタログの準備ができました",
    readyMsg: "下のボタンから2026年版製品カタログを直接ダウンロードいただけます。",
    downloadNow: "製品カタログをダウンロード (PDF)",
    close: "閉じる",
    errorPrefix: "送信に失敗しました。",
    contactLink: "お問い合わせフォーム",
    errorSuffix: "よりご連絡ください。",
  },
  vi: {
    modalTitle: "Tải Catalogue Sản Phẩm (PDF)",
    modalSubtitle: "Nhập email công việc để tải ngay catalogue CarryOn & các chip xét nghiệm phiên bản 2026.",
    emailLabel: "Email công việc *",
    nameLabel: "Họ và tên",
    namePlaceholder: "Tên của bạn",
    companyLabel: "Công ty / Phòng khám / Trang trại",
    companyPlaceholder: "Tên đơn vị",
    submitLabel: "Mở link tải PDF ngay",
    thankYou: "Catalogue đã sẵn sàng!",
    readyMsg: "Nhấn nút bên dưới để tải trực tiếp file PDF. Đội ngũ của chúng tôi cũng sẵn sàng gửi báo giá phân phối.",
    downloadNow: "Tải Catalogue Sản Phẩm (PDF)",
    close: "Đóng",
    errorPrefix: "Gửi không thành công — vui lòng gửi yêu cầu qua ",
    contactLink: "biểu mẫu liên hệ",
    errorSuffix: ".",
  },
  pt: {
    modalTitle: "Baixar Catálogo de Produtos (PDF)",
    modalSubtitle: "Informe seu e-mail profissional para liberar o download imediato do catálogo CarryOn 2026.",
    emailLabel: "E-mail profissional *",
    nameLabel: "Nome",
    namePlaceholder: "Seu nome",
    companyLabel: "Empresa / Clínica",
    companyPlaceholder: "Nome da distribuidora ou clínica",
    submitLabel: "Liberar Download do PDF",
    thankYou: "Seu catálogo está pronto!",
    readyMsg: "Baixe o folheto 2026 abaixo. Nossa equipe também pode enviar condições para distribuidores.",
    downloadNow: "Baixar Catálogo (PDF)",
    close: "Fechar",
    errorPrefix: "Falha no envio — utilize nosso ",
    contactLink: "formulário de contato",
    errorSuffix: ".",
  },
};

function detectLocale(pathname: string | null, explicit?: Locale): Locale {
  if (explicit) return explicit;
  const seg = (pathname || "").split("/")[1] || "";
  return isValidLocale(seg) ? seg : defaultLocale;
}

export default function CatalogButton({ label, className, locale }: CatalogButtonProps) {
  const pathname = usePathname();
  const activeLocale = detectLocale(pathname, locale);
  const t = COPY[activeLocale];

  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(false);

    const formData = new FormData(e.currentTarget);
    const utm = getUtmParams();

    const data = {
      email: formData.get("email") as string,
      name: formData.get("name") as string,
      company: formData.get("company") as string,
      action: "catalog_download",
      ...(utm || {}),
    };

    try {
      const res = await fetch("https://form-handler.autopartsalive-images.workers.dev/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenant: "yinrui",
          ...data,
          product: "Product catalog request",
          message: `Catalog request from ${typeof window !== "undefined" ? window.location.href : "site"}`,
          source_page: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      const result = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !result.success) throw new Error(`HTTP ${res.status}`);
      trackEvent("generate_lead", {
        method: "catalog_request",
        source_page: window.location.pathname,
        full_url: window.location.href,
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Catalog request failed:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm focus:border-[var(--color-accent)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)] text-[var(--color-text)]";

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setError(false);
          setOpen(true);
        }}
        className={className}
      >
        {label}
      </button>

      {/* Modal Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl text-left">
            {/* Close button */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 p-1 rounded hover:bg-[var(--color-bg)] transition-colors"
              aria-label={t.close}
            >
              <svg className="h-5 w-5 text-[var(--color-text-light)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {submitted ? (
              <div className="text-center py-6">
                <div className="text-4xl mb-3 text-[var(--color-green)]">&#10003;</div>
                <p className="text-lg font-semibold text-[var(--color-primary)]">
                  {t.thankYou}
                </p>
                <p className="mt-2 text-sm text-[var(--color-text-light)]">
                  {t.readyMsg}
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={CATALOG_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    onClick={() =>
                      trackEvent("file_download", {
                        file_name: "inarray-product-brochure-2026.pdf",
                        source_page: typeof window !== "undefined" ? window.location.pathname : "",
                      })
                    }
                    className="inline-flex w-full items-center justify-center rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--color-accent-light)] transition-colors"
                  >
                    {t.downloadNow}
                  </a>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-lg border border-[var(--color-border)] px-6 py-2 text-sm font-medium text-[var(--color-primary)] hover:bg-[var(--color-bg)] transition-colors"
                  >
                    {t.close}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-[var(--color-primary)] mb-1">
                  {t.modalTitle}
                </h3>
                <p className="text-sm text-[var(--color-text-light)] mb-6">
                  {t.modalSubtitle}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="hidden" name="tenant" value="yinrui" />
                  <div>
                    <label className="block text-sm font-medium text-[var(--color-primary)] mb-1">
                      {t.emailLabel}
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--color-primary)] mb-1">
                      {t.nameLabel}
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder={t.namePlaceholder}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--color-primary)] mb-1">
                      {t.companyLabel}
                    </label>
                    <input
                      type="text"
                      name="company"
                      placeholder={t.companyPlaceholder}
                      className={inputClass}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-[var(--color-accent)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--color-accent-light)] transition-colors disabled:opacity-50"
                  >
                    {loading ? "..." : t.submitLabel}
                  </button>
                  {error && (
                    <p className="text-sm text-red-600">
                      {t.errorPrefix}
                      <Link
                        href={`/${activeLocale}/contact/?product=Product+Catalog`}
                        className="underline font-medium"
                        onClick={() => setOpen(false)}
                      >
                        {t.contactLink}
                      </Link>
                      {t.errorSuffix}
                    </p>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
