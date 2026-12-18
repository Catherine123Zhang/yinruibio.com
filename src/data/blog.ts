import type { Locale } from "@/lib/i18n";

export interface BlogTranslation {
  title: string;
  seoTitle?: string;
  excerpt: string;
  category: string;
  readTime: string;
  content: string;
  faqs: { q: string; a: string }[];
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Shorter <title> for search results (layout appends "| Yinrui Bio"). Falls back to title. */
  seoTitle?: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  coverImage: string;
  content: string;
  faqs: { q: string; a: string }[];
  /** Product slugs this article supports; product pages link back to it. */
  relatedProducts?: string[];
  /** Hand-written localized versions. Locales without one fall back to the English fields. */
  translations?: Partial<Record<Locale, BlogTranslation>>;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "classical-swine-fever-csf-pigs-symptoms-differential-pcr-testing",
    title: "Classical Swine Fever (CSF) in Pigs: Symptoms, How It Differs from ASF, and On-Farm PCR Testing",
    seoTitle: "Classical Swine Fever (CSF): Symptoms, vs ASF & PCR",
    excerpt: "How to recognise classical swine fever (CSF / hog cholera) in pigs, why it cannot be separated from African swine fever (ASF) or PRRS by clinical signs alone, and how to choose samples and RT-PCR testing on the farm. Based on WOAH Terrestrial Manual Chapter 3.9.2 and Yinrui Bio published specifications.",
    date: "2026-12-18",
    readTime: "8 min read",
    category: "Disease Guide",
    coverImage: "/images/products/carryon-device.png",
    relatedProducts: ["classical-swine-fever-csfv", "african-swine-fever", "prrsv-test"],
    content: `Last updated: 18 December 2026 · Clinical and diagnostic facts in this guide come from the WOAH (World Organisation for Animal Health) Classical Swine Fever disease page and Chapter 3.9.2 of the WOAH Terrestrial Manual. Product parameters come from Yinrui Bio's published specifications. This guide is for diagnostic reference only — always notify veterinary authorities and work with a licensed veterinarian when swine fever is suspected.

## Quick Answer

**Classical swine fever (CSF, also called hog cholera) is caused by an RNA pestivirus (CSFV) and is clinically indistinguishable from African swine fever (ASF).** Both cause high fever, huddling, purple skin discoloration on the ears and abdomen, hemorrhages, and sudden mortality in pigs. Because CSF is vaccine-preventable while ASF requires strict stamping-out and movement standstills, **confirmation requires a laboratory or point-of-care RT-PCR test** on EDTA whole blood, tonsil, or lymph node samples. Classical swine fever does not infect humans.

### Key takeaways

- **Virus:** Classical swine fever virus (CSFV), an RNA virus in the genus *Pestivirus* (distinct from ASFV, a large DNA virus) (WOAH).
- **Avoid heparin tubes:** WOAH Terrestrial Manual Chapter 3.9.2 specifically notes that heparin can inhibit PCR reactions; use **EDTA whole blood** or serum/tissue samples for RT-PCR.
- **Test CSF and ASF together:** Running CSFV and ASFV chips side by side on the same sample rules out or confirms the two most look-alike hemorrhagic swine diseases within one hour.
- **Official confirmation:** For primary outbreaks or trade-sensitive decisions, WOAH recommends confirming positive screening results through the national reference laboratory.

---

## Symptoms of Classical Swine Fever by Clinical Form

WOAH classifies CSF into acute, chronic, and congenital forms depending on strain virulence, pig age, and herd immunity:

| Clinical Form | Typical Signs (WOAH) | Field Impact |
|---|---|---|
| **Acute CSF** (high-virulence strains) | High fever (40–42 °C), huddling, loss of appetite, conjunctivitis, constipation followed by diarrhea, unsteady gait/weaving, purple ears/belly/legs after several days | High mortality in naïve herds; looks identical to acute ASF |
| **Subacute / Chronic CSF** | Intermittent fever, stunted growth, chronic diarrhea, skin lesions, temporary apparent recovery followed by relapse | Pigs shed virus for weeks before dying; difficult to spot without PCR |
| **Congenital / Low-virulence CSF** | Sow reproductive failure (abortions, stillbirths, mummified piglets), congenital tremor ("shaker pigs"), persistently infected piglets | Persistently infected piglets look normal at birth but shed CSFV continuously |

Post-mortem lesions in acute CSF frequently include petechial hemorrhages on the kidneys ("turkey egg kidney"), swollen hemorrhagic lymph nodes, splenic infarcts, and button ulcers in the large intestine (especially in subacute/chronic cases). However, **none of these lesions is unique to CSF** — ASF and severe bacterial septicemia produce overlapping lesions.

---

## Classical Swine Fever (CSF) vs African Swine Fever (ASF) vs PRRS

Because farm biosecurity and veterinary control actions diverge sharply between CSF, ASF, and PRRS, visual inspection alone is risky:

| Feature | Classical Swine Fever (CSF) | African Swine Fever (ASF) | PRRS (Blue Ear) |
|---|---|---|---|
| **Pathogen** | CSFV (RNA *Pestivirus*) | ASFV (DNA *Asfarviridae*) | PRRSV (RNA *Arteriviridae*) |
| **Core clinical signs** | Fever, huddling, conjunctivitis, constipation → diarrhea, ataxia, purple ears/belly | High fever, cyanotic skin, bloody diarrhea, sudden deaths across all ages | Sow late abortions + piglet respiratory distress ("thumping"), transient blue ears |
| **Typical lesions** | Kidney petechiae, splenic infarcts, button ulcers (chronic) | Severely enlarged dark spleen, widespread organ hemorrhage | Interstitial pneumonia, enlarged lymph nodes |
| **Vaccination** | Effective modified live & marker vaccines widely used | Restricted; check national veterinary rules | Modified live & killed vaccines available |
| **Infects humans?** | No (WOAH) | No (WOAH) | No evidence (WOAH) |
| **Diagnostic confirmation** | **RT-PCR** (RNA), virus isolation, antigen/antibody ELISA | **Real-time PCR** (DNA), virus isolation | **RT-PCR** (RNA), herd ELISA |

See our dedicated guides on [African swine fever symptoms and PCR testing](/en/blog/african-swine-fever-symptoms-lesions-pcr-testing/) and [PRRS blue ear differential diagnosis](/en/blog/prrs-blue-ear-disease-pigs-symptoms-differential-pcr-testing/) for side-by-side comparison.

---

## Diagnostic Methods and Sample Selection (WOAH Ch. 3.9.2)

According to Chapter 3.9.2 of the WOAH Terrestrial Manual:

| Method | Detects | Best Use & Practical Limitations |
|---|---|---|
| **Real-time RT-PCR** | CSFV viral RNA | Highest sensitivity for early/acute infection before antibodies appear; detects viral RNA in EDTA blood, serum, tonsil, spleen, or lymph node |
| **Antigen ELISA / FAT** | Viral antigen | Useful for herd screening, lower analytical sensitivity than RT-PCR in low-viral-load or early samples |
| **Antibody ELISA / VNT** | Anti-CSFV antibodies | Antibodies appear 2–3 weeks post-infection — too late for outbreak triage; maternal and vaccine antibodies confound single samples |
| **Virus isolation** | Live CSFV | Reference lab method only; requires cell culture facilities and takes days |

### Practical sampling checklist for swine farms

1. **Choose febrile pigs early in the course of disease:** Collect **EDTA-anticoagulated whole blood** (avoid heparin, which inhibits PCR enzymes) or serum from 3–5 pigs currently running a fever.
2. **Post-mortem samples:** Tonsil is the primary target tissue for CSFV, followed by mandibular/retropharyngeal lymph nodes, spleen, and kidney.
3. **Avoid cross-contamination:** Use sterile single-use collection tubes and separate gloves per pen. See our [veterinary sample collection & handling guide](/en/blog/veterinary-sample-collection-handling-guide/).

---

## On-Farm Real-Time PCR Testing for CSF

When a farm or veterinary station faces febrile pigs with purple ears, waiting 24–72 hours for a regional laboratory delays quarantine decisions.

| Specification | Yinrui Bio CSFV Test Chip on CarryOn |
|---|---|
| **Target pathogen** | Classical Swine Fever Virus (CSFV) |
| **Technology** | Closed-system microfluidic real-time fluorescence RT-PCR (automated extraction + amplification) |
| **Supported samples** | Whole blood (EDTA), serum, tissue |
| **Sample-to-result time** | **40–60 minutes** (incl. automated extraction; ~40 min PCR amplification) |
| **Chip storage** | Room temperature (15–30 °C) — no cold chain required |
| **Portable analyzer** | [CarryOn P1000Q](/en/products/carryon-device/): 2.0 kg, ~3.5 h battery, 5-color fluorescence |
| **Parallel multi-disease run** | [CarryOn P4000Q](/en/products/carryon-p4000q/): 4 independent modules to run CSFV, ASFV, PRRSV, and PCV2 simultaneously |

**Differential screening workflow:** Load the same EDTA blood sample onto the [CSFV test chip](/en/products/test-chips/classical-swine-fever-csfv/), the [ASFV test chip](/en/products/test-chips/african-swine-fever/), and the [PRRSV test chip](/en/products/test-chips/prrsv-test/). All 13 swine disease panels run on the same portable analyzer — view the full menu on our [swine PCR test kits page](/en/swine-pcr-test-kits/).

**Important boundary on vaccination & confirmation:** Standard CSFV RT-PCR assays detect viral RNA and do not automatically differentiate field virus from live-attenuated vaccine strains unless a validated DIVA/marker assay protocol is specified. In recently vaccinated herds or suspected primary outbreaks, always confirm positive results with the designated veterinary authority laboratory.

Veterinary distributors, swine integrators, and clinics can [request a technical dossier or evaluation set](/en/contact/?product=CSFV+Test+Chip) (1 analyzer + starter chips).

---

## Biosecurity & Control Principles (WOAH)

- **Strict movement control:** Stop pig, vehicle, and equipment movement immediately upon suspicion of hemorrhagic swine fever until PCR clarifies the pathogen.
- **Swill feeding prohibition:** Heat-inactivate or eliminate untreated pork scraps — CSFV survives months in chilled or frozen pork products.
- **Vaccination discipline:** In endemic regions where CSF vaccination is practiced, follow veterinarian-guided maternal-antibody timing so piglets are not vaccinated too early or left unprotected.

---

## Sources

- WOAH, Classical Swine Fever disease information page (clinical forms, transmission, human health, prevention).
- WOAH Terrestrial Manual, Chapter 3.9.2 Classical Swine Fever (sampling, EDTA vs heparin PCR inhibition, RT-PCR and confirmatory testing).
- Yinrui Bio published technical specifications for CarryOn P1000Q, CarryOn P4000Q, and the CSFV / ASFV / PRRSV microfluidic test chips.`,
    faqs: [
      {
        q: "Can you tell classical swine fever (CSF) apart from African swine fever (ASF) without a lab test?",
        a: "No. According to WOAH, acute CSF and ASF produce virtually identical clinical signs and post-mortem lesions (high fever, purple ears and abdomen, hemorrhages, high mortality). Confirmation requires PCR testing — RT-PCR for CSFV RNA and real-time PCR for ASFV DNA.",
      },
      {
        q: "Which sample is best for classical swine fever PCR testing?",
        a: "For live febrile pigs, EDTA whole blood or serum is preferred; avoid heparinized tubes because heparin can inhibit PCR amplification (WOAH Terrestrial Manual Ch. 3.9.2). For necropsied pigs, tonsil, lymph nodes, and spleen are priority tissues.",
      },
      {
        q: "Does classical swine fever infect humans?",
        a: "No. Classical swine fever virus only infects domestic and wild pigs and poses no zoonotic threat to humans.",
      },
      {
        q: "Can CarryOn test for CSF, ASF, and PRRS from the same blood sample on the farm?",
        a: "Yes. The CarryOn P1000Q runs single-use microfluidic chips for CSFV, ASFV, and PRRSV in 40–60 minutes (extraction included), and the four-module CarryOn P4000Q can run up to four different swine chips simultaneously. Positive screening results for notifiable diseases must still be confirmed by the official reference laboratory.",
      },
      {
        q: "Can a standard CSFV PCR chip distinguish vaccine virus from field virus (DIVA)?",
        a: "Standard CSFV PCR detects CSFV RNA and Yinrui Bio does not claim DIVA differentiation on the standard CSFV chip without specific written validation documentation. Interpret positive results in recently vaccinated pigs together with your veterinarian and reference laboratory.",
      },
    ],
    translations: {
      vi: {
        title: "Bệnh dịch tả lợn cổ điển (CSF): Triệu chứng, phân biệt với dịch tả lợn châu Phi và xét nghiệm PCR tại trại",
        seoTitle: "Bệnh dịch tả lợn cổ điển (CSF): Triệu chứng & PCR",
        excerpt: "Cách nhận biết bệnh dịch tả lợn cổ điển (dịch tả heo cổ điển, CSF), bảng phân biệt với dịch tả lợn châu Phi (ASF) và bệnh tai xanh (PRRS), cách lấy mẫu máu EDTA chuẩn WOAH và quy trình xét nghiệm real-time PCR tại trại trong 40–60 phút.",
        category: "Hướng dẫn bệnh thú y",
        readTime: "8 phút đọc",
        content: `Cập nhật lần cuối: 18/12/2026 · Thông tin lâm sàng và chẩn đoán trong bài lấy từ trang thông tin bệnh Dịch tả lợn cổ điển (CSF) và Chương 3.9.2 Sổ tay chẩn đoán động vật trên cạn của WOAH (Tổ chức Thú y Thế giới). Thông số thiết bị lấy từ tài liệu kỹ thuật đã công bố của Yinrui Bio. Bài viết nhằm hỗ trợ nhận biết và xét nghiệm — khi nghi ngờ dịch tả ở lợn/heo, hãy báo ngay cơ quan thú y và làm việc với bác sĩ thú y.

## Trả lời nhanh

**Bệnh dịch tả lợn cổ điển (dịch tả heo cổ điển, tên tiếng Anh: Classical Swine Fever — CSF) do virus ARN thuộc chi Pestivirus gây ra và không thể phân biệt bằng mắt thường với dịch tả lợn châu Phi (ASF).** Cả hai bệnh đều khiến lợn (heo) sốt cao 40–42 °C, nằm chồng đống, bỏ ăn, xuất huyết và tím tai, tím bụng, tỷ lệ chết cao. Điểm khác biệt sống còn là **dịch tả lợn cổ điển có vắc-xin phòng bệnh hiệu quả**, còn dịch tả lợn châu Phi đòi hỏi khoanh vùng và xử lý ổ dịch nghiêm ngặt. Muốn khẳng định đúng bệnh phải **xét nghiệm RT-PCR** trên mẫu máu toàn phần chống đông EDTA, hạch hạnh nhân (amidan) hoặc hạch lâm ba. Bệnh dịch tả lợn cổ điển **không lây sang người**.

### Điểm chính cần nhớ cho chủ trại & bác sĩ thú y

- **Tác nhân:** Virus dịch tả lợn cổ điển (CSFV — virus ARN), khác hoàn toàn virus dịch tả lợn châu Phi (ASFV — virus ADN) (WOAH).
- **Không dùng ống chống đông Heparin:** Chương 3.9.2 Sổ tay WOAH lưu ý Heparin có thể ức chế phản ứng PCR; hãy lấy **máu toàn phần ống EDTA** hoặc huyết thanh/mô để xét nghiệm RT-PCR.
- **Chạy song song CSF và ASF:** Trên cùng một mẫu máu lợn/heo sốt, chạy đồng thời chip CSFV và ASFV giúp loại trừ nhanh hai bệnh xuất huyết giống nhau nhất trong vòng dưới 60 phút.
- **Khẳng định chính thức:** Với ổ dịch mới hoặc quyết định kiểm dịch, kết quả sàng lọc dương tính cần được phòng thí nghiệm tham chiếu của cơ quan thú y xác nhận theo quy định.

---

## Triệu chứng bệnh dịch tả lợn cổ điển (dịch tả heo cổ điển) theo từng thể

Theo WOAH, biểu hiện bệnh phụ thuộc vào độc lực chủng virus, lứa tuổi lợn (heo) và tình trạng miễn dịch của đàn:

| Thể bệnh | Triệu chứng điển hình (WOAH) | Ý nghĩa tại trại |
|---|---|---|
| **Thể cấp tính** (chủng độc lực cao) | Sốt cao 40–42 °C, nằm tụm đống, bỏ ăn, viêm kết mạc mắt có ghèn, lúc đầu táo bón sau tiêu chảy, đi loạng choạng yếu chân sau; sau vài ngày da tai, bụng và mặt trong đùi tím bầm | Tỷ lệ chết rất cao ở đàn chưa tiêm phòng; lâm sàng giống hệt dịch tả lợn châu Phi cấp tính |
| **Thể bán cấp / Mạn tính** | Sốt lên xuống từng đợt, còi cọc chậm lớn, tiêu chảy kéo dài, có lúc tưởng hồi phục rồi tái phát và chết | Lợn/heo bài thải virus kéo dài nhiều tuần, dễ lây âm thầm nếu không xét nghiệm PCR |
| **Thể bẩm sinh / Độc lực thấp** | Lợn nái sảy thai, thai chết lưu, thai khô; lợn con sinh ra run rẩy bẩm sinh (hội chứng heo run) hoặc yếu chết sớm | Lợn con nhiễm bẩm sinh nhìn bề ngoài bình thường nhưng bài thải CSFV liên tục |

Về bệnh tích mổ khám, thể cấp tính thường gặp xuất huyết điểm lấm tấm ở thận ("thận đốm trứng gà tây"), hạch lâm ba sưng xuất huyết viền đỏ, nhồi máu rìa lách; thể mạn tính có thể thấy **nốt loét hình cúc áo** ở manh tràng và kết tràng. Tuy nhiên WOAH nhấn mạnh **không thể chỉ dựa vào bệnh tích để kết luận**, vì ASF và một số bệnh kế phát vi khuẩn có biểu hiện trùng lặp.

---

## Phân biệt dịch tả lợn cổ điển (CSF) với dịch tả lợn châu Phi (ASF) và bệnh tai xanh (PRRS)

Cả ba bệnh đều gây sốt cao, đỏ hoặc tím tai và thiệt hại nặng cho trại lợn (trại heo):

| Tiêu chí | Dịch tả lợn cổ điển (CSF) | Dịch tả lợn châu Phi (ASF) | Bệnh tai xanh (PRRS / heo tai xanh) |
|---|---|---|---|
| **Tác nhân** | Virus CSFV (ARN) | Virus ASFV (ADN) | Virus PRRSV (ARN) |
| **Triệu chứng nổi bật** | Sốt, nằm chồng đống, ghèn mắt, táo bón → tiêu chảy, đi loạng choạng, tím tai/bụng | Sốt rất cao, xuất huyết dưới da, tiêu chảy lẫn máu, chết đột ngột mọi lứa tuổi | Nái sảy thai cuối kỳ + lợn con thở giật bụng, tím tai thoáng qua |
| **Bệnh tích gợi ý** | Xuất huyết điểm thận, nhồi máu lách, loét hình cúc áo (mạn tính) | Lách sưng to đen bở, xuất huyết lan rộng nội tạng | Viêm phổi kẽ, hạch sưng |
| **Vắc-xin phòng bệnh** | Có vắc-xin hiệu quả, dùng phổ biến | Hạn chế, tuân theo hướng dẫn Cục Thú y | Có vắc-xin nhược độc & vô hoạt |
| **Lây sang người?** | Không (WOAH) | Không (WOAH) | Không có bằng chứng (WOAH) |
| **Xét nghiệm khẳng định** | **RT-PCR** tìm ARN virus CSFV | **Real-time PCR** tìm ADN virus ASFV | **RT-PCR** tìm ARN virus PRRSV |

Xem chi tiết hai bệnh dễ nhầm nhất tại: [hướng dẫn triệu chứng & xét nghiệm PCR dịch tả lợn châu Phi (ASF)](/vi/blog/african-swine-fever-symptoms-lesions-pcr-testing/) và [hướng dẫn nhận biết bệnh tai xanh ở lợn / heo tai xanh (PRRS)](/vi/blog/prrs-blue-ear-disease-pigs-symptoms-differential-pcr-testing/).

---

## Phương pháp chẩn đoán & cách lấy mẫu chuẩn WOAH (Chương 3.9.2)

| Phương pháp | Phát hiện gì | Ưu điểm và giới hạn thực tế |
|---|---|---|
| **Real-time RT-PCR** | ARN virus CSFV | Độ nhạy cao nhất, phát hiện sớm ngay từ những ngày đầu lợn sốt trước khi có kháng thể; chạy trên máu EDTA, huyết thanh, amidan, lách, hạch |
| **ELISA kháng nguyên / FAT** | Kháng nguyên virus | Hỗ trợ sàng lọc đàn, nhưng độ nhạy thấp hơn RT-PCR ở mẫu tải lượng virus thấp |
| **ELISA kháng thể** | Kháng thể kháng CSFV | Kháng thể chỉ xuất hiện sau 2–3 tuần, quá muộn khi cần xử lý ổ dịch; dễ nhiễu bởi kháng thể mẹ truyền và vắc-xin |
| **Phân lập virus** | Virus sống | Chỉ làm ở phòng thí nghiệm tham chiếu, tốn nhiều ngày |

### Lưu ý lấy mẫu tại trại lợn / trại heo

1. **Chọn đúng con:** Lấy **máu toàn phần ống chống đông EDTA** (tránh ống Heparin vì Heparin ức chế phản ứng PCR) từ 3–5 con lợn/heo đang sốt cao, bỏ ăn.
2. **Mẫu mổ khám:** Ưu tiên **hạch hạnh nhân (amidan)**, hạch dưới hàm, lách và thận từ lợn vừa chết.
3. **Tránh nhiễm chéo:** Thay găng tay và dùng ống lấy mẫu vô trùng riêng cho từng ô chuồng.

---

## Xét nghiệm Real-Time PCR dịch tả lợn cổ điển ngay tại trại

Thay vì chờ 24–72 giờ gửi mẫu lên phòng lab trung tâm, các trại lợn quy mô lớn và đại lý thuốc thú y có thể sàng lọc tại chỗ bằng [máy PCR cầm tay CarryOn P1000Q](/vi/products/carryon-device/):

| Hạng mục | Chip xét nghiệm CSFV Yinrui Bio trên máy CarryOn |
|---|---|
| **Mục tiêu phát hiện** | Virus dịch tả lợn cổ điển (CSFV) |
| **Công nghệ** | Chip vi lưu kín real-time RT-PCR (tự động tách chiết + khuếch đại) |
| **Loại mẫu** | Máu toàn phần (EDTA), huyết thanh, mô |
| **Thời gian từ mẫu đến kết quả** | **40–60 phút** (đã gồm tách chiết tự động; bước khuếch đại ~40 phút) |
| **Bảo quản chip** | Nhiệt độ phòng (15–30 °C) — không cần chuỗi lạnh |
| **Thiết bị chạy tại trại** | [Máy PCR cầm tay CarryOn P1000Q](/vi/products/carryon-device/): nặng 2,0 kg, pin ~3,5 giờ, 5 kênh huỳnh quang |
| **Chạy song song nhiều bệnh** | [CarryOn P4000Q](/vi/products/carryon-p4000q/): 4 mô-đun độc lập, chạy cùng lúc CSFV, ASFV, PRRSV và PCV2 |

**Lợi ích chẩn đoán phân biệt:** Từ cùng một ống máu EDTA, kỹ thuật viên có thể chạy [chip xét nghiệm CSFV](/vi/products/test-chips/classical-swine-fever-csfv/), [chip xét nghiệm ASF](/vi/products/test-chips/african-swine-fever/) và [chip xét nghiệm PRRSV](/vi/products/test-chips/prrsv-test/) để biết ngay ổ dịch là dịch tả cổ điển, dịch tả châu Phi hay tai xanh. Xem trọn bộ 13 chip bệnh lợn tại trang [bộ kit xét nghiệm PCR cho lợn](/vi/swine-pcr-test-kits/).

**Lưu ý khi đàn vừa tiêm vắc-xin:** Chip CSFV tiêu chuẩn phát hiện ARN virus CSFV và không tuyên bố phân biệt chủng vắc-xin với chủng thực địa (DIVA) nếu chưa có hồ sơ xác nhận riêng. Với đàn mới tiêm phòng hoặc ca nghi ổ dịch mới, luôn phối hợp bác sĩ thú y và phòng thí nghiệm của cơ quan thú y để khẳng định chính thức.

Đại lý thuốc thú y, công ty thức ăn chăn nuôi và trại lợn có thể [liên hệ nhận báo giá và bộ đánh giá thử nghiệm](/vi/contact/?product=CSFV+Test+Chip) (1 máy + chip khởi đầu).

---

## Phòng bệnh và an toàn sinh học theo khuyến nghị WOAH

- **Kiểm soát xuất nhập:** Dừng ngay việc di chuyển lợn/heo, xe cộ và dụng cụ khi có dấu hiệu sốt xuất huyết cho đến khi có kết quả PCR.
- **Không dùng thức ăn thừa chưa nấu chín kỹ:** Virus CSFV tồn tại rất lâu trong thịt lợn ướp lạnh hoặc đông lạnh.
- **Lịch tiêm phòng đúng thời điểm:** Tiêm vắc-xin dịch tả lợn cổ điển theo lịch của bác sĩ thú y để tránh kháng thể mẹ truyền trung hòa vắc-xin ở lợn con.

---

## Nguồn tham khảo

- WOAH — Trang thông tin bệnh Classical Swine Fever (triệu chứng các thể bệnh, đường lây, kiểm soát).
- WOAH Terrestrial Manual, Chương 3.9.2 Classical Swine Fever (chọn mẫu, chống đông EDTA so với Heparin, RT-PCR và xác nhận phòng thí nghiệm).
- Tài liệu thông số kỹ thuật đã công bố của Yinrui Bio cho CarryOn P1000Q, CarryOn P4000Q và các chip CSFV, ASFV, PRRSV.`,
        faqs: [
          {
            q: "Có phân biệt được bệnh dịch tả lợn cổ điển (CSF) và dịch tả lợn châu Phi (ASF) bằng mắt thường không?",
            a: "Không. Theo WOAH, thể cấp tính của dịch tả lợn cổ điển và dịch tả lợn châu Phi có triệu chứng và bệnh tích gần như giống hệt nhau (sốt cao, tím tai tím bụng, xuất huyết nội tạng, chết nhiều). Phải xét nghiệm RT-PCR (CSFV) và real-time PCR (ASFV) mới phân biệt chính xác.",
          },
          {
            q: "Xét nghiệm PCR dịch tả lợn cổ điển nên lấy mẫu gì?",
            a: "Với lợn/heo còn sống đang sốt, lấy máu toàn phần ống chống đông EDTA hoặc huyết thanh — tránh ống Heparin vì Heparin có thể ức chế phản ứng PCR (WOAH Chương 3.9.2). Với lợn mới chết, ưu tiên mẫu amidan, hạch lâm ba và lách.",
          },
          {
            q: "Bệnh dịch tả lợn cổ điển có lây sang người không?",
            a: "Không. Virus dịch tả lợn cổ điển chỉ gây bệnh trên lợn (heo) nhà và lợn rừng, không lây sang người.",
          },
          {
            q: "Máy PCR cầm tay CarryOn có xét nghiệm được cùng lúc dịch tả cổ điển, dịch tả châu Phi và tai xanh không?",
            a: "Có. Cùng một mẫu máu EDTA có thể chạy lần lượt chip CSFV, ASFV và PRRSV trên CarryOn P1000Q (40–60 phút/chip, gồm tách chiết tự động), hoặc chạy song song 4 chip cùng lúc trên CarryOn P4000Q. Kết quả dương tính với bệnh phải báo cáo vẫn cần phòng xét nghiệm thú y có thẩm quyền xác nhận.",
          },
          {
            q: "Chip PCR dịch tả lợn cổ điển có phân biệt được virus vắc-xin với virus thực địa (DIVA) không?",
            a: "Chip CSFV tiêu chuẩn phát hiện ARN virus CSFV và Yinrui Bio không tuyên bố khả năng phân biệt DIVA trên chip tiêu chuẩn khi chưa có hồ sơ xác nhận riêng. Nếu đàn lợn/heo vừa tiêm vắc-xin nhược độc, cần đối chiếu cùng bác sĩ thú y và phòng thí nghiệm tham chiếu.",
          },
        ],
      },
    },
  },
  {
    slug: "prrs-blue-ear-disease-pigs-symptoms-differential-pcr-testing",
    title: "PRRS \"Blue Ear\" Disease in Pigs: Symptoms, Differential Diagnosis and PCR Testing",
    seoTitle: "PRRS Blue Ear in Pigs: Symptoms, Diagnosis & PCR",
    excerpt: "How to recognise PRRS (blue ear disease) in sows, piglets and growers, how it differs from African and classical swine fever, and why a PCR test on the right pig, at the right time, is what confirms it. Based on WOAH guidance and Yinrui Bio product specifications.",
    date: "2026-11-12",
    readTime: "9 min read",
    category: "Disease Guide",
    coverImage: "/images/products/carryon-p4000q.png",
    relatedProducts: ["prrsv-test", "african-swine-fever", "classical-swine-fever-csfv"],
    content: `Last updated: 12 November 2026 · Clinical and diagnostic facts in this article come from the WOAH (World Organisation for Animal Health) PRRS disease page and Chapter 3.9.6 of the WOAH Terrestrial Manual, plus the WOAH pages for African and classical swine fever. Product data comes from Yinrui Bio's published specifications. This article is not treatment advice: work with your veterinarian.

## Quick Answer

**PRRS (porcine reproductive and respiratory syndrome, "blue ear disease") cannot be confirmed by the blue ears.** WOAH describes two pictures: reproductive failure in sows (late abortions, mummified and stillborn foetuses, weak piglets that die soon after birth) and respiratory disease in young pigs (laboured breathing, fever, loss of appetite, reddish skin and blue ears). Blue ears are only a transient sign, and the same signs overlap with African swine fever (ASF) and classical swine fever (CSF). Confirmation needs a laboratory test; for a sick pig, PCR (RT-PCR) that detects PRRS virus RNA in serum or tissue is the most direct one. PRRS does not infect people.

### Key takeaways

- **Cause:** PRRS virus (PRRSV), an RNA virus. Two species, PRRSV-1 and PRRSV-2, now circulate worldwide (WOAH).
- **Highly pathogenic strain:** since 2006 in China, causing 40–42°C fever in all age groups, sow abortions and high mortality in suckling piglets, weaners and growers (WOAH).
- **Sample the young pigs:** viraemia can last weeks in young pigs but only days in adults (WOAH Manual), so serum from feverish piglets or weaners is more likely to be PCR-positive than serum from a sow that aborted last week.
- **Antibodies come late:** detectable 7–14 days after infection, peaking at 30–50 days, and confused by maternal antibodies and vaccination (WOAH Manual).

---

## Symptoms of PRRS by Age Group

| Group | Typical signs (WOAH) |
|-------|----------------------|
| **Sows** | Infertility, late-term abortion, mummified foetuses, stillbirths, weak piglets that often die soon after birth; drop in milk yield |
| **Suckling piglets and weaners** | Laboured breathing ("thumping"), fever, loss of appetite, listlessness, reddish skin, transient blue ears; mortality can be high, often with secondary infections |
| **Growers and finishers** | Usually milder respiratory signs, often complicated by secondary bacterial infections |
| **Boars, unbred gilts** | Transient fever and loss of appetite; virus can be shed in semen |

Severity varies a lot. WOAH notes that strains differ greatly in virulence, and some herds become infected with almost no clinical signs. With the highly pathogenic strain, pigs of every age can run a high fever and die quickly, which makes PRRS look much more like swine fever.

---

## PRRS vs African Swine Fever vs Classical Swine Fever

All three can cause fever, red or purple skin, abortion and deaths. The table shows where they differ, but **none of these differences is enough to make a diagnosis on its own.**

| Feature | PRRS (blue ear) | African swine fever (ASF) | Classical swine fever (CSF) |
|---|---|---|---|
| Virus | PRRSV (RNA) | ASFV (DNA) | CSFV (RNA) |
| Main picture | Reproductive failure in sows + respiratory disease in young pigs | High fever, red or bluish skin, haemorrhages, sudden deaths across ages | Fever, huddling, conjunctivitis, constipation then diarrhoea, unsteady gait; purple ears and belly after several days |
| Mortality (WOAH) | High in young pigs; with the HP strain also in weaners and growers | Close to 100% in the acute form | From high to mild or unapparent, depending on strain |
| Low-virulence form | Infected herds with few signs | Subacute and chronic forms | Poor reproduction, piglets with congenital tremor |
| Vaccine | Modified live and killed vaccines available | Restricted, check national rules | Vaccines available |
| Infects people? | No evidence (WOAH) | No | No |

WOAH states that severe CSF looks very similar to ASF, and PRRS is on WOAH's differential list for ASF. Because the control measures are completely different, from vaccination and secondary-infection control for PRRS to movement standstill and culling for ASF, the cause has to be confirmed by testing. If ASF is possible, stop pig movements and inform the veterinary authority immediately, without waiting for any test result. Our [ASF symptoms and PCR guide](/en/blog/african-swine-fever-symptoms-lesions-pcr-testing/) and [classical swine fever (CSF) differential guide](/en/blog/classical-swine-fever-csf-pigs-symptoms-differential-pcr-testing/) cover both swine fevers in detail.

---

## How PRRS Is Diagnosed

According to the WOAH Terrestrial Manual:

| Method | What it detects | Notes from WOAH |
|--------|-----------------|-----------------|
| **RT-PCR / real-time RT-PCR** | Viral RNA | One of the most commonly used tests; high sensitivity and specificity, shows current infection; works on serum, tissues, oral fluids and semen |
| **Virus isolation** | Live virus | Technically demanding, needs porcine alveolar macrophages |
| **ELISA, IPMA, IFA** | Antibodies | Good on a herd basis; single samples are confused by maternal antibodies and vaccination; paired samples show seroconversion |

Two WOAH cautions matter in the field. First, finding the virus must be linked with clinical signs before calling PRRS the cause, because many pigs carry PRRSV without disease. Second, the virus is genetically very diverse and no single RT-PCR detects every strain, so a negative PCR in a pig with typical signs should be followed up with your laboratory. Our [PCR vs ELISA comparison](/en/blog/pcr-vs-elisa-veterinary-diagnostics-comparison/) explains when each test makes sense.

### Which pig and which sample

- **Best:** serum or whole blood from piglets or weaners that have a fever right now, plus lung, tonsil or lymph node from freshly dead pigs.
- **Less useful:** blood from a sow days after she aborted. Viraemia in adults lasts only days.
- **Herd monitoring:** WOAH also accepts pen oral fluids and processing fluids (from castration and tail docking) for RT-PCR.

See our [veterinary sample collection guide](/en/blog/veterinary-sample-collection-handling-guide/) for labelling and transport.

---

## On-Farm PCR for PRRS

| Item | Yinrui Bio PRRSV test chip on CarryOn |
|------|----------------------------------------|
| Target | Porcine reproductive and respiratory syndrome virus (PRRSV) |
| Method | Real-time fluorescence PCR in a sealed, single-use microfluidic chip |
| Sample | Whole blood, serum |
| Time to result | Under 60 minutes, extraction included |
| Chip storage | Room temperature (15–30°C), no cold chain |
| Analyzer | [CarryOn P1000Q](/en/products/carryon-device/): 2.0 kg, ~3.5 h battery, 5-colour fluorescence |
| Parallel testing | [CarryOn P4000Q](/en/products/carryon-p4000q/): four modules, four different chips at the same time |

**Why it helps with the differential:** the same blood sample can run on the [PRRSV chip](/en/products/test-chips/prrsv-test/), the [ASFV chip](/en/products/test-chips/african-swine-fever/) and the [CSFV chip](/en/products/test-chips/classical-swine-fever-csfv/). On a P4000Q the three run side by side, so the farm vet has all three answers within the hour instead of waiting for samples to reach a laboratory. All 13 swine chips are listed on the [swine PCR test kits page](/en/swine-pcr-test-kits/).

**Interpreting results:** many herds are vaccinated with modified live PRRS vaccines. Our product page does not claim that the PRRSV chip separates vaccine virus from field virus, and it does not list which PRRSV strains it covers, so interpret a positive in a recently vaccinated herd, and a negative in a pig with typical signs, with your veterinarian and reference laboratory. Official confirmation is made by the laboratory designated by your veterinary authority.

Distributors and integrators can [contact us](/en/contact/) for the technical dossier and an evaluation set (1 device + 50 chips).

---

## Control: What WOAH Recommends

There is no drug that kills PRRS virus. Control is about keeping it out and stabilising the herd: check the health status of replacement gilts and boars, isolate incoming pigs and retest them on arrival and again 45–60 days later before they join the herd, and use the modified live or killed vaccines that WOAH describes as effective, following your veterinarian's programme. Secondary infections are treated case by case by a veterinarian.

---

## Sources

- WOAH, Porcine reproductive and respiratory syndrome disease page (signs by age group, transmission, human health, control, vaccines).
- WOAH Terrestrial Manual, Chapter 3.9.6 PRRS (HP-PRRSV 2006, viraemia duration, samples, RT-PCR strengths and limits, antibody timing).
- WOAH disease pages for African swine fever and classical swine fever.
- Yinrui Bio published specifications for the CarryOn P1000Q, CarryOn P4000Q and the PRRSV, ASFV and CSFV test chips.`,
    faqs: [
      {
        q: "Does PRRS (blue ear disease) infect humans?",
        a: "No. WOAH states there is no evidence of human infection with PRRS virus. It is a disease of pigs.",
      },
      {
        q: "Are blue ears enough to diagnose PRRS?",
        a: "No. WOAH describes blue ears as a transient sign, and purple or red skin also appears in African and classical swine fever. Confirmation needs a laboratory test such as RT-PCR, linked with the clinical signs in the herd.",
      },
      {
        q: "Which pigs should be sampled for a PRRS PCR test?",
        a: "Pigs with a fever now, ideally piglets or weaners, because WOAH notes viraemia lasts weeks in young pigs but only days in adults. Serum or whole blood is the usual sample; lung, tonsil and lymph nodes from freshly dead pigs also work in the laboratory.",
      },
      {
        q: "Can a vaccinated pig test PRRS-positive by PCR?",
        a: "It can. Modified live vaccines contain live attenuated PRRS virus. Our PRRSV chip is not claimed to separate vaccine and field virus, so results in recently vaccinated herds should be interpreted with your veterinarian and reference laboratory.",
      },
      {
        q: "How long does an on-farm PRRS PCR test take?",
        a: "On the CarryOn analyzer, the PRRSV test chip gives a result in under 60 minutes, with extraction and real-time PCR automated inside the sealed chip. Chips are stored at room temperature (15–30°C).",
      },
    ],
    translations: {
      vi: {
        title: "Bệnh tai xanh ở lợn (PRRS): triệu chứng, cách phân biệt với dịch tả và xét nghiệm PCR",
        seoTitle: "Bệnh tai xanh ở lợn: triệu chứng, phân biệt, PCR",
        excerpt: "Cách nhận biết bệnh tai xanh (PRRS) ở lợn nái, lợn con và lợn thịt, phân biệt với dịch tả lợn châu Phi và dịch tả lợn cổ điển, và vì sao phải xét nghiệm PCR đúng con, đúng lúc mới khẳng định được bệnh. Theo tài liệu của WOAH và thông số sản phẩm của Yinrui Bio.",
        category: "Hướng dẫn về bệnh",
        readTime: "9 phút đọc",
        content: `Cập nhật lần cuối: 12/11/2026 · Thông tin lâm sàng và chẩn đoán trong bài lấy từ trang thông tin bệnh PRRS của WOAH (Tổ chức Thú y Thế giới), Chương 3.9.6 Sổ tay chẩn đoán động vật trên cạn của WOAH và trang thông tin bệnh dịch tả lợn châu Phi, dịch tả lợn cổ điển của WOAH. Thông số sản phẩm lấy từ thông số kỹ thuật đã công bố của Yinrui Bio. Bài viết không phải hướng dẫn điều trị: hãy trao đổi với bác sĩ thú y của trại.

## Trả lời nhanh

**Không thể khẳng định bệnh tai xanh chỉ vì thấy lợn tím tai.** Bệnh tai xanh, tên đầy đủ là hội chứng rối loạn sinh sản và hô hấp ở lợn (PRRS), theo WOAH có hai biểu hiện chính: rối loạn sinh sản ở lợn nái (sảy thai giai đoạn cuối, thai khô, thai chết lưu, lợn con sinh ra yếu và chết sớm) và bệnh hô hấp ở lợn con (thở khó, sốt, bỏ ăn, da ửng đỏ, tai tím xanh). Tai xanh chỉ là dấu hiệu thoáng qua, và nhiều triệu chứng trùng với dịch tả lợn châu Phi (ASF) và dịch tả lợn cổ điển (CSF). Muốn khẳng định phải xét nghiệm; với lợn đang ốm, PCR (RT-PCR) phát hiện ARN virus tai xanh trong huyết thanh hoặc mô là xét nghiệm trực tiếp nhất. Bệnh tai xanh không lây sang người.

### Những điểm chính

- **Nguyên nhân:** virus PRRS (PRRSV), một virus ARN. Hai loài PRRSV-1 và PRRSV-2 hiện lưu hành khắp thế giới (WOAH).
- **Chủng độc lực cao:** xuất hiện ở Trung Quốc năm 2006, gây sốt 40–42°C ở mọi lứa tuổi, sảy thai ở nái và tỷ lệ chết cao ở lợn con theo mẹ, lợn cai sữa và lợn choai (WOAH).
- **Lấy mẫu lợn con, không chỉ lợn nái:** virus trong máu có thể kéo dài vài tuần ở lợn con nhưng chỉ vài ngày ở lợn trưởng thành (Sổ tay WOAH). Huyết thanh của lợn con, lợn cai sữa đang sốt dễ cho PCR dương tính hơn huyết thanh của con nái đã sảy thai từ tuần trước.
- **Kháng thể xuất hiện muộn:** phát hiện được sau 7–14 ngày nhiễm, đạt đỉnh sau 30–50 ngày, và dễ bị nhiễu bởi kháng thể mẹ truyền và vắc xin (Sổ tay WOAH).

---

## Triệu chứng bệnh tai xanh theo từng lứa tuổi

| Đối tượng | Biểu hiện điển hình (WOAH) |
|-----------|----------------------------|
| **Lợn nái** | Phối không đậu, sảy thai giai đoạn cuối, thai khô, thai chết lưu, lợn con sinh ra yếu và thường chết sớm; giảm sữa hoặc mất sữa |
| **Lợn con theo mẹ, lợn cai sữa** | Thở khó, thở bụng, sốt, bỏ ăn, lờ đờ, da ửng đỏ, tai tím xanh thoáng qua; tỷ lệ chết có thể cao, thường kèm nhiễm khuẩn kế phát |
| **Lợn choai, lợn thịt** | Thường chỉ có triệu chứng hô hấp nhẹ, hay bị bội nhiễm vi khuẩn |
| **Lợn đực giống, hậu bị chưa phối** | Sốt thoáng qua, bỏ ăn; virus có thể thải qua tinh dịch |

Mức độ bệnh rất khác nhau. WOAH lưu ý các chủng virus khác nhau nhiều về độc lực, có đàn nhiễm virus mà gần như không biểu hiện gì. Với chủng độc lực cao, lợn ở mọi lứa tuổi có thể sốt cao và chết nhanh, lúc đó bệnh tai xanh trông rất giống dịch tả.

Lợn ở miền Nam thường gọi là heo; bệnh tai xanh ở heo và bệnh tai xanh ở lợn là một bệnh.

---

## Phân biệt bệnh tai xanh với dịch tả lợn châu Phi và dịch tả lợn cổ điển

Cả ba bệnh đều có thể gây sốt, da đỏ hoặc tím, sảy thai và chết. Bảng dưới đây cho thấy điểm khác nhau, nhưng **không điểm nào đủ để kết luận bệnh nếu chỉ nhìn bằng mắt.**

| Tiêu chí | Bệnh tai xanh (PRRS) | Dịch tả lợn châu Phi (ASF) | Dịch tả lợn cổ điển (CSF) |
|---|---|---|---|
| Virus | PRRSV (ARN) | ASFV (ADN) | CSFV (ARN) |
| Biểu hiện chính | Rối loạn sinh sản ở nái + bệnh hô hấp ở lợn con | Sốt cao, da đỏ hoặc tím tái, xuất huyết, chết đột ngột ở mọi lứa tuổi | Sốt, nằm chồng đống, viêm kết mạc, táo bón rồi tiêu chảy, đi loạng choạng; tai và bụng tím sau vài ngày |
| Tỷ lệ chết (WOAH) | Cao ở lợn con; với chủng độc lực cao cả lợn cai sữa và lợn choai | Gần 100% ở thể cấp tính | Từ cao đến nhẹ hoặc không biểu hiện, tùy chủng |
| Thể nhẹ | Đàn nhiễm nhưng ít triệu chứng | Thể á cấp tính và mãn tính | Sinh sản kém, lợn con sinh ra bị run bẩm sinh |
| Vắc xin | Có vắc xin nhược độc và vắc xin vô hoạt | Theo quy định của Nhà nước | Có vắc xin |
| Lây sang người? | Không có bằng chứng (WOAH) | Không | Không |

WOAH cho biết dịch tả lợn cổ điển thể nặng rất giống dịch tả lợn châu Phi, và bệnh tai xanh nằm trong danh sách chẩn đoán phân biệt của dịch tả lợn châu Phi. Cách xử lý ba bệnh hoàn toàn khác nhau, từ tiêm phòng và kiểm soát bội nhiễm với tai xanh, đến dừng xuất nhập và tiêu hủy với dịch tả lợn châu Phi, nên phải xét nghiệm để biết đúng bệnh. Nếu có khả năng là dịch tả lợn châu Phi, hãy dừng xuất nhập lợn và báo ngay cho cơ quan thú y, không chờ kết quả xét nghiệm. Xem thêm bài [dịch tả lợn châu Phi: triệu chứng, bệnh tích và xét nghiệm PCR](/en/blog/african-swine-fever-symptoms-lesions-pcr-testing/) và [bệnh dịch tả lợn cổ điển (CSF): triệu chứng & phân biệt ASF](/en/blog/classical-swine-fever-csf-pigs-symptoms-differential-pcr-testing/).

---

## Chẩn đoán bệnh tai xanh như thế nào

Theo Sổ tay chẩn đoán của WOAH:

| Phương pháp | Phát hiện gì | Lưu ý theo WOAH |
|-------------|--------------|-----------------|
| **RT-PCR / real-time RT-PCR** | ARN virus | Một trong những xét nghiệm dùng nhiều nhất; độ nhạy và độ đặc hiệu cao, cho biết đang nhiễm; dùng được cho huyết thanh, mô, dịch miệng và tinh dịch |
| **Phân lập virus** | Virus sống | Kỹ thuật khó, cần tế bào đại thực bào phế nang lợn |
| **ELISA, IPMA, IFA** | Kháng thể | Tốt khi đánh giá cả đàn; mẫu đơn lẻ dễ nhiễu do kháng thể mẹ truyền và vắc xin; cần mẫu kép để thấy chuyển đổi huyết thanh |

Có hai lưu ý quan trọng của WOAH khi áp dụng ngoài trại. Thứ nhất, phát hiện virus phải đi kèm triệu chứng lâm sàng mới kết luận tai xanh là nguyên nhân, vì nhiều con mang virus mà không phát bệnh. Thứ hai, virus tai xanh biến đổi di truyền rất mạnh và chưa có một quy trình RT-PCR nào phát hiện được mọi chủng, nên lợn có triệu chứng điển hình mà PCR âm tính thì cần trao đổi thêm với phòng thí nghiệm. Bài [so sánh PCR và ELISA](/en/blog/pcr-vs-elisa-veterinary-diagnostics-comparison/) giải thích khi nào nên dùng xét nghiệm nào.

### Lấy mẫu con nào, mẫu gì

- **Tốt nhất:** huyết thanh hoặc máu toàn phần của lợn con, lợn cai sữa đang sốt; phổi, amidan hoặc hạch lympho của lợn mới chết.
- **Kém giá trị hơn:** máu của nái đã sảy thai vài ngày. Ở lợn trưởng thành virus chỉ tồn tại trong máu vài ngày.
- **Giám sát đàn:** WOAH cũng công nhận dịch miệng lấy theo ô chuồng và dịch thu khi thiến, cắt đuôi lợn con để chạy RT-PCR.

Cách ghi nhãn và vận chuyển mẫu có trong bài [hướng dẫn lấy và xử lý mẫu thú y](/en/blog/veterinary-sample-collection-handling-guide/).

---

## Xét nghiệm PCR bệnh tai xanh ngay tại trại

| Hạng mục | Chip xét nghiệm PRRSV của Yinrui Bio trên máy CarryOn |
|----------|--------------------------------------------------------|
| Mục tiêu | Virus gây hội chứng rối loạn sinh sản và hô hấp ở lợn (PRRSV) |
| Phương pháp | PCR huỳnh quang thời gian thực (real-time PCR) trong chip vi lưu kín, dùng một lần |
| Loại mẫu | Máu toàn phần, huyết thanh |
| Thời gian có kết quả | Dưới 60 phút, đã gồm tách chiết |
| Bảo quản chip | Nhiệt độ phòng (15–30°C), không cần chuỗi lạnh |
| Thiết bị | [Máy PCR cầm tay CarryOn P1000Q](/en/products/carryon-device/): 2,0 kg, pin khoảng 3,5 giờ, huỳnh quang 5 màu |
| Chạy song song | [CarryOn P4000Q](/en/products/carryon-p4000q/): bốn mô-đun, chạy bốn chip khác nhau cùng lúc |

**Vì sao hữu ích khi cần phân biệt bệnh:** cùng một mẫu máu có thể chạy trên [chip xét nghiệm bệnh tai xanh PRRSV](/en/products/test-chips/prrsv-test/), [chip ASFV](/en/products/test-chips/african-swine-fever/) và [chip dịch tả lợn cổ điển CSFV](/en/products/test-chips/classical-swine-fever-csfv/). Trên máy P4000Q, ba chip chạy song song, bác sĩ thú y của trại có cả ba kết quả trong vòng một giờ thay vì chờ gửi mẫu về phòng thí nghiệm. Danh sách đủ 13 chip cho lợn có tại trang [bộ kit xét nghiệm PCR cho lợn](/en/swine-pcr-test-kits/).

**Đọc kết quả thế nào:** nhiều đàn ở Việt Nam đã tiêm vắc xin tai xanh nhược độc. Trang sản phẩm của chúng tôi không công bố chip PRRSV phân biệt được virus vắc xin với virus thực địa, cũng không liệt kê chip phát hiện những chủng nào, vì vậy kết quả dương tính ở đàn vừa tiêm phòng, hoặc âm tính ở con có triệu chứng điển hình, cần được đánh giá cùng bác sĩ thú y và phòng thí nghiệm tham chiếu. Việc khẳng định chính thức do phòng thí nghiệm được cơ quan thú y chỉ định thực hiện.

Nhà phân phối và doanh nghiệp chăn nuôi có thể [liên hệ với chúng tôi](/en/contact/) để nhận hồ sơ kỹ thuật và bộ đánh giá (1 thiết bị + 50 chip), hoặc xem [trang thị trường Việt Nam](/en/markets/vietnam/).

---

## Phòng bệnh: WOAH khuyến cáo gì

Không có thuốc tiêu diệt virus tai xanh. Kiểm soát bệnh dựa vào ngăn virus vào trại và ổn định đàn: kiểm tra tình trạng sức khỏe của lợn hậu bị và đực giống trước khi nhập, nuôi cách ly lợn mới nhập và xét nghiệm lại khi đến và sau 45–60 ngày trước khi nhập đàn, và tiêm vắc xin nhược độc hoặc vô hoạt (WOAH đánh giá là có hiệu quả) theo chương trình của bác sĩ thú y. Bệnh bội nhiễm do bác sĩ thú y quyết định điều trị theo từng ca. Khi đàn có dấu hiệu bất thường, hãy báo cho cán bộ thú y địa phương.

---

## Nguồn tham khảo

- WOAH, trang thông tin bệnh PRRS (triệu chứng theo lứa tuổi, đường lây, sức khỏe con người, phòng bệnh, vắc xin).
- WOAH, Sổ tay chẩn đoán động vật trên cạn, Chương 3.9.6 PRRS (chủng độc lực cao 2006, thời gian virus huyết, loại mẫu, ưu và hạn chế của RT-PCR, thời điểm xuất hiện kháng thể).
- WOAH, trang thông tin bệnh dịch tả lợn châu Phi và dịch tả lợn cổ điển.
- Thông số kỹ thuật đã công bố của Yinrui Bio cho máy CarryOn P1000Q, CarryOn P4000Q và các chip xét nghiệm PRRSV, ASFV, CSFV.`,
        faqs: [
          {
            q: "Bệnh tai xanh có lây sang người không?",
            a: "Không. WOAH cho biết chưa có bằng chứng virus tai xanh (PRRSV) lây nhiễm sang người. Đây là bệnh của lợn.",
          },
          {
            q: "Thấy lợn tím tai có phải chắc chắn là bệnh tai xanh không?",
            a: "Không. WOAH mô tả tai xanh chỉ là dấu hiệu thoáng qua, và da tím, đỏ cũng gặp ở dịch tả lợn châu Phi và dịch tả lợn cổ điển. Muốn khẳng định phải xét nghiệm, ví dụ RT-PCR, kết hợp với triệu chứng của đàn.",
          },
          {
            q: "Nên lấy mẫu con nào để xét nghiệm PCR bệnh tai xanh?",
            a: "Lấy con đang sốt, tốt nhất là lợn con hoặc lợn cai sữa, vì theo WOAH virus tồn tại trong máu vài tuần ở lợn con nhưng chỉ vài ngày ở lợn trưởng thành. Mẫu thường dùng là huyết thanh hoặc máu toàn phần; phổi, amidan, hạch lympho của lợn mới chết cũng dùng được trong phòng thí nghiệm.",
          },
          {
            q: "Lợn đã tiêm vắc xin tai xanh có thể cho PCR dương tính không?",
            a: "Có thể. Vắc xin nhược độc chứa virus tai xanh sống đã làm yếu. Chip PRRSV của chúng tôi không công bố khả năng phân biệt virus vắc xin với virus thực địa, nên kết quả ở đàn vừa tiêm phòng cần được đánh giá cùng bác sĩ thú y và phòng thí nghiệm tham chiếu.",
          },
          {
            q: "Xét nghiệm PCR bệnh tai xanh tại trại mất bao lâu?",
            a: "Trên máy CarryOn, chip xét nghiệm PRRSV cho kết quả trong chưa đầy 60 phút; tách chiết và real-time PCR đều tự động trong chip kín. Chip bảo quản ở nhiệt độ phòng (15–30°C).",
          },
        ],
      },
    },
  },
  {
    slug: "african-swine-fever-symptoms-lesions-pcr-testing",
    title: "African Swine Fever in Pigs: Symptoms, Lesions and On-Farm PCR Testing",
    seoTitle: "African Swine Fever: Symptoms, Lesions & PCR Test",
    excerpt: "How to recognise African swine fever (ASF) in pigs: clinical forms, post-mortem lesions and the diseases it is confused with, based on the WOAH technical disease card, plus how PCR confirms ASFV and how an on-farm PCR test fits a farm's response plan.",
    date: "2026-11-05",
    readTime: "10 min read",
    category: "Disease Guide",
    coverImage: "/images/products/chip-in-hand.png",
    relatedProducts: ["african-swine-fever", "classical-swine-fever-csfv", "prrsv-test"],
    content: `Last updated: 5 November 2026 · Clinical facts in this article come from the WOAH (World Organisation for Animal Health) technical disease card for African swine fever and the WOAH African swine fever disease page. Product data comes from Yinrui Bio's published specifications.

## Quick Answer

**African swine fever (ASF) cannot be confirmed by symptoms or post-mortem lesions alone.** WOAH lists high fever (40.5–42°C), reddening of the skin on the ears, abdomen and legs, loss of appetite, vomiting, bloody diarrhoea, abortion and death within 6–13 days as typical of the acute form, with mortality close to 100% in domestic pigs. But classical swine fever (CSF) looks identical in the field, so WOAH states that laboratory confirmation is essential. PCR, which detects the ASF virus genome in blood or tissue, is the standard tool for that confirmation. ASF does not infect people.

### Key takeaways

- **Incubation:** usually 4–19 days in nature; 3–4 days in the acute form (WOAH). The WOAH Code uses 15 days for regulatory purposes.
- **Mortality:** close to 100% for acute ASF in domestic pigs; roughly 30–70% for the subacute form (WOAH).
- **Look-alikes:** classical swine fever, PRRS, erysipelas, salmonellosis, Aujeszky's disease and pasteurellosis (WOAH differential list).
- **Virus survival:** ASFV can stay infectious for 3–6 months in uncooked pork products (WOAH), which is why swill feeding is a major transmission route.

---

## What Is African Swine Fever?

ASF is a viral disease of domestic pigs and wild boar caused by African swine fever virus (ASFV), a large DNA virus and the only member of the family Asfarviridae. WOAH lists four transmission routes: direct contact between infected and healthy pigs; eating food waste, feed or garbage containing infected pork; contaminated fomites such as vehicles, clothing, footwear and equipment; and the bite of soft ticks of the genus Ornithodoros where they occur.

There is no treatment. Control relies on early detection, culling and safe disposal of infected herds, cleaning and disinfection, and movement controls. WOAH has also issued a statement warning about the risks of sub-standard ASF vaccines.

---

## Symptoms of ASF by Clinical Form

WOAH describes four clinical forms. Which one you see depends mostly on the virulence of the strain.

| Form | Typical signs (WOAH) | Course | Mortality |
|------|----------------------|--------|-----------|
| **Peracute** | Sudden death with few signs | Sudden | Not separately stated by WOAH |
| **Acute** | Fever 40.5–42°C; reddened skin on ear tips, tail, legs, chest and belly; loss of appetite, listlessness, cyanosis, incoordination; vomiting, diarrhoea (sometimes bloody), eye discharge; abortion | Death within 6–13 days, or up to 20 days | Close to 100% |
| **Subacute** | Milder fever, reduced appetite, depression; abortion | Illness lasts 5–30 days; death within 15–45 days | About 30–70% |
| **Chronic** | Weight loss, irregular fever, respiratory signs, skin necrosis and ulcers, arthritis, swollen joints | Develops over 2–15 months | Low; some survivors become carriers |

Do not wait for mass deaths. ASF can spread slowly within a farm and mortality can be low at first, so a single pig with high fever, red or bluish skin, or an unexplained death is already a reason to suspect ASF, stop pig movements, report to the veterinary authority and have samples taken.

---

## Post-Mortem Lesions of ASF

WOAH lists the following lesions for the acute form and notes that not all of them appear in every case:

- Pronounced haemorrhages in the gastrohepatic and renal lymph nodes
- Pinpoint (petechial) haemorrhages in the kidney cortex, and also in the medulla and pelvis
- Enlarged, congested spleen (congestive splenomegaly)
- Swollen areas of cyanosis on hairless skin; bruise-like haemorrhages on the legs and abdomen
- Excess fluid in the chest, around the heart and/or in the abdomen
- Petechiae on the larynx, bladder and the surfaces of internal organs
- Oedema in the mesentery of the colon and around and in the wall of the gall bladder

In the chronic form, lungs may show focal caseous necrosis and mineralisation, and lymph nodes are enlarged. Opening carcasses on the farm spreads virus-laden blood, so necropsy and sampling should follow your veterinary authority's biosecurity procedure.

---

## Why Symptoms Are Not Enough: The CSF Problem

WOAH is explicit: **it is not possible to tell ASF from classical swine fever by clinical signs or post-mortem examination.** PRRS, erysipelas, salmonellosis, Aujeszky's disease (pseudorabies) and pasteurellosis also enter the differential list. The control measures for each are different, so a laboratory result is needed to confirm the cause. Containment and reporting should not wait for it.

If you run an on-farm panel, testing the same blood sample for [ASFV](/en/products/test-chips/african-swine-fever/), [classical swine fever (CSFV)](/en/products/test-chips/classical-swine-fever-csfv/) and [PRRSV](/en/products/test-chips/prrsv-test/) helps the differential diagnosis of the three most important look-alikes in one round. All 13 swine chips are listed on the [swine PCR test kits page](/en/swine-pcr-test-kits/).

---

## How ASF Is Diagnosed in the Laboratory

The WOAH disease card lists these laboratory methods:

| Method | What it detects | Role according to WOAH |
|--------|-----------------|------------------------|
| **PCR** | Viral genome (DNA) | Detects the virus; particularly useful when samples are degraded and unsuitable for virus isolation or antigen detection |
| **Haemadsorption (HAD) test** | Live virus in leucocyte culture | A positive result is definitive; negative HAD samples should also be tested by PCR |
| **Fluorescent antibody test (FAT)** | Viral antigen in tissue | Positive FAT plus signs and lesions gives a presumptive diagnosis |
| **ELISA, IFA, immunoblotting** | Antibodies | Serological tests; serum collected 8–21 days after infection in recovering (convalescent) animals |

Antibodies take time to appear, and pigs with acute ASF often die before they develop them, so serology is mainly a surveillance tool. For a sick or freshly dead pig, PCR is the practical test. Our [PCR vs ELISA comparison](/en/blog/pcr-vs-elisa-veterinary-diagnostics-comparison/) explains the difference in more detail.

### Which samples to collect

WOAH recommends blood collected in EDTA during the early fever stage, and spleen, lymph nodes, tonsil, lung, kidney and bone marrow kept at 4°C. Our [veterinary sample collection guide](/en/blog/veterinary-sample-collection-handling-guide/) covers labelling and transport.

---

## On-Farm PCR Testing for ASF

Laboratory PCR is accurate, but samples must be packed, transported and queued, which can take hours or days in rural areas. A portable real-time PCR analyzer lets the farm vet or the field team of an integrator or distributor get a PCR result in under one hour while the farm is already in containment. It does not replace reporting: stop pig movements and notify the veterinary authority as soon as ASF is suspected, without waiting for any test result.

| Item | Yinrui Bio ASF test chip on CarryOn |
|------|-------------------------------------|
| Target | African swine fever virus (ASFV) |
| Method | Real-time fluorescence PCR in a sealed, single-use microfluidic chip |
| Sample | Whole blood, tissue homogenate |
| Time to result | Under 60 minutes |
| Chip storage | Room temperature (15–30°C), no cold chain |
| Analyzer | [CarryOn P1000Q](/en/products/carryon-device/): 2.0 kg, ~3.5 h battery, 5-colour fluorescence, sensitivity 50 copies/test |
| Evaluation order | 1 CarryOn device + 50 chips per target |

**Workflow:** collect whole blood, or prepare a tissue homogenate as described in the chip's instructions for use → add the sample to the chip → insert the chip into the CarryOn → extraction, amplification and detection run automatically → read the result and Ct value on the touchscreen.

**Important:** an on-farm PCR result is a screening and decision tool for the farm. Official confirmation of an ASF outbreak is made by the laboratory designated by your national veterinary authority. Movements should already be stopped on suspicion; a positive field result means: keep the pen isolated and make sure the authority has the result.

In herds vaccinated with a live attenuated ASF vaccine, the vaccine virus itself contains ASFV DNA. Our product pages do not claim that the ASF chip can distinguish vaccine strains from field strains, so interpret results in vaccinated herds with your veterinarian and the reference laboratory.

For distributors in Vietnam and Southeast Asia, see the [Vietnam market page](/en/markets/vietnam/) or [contact us](/en/contact/) for a technical dossier and evaluation units.

---

## Sources

- WOAH, African swine fever technical disease card (incubation, clinical forms, lesions, differential diagnosis, samples, laboratory methods).
- WOAH, African swine fever disease page (transmission routes, human health, control).
- WOAH Bulletin, on slow within-herd spread and initially low mortality delaying ASF recognition.
- Yinrui Bio published specifications for the CarryOn P1000Q and the ASF test chip.`,
    faqs: [
      {
        q: "Can African swine fever infect humans?",
        a: "No. WOAH states that African swine fever cannot be transmitted to humans through contact with pigs or by eating pork products. It is a serious threat to pigs and the pig industry, not a public health threat. People can, however, carry the virus on clothing, footwear, vehicles and pork products to other farms.",
      },
      {
        q: "What are the first signs of African swine fever on a farm?",
        a: "In the acute form, WOAH lists high fever of 40.5–42°C, loss of appetite, listlessness, reddening of the skin on the ears, tail, legs, chest and belly, and in some cases vomiting, bloody diarrhoea and abortion. Death usually follows within 6–13 days. With very virulent strains pigs may die suddenly with few signs.",
      },
      {
        q: "Can ASF be told apart from classical swine fever by symptoms?",
        a: "No. WOAH states that ASF and classical swine fever cannot be differentiated by clinical signs or post-mortem examination, and laboratory testing is essential. Testing the same blood sample with both an ASFV and a CSFV PCR test supports the differential diagnosis; official confirmation comes from the designated laboratory.",
      },
      {
        q: "What sample is used for an ASF PCR test?",
        a: "WOAH recommends EDTA blood collected during the fever stage, and spleen, lymph nodes, tonsil, lung, kidney and bone marrow from dead pigs. The Yinrui Bio ASF test chip accepts whole blood and tissue homogenate.",
      },
      {
        q: "How long does an on-farm ASF PCR test take?",
        a: "On the CarryOn portable PCR analyzer, the ASF test chip gives a result in under 60 minutes, with extraction, amplification and detection automated inside the sealed chip. Official outbreak confirmation is still made by the laboratory designated by the national veterinary authority.",
      },
    ],
    translations: {
      vi: {
        title: "Dịch tả lợn châu Phi: triệu chứng, bệnh tích và cách xét nghiệm PCR ngay tại trại",
        seoTitle: "Dịch tả lợn châu Phi: triệu chứng, bệnh tích, PCR",
        excerpt: "Cách nhận biết dịch tả lợn châu Phi (dịch tả heo châu Phi, ASF): dấu hiệu theo từng thể bệnh, bệnh tích khi mổ khám và các bệnh dễ nhầm lẫn theo tài liệu kỹ thuật của WOAH, cùng cách xét nghiệm PCR khẳng định virus ASFV và cách dùng PCR ngay tại trại.",
        category: "Hướng dẫn về bệnh",
        readTime: "10 phút đọc",
        content: `Cập nhật lần cuối: 05/11/2026 · Thông tin lâm sàng trong bài lấy từ thẻ kỹ thuật bệnh dịch tả lợn châu Phi và trang thông tin bệnh của WOAH (Tổ chức Thú y Thế giới). Thông số sản phẩm lấy từ thông số kỹ thuật đã công bố của Yinrui Bio.

## Trả lời nhanh

**Không thể khẳng định dịch tả lợn châu Phi (ASF) chỉ bằng triệu chứng hay bệnh tích.** Theo WOAH, thể cấp tính có các biểu hiện điển hình: sốt cao 40,5–42°C, da đỏ ở tai, bụng và chân, bỏ ăn, nôn, tiêu chảy có thể lẫn máu, sảy thai và chết trong 6–13 ngày, tỷ lệ chết ở lợn nhà gần 100%. Tuy nhiên, bệnh dịch tả lợn cổ điển (CSF) có biểu hiện giống hệt, nên WOAH khẳng định bắt buộc phải xét nghiệm trong phòng thí nghiệm. PCR, phương pháp phát hiện bộ gen virus ASF trong máu hoặc mô, là công cụ tiêu chuẩn để khẳng định bệnh. Dịch tả lợn châu Phi không lây sang người.

### Những điểm chính

- **Thời gian ủ bệnh:** thường 4–19 ngày trong tự nhiên; thể cấp tính 3–4 ngày (WOAH). Bộ luật của WOAH dùng mốc 15 ngày cho mục đích quản lý.
- **Tỷ lệ chết:** gần 100% với thể cấp tính ở lợn nhà; khoảng 30–70% với thể á cấp tính (WOAH).
- **Bệnh dễ nhầm:** dịch tả lợn cổ điển, bệnh tai xanh (PRRS), đóng dấu lợn, phó thương hàn (salmonellosis), bệnh Aujeszky và tụ huyết trùng (danh sách chẩn đoán phân biệt của WOAH).
- **Sức sống của virus:** ASFV có thể giữ khả năng gây bệnh 3–6 tháng trong sản phẩm thịt lợn chưa nấu chín (WOAH), vì vậy cho lợn ăn thức ăn thừa là một đường lây quan trọng.

---

## Dịch tả lợn châu Phi là gì?

Dịch tả lợn châu Phi (miền Nam thường gọi là dịch tả heo châu Phi) là bệnh do virus ASFV gây ra ở lợn nhà và lợn rừng. ASFV là virus DNA lớn, thành viên duy nhất của họ Asfarviridae. WOAH nêu bốn đường lây: tiếp xúc trực tiếp giữa lợn bệnh và lợn khỏe; lợn ăn thức ăn thừa, thức ăn chăn nuôi hoặc rác có thịt lợn nhiễm virus; tiếp xúc với vật dụng nhiễm virus như xe vận chuyển, quần áo, giày ủng, dụng cụ; và vết cắn của ve mềm giống Ornithodoros ở nơi có loài ve này.

Bệnh không có thuốc điều trị. Kiểm soát dựa vào phát hiện sớm, tiêu hủy và xử lý an toàn đàn bệnh, vệ sinh tiêu độc và kiểm soát vận chuyển. Tại Việt Nam, Bộ NN&PTNT đã ban hành Công văn 4870/BNN-TY (tháng 7/2023) về việc sử dụng vắc xin phòng bệnh dịch tả lợn châu Phi; WOAH cũng có tuyên bố cảnh báo rủi ro từ vắc xin ASF kém chất lượng. Hãy làm theo hướng dẫn của cơ quan thú y địa phương.

---

## Dấu hiệu và triệu chứng dịch tả lợn châu Phi theo từng thể bệnh

WOAH mô tả bốn thể bệnh. Thể bệnh bạn gặp chủ yếu phụ thuộc vào độc lực của chủng virus.

| Thể bệnh | Biểu hiện điển hình (WOAH) | Diễn biến | Tỷ lệ chết |
|----------|----------------------------|-----------|------------|
| **Quá cấp tính** | Chết đột ngột, ít biểu hiện | Đột ngột | WOAH không nêu riêng |
| **Cấp tính** | Sốt 40,5–42°C; da đỏ ở chóp tai, đuôi, chân, ngực và bụng; bỏ ăn, lờ đờ, tím tái, đi loạng choạng; nôn, tiêu chảy (có khi lẫn máu), chảy dịch mắt; sảy thai ở nái mang thai | Chết trong 6–13 ngày, có thể đến 20 ngày | Gần 100% |
| **Á cấp tính** | Sốt nhẹ hơn, giảm ăn, ủ rũ; sảy thai | Bệnh kéo dài 5–30 ngày; chết trong 15–45 ngày | Khoảng 30–70% |
| **Mãn tính** | Sụt cân, sốt từng đợt, triệu chứng hô hấp, hoại tử và loét da, viêm khớp, sưng khớp | Phát triển trong 2–15 tháng | Thấp; một số con sống sót trở thành vật mang virus |

Đừng chờ đến khi lợn chết hàng loạt. Dịch tả lợn châu Phi có thể lây chậm trong trại và tỷ lệ chết lúc đầu có thể thấp, vì vậy chỉ cần một con lợn sốt cao, da đỏ hoặc tím tái, hay chết không rõ nguyên nhân là đã đủ lý do để nghi ngờ bệnh, dừng xuất nhập lợn, báo cơ quan thú y và lấy mẫu xét nghiệm.

---

## Bệnh tích dịch tả lợn châu Phi khi mổ khám

WOAH liệt kê các bệnh tích sau ở thể cấp tính, đồng thời lưu ý không phải ca nào cũng có đủ:

- Xuất huyết nặng ở hạch lympho vùng dạ dày–gan và hạch thận
- Xuất huyết điểm ở vỏ thận, cả ở tủy thận và bể thận
- Lách sưng to, sung huyết (lách to sung huyết)
- Vùng da không có lông bị phù và tím tái; xuất huyết mảng trên da chân và bụng
- Tích dịch ở xoang ngực, xoang bao tim và/hoặc xoang bụng
- Xuất huyết điểm ở thanh quản, bàng quang và bề mặt các cơ quan nội tạng
- Phù ở màng treo ruột kết, quanh túi mật và thành túi mật

Ở thể mãn tính, phổi có thể có ổ hoại tử bã đậu và vôi hóa, hạch lympho sưng to. Mổ khám xác lợn ngay tại trại có thể làm phát tán máu chứa virus, vì vậy việc mổ khám và lấy mẫu cần làm theo quy trình an toàn sinh học của cơ quan thú y.

---

## Vì sao không thể chẩn đoán chỉ dựa vào triệu chứng

WOAH viết rõ: **không thể phân biệt dịch tả lợn châu Phi với dịch tả lợn cổ điển bằng triệu chứng lâm sàng hay mổ khám.** Bệnh tai xanh (PRRS), đóng dấu lợn, phó thương hàn, bệnh Aujeszky (giả dại) và tụ huyết trùng cũng nằm trong danh sách chẩn đoán phân biệt. Biện pháp xử lý mỗi bệnh khác nhau, nên cần kết quả xét nghiệm để xác định nguyên nhân. Tuy vậy, việc ngăn chặn và báo dịch không nên chờ kết quả này.

Nếu xét nghiệm tại trại, chạy cùng một mẫu máu với chip [ASFV](/en/products/test-chips/african-swine-fever/), chip [dịch tả lợn cổ điển (CSFV)](/en/products/test-chips/classical-swine-fever-csfv/) và chip [bệnh tai xanh PRRSV](/en/products/test-chips/prrsv-test/) hỗ trợ chẩn đoán phân biệt ba bệnh dễ nhầm quan trọng nhất trong một lần. Danh sách đủ 13 chip cho lợn có tại trang [bộ kit xét nghiệm PCR cho lợn](/en/swine-pcr-test-kits/).

---

## Xét nghiệm dịch tả lợn châu Phi trong phòng thí nghiệm

Thẻ kỹ thuật bệnh của WOAH liệt kê các phương pháp sau:

| Phương pháp | Phát hiện gì | Vai trò theo WOAH |
|-------------|--------------|-------------------|
| **PCR** | Bộ gen virus (DNA) | Phát hiện virus; đặc biệt hữu ích khi mẫu đã phân hủy, không còn phù hợp để phân lập virus hay phát hiện kháng nguyên |
| **Phản ứng hấp phụ hồng cầu (HAD)** | Virus sống trong nuôi cấy bạch cầu | Kết quả dương tính là khẳng định; mẫu HAD âm tính cần xét nghiệm thêm bằng PCR |
| **Miễn dịch huỳnh quang (FAT)** | Kháng nguyên virus trong mô | FAT dương tính kèm triệu chứng và bệnh tích cho chẩn đoán sơ bộ |
| **ELISA, IFA, immunoblotting** | Kháng thể | Xét nghiệm huyết thanh học; huyết thanh lấy 8–21 ngày sau nhiễm ở lợn đang hồi phục |

Kháng thể cần thời gian để xuất hiện, và lợn mắc thể cấp tính thường chết trước khi kịp tạo kháng thể, nên huyết thanh học chủ yếu dùng cho giám sát. Với lợn đang ốm hoặc mới chết, PCR là xét nghiệm thực tế nhất. Xem thêm bài [so sánh PCR và ELISA](/en/blog/pcr-vs-elisa-veterinary-diagnostics-comparison/).

### Lấy mẫu gì để xét nghiệm

WOAH khuyến cáo lấy máu chống đông EDTA trong giai đoạn đầu khi lợn đang sốt, và lách, hạch lympho, amidan, phổi, thận, tủy xương bảo quản ở 4°C. Hướng dẫn ghi nhãn và vận chuyển mẫu có trong bài [hướng dẫn lấy và xử lý mẫu thú y](/en/blog/veterinary-sample-collection-handling-guide/).

---

## Xét nghiệm PCR dịch tả lợn châu Phi ngay tại trại

PCR trong phòng thí nghiệm cho kết quả chính xác, nhưng mẫu phải đóng gói, vận chuyển và chờ xếp lượt, ở vùng xa có thể mất vài giờ đến vài ngày. Máy PCR huỳnh quang thời gian thực cầm tay giúp bác sĩ thú y của trại, đội thú y thực địa của doanh nghiệp chăn nuôi hoặc nhà phân phối có kết quả PCR trong chưa đầy một giờ, trong khi trại đã áp dụng biện pháp ngăn chặn. Xét nghiệm không thay thế việc báo dịch: ngay khi nghi ngờ dịch tả lợn châu Phi, hãy dừng xuất nhập lợn và báo cơ quan thú y, không chờ kết quả xét nghiệm.

| Hạng mục | Chip xét nghiệm ASF của Yinrui Bio trên máy CarryOn |
|----------|-----------------------------------------------------|
| Mục tiêu | Virus dịch tả lợn châu Phi (ASFV) |
| Phương pháp | PCR huỳnh quang thời gian thực (real-time PCR) trong chip vi lưu kín, dùng một lần |
| Loại mẫu | Máu toàn phần, dịch đồng nhất mô |
| Thời gian có kết quả | Dưới 60 phút |
| Bảo quản chip | Nhiệt độ phòng (15–30°C), không cần chuỗi lạnh |
| Thiết bị | [Máy PCR cầm tay CarryOn P1000Q](/en/products/carryon-device/): 2,0 kg, pin khoảng 3,5 giờ, huỳnh quang 5 màu, độ nhạy 50 bản sao/xét nghiệm |
| Đơn hàng đánh giá | 1 thiết bị CarryOn + 50 chip cho mỗi mục tiêu |

**Quy trình:** lấy máu toàn phần, hoặc chuẩn bị dịch đồng nhất mô theo hướng dẫn sử dụng của chip → nạp mẫu vào chip → cắm chip vào máy CarryOn → máy tự động tách chiết, khuếch đại và phát hiện → đọc kết quả và giá trị Ct trên màn hình cảm ứng.

**Lưu ý quan trọng:** kết quả PCR tại trại là công cụ sàng lọc và hỗ trợ ra quyết định cho trại. Việc khẳng định ổ dịch chính thức do phòng thí nghiệm được cơ quan thú y chỉ định thực hiện. Việc dừng xuất nhập lợn phải làm ngay từ khi nghi ngờ; khi có kết quả dương tính tại hiện trường: tiếp tục cách ly ô chuồng và thông báo kết quả cho cơ quan thú y địa phương.

Ở đàn đã tiêm vắc xin nhược độc phòng dịch tả lợn châu Phi, bản thân virus vắc xin cũng chứa DNA của ASFV. Trang sản phẩm của chúng tôi không công bố chip ASF có thể phân biệt chủng vắc xin với chủng thực địa, vì vậy hãy cùng bác sĩ thú y và phòng thí nghiệm tham chiếu đánh giá kết quả ở đàn đã tiêm phòng.

Nhà phân phối tại Việt Nam và Đông Nam Á có thể xem [trang thị trường Việt Nam](/en/markets/vietnam/) hoặc [liên hệ với chúng tôi](/en/contact/) để nhận hồ sơ kỹ thuật và thiết bị đánh giá.

---

## Nguồn tham khảo

- WOAH, thẻ kỹ thuật bệnh dịch tả lợn châu Phi (African swine fever technical disease card): thời gian ủ bệnh, các thể bệnh, bệnh tích, chẩn đoán phân biệt, lấy mẫu, phương pháp xét nghiệm.
- WOAH, trang thông tin bệnh dịch tả lợn châu Phi: đường lây, sức khỏe con người, biện pháp kiểm soát.
- WOAH Bulletin: dịch lây chậm trong đàn và tỷ lệ chết ban đầu thấp có thể làm chậm phát hiện.
- Bộ NN&PTNT, Công văn 4870/BNN-TY ngày 24/7/2023 về sử dụng vắc xin phòng bệnh dịch tả lợn châu Phi.
- Thông số kỹ thuật đã công bố của Yinrui Bio cho máy CarryOn P1000Q và chip xét nghiệm ASF.`,
        faqs: [
          {
            q: "Dịch tả lợn châu Phi có lây sang người không?",
            a: "Không. WOAH khẳng định dịch tả lợn châu Phi không lây sang người qua tiếp xúc với lợn hay ăn thịt lợn. Đây là mối đe dọa nghiêm trọng với đàn lợn và ngành chăn nuôi, không phải với sức khỏe con người. Tuy nhiên, con người có thể mang virus qua quần áo, giày ủng, xe cộ và sản phẩm thịt lợn đến các trại khác.",
          },
          {
            q: "Dấu hiệu đầu tiên của bệnh dịch tả lợn châu Phi là gì?",
            a: "Ở thể cấp tính, WOAH nêu các biểu hiện: sốt cao 40,5–42°C, bỏ ăn, lờ đờ, da đỏ ở tai, đuôi, chân, ngực và bụng, có thể nôn, tiêu chảy lẫn máu và sảy thai. Lợn thường chết trong 6–13 ngày. Với chủng độc lực rất cao, lợn có thể chết đột ngột mà ít biểu hiện.",
          },
          {
            q: "Có phân biệt được dịch tả lợn châu Phi với dịch tả lợn cổ điển bằng triệu chứng không?",
            a: "Không. WOAH khẳng định không thể phân biệt hai bệnh này bằng triệu chứng lâm sàng hay mổ khám, bắt buộc phải xét nghiệm. Chạy cùng một mẫu máu với xét nghiệm PCR ASFV và CSFV hỗ trợ chẩn đoán phân biệt; khẳng định chính thức do phòng thí nghiệm được chỉ định thực hiện.",
          },
          {
            q: "Xét nghiệm PCR dịch tả lợn châu Phi dùng mẫu gì?",
            a: "WOAH khuyến cáo lấy máu chống đông EDTA khi lợn đang sốt, và lách, hạch lympho, amidan, phổi, thận, tủy xương từ lợn chết. Chip xét nghiệm ASF của Yinrui Bio dùng máu toàn phần và dịch đồng nhất mô.",
          },
          {
            q: "Xét nghiệm PCR dịch tả lợn châu Phi tại trại mất bao lâu?",
            a: "Trên máy PCR cầm tay CarryOn, chip xét nghiệm ASF cho kết quả trong chưa đầy 60 phút; tách chiết, khuếch đại và phát hiện đều tự động trong chip kín. Việc khẳng định ổ dịch chính thức vẫn do phòng thí nghiệm được cơ quan thú y chỉ định thực hiện.",
          },
        ],
      },
    },
  },
  {
    slug: "top-5-portable-pcr-analyzers-veterinary-clinics-2026",
    title: "Top 5 Portable PCR Analyzers for Veterinary Clinics 2026: Complete Comparison",
    excerpt: "A comprehensive head-to-head comparison of the five leading portable and point-of-care PCR diagnostic platforms for veterinary practices in 2026, including CarryOn, IDEXX, Zoetis, ZYTCA, and BioNote.",
    date: "2026-07-01",
    readTime: "12 min read",
    category: "Product Comparison",
    coverImage: "/images/products/carryon-device.png",
    content: `## Why Portable PCR Matters for Veterinary Clinics in 2026

The veterinary diagnostics landscape has undergone a seismic shift. What once required sending samples to a reference laboratory and waiting 48 to 72 hours for results can now be accomplished in under an hour — right at the point of care.

Portable PCR (Polymerase Chain Reaction) analyzers bring the gold standard of molecular diagnostics directly to your examination room, shelter intake area, or even field sites. For veterinary professionals, this means faster diagnosis, earlier treatment initiation, and ultimately better patient outcomes.

But not all portable PCR systems are created equal. In this comprehensive comparison, we evaluate the top five platforms available in 2026, examining detection time, accuracy, portability, test menu, ease of use, and total cost of ownership.

---

## The 5 Portable PCR Analyzers Compared

### 1. CarryOn Portable PCR Analyzer (Yinrui Bio)

The **CarryOn** by [Ningbo Inarray Biomedical Systems](/en/about/) represents a breakthrough in handheld molecular diagnostics. Weighing just 2.0 kg with a battery life of approximately 3.5 hours, it is the most portable true PCR analyzer on the market.

**Key Specifications:**
- **Technology:** Real-time fluorescence PCR with 5-color detection channels
- **Time to Result:** Under 60 minutes
- **Weight:** 2.0 kg (handheld)
- **Power:** Rechargeable lithium battery (3.5 hours runtime)
- **Automation:** Fully automated — sample in, result out
- **Reagent Storage:** Room temperature (no cold chain)
- **Sensitivity:** 50 copies per test (CV ≤ 3% reproducibility)
- **Connectivity:** WiFi-enabled result transfer
- **Quality system:** ISO 13485 facility; verify product regulatory status

The CarryOn platform uses proprietary [microfluidic chip technology](/en/technology/) with pre-loaded reagents. The entire workflow — nucleic acid extraction, purification, and real-time PCR amplification — happens automatically inside the sealed chip. This closed-system design eliminates cross-contamination risk and removes the need for any laboratory training.

**Available Test Panels:** [Canine panels](/en/products/test-chips/) (CDV-CPV-CCoV triple, respiratory triple, tick-borne triple), [feline panels](/en/products/test-chips/) (FHV-FCV-Mycoplasma, FeLV-FIV-FPV), pathogen detection panels, and meat species identification panels.

**Best For:** Solo practitioners, mobile veterinary practices, animal shelters, field-deployed disease surveillance, and clinics in regions without cold chain infrastructure.

---

### 2. IDEXX SNAPshot Dx Analyzer

IDEXX Laboratories is the dominant player in veterinary diagnostics, and their **SNAPshot Dx** analyzer is a staple in clinics worldwide. However, it is important to note that the SNAPshot Dx is not a PCR system — it is an automated reader for IDEXX SNAP rapid immunoassay tests.

**Key Specifications:**
- **Technology:** LED/CCD-based digital imaging of lateral flow immunoassay tests
- **Time to Result:** 10 to 15 minutes per SNAP test
- **Weight:** Approximately 4.5 kg (benchtop)
- **Power:** AC powered (no battery option)
- **Automation:** Automated SNAP test reading and interpretation
- **Reagent Storage:** SNAP tests require climate-controlled storage (varies by test)
- **Certifications:** FDA cleared, CE marked

The SNAPshot Dx provides objective, digital interpretation of SNAP tests, reducing subjective reading errors. It can run multiple SNAP tests simultaneously and integrates with the IDEXX VetLab Station for consolidated reporting.

**Available Tests:** SNAP 4Dx Plus (heartworm, Ehrlichia, Lyme, Anaplasma), SNAP FIV/FeLV Combo, SNAP Parvo, SNAP Total T4, SNAP Cortisol, SNAP Bile Acids, and others.

**Limitations:** Since the underlying technology is antigen/antibody-based immunoassay rather than PCR, sensitivity and specificity are inherently lower than molecular methods. The system cannot detect low pathogen loads or differentiate viral strains. Also not portable — requires AC power and a benchtop setup.

**Best For:** High-volume clinics already invested in the IDEXX ecosystem, practices prioritizing workflow integration over molecular-level accuracy.

---

### 3. Zoetis VetScan Vue (Rapid Test Analyzer)

Zoetis acquired the Abaxis VetScan portfolio and has expanded it significantly. The **VetScan Vue** is their rapid test analyzer platform, while the **VetScan Imagyst** represents their AI-powered diagnostics offering.

**Key Specifications:**
- **Technology:** Lateral flow immunoassay reader (Vue) / AI-powered microscopy (Imagyst)
- **Time to Result:** 10 to 15 minutes (rapid tests)
- **Weight:** ~5 kg (benchtop units)
- **Power:** AC powered
- **Automation:** Automated reading with AI interpretation (Imagyst)
- **Reagent Storage:** Ambient to refrigerated depending on test

Like IDEXX, the VetScan lineup focuses on immunoassay-based rapid tests and chemistry/hematology, not PCR molecular diagnostics. The VetScan Imagyst stands out for its AI-powered microscopic analysis capabilities, supporting cytology and fecal diagnostics.

**Available Tests:** Heartworm, Lyme, Ehrlichia, Anaplasma (rapid tests), chemistry panels (VS2), AI-powered microscopy (Imagyst).

**Limitations:** No PCR capability. Rapid immunoassay tests have lower sensitivity than molecular methods. Requires mains power for all analyzers.

**Best For:** Clinics wanting an integrated diagnostics suite with AI-powered microscopy, practices that prefer the Zoetis ecosystem.

---

### 4. ZYTCA UlfaQ In-Clinic Real-Time PCR

ZYTCA's **UlfaQ** is a dedicated in-clinic real-time PCR platform specifically designed for veterinary practices. It represents a genuine PCR competitor to the CarryOn platform.

**Key Specifications:**
- **Technology:** Real-time quantitative PCR (qPCR)
- **Time to Result:** 30 to 40 minutes
- **Weight:** Benchtop unit (not handheld)
- **Power:** AC powered
- **Automation:** No extraction required, lyophilized reagents
- **Reagent Storage:** Room temperature (lyophilized reagents)
- **Features:** Quantitative results, built-in QC, automatic PDF reports
- **Connectivity:** Tablet-based interface

The UlfaQ differentiates by providing quantitative qPCR data rather than a simple positive/negative result. This quantitative capability allows clinicians to understand pathogen load and infection stage, which can influence treatment decisions.

**Available Panels:** Diarrhoea panels, Brucella canis, parvo panels, and others focused on common companion animal diseases.

**Limitations:** Benchtop form factor — not truly portable or battery-operated. Smaller test menu compared to larger competitors. AC power required limits field deployment.

**Best For:** Clinics wanting true PCR molecular diagnostics with quantitative data but don't need portability. Practices focused on common companion animal diseases.

---

### 5. BioNote Vcheck V200 (Immunoassay Analyzer)

BioNote's **Vcheck V200** is a compact fluorescence immunoassay analyzer popular in veterinary clinics for quantitative biomarker testing.

**Key Specifications:**
- **Technology:** Fluorescence immunoassay (europium nanoparticle technology)
- **Time to Result:** 5 to 15 minutes
- **Weight:** 2.5 kg (5.5 lbs)
- **Dimensions:** Compact (7.8" x 9.4" x 8")
- **Power:** AC/DC adaptor (12V)
- **Display:** 7-inch color touchscreen with built-in printer
- **Connectivity:** HLV v2.6 (PCD-01) / POCT1-A

The Vcheck V200 is not a PCR system. It performs quantitative immunoassay testing using fluorescence technology, making it ideal for hormone and biomarker monitoring rather than infectious disease molecular detection.

**Available Tests:** Progesterone, T4, TSH, NT-proBNP, cPL, fPL, cortisol, and other biomarkers across 12 test strips for canine, feline, and equine species.

**Limitations:** Not PCR — no molecular diagnostic capability. Cannot detect nucleic acids or differentiate between pathogens at the molecular level. Focused on biomarker quantification only.

**Best For:** Breeding facilities (progesterone testing), internal medicine workups (thyroid, cardiac biomarkers), clinics wanting rapid quantitative biomarker results.

---

## Head-to-Head Comparison Table

| Feature | CarryOn (Yinrui) | IDEXX SNAPshot Dx | Zoetis VetScan | ZYTCA UlfaQ | BioNote Vcheck V200 |
|---------|------------------|-------------------|----------------|-------------|---------------------|
| **Technology** | Real-time PCR | Immunoassay reader | Immunoassay + AI | Real-time qPCR | Fluorescence immunoassay |
| **Detection Method** | Nucleic acid (molecular) | Antigen/antibody | Antigen/antibody + microscopy | Nucleic acid (molecular) | Antigen/antibody |
| **Time to Result** | < 60 min | 10-15 min | 10-15 min | 30-40 min | 5-15 min |
| **Sensitivity** | PCR-level (50 copies/test) | Immunoassay-level | Immunoassay-level | PCR-level | Immunoassay-level |
| **Portability** | Handheld (2.0 kg) | Benchtop (4.5 kg) | Benchtop (5 kg) | Benchtop | Compact benchtop (2.5 kg) |
| **Battery Powered** | Yes (3.5 hrs) | No | No | No | AC/DC adaptor |
| **Cold Chain Required** | No (room temp) | Some tests | Some tests | No (lyophilized) | Some tests |
| **Automation Level** | Fully automated | Automated reading | Automated + AI | Semi-automated | Automated |
| **Quantitative Results** | Qualitative (pos/neg) | Qualitative/semi-quant | Qualitative/AI-scored | Quantitative (Ct values) | Quantitative |
| **Veterinary PCR Panels** | Canine, feline, pathogen | N/A (immunoassay) | N/A (immunoassay) | Canine, feline | N/A (immunoassay) |
| **Field Deployable** | Yes | No | No | No | Limited |
| **CE status** | Verify by model | Verify by model | Verify by model | Check distributor | Verify by model |
| **Approx. Device Cost** | $$ | $$$ | $$$ | $$ | $$ |
| **Cost Per Test** | $$ | $$ | $$ | $$ | $$ |

---

## Which Platform Is Right for Your Clinic?

### Choose CarryOn If You Need:
- **True molecular diagnostics** (PCR-level sensitivity and specificity)
- **Field portability** — battery-powered, handheld, no lab required
- **Room temperature storage** — no cold chain infrastructure
- **Zero training** — fully automated sample-to-result workflow
- **Affordable entry point** for clinics in emerging markets
- Testing in **shelters, mobile practices, or remote locations**

### Choose IDEXX SNAPshot Dx If You Need:
- Integration with an existing IDEXX VetLab ecosystem
- Ultra-fast screening (10-15 minutes) where immunoassay-level sensitivity is acceptable
- A wide range of established SNAP tests with proven clinical workflows
- Priority on heartworm, tick-borne disease, and FIV/FeLV screening

### Choose Zoetis VetScan If You Need:
- AI-powered microscopy diagnostics (Imagyst)
- A comprehensive in-clinic diagnostics suite including chemistry and hematology
- Rapid immunoassay screening within the Zoetis ecosystem

### Choose ZYTCA UlfaQ If You Need:
- True PCR molecular diagnostics with **quantitative data** (Ct values, pathogen load)
- In-clinic use without portability requirements
- A focus on GI and respiratory panels with quantitative monitoring

### Choose BioNote Vcheck If You Need:
- Rapid quantitative **biomarker testing** (progesterone, T4, cardiac markers)
- Breeding program support with reliable progesterone monitoring
- Compact benchtop format with built-in printer

---

## Market Trends Driving Portable PCR Adoption in 2026

Several converging trends are accelerating the adoption of point-of-care PCR in veterinary medicine:

### 1. Rising Pet Ownership and Spending

Global pet ownership continues to grow, with companion animal populations increasing by an estimated 5 to 8% annually in key markets including Southeast Asia, Latin America, and the Middle East. Pet owners are increasingly willing to invest in advanced diagnostics, creating demand for clinic-level molecular testing that was previously available only at reference laboratories.

### 2. Decentralization of Diagnostics

The COVID-19 pandemic permanently shifted expectations around point-of-care testing. Both human and veterinary medicine are moving toward decentralized diagnostic models where testing happens where the patient is, rather than at a centralized laboratory. Portable PCR platforms are the natural evolution of this trend for molecular diagnostics.

### 3. One Health Initiatives

The intersection of human, animal, and environmental health — known as the One Health approach — is driving investment in field-deployable diagnostic tools. Zoonotic disease surveillance, antimicrobial resistance monitoring, and food safety enforcement all require portable molecular testing capability, creating new market opportunities for platforms like the CarryOn.

### 4. Emerging Market Growth

Veterinary diagnostic spending in emerging markets is growing at double-digit rates, but these regions often lack the cold chain infrastructure and trained laboratory personnel that traditional PCR systems require. Room-temperature, fully automated platforms are uniquely positioned to serve this rapidly growing segment.

---

## Key Buying Considerations

When evaluating portable PCR analyzers for your practice, consider these factors beyond the specification sheet:

### Total Cost of Ownership

The device price is only part of the equation. Factor in per-test consumable costs, maintenance and calibration requirements, refrigeration costs for cold chain reagents, staff training time, and potential lost revenue from reagent waste due to expiration.

### Test Menu Roadmap

Ask manufacturers about planned test panel additions. A platform with a growing test menu protects your investment over time. Yinrui Bio continuously develops new [test chip panels](/en/products/test-chips/) for the CarryOn platform, expanding the range of detectable diseases.

### Technical Support and Service

Consider the manufacturer's service network in your region. Availability of replacement parts, technical support response time, and local distributor presence all impact the long-term viability of your investment.

### Regulatory Status

Verify that the platform holds appropriate certifications for your market. CE marking, FDA clearance, and local regulatory approvals vary by region. The CarryOn device and test reagent kits do not currently hold CE certification.

---

## The Bottom Line: PCR vs. Immunoassay for Veterinary Clinics

The most critical distinction in this comparison is between **true PCR molecular diagnostics** (CarryOn, ZYTCA UlfaQ) and **immunoassay-based systems** (IDEXX, Zoetis, BioNote).

PCR detects the pathogen's genetic material (nucleic acid), making it far more sensitive and specific than immunoassay methods, which rely on detecting antigens or antibodies. PCR can identify infections earlier in the disease course, detect low pathogen loads, and differentiate between closely related pathogens.

Among the true PCR platforms, the [CarryOn](/en/products/carryon-device/) stands alone in offering genuine handheld portability with battery operation and room-temperature reagent storage. For veterinary practices seeking gold-standard molecular diagnostics without the infrastructure requirements of a traditional laboratory, CarryOn represents the most accessible entry point in 2026.

---

## Next Steps

Ready to bring PCR-level diagnostics to your veterinary practice?

- [View the CarryOn Device specifications](/en/products/carryon-device/)
- [Browse available test chips](/en/products/test-chips/)
- [Learn about microfluidic PCR technology](/en/technology/)
- [Request a free demo](/en/contact/)`,
    faqs: [
      {
        q: "Which portable PCR analyzer is best for a small veterinary clinic?",
        a: "For small veterinary clinics, the CarryOn Portable PCR Analyzer offers the best combination of affordability, portability, and molecular-level accuracy. At just 2.0 kg with battery power and room-temperature reagent storage, it requires no lab infrastructure, making it ideal for clinics with limited space and budget.",
      },
      {
        q: "What is the difference between PCR and rapid antigen tests in veterinary diagnostics?",
        a: "PCR (Polymerase Chain Reaction) detects pathogen DNA/RNA with very high sensitivity (as low as 50 copies/test), while rapid antigen tests detect proteins on the pathogen's surface. PCR catches infections earlier, detects lower pathogen loads, and has higher specificity. Rapid tests are faster (10-15 minutes vs. 40-60 minutes for portable PCR) but less accurate.",
      },
      {
        q: "Do I need special training to use a portable PCR analyzer?",
        a: "With the CarryOn system, no training is required. The platform uses pre-loaded microfluidic chips in a fully automated closed system — you simply load the sample, insert the chip, and wait for results. Other benchtop PCR systems like the ZYTCA UlfaQ also minimize training requirements but are not fully automated.",
      },
      {
        q: "How much does a portable veterinary PCR analyzer cost?",
        a: "Portable PCR analyzers for veterinary use typically range from $3,000 to $15,000 for the device, with per-test costs between $15 and $50 depending on the platform and test panel. The CarryOn system is positioned at the lower end of this range, making PCR-level diagnostics accessible to more practices. Contact the manufacturer for current pricing.",
      },
      {
        q: "Can portable PCR analyzers replace sending samples to a reference lab?",
        a: "For many common diagnostic scenarios, yes. Portable PCR analyzers like the CarryOn provide PCR-level accuracy (sensitivity and specificity above 99%) for their available test panels, including canine parvo, distemper, feline FIP, and tick-borne diseases. However, reference labs still offer broader test menus and specialized testing not yet available on portable platforms. Many clinics use portable PCR for urgent diagnostics and reference labs for comprehensive workups.",
      },
    ],
  },
  {
    slug: "pcr-vs-rapid-antigen-test-veterinary-diagnostics",
    title: "PCR vs Rapid Antigen Test for Veterinary Diagnostics: When to Use Each",
    excerpt: "A detailed technical comparison of PCR molecular testing versus rapid antigen immunoassay in veterinary medicine, with clinical scenarios to guide your testing strategy.",
    date: "2026-06-25",
    readTime: "11 min read",
    category: "Clinical Guide",
    coverImage: "/images/products/chip-in-hand.png",
    content: `## Understanding the Two Diagnostic Technologies

Every veterinary professional faces the same fundamental diagnostic question: which testing method will give me the most reliable result for this patient, in this clinical context, within the time I have?

The two dominant point-of-care testing approaches in veterinary medicine are **PCR (Polymerase Chain Reaction)** and **rapid antigen tests (lateral flow immunoassay)**. Each has distinct strengths, limitations, and ideal use cases. Understanding when to deploy each method is crucial for optimal patient care and practice efficiency.

---

## How PCR Testing Works

PCR is a molecular biology technique that amplifies tiny amounts of pathogen DNA or RNA into detectable quantities. The process involves repeated cycles of heating and cooling that cause the target genetic material to replicate exponentially — a single copy can become billions of copies within 30 to 40 thermal cycles.

### The PCR Process in Veterinary Diagnostics:

1. **Sample Collection:** A swab, blood, or tissue sample is collected from the patient
2. **Nucleic Acid Extraction:** DNA/RNA is isolated from the sample matrix
3. **Amplification:** The target genetic sequence is replicated through thermal cycling
4. **Detection:** Fluorescent probes bind to amplified targets, generating a measurable signal
5. **Result Interpretation:** Software analyzes fluorescence curves to determine positive/negative status

With [portable PCR platforms like the CarryOn](/en/products/carryon-device/), all five steps happen automatically inside a sealed [microfluidic chip](/en/technology/). The user simply loads the sample and waits for results — no manual extraction, no pipetting, no expertise required.

### PCR Performance Metrics:
- **Sensitivity:** 95 to 99%+ (can detect as few as 50 copies of target DNA per test)
- **Specificity:** 99%+ (virtually no false positives)
- **Time to Result:** 30 to 60 minutes (portable PCR) or 2 to 6 hours (laboratory PCR)
- **Detection Window:** Can detect infection within hours of pathogen exposure, even before symptoms appear

---

## How Rapid Antigen Tests Work

Rapid antigen tests use lateral flow immunoassay (LFIA) technology — the same principle behind home pregnancy tests. The test strip contains antibodies that bind to specific proteins (antigens) on the pathogen's surface. When a sample containing the target antigen flows across the strip, it creates a visible colored line.

### The Rapid Antigen Test Process:

1. **Sample Collection:** Same as PCR (swab, blood, etc.)
2. **Sample Application:** A few drops of sample (sometimes with buffer solution) are applied to the test strip
3. **Chromatographic Flow:** Sample migrates along the test strip via capillary action
4. **Antigen-Antibody Binding:** If the target antigen is present, it binds to labeled antibodies
5. **Visual Result:** Colored lines appear indicating positive or negative (typically within 10 to 15 minutes)

### Rapid Antigen Test Performance Metrics:
- **Sensitivity:** 55 to 80% (requires higher pathogen loads for detection)
- **Specificity:** 87 to 100% (generally good, but false positives can occur with cross-reacting antigens)
- **Time to Result:** 5 to 20 minutes
- **Detection Window:** Best during peak infection when antigen levels are highest

---

## Side-by-Side Technical Comparison

| Parameter | PCR (Molecular) | Rapid Antigen (Immunoassay) |
|-----------|-----------------|---------------------------|
| **What It Detects** | Pathogen DNA/RNA | Pathogen surface proteins |
| **Sensitivity** | 95-99%+ | 55-80% |
| **Specificity** | 99%+ | 87-100% |
| **Time to Result** | 30-60 min (portable) | 5-20 min |
| **Detection Threshold** | As low as 50 copies | Thousands to millions of copies needed |
| **Early Detection** | Yes (pre-symptomatic) | Limited (needs high antigen load) |
| **Quantitative Data** | Possible (qPCR) | No (qualitative only) |
| **Cross-Contamination Risk** | Low (closed systems) | Very low |
| **Equipment Required** | PCR analyzer + chips | Test strip only |
| **Training Required** | Minimal to none (automated) | Minimal |
| **Cost Per Test** | $15-50 | $5-15 |
| **Cold Chain Required** | Varies (CarryOn: room temp) | Usually room temp |

---

## Clinical Scenarios: When to Use Each Test

### Scenario 1: Emergency Presentation — Puppy with Acute Hemorrhagic Diarrhea

**Recommended: PCR (portable)**

A 12-week-old unvaccinated puppy presents with sudden onset of bloody diarrhea, vomiting, and lethargy. You suspect canine parvovirus (CPV).

**Why PCR is better here:**
- The puppy may be in the early stage of infection where antigen levels are still low
- PCR detects as few as 50 copies of CPV DNA — catching the infection even before peak viral shedding
- False-negative antigen tests in early parvo cases can lead to dangerous delays in treatment
- A confirmed PCR positive gives you confidence to begin aggressive supportive care immediately

**With the CarryOn:** Using the [Canine CDV-CPV-CCoV Triple Test Chip](/en/products/test-chips/canine-triple-screening/), you get results in under 60 minutes while simultaneously screening for distemper and coronavirus — all from a single swab.

---

### Scenario 2: Routine Screening — New Kitten Adoption Intake

**Recommended: Rapid Antigen Test (acceptable) or PCR (ideal)**

A seemingly healthy 4-month-old kitten is surrendered to a shelter. You need FIV/FeLV screening before introducing the kitten to the general population.

**Why rapid antigen may suffice:**
- High-prevalence screening where you need fast turnover (many animals per day)
- Healthy animals at peak shedding age have higher antigen levels, improving test sensitivity
- A positive rapid test result leads to isolation, with PCR confirmation to follow

**Why PCR is ideal:**
- Eliminates false negatives that could allow an infected kitten to enter the general population
- Detects early infections before antibody or antigen levels are detectable by immunoassay
- PCR testing with the [FeLV-FIV-FPV Screening Triple Test Chip](/en/products/test-chips/feline-triple-screening/) simultaneously checks for panleukopenia

---

### Scenario 3: Post-Vaccination Titer Check — Dog with Known Parvo Vaccination

**Recommended: Rapid Antigen Test**

A 2-year-old dog with documented parvo vaccination history presents for an annual wellness check. The owner asks whether their dog is still protected.

**Why rapid antigen is appropriate:**
- Antibody-based tests can confirm the presence of protective antibodies
- Rapid tests designed for titer checking (like SNAP tests) are validated for this purpose
- PCR would not be appropriate here — you are looking for immune response, not active infection

---

### Scenario 4: Multi-Cat Household — One Cat Shows Respiratory Signs

**Recommended: PCR**

One cat in a five-cat household develops sneezing, nasal discharge, and conjunctivitis. You need to identify the pathogen to determine treatment and assess risk to the other cats.

**Why PCR is critical:**
- Multiple pathogens cause identical respiratory symptoms in cats (FHV, FCV, Mycoplasma, Chlamydia)
- PCR can differentiate between these pathogens in a single multiplex test
- Antigen tests may not distinguish between similar respiratory pathogens
- Identifying the specific pathogen guides appropriate antiviral or antibiotic therapy

**With the CarryOn:** The [Feline FHV-FCV-Mycoplasma Respiratory Triple Test Chip](/en/products/test-chips/feline-triple-respiratory/) identifies all three major upper respiratory pathogens from a single oronasal swab in under 60 minutes.

---

### Scenario 5: Field Deployment — Disease Outbreak Investigation

**Recommended: PCR (portable)**

A veterinary epidemiologist investigating a suspected African Swine Fever outbreak at a remote farm needs on-site confirmation before quarantine measures are implemented.

**Why portable PCR is essential:**
- Reference lab results would take days — too slow for outbreak containment
- Antigen tests for ASF have limited sensitivity during early infection stages
- PCR provides the confirmatory evidence needed to justify quarantine and culling decisions
- The CarryOn device's battery operation and room-temperature reagents allow immediate on-site testing

---

## Why PCR Is the Gold Standard

The term "gold standard" in diagnostics refers to the test with the highest combined sensitivity and specificity — the test most likely to give the correct answer. PCR has held this status in molecular diagnostics for decades because it:

1. **Detects the pathogen directly** — not antibodies or antigens that may appear late or disappear early
2. **Amplifies the signal** — even a handful of pathogen DNA copies become detectable
3. **Is highly specific** — primers target unique genetic sequences, virtually eliminating false positives
4. **Works across the entire infection timeline** — from pre-symptomatic to convalescent stages

The traditional limitation of PCR — requiring expensive laboratory equipment and trained technicians — has been effectively eliminated by [portable platforms like the CarryOn](/en/products/carryon-device/). With microfluidic chip technology, the entire PCR workflow is automated and miniaturized into a handheld device.

---

## How Portable PCR Bridges the Gap

The emergence of portable PCR analyzers has fundamentally changed the diagnostic decision tree. Previously, veterinary practices had to choose between:

- **Fast but less accurate** (rapid antigen tests — 10 minutes, 55-80% sensitivity)
- **Accurate but slow** (reference lab PCR — 24-72 hours, 99%+ sensitivity)

Portable PCR now offers a third option:

- **Accurate AND reasonably fast** (portable PCR — 40-60 minutes, 99%+ sensitivity)

For any scenario where diagnostic accuracy directly impacts patient outcomes — emergency presentations, outbreak investigations, shelter intake screening — portable PCR provides the optimal balance of speed and reliability.

---

## Understanding False Negatives and False Positives

### Why False Negatives Matter More in Veterinary Medicine

In most veterinary diagnostic scenarios, a **false negative** (the test says negative when the animal is actually infected) carries far greater risk than a false positive. Consider:

- A false-negative parvovirus result in a shelter setting could allow an infected puppy to enter the general population, triggering an outbreak that infects dozens of animals
- A false-negative FIV test could lead to an infected cat being adopted into a multi-cat household, exposing healthy cats to the virus
- A false-negative African Swine Fever test could delay quarantine measures, allowing the disease to spread to neighboring farms

Rapid antigen tests have a sensitivity as low as 55 to 80%, meaning they miss 20 to 45% of truly positive cases. PCR, with sensitivity above 99%, reduces this miss rate to less than 1%. For high-stakes diagnostic decisions, this difference is clinically significant.

### When False Positives Are a Concern

False positives are generally less dangerous but still problematic. They can lead to unnecessary treatment, client anxiety, and inappropriate quarantine. PCR specificity above 99% makes false positives extremely rare, while antigen tests may show cross-reactivity with related pathogens, producing occasional false positives.

---

## Cost-Effectiveness Analysis: PCR vs. Rapid Tests

While rapid antigen tests have a lower per-test cost ($5 to $15 vs. $15 to $50 for PCR), a comprehensive cost analysis must consider:

### Direct Costs

- **Repeated testing:** When a rapid test is negative but clinical suspicion remains high, you often run a second test or send a sample for confirmatory PCR. The cost of two tests plus reference lab PCR can exceed portable PCR cost for a single definitive result.
- **Treatment costs from delayed diagnosis:** A false-negative rapid test delays diagnosis, which can extend treatment duration and increase hospitalization costs.
- **Outbreak costs:** In shelter settings, a single false-negative intake screening can trigger an outbreak costing thousands of dollars in treatment, quarantine, and lost adoptions.

### Revenue Considerations

- **Client willingness to pay:** Pet owners increasingly understand the value of molecular diagnostics and are willing to pay premium pricing ($75 to $150) for definitive PCR results vs. screening-level antigen results.
- **Competitive differentiation:** Practices offering in-house PCR can command higher diagnostic fees and attract clients who would otherwise seek referral to specialty centers.

---

## Building a Dual Testing Strategy

The most effective veterinary practices don't choose exclusively between PCR and rapid tests. They implement a **dual testing strategy:**

1. **Rapid antigen tests** for high-volume, low-stakes screening (annual wellness checks, routine vaccination verification)
2. **Portable PCR** for high-stakes diagnostics (emergency presentations, shelter intake, outbreak response, cases where false negatives could be dangerous)

This approach maximizes both throughput and diagnostic accuracy while managing costs effectively.

---

## The Future of Veterinary Point-of-Care Testing

The trajectory of veterinary diagnostics is clear: molecular testing is moving to the point of care. Several developments will shape this transition in the coming years:

**Expanding test menus:** As portable PCR platforms mature, manufacturers are rapidly expanding available test panels. New targets including antimicrobial resistance markers, quantitative viral load monitoring, and multi-pathogen syndromic panels will further strengthen the case for in-house molecular testing.

**Integration with practice management software:** Seamless integration between PCR analyzers and electronic medical record systems will streamline workflows and improve diagnostic data utilization, enabling practices to track disease prevalence trends and improve population health management.

**Decreasing per-test costs:** As adoption scales and manufacturing volumes increase, per-test consumable costs will continue to decline, making portable PCR increasingly cost-competitive with rapid antigen testing while maintaining superior accuracy.

For veterinary practices evaluating their diagnostic strategy, the question is no longer whether to adopt point-of-care molecular testing, but when and with which platform.

---

## Learn More

- [Explore the CarryOn portable PCR platform](/en/products/carryon-device/)
- [View all available test chips](/en/products/test-chips/)
- [Understand the microfluidic PCR technology behind CarryOn](/en/technology/)
- [Contact us for a free demo](/en/contact/)`,
    faqs: [
      {
        q: "Is PCR more accurate than rapid antigen tests for veterinary diagnostics?",
        a: "Yes. PCR has a sensitivity of 95-99%+ and specificity above 99%, while rapid antigen tests typically show 55-80% sensitivity and 87-100% specificity. PCR detects pathogen DNA/RNA directly and can identify infections with pathogen loads as low as 50 copies, whereas antigen tests require thousands to millions of copies for detection.",
      },
      {
        q: "How long does a portable PCR test take compared to a rapid antigen test?",
        a: "Rapid antigen tests deliver results in 5-20 minutes, while portable PCR analyzers like the CarryOn take under 60 minutes. Traditional laboratory PCR takes 24-72 hours including transport time. Portable PCR offers a practical middle ground — significantly faster than lab PCR while maintaining gold-standard accuracy.",
      },
      {
        q: "Can a rapid antigen test give a false negative for canine parvovirus?",
        a: "Yes, and this is a significant clinical concern. Rapid antigen tests can produce false negatives in early stages of parvovirus infection when viral shedding is still low, and also in peracute cases. Studies show antigen test sensitivity for CPV ranges from 55-80%. PCR testing is recommended when parvo is strongly suspected but the antigen test is negative.",
      },
      {
        q: "Should veterinary clinics use both PCR and rapid antigen tests?",
        a: "Yes, a dual testing strategy is recommended. Use rapid antigen tests for high-volume, routine screening (wellness checks, vaccination verification) where speed matters most. Use PCR for critical diagnostics — emergency presentations, shelter intake, outbreak investigations — where false negatives could endanger the patient or other animals. This balances throughput, accuracy, and cost.",
      },
      {
        q: "Does portable PCR require refrigerated reagents?",
        a: "Not all portable PCR platforms require refrigeration. The CarryOn system uses microfluidic chips with pre-loaded, room-temperature-stable reagents, eliminating the need for cold chain logistics. This makes it particularly suitable for field deployment, remote clinics, and regions where cold chain infrastructure is limited. Some other PCR systems may require refrigerated reagents.",
      },
    ],
  },
  {
    slug: "how-to-set-up-point-of-care-pcr-testing-veterinary-clinic",
    title: "How to Set Up Point-of-Care PCR Testing in Your Veterinary Clinic",
    excerpt: "A step-by-step practical guide for veterinary practice owners looking to bring molecular PCR diagnostics in-house, covering equipment, space, training, workflow integration, and ROI analysis.",
    date: "2026-06-18",
    readTime: "13 min read",
    category: "Practice Guide",
    coverImage: "/images/products/microfluidic-chips.jpg",
    content: `## The Case for In-House PCR Testing

Veterinary practices that bring molecular diagnostics in-house gain a powerful competitive advantage. In-house PCR testing transforms your practice from a sample collection and referral service into a complete diagnostic center capable of delivering gold-standard results within the same appointment.

The benefits are measurable:

- **Faster treatment decisions:** Results in under 60 minutes instead of 24 to 72 hours waiting for reference lab results
- **Improved patient outcomes:** Earlier diagnosis means earlier treatment initiation, particularly critical for conditions like canine parvovirus and feline FIP
- **Increased revenue:** Diagnostic testing becomes a direct revenue stream rather than a referral to an outside lab
- **Client satisfaction:** Pet owners receive answers during their visit, reducing anxiety and improving compliance
- **Competitive differentiation:** Position your practice as a technology leader in your market area

This guide walks you through everything you need to set up point-of-care PCR testing in your veterinary clinic, from equipment selection to workflow integration and ROI analysis.

---

## Step 1: Choose the Right PCR Platform

The first and most critical decision is selecting the right PCR analyzer for your practice. Consider these factors:

### Portability vs. Throughput

Do you need a handheld device that can move between examination rooms, or a benchtop unit that stays in one location? For most veterinary clinics, a portable platform offers maximum flexibility.

The [CarryOn Portable PCR Analyzer](/en/products/carryon-device/) weighs just 2.0 kg and operates on battery power, meaning it can be used anywhere in your facility — or taken on farm calls and house visits. No dedicated laboratory space is required.

### Test Menu

Ensure the platform covers the diseases most relevant to your patient population:

- **Small animal practices:** Canine parvo, distemper, respiratory panels, tick-borne diseases; feline FIP, FeLV/FIV, upper respiratory infections
- **Mixed practices:** Add livestock panels (e.g., African Swine Fever, PRRSV)
- **Shelter medicine:** Prioritize intake screening panels (canine triple, feline triple)

The CarryOn platform offers [comprehensive test chip panels](/en/products/test-chips/) covering all major companion animal diseases, with new panels continually in development.

### Automation Level

Fully automated platforms dramatically reduce training requirements and human error risk. Look for systems where the entire workflow — extraction, purification, amplification, and detection — happens inside a sealed consumable with no manual intervention.

### Reagent Storage Requirements

Cold chain requirements add complexity and cost. Platforms with room-temperature reagent storage (like the CarryOn) eliminate the need for dedicated refrigeration and reduce waste from expired reagents.

---

## Step 2: Space and Infrastructure Requirements

One of the greatest advantages of modern portable PCR platforms is the minimal space they require. Here's what you'll need:

### For Portable PCR Systems (e.g., CarryOn):

**Minimum Space:** A clean counter surface approximately 50cm x 40cm — essentially the footprint of a laptop. No dedicated room required.

**Environmental Requirements:**
- Standard room temperature (15-30 degrees C)
- No special ventilation or biosafety cabinet needed (closed-system testing)
- Away from direct sunlight
- Near a power outlet for charging (though the device operates on battery during testing)

**Storage Space:**
- One shelf or cabinet drawer for [test chip inventory](/en/products/test-chips/) (room temperature storage)
- One small shelf for [sampling accessories](/en/products/accessories/) (swabs, transport tubes)

**Waste Disposal:**
- Standard biohazard waste container for used chips and swabs
- No chemical waste — all reagents are contained within the sealed chip

### For Benchtop PCR Systems:

**Minimum Space:** Dedicated counter space of approximately 1m x 0.7m, plus adjacent space for sample preparation if the system requires manual extraction steps.

**Additional Requirements:**
- Dedicated power supply (some systems require uninterrupted power)
- Temperature-controlled storage (if reagents require refrigeration)
- Possibly a separate preparation area to prevent contamination

**The Bottom Line:** If space is a constraint — as it is in most veterinary clinics — a fully automated portable platform eliminates the need for a dedicated laboratory room entirely.

---

## Step 3: Training Your Team

### With Fully Automated Systems (CarryOn):

Training time: **30 minutes to 1 hour**

The CarryOn platform is designed for use by any staff member, regardless of laboratory experience. The complete training program consists of:

1. **Sample collection technique** (5-10 minutes) — Proper swab technique for oral, nasal, and rectal samples; blood collection for applicable tests
2. **Loading the chip** (5 minutes) — Adding the sample to the microfluidic chip reservoir
3. **Operating the device** (10 minutes) — Inserting the chip, starting the test, reading the touchscreen results
4. **Result interpretation** (10 minutes) — Understanding positive/negative results, when to retest, when to refer
5. **Maintenance** (5 minutes) — Charging the device, storing chips, basic cleaning

Recommended approach: Train 2-3 staff members as primary operators, with all veterinarians trained on result interpretation.

### With Manual/Semi-Automated Systems:

Training time: **4 to 8 hours** minimum

Systems requiring manual extraction steps demand significantly more training:

1. Pipetting technique and accuracy
2. Sample preparation protocols
3. Contamination prevention procedures
4. Equipment calibration and maintenance
5. Quality control procedures
6. Troubleshooting common issues

---

## Step 4: Integrate PCR Into Your Clinical Workflow

Successful implementation requires thoughtful integration into existing clinical workflows. Here's a recommended workflow model:

### Pre-Visit Preparation:
- Review appointment notes for presenting complaints that may warrant PCR testing
- Ensure [test chips](/en/products/test-chips/) are stocked for expected tests
- Verify device is charged (if using battery-powered platform)

### During the Appointment:

**Minute 0-5:** Patient history and physical examination. Identify need for diagnostic testing.

**Minute 5-10:** Collect sample (swab, blood, etc.) during the examination.

**Minute 10-12:** Load sample into test chip, insert into PCR analyzer, start the test.

**Minute 12-60:** Continue with other appointments while the test runs. The CarryOn device will alert when results are ready.

**Minute 60-65:** Review results on the device touchscreen. Transfer results via WiFi to patient records.

**Minute 65-75:** Callback or in-person result discussion with pet owner. Begin treatment if indicated.

### Key Integration Tips:

1. **Run the test early in the appointment** — this allows the PCR cycle to complete while you see other patients or complete the examination
2. **Designate a testing area** — even with portable devices, having a consistent location reduces errors
3. **Create a test ordering protocol** — establish clear guidelines for which presentations warrant PCR testing vs. rapid antigen testing
4. **Document results systematically** — use WiFi transfer or manual entry to ensure results enter the medical record

---

## Step 5: Build Your Test Chip Inventory

Start with the panels that address your most common clinical needs:

### Essential Starter Panel for Small Animal Practices:

| Priority | Test Chip | Key Use Case |
|----------|-----------|-------------|
| 1 | [Canine CDV-CPV-CCoV Triple](/en/products/test-chips/canine-triple-screening/) | Puppy intake, diarrhea workup, shelter screening |
| 2 | [Feline FeLV-FIV-FPV Screening](/en/products/test-chips/feline-triple-screening/) | Kitten intake, adoption screening, annual testing |
| 3 | [Feline FHV-FCV-Mycoplasma Respiratory](/en/products/test-chips/feline-triple-respiratory/) | Upper respiratory infections |
| 4 | [Canine CPIV-CAV-CIV Respiratory](/en/products/test-chips/canine-triple-respiratory/) | Kennel cough differential |
| 5 | [Canine Babesia-Ehrlichia-Leptospira](/en/products/test-chips/canine-tick-borne/) | Tick-borne disease screening |

### Recommended Inventory Levels:
- **High-turnover tests** (parvo, FIV/FeLV): 10-20 chips on hand
- **Moderate-turnover tests** (respiratory, tick-borne): 5-10 chips on hand
- **As-needed tests** (specialized panels): 3-5 chips on hand

All CarryOn test chips store at room temperature with a 12-month shelf life, making inventory management straightforward.

---

## Step 6: Cost Analysis and ROI

### Equipment Investment:

| Item | Estimated Cost | Notes |
|------|---------------|-------|
| CarryOn PCR Analyzer | $3,000-5,000 | One-time purchase |
| Initial Test Chip Inventory | $500-1,500 | 30-50 chips assorted |
| Sampling Accessories | $100-200 | Swabs, transport tubes |
| **Total Initial Investment** | **$3,600-6,700** | |

### Revenue Per Test:

The typical billing structure for in-house PCR testing:

- **Your cost per test:** $15-30 (chip cost)
- **Client billing per test:** $75-150 (typical market rate)
- **Gross margin per test:** $45-120

### Break-Even Analysis:

| Scenario | Tests/Month | Monthly Revenue | Monthly Cost (chips) | Monthly Profit | Months to Break Even |
|----------|------------|----------------|---------------------|---------------|---------------------|
| Conservative | 10 | $1,000 | $250 | $750 | 6-9 |
| Moderate | 25 | $2,500 | $625 | $1,875 | 2-4 |
| Active | 50 | $5,000 | $1,250 | $3,750 | 1-2 |

### Hidden Revenue Benefits:

Beyond direct testing revenue, in-house PCR testing generates additional value:

1. **Reduced referral lab costs:** You retain revenue previously sent to outside laboratories
2. **Faster treatment initiation:** Earlier diagnosis leads to shorter treatment courses and better outcomes, improving client retention
3. **Increased case detection:** Convenient in-house testing lowers the barrier to testing, resulting in more tests ordered per patient visit
4. **Client loyalty:** Practices offering advanced diagnostics retain clients who might otherwise seek referral centers
5. **Shelter contracts:** Shelters and rescue organizations increasingly require PCR testing for intake screening — position your practice as a testing partner

---

## Step 7: Quality Assurance and Compliance

### Daily Operations:
- Verify device charge level at the start of each day
- Check chip inventory and expiration dates weekly
- Ensure sample collection supplies are stocked
- Clean the device exterior according to manufacturer guidelines

### Record Keeping:
- Log every test performed (date, patient, test type, result, operator)
- Maintain lot numbers for traceability
- Document any unusual results or device messages
- Keep calibration/maintenance records

### Quality Control:
- Run positive and negative controls periodically per manufacturer recommendations
- Compare in-house results with reference lab results on a sample of cases
- Monitor for trends in positivity rates that might indicate testing issues
- Participate in external quality assurance programs if available

### Regulatory Compliance:
- Ensure your facility's veterinary license covers in-house diagnostics
- Confirm the regulatory documents required for the destination market before sale
- Follow local regulations for biohazard waste disposal
- Keep Safety Data Sheets (SDS) accessible for any chemical components

---

## Step 8: Marketing Your New Capability

Once your PCR testing program is established, communicate the capability to your client base:

### Internal Marketing:
- Train reception staff to mention PCR testing availability during appointment scheduling
- Create examination room signage highlighting "Same-Day PCR Results"
- Add in-house PCR testing to your services menu and website

### External Marketing:
- Update your Google Business Profile with "PCR testing" and "molecular diagnostics" services
- Post educational content about PCR testing benefits on social media
- Reach out to local shelters and rescue organizations about intake screening partnerships
- Offer introductory pricing for the first month to build testing volume

---

## Common Concerns and Solutions

### "We're too small for PCR testing."

With portable platforms like the CarryOn (2.0 kg, no lab required), even solo practitioners can offer PCR testing. The minimal space requirements and zero-training operation make it feasible for any practice size.

### "The upfront cost is too high."

At $3,000-5,000 for the device, the CarryOn system costs less than most ultrasound machines. With gross margins of $45-120 per test, most practices recoup their investment within 2-6 months.

### "We don't run enough tests to justify it."

In-house PCR testing actually increases testing volume. When results are available in 60 minutes instead of days, veterinarians order more tests because the results are clinically actionable during the appointment.

### "Our staff doesn't have laboratory training."

The CarryOn's fully automated, closed-system design requires no laboratory training. A 30-minute training session is sufficient for any staff member.

---

## Getting Started

Bringing PCR testing to your veterinary clinic is more accessible than ever. The [CarryOn Portable PCR Analyzer](/en/products/carryon-device/) eliminates the traditional barriers of cost, space, training, and infrastructure.

### Your Action Plan:

1. **Assess your needs** — Identify the 3-5 diseases you most commonly need to diagnose
2. **[Request a demo](/en/contact/)** — See the CarryOn in action and evaluate it for your practice
3. **Order your starter kit** — Device plus initial test chip inventory
4. **Train your team** — 30-minute training session for operators
5. **Start testing** — Begin with high-impact cases and expand from there

---

## Additional Resources

- [CarryOn Device: Full Technical Specifications](/en/products/carryon-device/)
- [Complete Test Chip Catalog](/en/products/test-chips/)
- [Microfluidic PCR Technology Explained](/en/technology/)
- [Download the Product Catalog](/en/contact/)`,
    faqs: [
      {
        q: "How much space do I need for a point-of-care PCR testing setup?",
        a: "With a portable PCR system like the CarryOn, you need approximately 50cm x 40cm of clean counter space — about the size of a laptop. No dedicated laboratory room, special ventilation, or biosafety cabinet is required. Test chips store at room temperature, so a single shelf or drawer for inventory is sufficient. Benchtop PCR systems require more space (approximately 1m x 0.7m) plus potential refrigeration for reagents.",
      },
      {
        q: "How long does it take to train staff on point-of-care PCR?",
        a: "With fully automated platforms like the CarryOn, training takes approximately 30 minutes to 1 hour, covering sample collection, chip loading, device operation, and result interpretation. No laboratory background is needed. Systems requiring manual extraction steps typically need 4-8 hours of training, including pipetting technique and contamination prevention.",
      },
      {
        q: "What is the ROI for adding PCR testing to a veterinary clinic?",
        a: "Most veterinary clinics achieve ROI within 2-6 months. With a device investment of $3,000-5,000 and per-test margins of $45-120 (billing $75-150 per test against $15-30 chip cost), practices running just 10 tests per month generate approximately $750 in monthly profit. Higher-volume practices can reach break-even in as little as 1-2 months.",
      },
      {
        q: "Do I need a separate laboratory room for in-house PCR testing?",
        a: "No, not with closed-system portable PCR platforms. The CarryOn analyzer's sealed microfluidic chips contain all reagents and perform the entire PCR process within the chip, eliminating contamination risk. You can operate the device in any examination room, treatment area, or reception counter. Traditional open-system PCR does require dedicated laboratory space to prevent contamination.",
      },
      {
        q: "Which PCR tests should a veterinary clinic start with?",
        a: "Start with the tests that address your most common clinical presentations: (1) Canine CDV-CPV-CCoV triple for puppy parvo workups, (2) Feline FeLV-FIV-FPV for adoption screening, (3) Feline respiratory triple for upper respiratory infections. These three panels cover the highest-volume diagnostic needs in most small animal practices. Add tick-borne disease and canine respiratory panels as testing volume grows.",
      },
    ],
  },
  // ─── Article 4: Canine Parvovirus Rapid Testing Guide ───
  {
    slug: "canine-parvovirus-rapid-testing-pcr-vs-antigen-guide",
    title: "Canine Parvovirus Testing: PCR vs Antigen Rapid Test — When to Use Which",
    excerpt: "A practical guide for veterinary clinics comparing PCR and antigen-based parvovirus testing. Covers sensitivity, cost per test, turnaround time, and clinical decision protocols.",
    date: "2026-08-02",
    readTime: "8 min read",
    category: "Clinical Guide",
    coverImage: "/images/products/carryon-device.png",
    content: `## The Parvovirus Testing Challenge

Canine parvovirus (CPV-2) remains one of the most common and deadly infectious diseases in young dogs worldwide. Early diagnosis is critical — the difference between a 10% and 90% survival rate often comes down to whether treatment begins within the first 12-24 hours of clinical signs.

Yet the two most common testing methods — point-of-care antigen tests and PCR — have very different performance characteristics that affect clinical decisions.

---

## Antigen Rapid Tests: The First-Line Screen

Lateral flow antigen tests (SNAP Parvo, Witness Parvo, VetScan Parvo) detect CPV-2 antigens in fecal samples. They are the most widely used first-line diagnostic tool.

| Metric | Antigen Rapid Test |
|---|---|
| Sensitivity | 80-95% (varies by viral shedding stage) |
| Specificity | 95-99% |
| Time to result | 8-10 minutes |
| Cost per test | $8-$15 |
| Sample type | Fecal swab |
| Equipment needed | None — standalone test kit |

**When antigen tests fail:** False negatives occur most commonly in the first 1-3 days of infection (before peak viral shedding) and in vaccinated dogs tested within 5-12 days post-vaccination. A negative antigen test in a puppy with classic parvo symptoms (acute vomiting, bloody diarrhea, leukopenia) should trigger a PCR confirmation.

## Point-of-Care PCR: The Confirmation Standard

Portable PCR analyzers bring molecular-level sensitivity to the clinic floor. For parvovirus specifically, PCR detects viral DNA rather than viral protein — making it sensitive to much lower viral loads.

| Metric | Point-of-Care PCR |
|---|---|
| Sensitivity | 98-99.5% |
| Specificity | 99-100% |
| Time to result | 30-60 minutes |
| Cost per test | $25-$45 (reagent + amortized instrument) |
| Sample type | Fecal swab or rectal swab |
| Equipment needed | Portable PCR analyzer |

PCR catches the cases that antigen tests miss: early-stage infections, low-shedding variants, and the ambiguous cases where clinical signs suggest parvo but the SNAP test is negative.

## Clinical Decision Protocol

A practical two-tier testing protocol for busy clinics:

**Tier 1 — Antigen rapid test** for all puppies presenting with acute GI signs. If positive: begin treatment immediately. If negative but clinical suspicion remains high: proceed to Tier 2.

**Tier 2 — PCR confirmation** for antigen-negative cases with: (a) classic parvo clinical signs, (b) known parvo exposure, (c) incomplete vaccination history, or (d) leukopenia on CBC. PCR result in 30-60 minutes allows same-visit treatment decisions.

This protocol catches >99% of true parvo cases while avoiding unnecessary PCR costs on clear-cut antigen-positive cases.

## Cost Analysis: Adding PCR to Your Practice

The economics of point-of-care PCR have improved dramatically. A portable PCR analyzer costs $8,000-$25,000 depending on the platform, with per-test reagent costs of $15-$25. At 5 PCR tests per week, the instrument pays for itself within 6-12 months through reduced reference lab costs and faster clinical decisions.

For clinics seeing 3+ suspected parvo cases per week (shelters, emergency practices, high-volume puppy clinics), the ROI is even faster — and the clinical value of same-hour results is immeasurable.

## The Yinrui CarryOn Advantage

The <a href="/point-of-care-animal-testing">Yinrui CarryOn portable PCR platform</a> delivers parvovirus results in under 45 minutes with 99.2% sensitivity. The compact form factor fits on any exam room counter, and the pre-loaded parvo test cartridge requires zero sample preparation — insert the swab, close the lid, press start.

Combined with our multi-pathogen panels (CDV-CPV-CCoV triple, feline FeLV-FIV-FPV), a single CarryOn unit handles the most common molecular diagnostics in small animal practice.

<a href="/contact">Contact our veterinary diagnostics team</a> for a demo unit and trial pricing. We offer a 30-day evaluation program for qualifying veterinary practices.
`,
    faqs: [
      {
        q: "Can a vaccinated puppy test positive for parvovirus on a SNAP test?",
        a: "Yes. Modified live parvovirus vaccines can cause false-positive SNAP antigen results for 5-12 days post-vaccination. If a recently vaccinated puppy tests positive on an antigen test but has mild or no clinical signs, PCR testing can distinguish vaccine-strain shedding from true wild-type infection. This is one of the most common reasons clinics add PCR to their diagnostic toolkit.",
      },
      {
        q: "How soon after infection can PCR detect parvovirus?",
        a: "PCR can detect parvovirus DNA in fecal samples as early as 3-4 days post-exposure, which is 1-3 days before clinical signs appear and 2-4 days before antigen tests become reliably positive. This early detection window is particularly valuable in shelter environments where exposed-but-asymptomatic puppies need rapid triage.",
      },
      {
        q: "Is point-of-care PCR as accurate as reference lab PCR?",
        a: "Modern point-of-care PCR platforms achieve sensitivity and specificity within 1-2% of reference laboratory real-time PCR. The Yinrui CarryOn platform uses the same real-time fluorescence detection technology as reference labs. The main difference is throughput — a reference lab processes hundreds of samples per day, while a point-of-care unit handles 1-4 samples simultaneously. For clinical decision-making, the accuracy is equivalent.",
      },
    ],
  },
  // ─── Article 5: PCR vs ELISA for Veterinary Diagnostics ───
  {
    slug: "pcr-vs-elisa-veterinary-diagnostics-comparison",
    title: "PCR vs ELISA for Veterinary Diagnostics: Accuracy, Speed & Cost Comparison Guide",
    excerpt: "A comprehensive comparison of PCR and ELISA for veterinary diagnostics, covering sensitivity, specificity, cost per test, turnaround time, sample types, and clinical use cases including canine parvovirus, FeLV/FIV, avian influenza, and ASF.",
    date: "2026-09-04",
    readTime: "10 min read",
    category: "Diagnostic Technology",
    coverImage: "/images/products/carryon-device.png",
    content: `## PCR vs ELISA in Veterinary Diagnostics: A Manufacturer's Perspective

Choosing between PCR and ELISA is one of the most consequential decisions a veterinary diagnostic laboratory or clinical practice makes. Both technologies have served animal health for decades, but they answer fundamentally different biological questions — and confusing the two leads to misdiagnosis, delayed treatment, and unnecessary cost.

At [Ningbo Inarray Biomedical Systems](/en/about/), we develop portable PCR platforms for point-of-care veterinary use. We work daily with diagnostic laboratories, large animal farms, and companion animal clinics across Asia, Europe, and emerging markets. This guide reflects what we've learned about when each technology excels — and where each falls short.

---

## What Are PCR and ELISA, and What Does Each Detect?

### PCR (Polymerase Chain Reaction)

PCR is a molecular biology technique that detects **pathogen nucleic acid** — the DNA or RNA of a virus, bacterium, or parasite. The process works by:

1. Extracting nucleic acid from the patient sample
2. Using short synthetic primers that bind specifically to the target pathogen's genetic sequence
3. Running repeated thermal cycles (heating and cooling) that cause the target sequence to double with each cycle
4. Detecting the amplified product in real-time using fluorescent probes (real-time RT-PCR / qPCR)

Because PCR amplifies the target exponentially — a single DNA copy can become billions within 40 cycles — it achieves extraordinary detection sensitivity. A positive result means the pathogen's genetic material is present in the sample, regardless of the immune status of the host or the stage of infection.

**What PCR detects:** Pathogen DNA/RNA (direct evidence of infection)

### ELISA (Enzyme-Linked Immunosorbent Assay)

ELISA is a biochemical technique that detects either:

- **Antigens** (proteins from the pathogen) — used to confirm active infection
- **Antibodies** (proteins from the host's immune system) — used to assess immune status or prior exposure

The standard ELISA format uses antibody-coated microplate wells to capture the target, followed by an enzyme-conjugated secondary antibody and a colorimetric substrate that produces a measurable color change proportional to the concentration of the target.

ELISA platforms range from manual 96-well plate assays in reference laboratories to automated plate readers and the lateral flow immunoassay (LFIA) rapid tests used at point of care. For this guide, "ELISA" refers broadly to the family of antigen/antibody immunoassay methods.

**What ELISA detects:** Pathogen antigens (active infection) OR host antibodies (immune response / prior exposure)

---

## Sensitivity and Specificity: The Core Accuracy Metrics

The most important performance characteristics for any diagnostic test are **sensitivity** (ability to detect true positives) and **specificity** (ability to avoid false positives).

| Metric | PCR | ELISA (Antigen) | ELISA (Antibody) |
|--------|-----|-----------------|------------------|
| **Sensitivity** | 95–99%+ | 70–92% | 85–98% |
| **Specificity** | 98–100% | 87–99% | 90–99% |
| **Detection Target** | Pathogen nucleic acid | Pathogen surface proteins | Host IgG/IgM antibodies |
| **Detection Threshold** | 50–200 copies/mL | 10⁵–10⁷ copies/mL equivalent | Antibody titer dependent |
| **False Negative Risk** | Very low (<2%) | Moderate (8–30%) | Low–moderate (2–15%) |
| **False Positive Risk** | Very low (<1%) | Low–moderate (1–13%) | Low (1–10%) |

### Why PCR Outperforms ELISA on Sensitivity

PCR's superiority comes from amplification. Where ELISA must detect the antigen (or antibody) that is physically present in the sample, PCR creates billions of copies of the target sequence from a handful of molecules. This means PCR can detect:

- **Pre-symptomatic infections** — before the pathogen load reaches levels detectable by antigen ELISA
- **Subclinical carriers** — animals shedding low levels of pathogen
- **Resolving infections** — where antigen levels are declining but pathogen nucleic acid persists
- **Immunocompromised patients** — where antibody responses may be blunted, making antibody ELISA unreliable

For canine parvovirus (CPV-2), published studies report antigen ELISA sensitivity of 70–82% in naturally infected dogs tested in the first 48 hours of clinical signs. PCR sensitivity in the same period exceeds 98%. This gap narrows at peak shedding (days 3–7) but never closes entirely.

---

## Speed: Time to Result Comparison

| Platform | Time to Result | Throughput |
|----------|---------------|------------|
| Point-of-care antigen ELISA (lateral flow) | 5–15 minutes | 1–4 samples |
| Automated laboratory ELISA (96-well plate) | 2–4 hours | 96 samples per plate |
| Portable PCR (e.g., CarryOn) | 30–60 minutes | 1–4 samples |
| Benchtop laboratory PCR | 2–4 hours | 8–96 samples |
| Reference laboratory PCR (including transport) | 24–72 hours | High volume |

For point-of-care diagnostics, the relevant comparison is **lateral flow ELISA vs. portable PCR**:

- ELISA lateral flow: 5–15 minutes, lower accuracy
- Portable PCR (CarryOn): under 60 minutes, PCR-level accuracy

The 45-minute difference between a rapid antigen test and portable PCR is clinically manageable. In most emergency presentations, the treating veterinarian needs 30–45 minutes to complete physical examination, initiate IV access, and begin supportive care regardless of test results. A CarryOn PCR result is typically available before the initial stabilization is complete.

---

## Cost Per Test: Full Economic Picture

Cost comparisons between PCR and ELISA are frequently misleading because they compare only reagent costs while ignoring repeat testing, confirmatory testing, and downstream clinical costs.

| Cost Factor | PCR | ELISA |
|-------------|-----|-------|
| **Reagent cost per test** | $15–50 | $5–15 (lateral flow); $2–8 (plate assay, amortized) |
| **Equipment cost** | $3,000–25,000 (portable); $20,000–80,000 (benchtop) | $0 (lateral flow); $5,000–25,000 (plate reader) |
| **Cold chain requirement** | No (CarryOn room-temp chips) | Sometimes (lateral flow varies; plates usually yes) |
| **Repeat testing rate** | Low (<5% clinically indicated re-tests) | High (15–30% due to false negatives requiring confirmation) |
| **Confirmatory PCR after ELISA false negative** | N/A | Adds $30–100 per case via reference lab |
| **Effective cost per reliable result** | $20–60 | $15–80 (when repeat and confirmatory testing is factored) |

The true cost of a false-negative ELISA in a shelter setting can run into thousands of dollars. A single missed parvovirus case that seeds an outbreak may require isolation of 20–50 animals, extended treatment, and lost adoptions — costs that dwarf any savings from choosing a cheaper test.

---

## Equipment and Infrastructure Requirements

| Requirement | Point-of-Care PCR (CarryOn) | Benchtop ELISA | Laboratory PCR |
|-------------|----------------------------|----------------|----------------|
| **Footprint** | 2 kg handheld | 5–15 kg benchtop | Full lab bench |
| **Power** | Battery (3.5 hrs) + AC | AC mains | AC mains |
| **Cold chain** | Not required (room temp chips) | Often required | Often required |
| **Trained operator** | Minimal (30 min training) | Moderate (2–4 hrs) | Extensive |
| **Biosafety requirements** | None (closed system) | BSL-2 recommended | BSL-2 required |
| **LIS/software integration** | WiFi result export | Plate reader software | Lab software |

The [CarryOn portable PCR analyzer](/en/products/carryon-device/) was specifically engineered to eliminate laboratory infrastructure requirements. Its sealed microfluidic chip design means the entire workflow — nucleic acid extraction, purification, amplification, and fluorescence detection — occurs inside a single disposable. No pipetting, no extraction column, no open tube handling. The result is a platform that can be operated on a farm, in a shelter intake area, or at a field disease investigation site with the same reliability as a reference laboratory.

---

## Sample Types: What Each Technology Accepts

| Sample Type | PCR | Antigen ELISA | Antibody ELISA |
|-------------|-----|---------------|----------------|
| Nasal/oropharyngeal swab | Excellent | Good (respiratory viruses) | Not applicable |
| Rectal/fecal swab | Excellent | Good (enteric viruses) | Not applicable |
| Whole blood / EDTA blood | Excellent | Good (systemic viruses) | Excellent |
| Serum/plasma | Good | Good | Excellent |
| Tissue biopsy | Excellent | Moderate | Not typically used |
| Milk | Good (mastitis pathogens) | Moderate | Good (brucellosis Ab) |
| Environmental swabs | PCR only | Not suitable | Not applicable |

PCR's ability to work with **environmental swabs** is a critical advantage in biosecurity investigations. During African Swine Fever (ASF) outbreak response, environmental surface sampling of transport vehicles, loading docks, and housing areas using PCR can map contamination routes that serological methods cannot address at all.

---

## Veterinary Applications: Disease-by-Disease Analysis

### Canine Parvovirus (CPV-2)

**Recommended primary test: PCR**

CPV-2 is the archetypal case for understanding PCR's advantage over ELISA. Published sensitivity data:

- Antigen ELISA (fecal): 70–82% (days 1–2 post-infection), rising to 85–95% at peak shedding (days 3–7)
- PCR (fecal or rectal swab): 97–99.5% throughout the infection course

Critical clinical scenario: A puppy presents on day 1–2 of clinical signs with acute hemorrhagic gastroenteritis, profound leukopenia, and known exposure to infected dogs. Antigen ELISA negative. PCR positive. The antigen test's false negative at this stage would delay treatment initiation by at least 24 hours while awaiting reference lab results — in parvovirus, that delay can be fatal.

Additionally, PCR allows **strain differentiation** between CPV-2a, CPV-2b, and CPV-2c variants — epidemiological information that antigen ELISA cannot provide.

### Feline Leukemia Virus (FeLV) and Feline Immunodeficiency Virus (FIV)

**FeLV: Start with antigen ELISA, confirm equivocal results with PCR**
**FIV: Antibody ELISA for screening, PCR for kittens and vaccinated cats**

FeLV antigen ELISA (detecting p27 antigen) is well-established with high clinical validation across three decades. For most cats with clear clinical signs and a positive antigen test, ELISA is sufficient. PCR adds value in:

- Regressive FeLV infections (where antigen may be undetectable but proviral DNA persists in bone marrow)
- Distinguishing progressive from regressive infection
- Post-vaccination monitoring

FIV antibody ELISA fails in two important populations:
1. **Kittens under 6 months** with maternal antibodies — passive transfer causes false positives that persist until 6 months of age
2. **Vaccinated cats** — FIV vaccines induce antibodies that are indistinguishable from infection antibodies by ELISA

PCR is the definitive test in both populations, detecting proviral FIV DNA regardless of antibody status.

### Avian Influenza (AI)

**Recommended primary test: rRT-PCR (real-time reverse transcription PCR)**

World Organisation for Animal Health (WOAH, formerly OIE) guidelines designate rRT-PCR as the primary confirmatory test for avian influenza detection. Reasons:

- AI subtypes (H5N1, H5N6, H7N9, etc.) require subtype-specific primers — PCR can be designed to differentiate subtypes in a single multiplex reaction
- During early infection (before peak shedding), antigen ELISA sensitivity is significantly lower than PCR
- Environmental surveillance of poultry facility surfaces and water sources requires PCR — antigen ELISA is not validated for environmental samples
- In commercial poultry operations, PCR's ability to screen pooled cloacal/oropharyngeal swabs allows surveillance of 11 birds per test, dramatically reducing cost per animal

Antigen ELISA retains a role in rapid flock-level screening during outbreak response, where the 5-minute result time is operationally valuable — but positive results must be confirmed by PCR before culling decisions are made.

### African Swine Fever (ASF)

**Recommended: PCR as primary test, no validated ELISA for antigen**

ASF presents a unique case: there is no commercially validated antigen ELISA for routine ASF diagnosis. Antibody ELISA is used for serological surveillance (detecting prior exposure), but:

- Antibodies typically appear 7–10 days after infection — too late to prevent spread during the acute phase
- The peracute and acute forms of ASF kill pigs before robust antibody responses develop
- PCR on blood, spleen, or lymph node samples provides reliable results within 4 hours of sample collection

For farms in ASF-endemic regions or during outbreak investigation, PCR is the only viable real-time diagnostic tool. The ability to deploy a portable PCR unit like CarryOn directly on the farm eliminates the 24–72 hour wait for reference laboratory results, enabling faster quarantine decisions and reducing the risk of further spread.

---

## Point-of-Care PCR vs. Point-of-Care ELISA: The Critical Distinction

The most practically relevant comparison for veterinary clinics is not "lab PCR vs. lab ELISA" but rather **portable PCR vs. lateral flow ELISA** — both are marketed as point-of-care tests, but their performance characteristics differ significantly.

| Feature | Point-of-Care PCR (CarryOn) | Lateral Flow ELISA |
|---------|----------------------------|---------------------|
| **Detection target** | Nucleic acid | Antigen or antibody |
| **Sensitivity** | 95–99%+ | 70–92% |
| **Specificity** | 98–100% | 87–99% |
| **Time to result** | 30–60 minutes | 5–15 minutes |
| **Early detection** | Yes (pre-symptomatic) | Limited |
| **Multiplex capability** | Yes (3–5 targets per chip) | Limited (1–2 targets) |
| **Quantitative data** | Yes (Ct values possible) | No |
| **Operator training** | 30 minutes | 5 minutes |
| **Cold chain needed** | No (CarryOn) | Varies |
| **Cross-reactivity risk** | Very low | Moderate |

The 45-minute speed advantage of lateral flow ELISA comes at the cost of 20–30 percentage points of sensitivity. For a screening test in a low-prevalence population, this trade-off may be acceptable. For high-stakes clinical decisions — shelter intake, outbreak confirmation, guiding treatment in critical patients — it is not.

The [CarryOn point-of-care PCR platform](/en/products/carryon-device/) was designed specifically to address this gap: it brings PCR-level accuracy to point-of-care settings without requiring laboratory infrastructure, trained molecular biologists, or cold chain logistics. At 2.0 kg with 3.5-hour battery life and room-temperature microfluidic chip reagents, it can be used anywhere an antigen test strip can be used — with dramatically better diagnostic performance.

---

## When to Choose ELISA Over PCR

Despite PCR's superior sensitivity for pathogen detection, ELISA remains the preferred choice in several important scenarios:

### 1. Antibody Titer Assessment

PCR detects pathogen DNA/RNA — it cannot measure the host's immune response. For post-vaccination titer checks (e.g., confirming adequate parvo or distemper antibody levels), antibody ELISA or virus neutralization tests are the correct tools. PCR is irrelevant here.

### 2. High-Throughput Herd Serology

For brucellosis surveillance in cattle herds or Marek's disease monitoring in poultry flocks, antibody ELISA processing 96-well plates at $2–8 per sample remains more economical than PCR for population-level seroprevalence surveys.

### 3. Emergency Field Screening with Immediate Quarantine Decisions

When antigen ELISA rapid tests give a positive result in a field setting (e.g., PRRSV in pigs), the 5-minute result time may justify making immediate quarantine decisions while PCR confirmation is pending. In practice, most disease response protocols now require PCR confirmation before definitive culling or movement restriction orders.

### 4. Detecting Toxins and Non-Pathogen Analytes

ELISA is uniquely suited for detecting biological toxins (botulinum toxin, mycotoxins), hormones (progesterone for breeding programs), and acute phase proteins (c-reactive protein, haptoglobin) — targets that PCR cannot address because they are proteins, not nucleic acids.

---

## Diagnostic Algorithm: Combining PCR and ELISA for Maximum Accuracy

The most effective veterinary diagnostic programs use PCR and ELISA as complementary tools rather than alternatives:

**Stage 1 — Initial Screening (Time-sensitive):**
Use lateral flow ELISA for rapid ruling-in. A positive antigen test in a classic presentation (parvo puppy, AI in poultry) provides immediate actionable information to begin treatment or quarantine.

**Stage 2 — Confirmation and Equivocal Resolution:**
Use PCR for ELISA-negative cases with strong clinical suspicion, for regulatory/legal confirmation of outbreak status, and for strain typing or subtype identification.

**Stage 3 — Immune Status Assessment:**
Use antibody ELISA for post-vaccination titer monitoring, seroprevalence surveys, and brucellosis/tuberculosis herd health programs.

This integrated approach — using the [CarryOn PCR platform](/en/products/carryon-device/) for molecular confirmation alongside your existing rapid test capability — provides the most complete and accurate picture of patient and population health.

---

## Summary: PCR vs ELISA at a Glance

| Criterion | Winner | Notes |
|-----------|--------|-------|
| Sensitivity | **PCR** | 95–99% vs. 70–92% for antigen ELISA |
| Specificity | **PCR** | 98–100% vs. 87–99% |
| Speed (point-of-care) | **ELISA** | 5–15 min vs. 30–60 min |
| Early detection | **PCR** | Detects before antigen is measurable |
| Immune status testing | **ELISA** | Antibody ELISA; PCR cannot measure antibodies |
| Multiplex detection | **PCR** | 3–5 targets per test; ELISA limited |
| Environmental sampling | **PCR** | ELISA not validated for environmental swabs |
| Equipment-free use | **ELISA** | Lateral flow strips need no analyzer |
| Cost per result (true) | **Comparable** | PCR higher per test, fewer repeats needed |
| Cold chain requirement | **PCR** | CarryOn chips are room-temperature stable |
| Field deployability | **PCR (CarryOn)** | Battery-powered, handheld, no lab required |

---

## Take the Next Step

Ready to upgrade your veterinary diagnostic capability with point-of-care PCR?

- [Learn about the CarryOn portable PCR analyzer](/en/products/carryon-device/)
- [Browse available veterinary test chip panels](/en/products/test-chips/)
- [Explore the microfluidic technology behind CarryOn](/en/technology/)
- [Contact Yinrui Bio for a demo or distributor inquiry](/en/contact/)`,
    faqs: [
      {
        q: "Is PCR or ELISA more accurate for veterinary diagnostics?",
        a: "PCR is more accurate for detecting active infections, with sensitivity of 95–99% compared to 70–92% for antigen ELISA. PCR detects pathogen DNA/RNA directly, allowing it to identify infections at much lower pathogen loads than antigen ELISA. However, antibody ELISA is the correct tool for measuring immune status and post-vaccination titers — PCR cannot detect antibodies. For the highest diagnostic accuracy in acute infections, PCR is the gold standard.",
      },
      {
        q: "When should I use ELISA instead of PCR in veterinary practice?",
        a: "Choose ELISA over PCR in four main scenarios: (1) Post-vaccination antibody titer checks — PCR cannot measure immune response; (2) High-throughput herd serology for brucellosis or seroprevalence surveys where cost per sample matters more than sensitivity; (3) Emergency field screening when a 5-minute lateral flow result is needed before PCR confirmation can be arranged; (4) Detecting biological toxins, hormones, and acute phase proteins — these are protein analytes that PCR cannot target.",
      },
      {
        q: "How does point-of-care PCR compare to lateral flow ELISA for veterinary clinics?",
        a: "Point-of-care PCR (such as the CarryOn analyzer) offers 95–99% sensitivity versus 70–92% for lateral flow antigen ELISA, meaning PCR catches 15–25% more true positive cases. The trade-off is speed: lateral flow results in 5–15 minutes versus 30–60 minutes for portable PCR. For most emergency clinical decisions, the 45-minute difference is manageable, while the accuracy gain is significant. Clinics dealing with high-stakes diagnoses — shelter intake, outbreak confirmation, critical patients — benefit most from portable PCR.",
      },
      {
        q: "Can PCR and ELISA be used together in a veterinary diagnostic protocol?",
        a: "Yes, and this combined approach gives the best results. Use lateral flow antigen ELISA for rapid initial screening — a positive result is actionable immediately. Use PCR for ELISA-negative cases with strong clinical suspicion, for regulatory confirmation, and for strain typing. Use antibody ELISA separately for immune status assessment and seroprevalence surveys. Most advanced veterinary practices use all three in a tiered protocol, with portable PCR as the confirmatory standard for molecular diagnostics.",
      },
      {
        q: "What is the cost difference between PCR and ELISA per test in veterinary diagnostics?",
        a: "Lateral flow ELISA rapid tests cost $5–15 per test with no equipment investment. Portable PCR reagent chips cost $15–50 per test, plus a one-time analyzer cost of $3,000–25,000. However, the effective cost per reliable result is comparable: ELISA's 15–30% false negative rate means many cases require a second ELISA or confirmatory PCR via reference lab ($30–100 additional). When repeat testing is factored in, the true cost per definitive result is often $20–80 for ELISA versus $20–60 for in-house PCR.",
      },
    ],
  },
  // ─── Article 6: Rapid Test Kits vs Lab Testing for Animal Disease Diagnosis ───
  {
    slug: "rapid-test-kit-vs-lab-testing-veterinary-diagnostics-guide",
    title: "Rapid Test Kits vs Lab Testing in Veterinary Diagnostics: When to Use Each",
    excerpt: "A comprehensive guide comparing rapid test kits and laboratory testing for animal disease diagnosis — covering lateral flow immunoassays, portable PCR, ELISA snap tests, and when to send samples to a reference lab.",
    date: "2026-09-05",
    readTime: "10 min read",
    category: "Diagnostics Guide",
    coverImage: "/images/products/carryon-device.png",
    content: `## Rapid Test Kits vs Lab Testing: The Core Trade-Off

The fundamental choice in veterinary diagnostics is not which test is "better" — it is which test is right for this patient, at this moment, given what you need to know.

Rapid test kits deliver results in 5 to 20 minutes at the point of care, enabling same-visit treatment decisions. Traditional laboratory testing takes 24 to 72 hours but offers broader test menus, higher throughput, and specialized methods like culture and sensitivity or histopathology that no rapid kit can replicate.

Portable PCR analyzers — including the CarryOn platform developed by [Ningbo Inarray Biomedical Systems](/en/about/) — represent a third category that has fundamentally changed this equation: molecular-level accuracy delivered at the point of care in under 60 minutes, without laboratory infrastructure.

Understanding when each approach is appropriate is one of the most consequential diagnostic decisions a veterinary professional makes daily.

---

## Types of Rapid Test Kits in Veterinary Medicine

### 1. Lateral Flow Immunoassay (LFIA) — "Snap Tests"

Lateral flow immunoassay strips are the most widely used rapid diagnostic format in companion animal practice. Tests like the IDEXX SNAP 4Dx Plus, Witness Parvo, and VetScan FIV/FeLV Combo fall into this category.

**How they work:** Antibodies conjugated to colored particles are pre-loaded onto a nitrocellulose membrane. When a sample flows across the membrane, target antigens or antibodies bind to the conjugated antibodies, creating a visible colored line at the test zone. Results appear in 5 to 15 minutes with no equipment beyond the test strip itself.

**Performance profile:**
- Sensitivity: 55–88% depending on the target pathogen and infection stage
- Specificity: 87–99%
- Time to result: 5–15 minutes
- Cost per test: $8–20
- Equipment needed: None (or automated reader for digital interpretation)
- Training required: Minimal (15–30 minutes)

**Best use cases:** High-volume screening, annual wellness checks, situations where a fast ruling-in result drives an immediate clinical decision, and resource-limited settings where no analyzer is available.

### 2. Portable PCR Analyzers — The Middle Ground

Portable PCR (Polymerase Chain Reaction) analyzers bring the gold standard of molecular diagnostics to the point of care. Platforms like the [CarryOn by Yinrui Bio](/en/products/carryon-device/) integrate nucleic acid extraction, purification, and real-time fluorescence PCR amplification inside a sealed microfluidic chip, producing results in under 60 minutes.

**How they work:** The PCR process amplifies trace amounts of pathogen DNA or RNA exponentially — a single copy becomes billions of copies within 40 thermal cycles. Fluorescent probes bind to the amplified target sequence, generating a detectable signal that the analyzer reads in real time. Critically, portable systems like the CarryOn automate every step: the user loads the sample into the chip and presses start; the device handles extraction, amplification, and detection automatically.

**Performance profile:**
- Sensitivity: 95–99%+
- Specificity: 98–100%
- Time to result: 30–60 minutes
- Cost per test: $25–50 (reagent chip + amortized device cost)
- Equipment needed: Portable PCR analyzer (2.0 kg, battery-powered for CarryOn)
- Training required: 30–60 minutes (fully automated operation)

**Best use cases:** Emergency presentations where false negatives are dangerous, shelter intake screening, outbreak confirmation, multiplex detection of several pathogens simultaneously, and field-deployed biosecurity surveillance.

### 3. ELISA Snap Tests — Antigen and Antibody Detection

The ELISA (Enzyme-Linked Immunosorbent Assay) family includes both laboratory plate-based formats and the lateral flow immunoassay "snap tests" described above. In the laboratory context, ELISA typically refers to the 96-well plate format: microplate wells coated with capture antibodies bind the target, a secondary enzyme-conjugated antibody generates a colorimetric signal, and an automated plate reader quantifies results.

**Key distinction from LFIA:** Laboratory ELISA is quantitative, offering optical density values that correlate with pathogen or antibody concentration. LFIA rapid tests are qualitative (positive/negative only).

**Performance profile (laboratory ELISA):**
- Sensitivity: 70–92% (antigen ELISA); 85–98% (antibody ELISA)
- Specificity: 87–99%
- Time to result: 2–4 hours (plus transport if sent to reference lab)
- Cost per test: $2–8 (plate assay per well, amortized) + equipment
- Best use cases: High-throughput herd serology, seroprevalence surveys, vaccine titer monitoring, hormone quantification (progesterone, T4)

---

## Comparison Table: Rapid Tests vs Portable PCR vs Lab Testing

| Feature | LFIA Rapid Test | Portable PCR (CarryOn) | Lab ELISA | Reference Lab PCR |
|---------|----------------|------------------------|-----------|-------------------|
| **Sensitivity** | 55–88% | 95–99%+ | 70–98% | 97–99%+ |
| **Specificity** | 87–99% | 98–100% | 87–99% | 98–100% |
| **Time to Result** | 5–15 min | 30–60 min | 2–4 hrs (+ transport) | 24–72 hrs |
| **Cost Per Test** | $8–20 | $25–50 | $2–8 (volume) | $30–80 |
| **Equipment Needed** | None | Portable analyzer | Plate reader + lab | Full reference lab |
| **Training Required** | Minimal | 30–60 min | Moderate | Extensive |
| **Cold Chain** | Sometimes | No (CarryOn) | Usually | Usually |
| **Multiplex** | Limited | Yes (3–5 targets) | Yes (plate) | Yes |
| **Quantitative** | No | Possible (Ct values) | Yes | Yes |
| **Field Deployable** | Yes | Yes | No | No |
| **Best For** | Fast screening | POC + accuracy | High-volume serology | Specialized/confirmatory |

---

## Disease-Specific Applications

### Canine Parvovirus (CPV-2)

Canine parvovirus is the benchmark case for understanding rapid test limitations. Fecal antigen LFIA tests (SNAP Parvo, Witness Parvo) detect viral capsid protein in fecal samples within 8 to 10 minutes.

**The problem:** In the first 24 to 48 hours of clinical signs — when diagnosis and treatment are most critical — these tests show sensitivity of only 70 to 82%. PCR sensitivity in the same window exceeds 98%. In a puppy presenting with acute hemorrhagic diarrhea, profound leukopenia, and known exposure history, a negative rapid test is not a reliable rule-out.

**Protocol:** Use a rapid antigen test as a first-line screen. If positive: begin aggressive supportive care immediately. If negative but clinical suspicion remains high (leukopenia, classic presentation, exposure history): run portable PCR confirmation before concluding the puppy is parvo-free. The CarryOn [Canine CDV-CPV-CCoV Triple Test Chip](/en/products/test-chips/canine-triple-screening/) simultaneously screens for distemper and coronavirus, catching co-infections with a single sample.

### Feline Leukemia Virus (FeLV) and FIV

FeLV antigen LFIA tests (SNAP FIV/FeLV Combo) are well-validated and appropriate as a primary screening test in most adult cats. FIV antibody LFIA is reliable in unvaccinated adult cats with no prior FIV vaccination history.

**Critical failure modes:** FIV antibody tests are unreliable in two populations: kittens under 6 months with passively transferred maternal antibodies (false positives that persist until 6 months), and cats vaccinated against FIV (vaccine-induced antibodies are indistinguishable from infection antibodies by LFIA). In both populations, PCR detecting proviral FIV DNA is the definitive test.

For FeLV, "regressive" infections — where the cat has cleared antigenemia but harbors proviral DNA — will test negative on antigen ELISA but positive on PCR. Clinically, this distinction matters for bone marrow suppression and lymphoma risk assessment.

### Avian Influenza (AI)

World Organisation for Animal Health (WOAH) guidelines designate real-time reverse transcription PCR (rRT-PCR) as the primary confirmatory test for avian influenza. Antigen LFIA tests provide rapid field screening results in poultry operations, but:

- AI subtypes (H5N1, H5N6, H7N9) require subtype differentiation that LFIA cannot provide
- Sensitivity of antigen LFIA drops significantly during early infection before peak viral shedding
- Environmental swabs from facility surfaces and equipment — critical for biosecurity mapping — are only validated for PCR, not antigen ELISA
- Poultry operations can pool 11 oropharyngeal/cloacal swabs per PCR test, dramatically reducing cost per bird during surveillance

Field deployment of a portable PCR unit on poultry farms enables same-day molecular confirmation, eliminating the 24 to 72 hour wait for reference laboratory results before quarantine decisions are made.

### African Swine Fever (ASF)

ASF occupies a unique position: there is no commercially validated antigen ELISA for routine ASF diagnosis. Antibody ELISA is used for retrospective seroprevalence surveys, but antibodies appear 7 to 10 days post-infection — far too late to prevent acute spread. In peracute and acute ASF cases, pigs frequently die before any antibody response develops.

PCR on blood, spleen, or lymph node samples is the only reliable real-time diagnostic tool for ASF. A portable PCR unit deployed directly on a suspect farm provides on-site results in under 60 minutes, enabling faster quarantine decisions than any laboratory-based protocol can achieve.

---

## When Lab Testing Is Still Necessary

Point-of-care testing — whether rapid LFIA or portable PCR — cannot replace certain reference laboratory capabilities:

### Culture and Sensitivity (C&S)

Bacterial cultures with antibiotic sensitivity panels are essential for:
- Selecting appropriate antibiotic therapy in resistant or recurrent infections
- Confirming specific bacterial species in ambiguous presentations
- Compliance with antimicrobial stewardship guidelines

No rapid test or portable PCR panel replaces the 48 to 72 hour culture and sensitivity protocol. Portable PCR can identify bacterial species by genetic sequence, but cannot determine the minimum inhibitory concentration (MIC) for antibiotic selection.

### Histopathology

Tissue biopsy analysis for neoplasia, granulomatous disease, vasculitis, and other structural pathology requires reference laboratory histology. No molecular test interprets cellular architecture.

### Comprehensive Serology Panels

For epidemiological investigations, regulatory compliance testing, or insurance/travel health certification, validated reference laboratory serology is legally required in most jurisdictions. Regulatory authorities accept PCR results from certified laboratories but not all point-of-care platforms.

### Rare Pathogens and Emerging Diseases

Reference laboratories maintain access to specialized PCR panels for uncommon or emerging pathogens not yet available in portable platforms. When a diagnosis remains elusive after routine testing, a reference lab's comprehensive panel is the appropriate next step.

---

## Portable PCR as the Middle Ground

The most significant development in veterinary point-of-care diagnostics over the past five years is the maturation of portable PCR platforms that genuinely bridge the gap between rapid tests and laboratory analysis.

The [CarryOn portable PCR analyzer](/en/products/carryon-device/) was engineered by [Yinrui Bio's R&D team](/en/about/) specifically to eliminate the traditional barriers to point-of-care molecular diagnostics:

- **No cold chain:** Test chips store at room temperature with a 12-month shelf life, enabling deployment anywhere
- **No laboratory space:** At 2.0 kg with battery operation (3.5-hour runtime), it operates on any exam room counter, in a shelter intake area, or on a farm
- **No specialist training:** Fully automated closed-system operation — sample in, result out — with a 30-minute training requirement
- **Multiplex detection:** A single chip detects 3 to 5 targets simultaneously (e.g., CDV + CPV + CCoV from one swab)
- **Quality system:** The manufacturing facility is ISO 13485 certified; confirm product registration requirements for each destination market

The [microfluidic chip technology](/en/technology/) integrates nucleic acid extraction, purification, and real-time PCR amplification in a single sealed consumable. There is no pipetting, no extraction column handling, and no contamination risk from open-tube operations.

For veterinary practices evaluating whether to invest in portable PCR, the key clinical question is: how often does your current diagnostic approach produce false negatives that delay treatment or allow disease spread? In most practices seeing emergency presentations, shelter intakes, and outbreak-risk cases, the answer justifies the investment within the first two to four months.

---

## Building a Rational Testing Protocol

The most effective veterinary diagnostic programs do not choose between rapid tests and laboratory analysis — they deploy each method where it is best suited:

**Tier 1 — Rapid LFIA screening:** Annual wellness exams, routine FIV/FeLV checks in low-risk adult cats, heartworm screening, initial triage when any result (positive or negative) is actionable.

**Tier 2 — Portable PCR confirmation:** Emergency presentations, antigen-negative cases with strong clinical suspicion, shelter intake for multi-pathogen screening, outbreak investigation requiring same-day molecular confirmation, and cases where false negatives carry significant risk to the patient or population.

**Tier 3 — Reference laboratory:** Culture and sensitivity for antibiotic selection, histopathology, rare or emerging pathogen panels, regulatory-required certified testing, and comprehensive seroprevalence surveys.

This tiered approach optimizes both diagnostic accuracy and operational efficiency. Rapid tests handle the high-volume, low-risk screening. Portable PCR handles the high-stakes confirmatory decisions. The reference laboratory handles the specialized work that neither can perform.

---

## Practical Implementation: Adding Portable PCR to Your Practice

For clinics ready to add portable PCR as their Tier 2 diagnostic tool:

**Space requirement:** Approximately 50 cm × 40 cm of counter space — no dedicated laboratory room, no special ventilation, no biosafety cabinet required for the CarryOn's closed-system design.

**Staffing:** Any team member can operate the CarryOn after a 30-minute training session. Veterinarian review of results is still recommended for treatment decisions, but the technical operation requires no laboratory background.

**Starting test menu:** Begin with three panels covering the highest-volume molecular diagnostic needs:
1. [Canine CDV-CPV-CCoV Triple](/en/products/test-chips/canine-triple-screening/) — parvo workups, puppy intake, shelter screening
2. [Feline FeLV-FIV-FPV Screening](/en/products/test-chips/feline-triple-screening/) — adoption screening, kitten intake
3. [Feline FHV-FCV-Mycoplasma Respiratory](/en/products/test-chips/feline-triple-respiratory/) — upper respiratory infections

**Revenue model:** At a billing rate of $75 to $150 per PCR test against a chip cost of $25 to $50, gross margin per test runs $50 to $100. A practice running 15 PCR tests per month covers device amortization within the first three to six months.

---

## Conclusion

Rapid test kits remain valuable tools for high-volume, time-sensitive screening. Reference laboratory testing remains indispensable for culture and sensitivity, histopathology, and specialized panels. Portable PCR now occupies a defined and clinically critical role between them: delivering molecular-level accuracy at the point of care within 60 minutes.

The practical question is not whether your practice should use rapid tests or laboratory testing — it is whether you have the right tool available when a patient needs molecular confirmation and time matters.

Ready to evaluate portable PCR for your practice?

- [View the CarryOn device specifications](/en/products/carryon-device/)
- [Browse available test chip panels](/en/products/test-chips/)
- [Learn about the microfluidic technology](/en/technology/)
- [Request a free demo or distributor inquiry](/en/contact/)`,
    faqs: [
      {
        q: "What is the main difference between a rapid test kit and laboratory testing in veterinary diagnostics?",
        a: "Rapid test kits (lateral flow immunoassay strips) detect pathogen antigens or host antibodies in 5 to 15 minutes at the point of care, with sensitivity of 55–88%. Laboratory testing covers a broader spectrum — including culture and sensitivity, histopathology, and high-sensitivity PCR — but takes 24 to 72 hours. Portable PCR analyzers like the CarryOn now offer a practical middle ground: PCR-level sensitivity (95–99%) with results in under 60 minutes at the point of care, without laboratory infrastructure.",
      },
      {
        q: "When should I use a rapid test kit instead of sending a sample to a laboratory?",
        a: "Use a rapid test kit when: (1) a fast positive result immediately changes clinical management (e.g., suspected parvo in a puppy — a positive justifies starting aggressive supportive care without waiting), (2) you are doing routine wellness or annual screening where the pre-test probability of disease is low, or (3) no portable PCR is available and you need any result quickly. Always follow up a negative rapid test with PCR if clinical suspicion remains high — rapid tests miss 12–45% of true positives depending on the test and disease stage.",
      },
      {
        q: "Can portable PCR replace traditional laboratory testing for animal disease diagnosis?",
        a: "Portable PCR replaces laboratory PCR for most molecular diagnostics — it achieves the same 95–99% sensitivity in under 60 minutes at the point of care. However, portable PCR cannot replace: culture and sensitivity testing (required for antibiotic selection in resistant infections), histopathology (tissue architecture analysis for neoplasia), or regulatory-certified testing for import/export compliance. For these specialized needs, a reference laboratory remains essential. For pathogen detection in emergency and outbreak scenarios, portable PCR is functionally equivalent to laboratory PCR.",
      },
      {
        q: "Which rapid test kit format is most accurate for veterinary use?",
        a: "Portable PCR is the most accurate point-of-care format at 95–99% sensitivity and 98–100% specificity. Among traditional rapid test kits, fluorescence-based lateral flow immunoassay tests are slightly more accurate than colorimetric strip tests, because fluorescence detection is less subject to subjective interpretation. For the highest accuracy without laboratory infrastructure, portable PCR analyzers like the CarryOn represent the current state of the art in point-of-care veterinary diagnostics.",
      },
      {
        q: "What are the best rapid test kits for canine parvovirus diagnosis?",
        a: "The most widely validated fecal antigen LFIA tests for canine parvovirus include the IDEXX SNAP Parvo, Witness Parvo, and VetScan Parvo tests, all achieving approximately 80–95% sensitivity at peak viral shedding (days 3–7 of infection). However, all LFIA tests show reduced sensitivity (70–82%) in the first 24–48 hours when diagnosis is most critical. For early-stage or clinically ambiguous parvo cases, portable PCR is recommended — the CarryOn CDV-CPV-CCoV Triple test achieves greater than 98% sensitivity on fecal or rectal swab samples in under 45 minutes, and simultaneously screens for canine distemper and coronavirus.",
      },
    ],
  },
  {
    slug: "veterinary-sample-collection-handling-guide",
    title: "Veterinary Sample Collection & Handling Guide: Best Practices for Accurate Diagnostic Results",
    excerpt: "A comprehensive guide to veterinary sample collection, handling, and transport for PCR and immunoassay diagnostics — covering blood, swabs, storage protocols, and common errors that cause false negatives.",
    date: "2026-09-06",
    readTime: "11 min read",
    category: "Clinical Guide",
    coverImage: "/images/products/chip-in-hand.png",
    content: `## Why Proper Sample Collection Determines Diagnostic Accuracy

In veterinary diagnostics, the accuracy of any test result — whether PCR, ELISA, or lateral flow immunoassay — is only as good as the sample that feeds it. According to studies published in the *Journal of Veterinary Diagnostic Investigation*, pre-analytical errors (mistakes made before the sample reaches the analyzer) account for **60 to 70% of all diagnostic errors** in veterinary medicine.

This means that choosing the right analyzer is only half the equation. The other half — and arguably the more critical half — is collecting the right sample, from the right site, into the right container, and getting it to the testing platform in optimal condition.

This guide covers every step of the pre-analytical workflow for veterinary diagnostics: sample types, collection techniques, storage and transport requirements, common errors that cause false negatives, and how modern point-of-care PCR systems like the [CarryOn platform](/en/products/test-chips/) are engineered to minimize sample-related failures.

---

## PCR vs. Immunoassay: How Sample Quality Affects Each Differently

Understanding *why* sample quality matters requires understanding how each diagnostic technology interacts with the sample.

### PCR (Polymerase Chain Reaction)

PCR amplifies pathogen **nucleic acids** (DNA or RNA). Because it detects genetic material rather than proteins, PCR is extraordinarily sensitive — capable of detecting as few as 50 copies of a target sequence per test. However, this sensitivity comes with a vulnerability: **PCR inhibitors** present in poorly collected or improperly handled samples can suppress the amplification reaction, causing false negatives even when pathogen nucleic acid is present.

Common PCR inhibitors in veterinary samples include:
- **Hemoglobin** from hemolyzed blood samples
- **Heparin** (wrong anticoagulant choice)
- **Bile salts** from contaminated fecal samples
- **Melanin** from pigmented skin samples
- **Humic acids** from environmental swabs (soil, bedding)

### Immunoassay (ELISA, Lateral Flow)

Immunoassays detect pathogen **antigens** (surface proteins) or host **antibodies**. They are less sensitive than PCR (typically 70–92% sensitivity vs. 95–99%), so they require a higher pathogen load to generate a detectable signal. For immunoassays, the primary sample quality concern is **antigen degradation** — if proteins denature due to heat exposure, repeated freeze-thaw cycles, or delayed processing, antigen levels drop below the detection threshold.

**The bottom line:** PCR fails when inhibitors are present; immunoassay fails when antigen degrades. Proper sample collection and handling protects against both failure modes.

---

## Blood Sample Types: Whole Blood, Serum, and Plasma

Blood is the most commonly collected veterinary diagnostic sample, but not all blood preparations are interchangeable. Choosing the wrong type for your test can produce unreliable results or outright test failure.

### Whole Blood

**What it is:** Blood collected directly into an anticoagulant tube (EDTA, citrate, or heparin), preventing clotting. Contains all cellular and liquid components.

**When to use it:**
- PCR testing for blood-borne pathogens (Ehrlichia, Anaplasma, Babesia, hemotropic Mycoplasma)
- Hematology panels (CBC)
- Blood parasite identification

**Collection requirements:**
- **Tube:** EDTA (purple top) is the standard for most veterinary PCR and hematology
- **Volume:** 1–3 mL minimum (check analyzer requirements)
- **Mixing:** Gently invert tube 8–10 times immediately after collection — do not shake
- **Temperature:** Store at 2–8 degrees C; process within 24 hours for PCR, 6 hours for CBC

**Critical note on anticoagulant selection:** EDTA is the preferred anticoagulant for PCR because it chelates divalent cations (Mg2+, Ca2+) without inhibiting the polymerase enzyme. **Heparin is a known PCR inhibitor** — even small amounts carried over into the PCR reaction can suppress amplification and produce false negatives. Never use heparin (green top) tubes for PCR testing.

### Serum

**What it is:** The liquid portion of blood after clotting and centrifugation. Contains no cells or clotting factors, but retains antibodies, proteins, and many analytes.

**When to use it:**
- Antibody ELISA (titer testing, seroprevalence surveys)
- Serum chemistry panels
- Hormonal assays (progesterone, cortisol, T4)

**Collection requirements:**
- **Tube:** Plain red top (no anticoagulant) or serum separator tube (SST / tiger top)
- **Process:** Allow blood to clot for 30–60 minutes at room temperature, then centrifuge at 1,000–1,500 x g for 10 minutes
- **Volume:** 2–5 mL whole blood yields approximately 1–2 mL serum
- **Temperature:** Separate serum from clot within 2 hours; store at 2–8 degrees C for up to 48 hours, or freeze at -20 degrees C for long-term storage

### Plasma

**What it is:** The liquid portion of anticoagulated blood after centrifugation. Similar to serum but contains clotting factors (fibrinogen).

**When to use it:**
- Coagulation testing (PT, aPTT)
- Certain biochemistry analytes that degrade in serum
- Emergency testing when there is no time to wait for clotting

**Collection requirements:**
- **Tube:** Citrate (blue top) for coagulation; EDTA or lithium heparin for chemistry
- **Process:** Centrifuge within 30 minutes of collection at 1,500 x g for 15 minutes
- **Volume:** Fill tube to the marked line — underfilling citrate tubes changes the anticoagulant-to-blood ratio, invalidating coagulation results

---

## Swab Collection Techniques: Site-Specific Best Practices

Swab samples are essential for respiratory, enteric, ocular, and reproductive pathogen detection. The technique matters enormously — a poorly collected swab may contain insufficient cellular material for PCR amplification or too few antigens for immunoassay detection.

### Oral Swabs

**Target pathogens:** Feline calicivirus (FCV), feline herpesvirus (FHV-1), canine distemper virus (CDV), Mycoplasma spp.

**Technique:**
1. Use a sterile flocked nylon swab (polyester or rayon — never cotton, which contains PCR inhibitors)
2. Restrain the patient and open the mouth gently
3. Firmly swab the **caudal pharynx** (back of the throat) and **tonsillar crypts** — this is where viral replication is highest
4. Rotate the swab while applying moderate pressure for **5–10 seconds** to collect adequate epithelial cells
5. Place immediately into viral transport medium (VTM) or dry tube per analyzer instructions

**Common error:** Swabbing only the buccal mucosa (inside of the cheek) — this collects saliva but insufficient infected epithelial cells, leading to false negatives.

### Nasal Swabs

**Target pathogens:** Bordetella bronchiseptica, canine respiratory coronavirus (CRCoV), equine influenza, avian influenza, canine parainfluenza

**Technique:**
1. Use a thin, flexible flocked swab (mini-tip for cats and small dogs)
2. Insert the swab gently into the **ventral meatus** of the nasal passage — aim horizontally, not upward
3. Advance approximately **2–3 cm** in dogs (1–2 cm in cats) until mild resistance is felt
4. Rotate the swab against the nasal mucosa for **5–10 seconds**
5. Withdraw gently and place into transport medium

**Common error:** Not inserting deep enough — superficial nasal swabs collect dried mucus but miss the infected mucosal epithelium where pathogens replicate.

### Conjunctival Swabs

**Target pathogens:** Chlamydia felis, feline herpesvirus (FHV-1), Mycoplasma spp., canine herpesvirus

**Technique:**
1. Use a sterile mini-tip flocked swab
2. Gently evert the lower eyelid to expose the **conjunctival fornix** (the fold between the eyelid and the eyeball)
3. Roll the swab firmly along the conjunctival surface for **3–5 seconds**
4. Avoid touching the cornea (risk of corneal abrasion)
5. Place into dry tube or VTM

**Common error:** Collecting tear fluid rather than epithelial cells. Chlamydia and herpesvirus are intracellular pathogens — you need cells, not just fluid. Apply firm pressure to exfoliate epithelial cells.

### Rectal Swabs

**Target pathogens:** Canine parvovirus (CPV-2), canine coronavirus (CCoV), Salmonella, Clostridium perfringens, Giardia, Cryptosporidium

**Technique:**
1. Use a standard flocked swab
2. Insert 2–3 cm past the anal sphincter
3. Rotate against the **rectal mucosa** for 10–15 seconds — the goal is mucosal cells plus fecal material
4. The swab tip should be visibly coated with fecal material upon withdrawal
5. Place immediately into transport medium or process directly

**Common error:** Collecting only surface feces without mucosal contact. For parvovirus PCR, mucosal cells are critical because the virus replicates in intestinal crypt epithelium.

---

## Sample Storage and Transport: Temperature and Time Limits

Even a perfectly collected sample can become useless if stored or transported incorrectly. The following table summarizes storage and transport requirements for common veterinary diagnostic sample types.

<table style="width:100%; border-collapse:collapse; margin:1.5rem 0;">
<thead>
<tr style="background:#f1f5f9;">
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Sample Type</th>
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Short-term (< 24 hrs)</th>
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Medium-term (1-7 days)</th>
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Long-term (> 7 days)</th>
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Critical Notes</th>
</tr>
</thead>
<tbody>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Whole blood (EDTA)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">2-8 C</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Not recommended</td>
<td style="border:1px solid #e2e8f0; padding:10px;">-20 C (freeze aliquot)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Process PCR within 24 hrs; hemolysis increases after 48 hrs</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Serum</td>
<td style="border:1px solid #e2e8f0; padding:10px;">2-8 C</td>
<td style="border:1px solid #e2e8f0; padding:10px;">2-8 C (up to 5 days)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">-20 C or -80 C</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Separate from clot within 2 hrs; avoid repeated freeze-thaw</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Plasma</td>
<td style="border:1px solid #e2e8f0; padding:10px;">2-8 C</td>
<td style="border:1px solid #e2e8f0; padding:10px;">2-8 C (up to 3 days)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">-20 C</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Citrate plasma for coagulation must be tested within 4 hrs</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Swabs (in VTM)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">2-8 C</td>
<td style="border:1px solid #e2e8f0; padding:10px;">2-8 C (up to 72 hrs)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">-20 C or -80 C</td>
<td style="border:1px solid #e2e8f0; padding:10px;">RNA viruses degrade fastest; test within 24 hrs if possible</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Dry swabs (no VTM)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Room temp (< 4 hrs)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Not recommended</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Not recommended</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Process immediately; nucleic acid degrades rapidly without VTM</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Fecal samples</td>
<td style="border:1px solid #e2e8f0; padding:10px;">2-8 C</td>
<td style="border:1px solid #e2e8f0; padding:10px;">2-8 C (up to 48 hrs)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">-20 C</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Bacterial culture samples must not be frozen</td>
</tr>
</tbody>
</table>

### General Transport Rules

1. **Use cold packs, not ice** — direct ice contact causes hemolysis and cell lysis
2. **Insulated containers** — maintain 2–8 degrees C during transit; avoid temperature spikes above 25 degrees C
3. **Ship overnight** when sending to reference labs — every additional day degrades nucleic acid and antigen integrity
4. **Label everything** — patient ID, sample type, collection time, anticoagulant used, and any clinical notes
5. **Separate samples** — never transport serum tubes and whole blood tubes in the same bag without padding; breakage cross-contaminates

---

## Common Pre-Analytical Errors That Cause False Negatives

False negatives are the most dangerous diagnostic outcome — they give false reassurance and delay treatment. Here are the five most common sample-related causes of false negatives in veterinary diagnostics.

### 1. Hemolysis

**What happens:** Red blood cells rupture, releasing hemoglobin into the sample. Hemoglobin is a potent PCR inhibitor and can interfere with colorimetric immunoassay readings.

**Common causes:** Forceful aspiration through a small-gauge needle, vigorous shaking of the collection tube, delayed separation of serum/plasma, freezing whole blood without proper preparation.

**Prevention:** Use the largest gauge needle practical for the species and vein. Gently invert EDTA tubes — never shake. Separate serum within 2 hours of collection. If the sample is visibly pink or red (hemolyzed), recollect before testing.

### 2. Insufficient Sample Volume

**What happens:** Too little sample means insufficient pathogen nucleic acid or antigen for detection, even if the pathogen is present.

**Common causes:** Difficult venipuncture in dehydrated or pediatric patients, superficial swab collection, not checking minimum volume requirements for the specific test.

**Prevention:** Know the minimum input volume for your analyzer. The [CarryOn PCR system](/en/products/test-chips/) requires only a small sample input into its microfluidic chip, but the sample must still contain adequate cellular material. For swabs, ensure visible coating of the swab tip with mucosal material.

### 3. Wrong Anticoagulant

**What happens:** Heparin inhibits Taq polymerase (the enzyme that drives PCR amplification). Even small amounts of heparin carryover cause partial or complete PCR failure. Citrate dilutes the sample, reducing pathogen concentration.

**Prevention:** Always use EDTA (purple top) for PCR testing. Reserve heparin (green top) for chemistry panels and citrate (blue top) for coagulation studies. Label tubes clearly and train all staff on color-coded tube selection.

### 4. Timing of Collection Relative to Disease Stage

**What happens:** Collecting a sample too early (before pathogen replication reaches detectable levels) or too late (after immune clearance) results in false negatives regardless of sample quality.

**Key timing windows:**
- **Canine parvovirus:** Fecal shedding peaks days 3–7 post-infection; PCR can detect earlier (day 1–2) than antigen tests (day 3+)
- **Feline leukemia virus:** Transient viremia at weeks 2–4 may be missed if sampled during latency; use PCR for early detection, antibody ELISA for established infection
- **Tick-borne diseases:** Ehrlichia/Anaplasma PCR is most sensitive during acute febrile phase (first 1–2 weeks); antibody tests require 2–4 weeks for seroconversion

### 5. Sample Degradation During Storage/Transport

**What happens:** RNA viruses (parvovirus, distemper, influenza) have highly labile genetic material that degrades rapidly at room temperature. Antigen proteins denature with heat exposure.

**Prevention:** Follow the storage temperature and time limits in the table above. For RNA virus targets, test at the point of care whenever possible — this eliminates transport degradation entirely.

---

## Point-of-Care vs. Reference Lab: Sample Requirement Comparison

One of the major advantages of point-of-care testing is simplified sample handling. The following table compares sample requirements between point-of-care platforms and reference laboratory PCR.

<table style="width:100%; border-collapse:collapse; margin:1.5rem 0;">
<thead>
<tr style="background:#f1f5f9;">
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Parameter</th>
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Point-of-Care PCR (e.g., CarryOn)</th>
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Reference Laboratory PCR</th>
</tr>
</thead>
<tbody>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Sample volume required</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Minimal (microliters)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">1-3 mL blood or swab in VTM</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Transport required</td>
<td style="border:1px solid #e2e8f0; padding:10px;">None — test on-site</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Cold chain shipment (2-8 C)</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Time from collection to result</td>
<td style="border:1px solid #e2e8f0; padding:10px;">< 60 minutes</td>
<td style="border:1px solid #e2e8f0; padding:10px;">24-72 hours</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Manual extraction needed</td>
<td style="border:1px solid #e2e8f0; padding:10px;">No (automated in chip)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Yes (manual or robotic extraction)</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Risk of transport degradation</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Eliminated</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Moderate (RNA degrades in transit)</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Cross-contamination risk</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Eliminated (sealed chip)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Possible (open-tube workflow)</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Special storage needed</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Room temperature chips</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Refrigerated/frozen reagents</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Operator skill level</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Minimal (sample in, result out)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Trained laboratory technician</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Sample types accepted</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Whole blood, swabs, fecal</td>
<td style="border:1px solid #e2e8f0; padding:10px;">All sample types including tissue</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Cost per test</td>
<td style="border:1px solid #e2e8f0; padding:10px;">$$</td>
<td style="border:1px solid #e2e8f0; padding:10px;">$$-$$$</td>
</tr>
</tbody>
</table>

---

## How CarryOn PCR Simplifies Sample Preparation

Traditional PCR workflows require manual nucleic acid extraction — a multi-step process involving lysis buffer, binding columns, wash steps, and elution that takes 30–45 minutes and introduces multiple opportunities for error and contamination.

The [CarryOn portable PCR system](/en/products/test-chips/) from [Yinrui Bio](/en/about/) eliminates this entire workflow through its proprietary sealed [microfluidic chip technology](/en/technology/):

### The CarryOn Sample-to-Result Workflow

1. **Collect the sample** using the appropriate technique described above (blood in EDTA tube, or swab)
2. **Load the sample** into the chip's input well — a simple pipette transfer or direct swab insertion
3. **Insert the chip** into the CarryOn analyzer
4. **Press start** — the analyzer automatically performs nucleic acid extraction, purification, and real-time PCR amplification inside the sealed chip
5. **Read the result** on the analyzer screen or receive it via WiFi

### Why the Sealed Chip Design Matters for Sample Integrity

The CarryOn's closed microfluidic chip addresses several critical pre-analytical challenges:

- **No open-tube handling** — eliminates cross-contamination between samples, which is the leading cause of false positives in traditional PCR labs
- **Pre-loaded reagents at room temperature** — no cold chain logistics, no reagent preparation errors, no expired reagent risk
- **Integrated extraction** — the chip performs nucleic acid extraction automatically, removing the most error-prone step in the PCR workflow
- **Minimal sample volume** — the microfluidic system requires very small input volumes, making it feasible to test pediatric patients, exotic species, and difficult-to-sample animals
- **Single-use disposable chips** — no cleaning, no decontamination, no carryover between runs

This design philosophy means that the sample collection step — which you control — becomes the single most important variable in diagnostic accuracy. Collect a good sample, load it into the chip, and the technology handles the rest.

---

## Quick Reference: Sample Collection Checklist

Use this checklist before every diagnostic sample collection:

- [ ] **Correct tube/container selected** — EDTA for PCR blood, red top for serum, appropriate swab type
- [ ] **Adequate volume/material** — check analyzer minimum requirements
- [ ] **Proper technique** — swab the correct anatomical site with sufficient pressure and duration
- [ ] **Immediate handling** — invert EDTA tubes gently, place swabs in VTM or process immediately
- [ ] **Labeling** — patient ID, sample type, collection time, anticoagulant, clinical notes
- [ ] **Storage** — refrigerate at 2–8 degrees C if not testing immediately; never leave samples at room temperature for more than 4 hours
- [ ] **Processing timeline** — test within the recommended window for your sample type and target pathogen

---

## Take the Next Step

Accurate veterinary diagnostics begin with proper sample collection — and end with a reliable testing platform. The CarryOn portable PCR system is designed to minimize the impact of sample handling variables while delivering molecular-level accuracy at the point of care.

- [Browse available test chips and panels](/en/products/test-chips/)
- [Learn how microfluidic chip technology works](/en/technology/)
- [About Yinrui Bio and our manufacturing capabilities](/en/about/)
- [Request a free demo or distributor inquiry](/en/contact/)`,
    faqs: [
      {
        q: "What is the best sample type for veterinary PCR testing?",
        a: "The best sample type depends on the target pathogen. For blood-borne pathogens (Ehrlichia, Anaplasma, Babesia), use whole blood in an EDTA (purple top) tube. For respiratory pathogens, use nasal or oropharyngeal swabs. For enteric pathogens like parvovirus, use rectal swabs or fresh fecal samples. Always use flocked nylon swabs — never cotton — and EDTA anticoagulant for blood PCR, as heparin inhibits the PCR reaction.",
      },
      {
        q: "How long can veterinary diagnostic samples be stored before testing?",
        a: "Whole blood in EDTA should be tested within 24 hours when stored at 2-8 degrees C. Swabs in viral transport medium (VTM) are stable for up to 72 hours at 2-8 degrees C, but RNA virus targets degrade faster — test within 24 hours when possible. Serum can be stored at 2-8 degrees C for up to 5 days or frozen at -20 degrees C for long-term storage. For the most reliable results, test samples as soon as possible after collection, which is a key advantage of point-of-care PCR systems like the CarryOn.",
      },
      {
        q: "Why does heparin cause false negatives in PCR testing?",
        a: "Heparin is a potent inhibitor of Taq polymerase, the enzyme that drives PCR amplification. Even trace amounts of heparin carried over from a green-top collection tube can partially or completely suppress the amplification reaction, producing false-negative results even when pathogen DNA or RNA is present in the sample. Always use EDTA (purple top) tubes for any sample destined for PCR testing. If a heparin tube was used by mistake, recollect the sample in EDTA rather than attempting to process the heparinized blood.",
      },
      {
        q: "What are the advantages of point-of-care PCR over sending samples to a reference lab?",
        a: "Point-of-care PCR eliminates three major sources of pre-analytical error: transport degradation (RNA viruses degrade during shipping), time delays (24-72 hours vs. under 60 minutes), and handling chain complexity (fewer people touching the sample means fewer opportunities for error). The CarryOn system additionally eliminates cross-contamination risk through its sealed microfluidic chip design and removes the need for manual nucleic acid extraction — the most error-prone step in traditional PCR workflows. Results are available in under 60 minutes while the patient is still in your clinic.",
      },
      {
        q: "How do I prevent hemolysis when collecting blood samples from small animals?",
        a: "Use the largest gauge needle practical for the vein and species — 22-gauge for cats and small dogs, 20-gauge for medium to large dogs. Apply gentle, steady aspiration pressure rather than forceful pulling on the syringe plunger. Transfer blood to the collection tube by removing the needle first and allowing blood to flow gently down the tube wall. Invert EDTA tubes 8-10 times gently — never shake. Avoid collecting from peripheral veins in dehydrated patients, as collapsed veins increase hemolysis risk. If the sample appears pink or red (hemolyzed), recollect before running PCR to avoid false negatives from hemoglobin inhibition.",
      },
    ],
  },
  {
    slug: "canine-respiratory-disease-panel-testing-guide",
    title: "Canine Respiratory Disease Panel Testing: CDV, CIV, Bordetella & Mycoplasma Diagnostic Guide",
    excerpt: "A comprehensive guide for veterinary professionals on diagnosing canine respiratory disease complex (CIRD) using panel PCR testing — covering CDV, CIV H3N2/H3N8, Bordetella bronchiseptica, Mycoplasma cynos, CPIV, and CRCoV, with comparison of PCR vs ELISA vs rapid antigen methods.",
    date: "2026-09-07",
    readTime: "11 min read",
    category: "Clinical Diagnostics",
    coverImage: "/images/products/carryon-device.png",
    content: `## Canine Respiratory Disease Complex: Why Panel Testing Is the New Standard

Canine infectious respiratory disease complex (CIRD) — commonly called "kennel cough" — is one of the most frequently misdiagnosed conditions in small animal practice. The clinical signs are deceptively similar across a wide range of causative pathogens: coughing, nasal discharge, sneezing, lethargy, and in severe cases, pneumonia. Yet the treatment protocols, isolation requirements, and prognostic implications differ dramatically depending on which pathogen — or combination of pathogens — is actually driving the disease.

Historically, veterinary clinicians defaulted to empirical antibiotic therapy based on clinical presentation alone. This approach fails on two counts: it provides no benefit against viral pathogens (CDV, CIV, CPIV, CRCoV), and it contributes to antimicrobial resistance through unnecessary antibiotic use. Accurate, rapid pathogen identification is the foundation of responsible respiratory disease management.

Panel PCR testing — simultaneous molecular detection of multiple pathogens from a single sample — has become the gold standard for canine respiratory disease diagnosis. This guide covers the key pathogens, how to choose the right test method, and how to interpret and act on results at the point of care.

---

## The Canine Respiratory Pathogen Landscape

Understanding the biology and epidemiology of each pathogen in the CIRD complex helps clinicians select the most appropriate test panel and interpret results in clinical context.

### Canine Distemper Virus (CDV)

CDV is a paramyxovirus (Morbillivirus) and one of the most serious viral threats in unvaccinated dog populations. It is transmitted via respiratory secretions and can progress from mild respiratory signs to systemic disease affecting the gastrointestinal tract and central nervous system.

- **Target nucleic acid:** RNA (requires RT-PCR)
- **Sample of choice:** Nasal swab, oropharyngeal swab, or conjunctival swab; buffy coat in systemic cases
- **Key clinical note:** Vaccinated dogs can shed attenuated vaccine virus for up to 2 weeks post-vaccination, which may produce a positive PCR result. Always correlate with vaccination history.
- **Mortality risk:** High in unvaccinated animals, especially when neurological signs appear

### Canine Influenza Virus (CIV) — H3N2 and H3N8

Two distinct strains circulate in canine populations. CIV H3N8 emerged in the United States in 2004 from equine influenza. CIV H3N2 emerged in Asia around 2006–2007 and has since spread to North America. Both cause acute respiratory illness; H3N2 is generally associated with higher viral shedding and shelter outbreak risk.

- **Target nucleic acid:** RNA (requires RT-PCR)
- **Sample of choice:** Nasal or oropharyngeal swab collected within the first 4 days of illness (viral shedding peaks early)
- **Key clinical note:** Dogs may shed virus before clinical signs appear, making index case identification in shelter settings critical for outbreak control
- **Subtype distinction:** Strain-specific PCR is required to differentiate H3N2 from H3N8 — important for outbreak source tracing and appropriate vaccination selection

### Bordetella bronchiseptica

This gram-negative coccobacillus is the classic bacterial cause of kennel cough. It adheres to ciliated respiratory epithelium using fimbriae and produces a range of virulence factors including dermonecrotic toxin and adenylate cyclase toxin that impair local immune defenses. *Bordetella* frequently acts as a co-pathogen alongside viral agents, dramatically worsening disease severity.

- **Target nucleic acid:** Bacterial DNA (standard PCR, no reverse transcription required)
- **Sample of choice:** Deep nasal swab or tracheal wash
- **Key clinical note:** Culture can miss *Bordetella* if the animal has received any antibiotics in the preceding 72 hours; PCR is significantly more sensitive in partially treated cases
- **Treatment relevance:** Confirmed *Bordetella* infection directly indicates antibiotic therapy (doxycycline, azithromycin), making accurate diagnosis essential to avoid both under-treatment and unnecessary antibiotic use

### Mycoplasma cynos

*Mycoplasma cynos* is an underrecognized contributor to canine respiratory disease, particularly pneumonia in dogs with concurrent viral infection. It lacks a cell wall, rendering it intrinsically resistant to beta-lactam antibiotics — a critical point for treatment selection.

- **Target nucleic acid:** Bacterial DNA (standard PCR)
- **Sample of choice:** Bronchoalveolar lavage (BAL) fluid for lower respiratory tract disease; nasal swab for upper respiratory screening
- **Key clinical note:** *Mycoplasma* is culture-fastidious and frequently missed on routine bacterial culture; PCR is the only reliable detection method in clinical practice
- **Treatment relevance:** Confirmed *Mycoplasma* infection requires doxycycline, azithromycin, or a fluoroquinolone — all distinct from the standard empirical choices for other bacterial respiratory pathogens

### Canine Parainfluenza Virus (CPIV)

CPIV is a paramyxovirus that causes mild to moderate upper respiratory disease on its own but significantly amplifies the severity of co-infections. It is a core vaccine antigen in most canine vaccination protocols.

- **Target nucleic acid:** RNA (requires RT-PCR)
- **Sample of choice:** Nasal or oropharyngeal swab
- **Key clinical note:** CPIV infection markedly increases susceptibility to secondary bacterial infections, including *Bordetella* and *Mycoplasma*; panel testing allows identification of these co-infections simultaneously

### Canine Respiratory Coronavirus (CRCoV)

CRCoV (distinct from SARS-CoV-2 and canine enteric coronavirus) is a betacoronavirus that contributes to mild upper respiratory disease. It is most clinically significant as a predisposing factor for secondary bacterial pneumonia in shelter populations.

- **Target nucleic acid:** RNA (requires RT-PCR)
- **Sample of choice:** Nasal swab
- **Key clinical note:** CRCoV detection alone rarely changes clinical management, but its presence in a panel result signals elevated risk for bacterial co-infection and warrants closer monitoring

---

## Comparing Diagnostic Methods: PCR vs ELISA vs Rapid Antigen

Choosing the right test method requires balancing sensitivity, specificity, speed, and the clinical question being asked.

<table style="width:100%; border-collapse:collapse; margin:1.5rem 0;">
<thead>
<tr style="background:#f1f5f9;">
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Criterion</th>
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Panel PCR (RT-PCR / DNA-PCR)</th>
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">ELISA (Serology / Antigen)</th>
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Rapid Antigen Test</th>
</tr>
</thead>
<tbody>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Detection target</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Pathogen nucleic acid (DNA or RNA)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Antibody (serology) or antigen (capture ELISA)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Pathogen antigen (protein)</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Sensitivity</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Very high — detects 50–100 copies/reaction</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Moderate — antibody ELISA requires seroconversion (7–14 days lag)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Moderate to low — requires high antigen load</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Specificity</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Very high — pathogen-specific primers</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Moderate — cross-reactivity between related strains possible</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Moderate — false positives with high mucus or degraded antigen</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Time to result</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Under 60 minutes (point-of-care PCR)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">2–4 hours (lab ELISA); 10–30 min (rapid ELISA)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">5–15 minutes</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Pathogen stage detected</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Active infection (nucleic acid present)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Past exposure (antibody) or active infection (antigen ELISA)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Active infection (high antigen load only)</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Multi-pathogen panel</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Yes — 6+ pathogens simultaneously from one sample</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Limited — typically one pathogen per assay</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Limited — typically one or two targets</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Bacterial detection</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Yes — Bordetella and Mycoplasma detected reliably</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Yes for some bacteria (antigen ELISA)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Limited — few bacterial rapid tests available</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Post-antibiotic sensitivity</td>
<td style="border:1px solid #e2e8f0; padding:10px;">High — nucleic acid persists after antibiotic treatment</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Moderate — antigen may be cleared by treatment</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Low — antigen depleted rapidly after antibiotics</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Cold chain required</td>
<td style="border:1px solid #e2e8f0; padding:10px;">No (room temperature microfluidic chip)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Yes — conjugates require refrigeration</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Some tests require 2–8 °C storage</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Best clinical use case</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Definitive pathogen ID, outbreak investigation, treatment guidance</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Seroprevalence surveys, post-exposure immunity assessment</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Initial rapid screening where speed outweighs accuracy</td>
</tr>
</tbody>
</table>

**Bottom line:** For canine respiratory disease complex, panel PCR is the only method that simultaneously identifies both viral and bacterial pathogens with high sensitivity, provides results during the clinical visit, and guides antibiotic stewardship decisions. ELISA serology is a useful adjunct for immunity assessment (e.g., post-vaccination CDV titer testing) but cannot replace molecular diagnostics for active infection management.

---

## Clinical Decision Framework: When to Test and How to Act

The following framework helps veterinary clinicians decide when to run a respiratory panel and how to interpret the results.

### Step 1 — Identify Cases That Require Panel Testing

Run a canine respiratory PCR panel when any of the following apply:

- **Kennel or shelter outbreak** — two or more animals with respiratory signs within 7 days; panel results guide isolation decisions and biosecurity protocols
- **Vaccination failure** — respiratory disease in a dog with up-to-date CDV and CPIV vaccination suggests a non-vaccine-covered pathogen (CIV, Bordetella, Mycoplasma)
- **Progressive or severe disease** — pneumonia, systemic signs, or failure to respond to initial supportive care within 48–72 hours
- **High-risk population** — immunocompromised dogs, brachycephalic breeds, elderly patients, puppies under 16 weeks
- **Treatment failure** — dog on empirical antibiotics that is not improving; distinguishes viral (antibiotic-refractory) from bacterial causes
- **Pre-admission screening** — boarding facilities or breeding kennels to prevent introduction of CIV or Bordetella into naive populations

### Step 2 — Collect the Right Sample

Nasal and oropharyngeal swabs are the primary sample type for upper respiratory panel testing. Use flocked nylon swabs — not cotton — as cotton fibers inhibit PCR reactions by binding nucleic acid.

For dogs with lower respiratory signs (cough producing purulent sputum, radiographic infiltrates), bronchoalveolar lavage (BAL) collected via endoscopy significantly improves sensitivity for *Bordetella* and *Mycoplasma*, which colonize deep airway epithelium rather than the nasal mucosa.

Timing matters for RNA virus detection: CIV viral shedding peaks in the first 2–4 days of illness. If CIV is suspected, collect samples as early as possible in the disease course.

### Step 3 — Interpret Results in Clinical Context

<table style="width:100%; border-collapse:collapse; margin:1.5rem 0;">
<thead>
<tr style="background:#f1f5f9;">
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Panel Result</th>
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Clinical Interpretation</th>
<th style="border:1px solid #e2e8f0; padding:10px; text-align:left;">Recommended Action</th>
</tr>
</thead>
<tbody>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">CDV positive</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Active distemper infection; check vaccination history — rule out vaccine virus shedding if vaccinated within 14 days</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Strict isolation; supportive care; monitor for CNS signs; notify exposure contacts; report to local animal health authority if outbreak</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">CIV H3N2 or H3N8 positive</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Active influenza infection; high zoonotic-risk awareness (H3N2 has shown limited cat-to-cat transmission)</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Respiratory isolation for 14 days post-symptom resolution; antiviral consideration (oseltamivir in severe cases); trace exposure contacts in shared facilities</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Bordetella positive</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Confirmed bacterial kennel cough; antibiotic therapy indicated</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Doxycycline 5 mg/kg PO q12h for 10–14 days (first line); azithromycin as alternative; consider culture + sensitivity if treatment failure</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Mycoplasma cynos positive</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Cell-wall-absent bacterium; beta-lactams ineffective</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Doxycycline or azithromycin (covers both Bordetella and Mycoplasma when co-infected); enrofloxacin in severe cases; avoid amoxicillin</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">CPIV positive only</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Viral upper respiratory disease; secondary bacterial co-infection risk is elevated</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Supportive care; monitor closely for bacterial superinfection signs over next 5–7 days; no antibiotic therapy unless bacterial pathogen confirmed</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">CRCoV positive only</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Mild viral respiratory disease; increased susceptibility to secondary bacterial pneumonia</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Supportive care; close monitoring; no antibiotic therapy unless bacterial co-infection confirmed</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">Multiple pathogens detected</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Co-infection is common in CIRD — treat all confirmed pathogens; disease severity typically correlates with number of co-infecting agents</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Address viral pathogens with supportive/antiviral care; treat all bacterial pathogens with appropriate antibiotics; heightened isolation and monitoring</td>
</tr>
<tr>
<td style="border:1px solid #e2e8f0; padding:10px;">All pathogens negative</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Three scenarios: (1) Non-CIRD cause (foreign body, allergic bronchitis, heart disease); (2) Late sampling — viral shedding has peaked; (3) Emerging or untargeted pathogen</td>
<td style="border:1px solid #e2e8f0; padding:10px;">Pursue alternative diagnostics (thoracic radiography, bronchoscopy, cardiac evaluation); avoid empirical antibiotics; consider reference lab for broader panel</td>
</tr>
</tbody>
</table>

---

## The CarryOn Respiratory Panel: Point-of-Care Molecular Diagnostics

The [CarryOn portable PCR analyzer](/en/products/test-chips/) from [Ningbo Yinrui Biomedical](/en/about/) runs a canine respiratory triple panel — covering CDV, CIV, and CPIV in a single sealed microfluidic chip — with results available in under 60 minutes.

The [proprietary chip technology](/en/technology/) performs nucleic acid extraction, purification, and real-time fluorescence PCR entirely within the sealed chip, eliminating cross-contamination risk and removing the need for any laboratory infrastructure or trained technicians. The entire workflow from swab insertion to result readout is fully automated.

### Why Point-of-Care Testing Changes Respiratory Disease Management

The traditional model of sending respiratory swabs to a reference laboratory introduces a 24–72 hour diagnostic gap during which clinicians must choose between:

- Empirical antibiotic therapy (risks contributing to antimicrobial resistance and fails viral cases)
- Watchful waiting (risks disease progression and pathogen spread in multi-dog settings)

Point-of-care PCR collapses this gap to under one hour. Clinicians can make evidence-based antibiotic prescribing decisions, implement appropriate isolation protocols, and provide clients with a definitive diagnosis — all during the same consultation in which the sample was collected.

For shelters and boarding facilities where one confirmed CIV or CDV case can trigger a full facility lockdown, same-visit results are operationally transformative.

### Available CarryOn Respiratory Test Chips

- **Canine Respiratory Triple Panel:** CDV + CIV + CPIV — core viral respiratory pathogens
- Additional panels for *Bordetella bronchiseptica* and *Mycoplasma cynos* detection — contact [Yinrui Bio](/en/contact/) for panel availability in your region

---

## Antimicrobial Stewardship in Canine Respiratory Disease

Respiratory infections are one of the leading drivers of antibiotic overuse in small animal practice. Panel PCR creates a direct pathway to stewardship:

**Antibiotics are indicated when:**
- *Bordetella bronchiseptica* is confirmed by PCR
- *Mycoplasma cynos* is confirmed by PCR
- Bacterial superinfection signs emerge post-viral-infection (purulent discharge, fever, radiographic infiltrates)

**Antibiotics are NOT indicated when:**
- Panel shows viral pathogen(s) only (CDV, CIV, CPIV, CRCoV) with no bacterial co-infection
- Panel is negative and clinical signs suggest non-infectious etiology

This distinction — only possible with molecular diagnostics — prevents unnecessary antibiotic courses in pure viral cases, which represent a substantial proportion of CIRD presentations. See our earlier guide on [PCR vs rapid antigen test in veterinary diagnostics](/en/blog/pcr-vs-rapid-antigen-test-veterinary-diagnostics/) for a broader comparison of diagnostic method sensitivity.

---

## Biosecurity Implications of Panel Results

Pathogen identification is essential for correct isolation and biosecurity decisions. Duration of isolation varies by pathogen:

| Pathogen | Isolation Duration | Facility Cleaning Protocol |
|----------|-------------------|---------------------------|
| CDV | Until 30 days post-recovery (neurological risk persists) | Quaternary ammonium or bleach 1:32 dilution; CDV is enveloped (relatively susceptible) |
| CIV H3N2 | 21 days from last clinical sign | Quaternary ammonium; CIV is enveloped |
| CIV H3N8 | 21 days from last clinical sign | Quaternary ammonium; CIV is enveloped |
| Bordetella | 14 days post-antibiotic course completion | Quaternary ammonium or accelerated hydrogen peroxide |
| Mycoplasma | 10–14 days post-antibiotic course | Standard disinfection effective |
| CPIV | 10–14 days from last clinical sign | Quaternary ammonium; enveloped virus |
| CRCoV | 10 days from last clinical sign | Standard disinfection effective; enveloped virus |

---

## Quick Reference: Sample Collection for Canine Respiratory Panel PCR

1. **Select the swab:** Flocked nylon swab — never cotton, which inhibits PCR
2. **Nasal swab technique:** Insert swab 1–2 cm into the nasal passage and rotate firmly against the mucosal surface for 5 seconds; repeat in the contralateral nostril with the same swab
3. **Oropharyngeal swab technique:** Depress tongue gently and swab the pharyngeal mucosa and tonsil fossae — more material is better
4. **For lower respiratory disease:** BAL via endoscope under general anesthesia; submit 2–5 mL of lavage fluid
5. **Timing:** Within first 4 days of illness for RNA virus detection (CIV shedding peaks early); *Bordetella* PCR remains sensitive throughout the illness course
6. **Sample handling:** Place swab directly into the CarryOn chip input well or into viral transport medium (VTM) if sending to reference lab; refrigerate at 2–8 °C if not testing within 4 hours

For more on collection technique and sample handling best practices, see our [veterinary sample collection and handling guide](/en/blog/veterinary-sample-collection-handling-guide/).

---

## Take the Next Step

Canine respiratory disease complex is too heterogeneous — and the pathogen-specific treatment implications too significant — to manage without molecular diagnostics. Panel PCR testing transforms a clinical guess into a definitive, actionable diagnosis in under an hour.

- [Browse CarryOn test chips and respiratory panels](/en/products/test-chips/)
- [Learn how microfluidic chip PCR technology works](/en/technology/)
- [About Ningbo Yinrui Biomedical and our diagnostic manufacturing capabilities](/en/about/)
- [Request a demo, pricing, or distributor inquiry](/en/contact/)`,
    faqs: [
      {
        q: "What is the best sample type for canine respiratory PCR panel testing?",
        a: "Nasal and oropharyngeal (throat) swabs are the primary sample types for canine respiratory PCR panels. Use flocked nylon swabs — never cotton, as cotton fibers bind nucleic acid and inhibit the PCR reaction. For suspected lower respiratory involvement (pneumonia, productive cough, radiographic infiltrates), bronchoalveolar lavage (BAL) fluid collected via endoscopy provides significantly higher sensitivity for pathogens like Bordetella bronchiseptica and Mycoplasma cynos, which colonize deep airway epithelium rather than the nasal mucosa.",
      },
      {
        q: "Can PCR detect Bordetella bronchiseptica in dogs that have already started antibiotics?",
        a: "Yes — PCR retains significantly higher sensitivity than culture in antibiotic-treated animals. Bacterial culture requires viable organisms, which are rapidly eliminated by antibiotics. PCR detects bacterial DNA, which persists in the sample even after organisms are killed. For this reason, PCR is the preferred method for confirming Bordetella in dogs that have received even 24–48 hours of antibiotic therapy. The same advantage applies to Mycoplasma cynos detection. Always attempt sample collection before initiating antibiotics when panel testing is planned, but PCR remains diagnostically useful even in partially treated cases.",
      },
      {
        q: "How do I differentiate CDV vaccine shedding from true canine distemper infection on PCR?",
        a: "This is one of the most challenging interpretive scenarios in canine respiratory diagnostics. Modified live CDV vaccines shed attenuated virus detectable by standard RT-PCR for up to 10–14 days post-vaccination. To differentiate, first check the vaccination date — a positive PCR within 14 days of MLV CDV vaccination is suspicious for vaccine virus. Some specialized laboratories offer strain-differentiation assays that distinguish wild-type from vaccine strains, though this is not widely available at point of care. Clinically, systemic signs (GI involvement, neurological signs) are strongly suggestive of wild-type CDV rather than vaccine virus. When in doubt, treat as true distemper and implement full isolation precautions until strain differentiation can be obtained.",
      },
      {
        q: "Why are beta-lactam antibiotics ineffective against Mycoplasma cynos respiratory infection in dogs?",
        a: "Mycoplasma cynos lacks a cell wall — the molecular target of all beta-lactam antibiotics (amoxicillin, ampicillin, penicillin, cephalosporins). Since beta-lactams work by inhibiting cell wall synthesis, they have zero activity against organisms that have no cell wall to inhibit. This makes Mycoplasma intrinsically resistant to the most commonly prescribed antibiotics in small animal practice. PCR-confirmed Mycoplasma infections require cell-wall-independent antibiotics: doxycycline (5 mg/kg PO q12h) is the first-line choice, azithromycin is an effective alternative, and fluoroquinolones (enrofloxacin, pradofloxacin) are reserved for severe or refractory cases. Treating confirmed Mycoplasma pneumonia with amoxicillin-clavulanate alone is a common and consequential prescribing error.",
      },
      {
        q: "How does canine influenza H3N2 differ from H3N8, and does it matter for diagnosis and treatment?",
        a: "Both H3N2 and H3N8 cause clinically similar acute respiratory illness in dogs, but they differ in epidemiology, shedding dynamics, and vaccination coverage. CIV H3N2 (Asian lineage, emerged ~2006) is associated with higher viral shedding titers and is more commonly implicated in large shelter outbreaks; it has also shown limited transmission to cats. CIV H3N8 (equine lineage, emerged in US dogs ~2004) tends to cause comparable clinical severity but with generally lower shelter outbreak risk. Strain differentiation matters for: (1) selecting the appropriate bivalent vaccine for future prophylaxis, (2) outbreak source tracing in multi-facility events, and (3) reporting to animal health authorities. Both strains are detected by most canine respiratory PCR panels, but strain-specific subtyping requires additional PCR primers — confirm with your diagnostic laboratory or panel manufacturer that subtype differentiation is included.",
      },
    ],
  },
  {
    slug: "feline-infectious-disease-testing-fiv-felv-fpv-diagnostic-guide",
    title: "Feline Infectious Disease Testing: FIV, FeLV, and FPV Diagnostic Guide for Veterinary Clinics",
    excerpt: "A comprehensive guide for veterinary professionals on diagnosing FIV, FeLV, and feline panleukopenia (FPV) using rapid antigen tests, PCR, and ELISA — covering test methodology comparison, sensitivity/specificity data, sample requirements, testing protocols, and result interpretation for cat disease screening.",
    date: "2026-09-08",
    readTime: "12 min read",
    category: "Clinical Diagnostics",
    coverImage: "/images/products/carryon-device.png",
    content: `## Why Feline Infectious Disease Screening Is a Clinical Priority

Feline immunodeficiency virus (FIV), feline leukemia virus (FeLV), and feline panleukopenia virus (FPV) represent three of the most consequential infectious diseases in domestic cat populations worldwide. Together they account for substantial morbidity, mortality, and — in multi-cat environments such as shelters, catteries, and breeding facilities — outbreak events that can destabilize entire colonies.

Despite the availability of accurate, rapid diagnostic tools, these three diseases remain chronically underdiagnosed. The reasons are practical: testing adds appointment time, costs money, and results can be difficult to interpret. This guide cuts through the complexity, providing veterinary clinicians with a clear framework for when to test, which method to choose, how to collect samples correctly, and how to act on results.

The stakes are high. FIV and FeLV are both retroviral infections with lifelong consequences for infected cats. FPV — despite being vaccine-preventable — retains epidemic potential in unvaccinated or immunocompromised populations and carries a mortality rate exceeding 90% in untreated kittens. Getting the diagnosis right the first time is not a luxury; it is a clinical necessity.

---

## Understanding the Three Pathogens

### Feline Immunodeficiency Virus (FIV)

FIV is a lentivirus in the Retroviridae family, related to — but distinct from — HIV. It is transmitted primarily through deep bite wounds, making intact male cats who fight outdoors the highest-risk population. Casual contact, shared food bowls, and grooming do not efficiently transmit the virus. Vertical transmission from queen to kitten is possible but relatively uncommon.

**Pathogenesis:** FIV targets CD4+ T lymphocytes and CD8+ cells, progressively impairing cellular immunity. After initial infection, cats enter a long asymptomatic carrier phase lasting months to years. Eventually, immunosuppression renders cats susceptible to opportunistic infections, chronic stomatitis, lymphoma, and progressive wasting.

**Key diagnostic considerations:**
- Maternal antibodies from FIV-positive queens can persist in kittens for up to **6 months**, causing false-positive antibody results in uninfected kittens
- The FIV vaccine (discontinued in many markets) also induced antibody responses indistinguishable from natural infection by standard antibody tests — vaccination history is essential context
- PCR-based testing detects proviral DNA directly and is the only method that correctly identifies infected kittens born to positive queens (post-maternal antibody clearance confirmation) and distinguishes vaccine-antibody-positive from truly infected cats

### Feline Leukemia Virus (FeLV)

FeLV is an oncornavirus (gammaretrovirus) that integrates into the host genome and is transmitted via prolonged close contact — mutual grooming, shared food and water bowls, bite wounds, and in utero transmission from queen to kittens. Unlike FIV, casual transmission is efficient, making FeLV far more contagious in multi-cat households and shelter settings.

**Pathogenesis:** FeLV suppresses immune function and drives neoplastic transformation, particularly lymphoma and leukemia. Infection outcomes range from progressive infection (persistent viremia, eventual death) to regressive infection (immune control with latent proviral integration) to abortive infection (complete viral clearance). These outcome distinctions have profound implications for prognosis, management, and household contact risk.

**Key diagnostic considerations:**
- The p27 antigen (viral core protein) is the primary target for rapid antigen and ELISA tests; it detects **progressive infection** with high sensitivity
- Regressive infections may be p27-antigen negative but PCR-positive for proviral DNA
- A single positive p27 antigen result in a clinically healthy cat should be **confirmed with a second test 4–8 weeks later** — some cats with early infection seroconvert to negative upon immune control
- IFA (indirect fluorescent antibody) testing of blood smears can confirm progressive infection by detecting p27 antigen within leukocytes and platelets

### Feline Panleukopenia Virus (FPV)

FPV (feline parvovirus) is one of the most environmentally stable pathogens in veterinary medicine. It is a single-stranded DNA virus (Parvoviridae) closely related to canine parvovirus type 2 (CPV-2), which can infect cats under some conditions. FPV is transmitted via direct fecal-oral contact or contact with contaminated fomites; the virus survives in the environment for **up to one year** at room temperature and resists many common disinfectants.

**Pathogenesis:** FPV targets rapidly dividing cells — intestinal crypt epithelium, bone marrow progenitor cells, lymphoid tissue, and, critically, the developing cerebellum in utero and neonatal kittens. The resulting panleukopenia (profound drop in all white blood cell lines) leaves cats acutely vulnerable to sepsis. Mortality in untreated kittens exceeds 90%; mortality in unvaccinated adults ranges from 25–90%.

**Key diagnostic considerations:**
- Fecal antigen tests designed for CPV-2 (canine parvovirus) show **high cross-reactivity with FPV** and are widely used clinically
- Modified live FPV vaccine administered within 5–12 days prior to testing can cause a transient false-positive fecal antigen result — always check vaccination records
- PCR offers the highest sensitivity and can quantify viral load; useful when antigen test is negative but clinical index of suspicion is high
- In peracute cases, cats may die before fecal antigen shedding reaches detectable levels — serology (IgM) or PCR on intestinal tissue post-mortem may be more informative

---

## Diagnostic Method Comparison: Rapid Antigen vs PCR vs ELISA

Selecting the right test method requires matching the clinical question to the technology's strengths and limitations.

| Parameter | Rapid Antigen Test | ELISA (Laboratory) | PCR (Molecular) |
|-----------|-------------------|-------------------|-----------------|
| **Detection target** | Antigen (viral protein) or antibody (IgG) | Antigen or antibody | Nucleic acid (RNA/DNA) |
| **Sensitivity** | 85–98% (varies by disease and manufacturer) | 96–99% | 98–100% |
| **Specificity** | 92–99% | 97–99% | 99–100% |
| **Time to result** | 10–15 minutes | 4–24 hours (reference lab) | 45–90 min (in-clinic PCR); 24–48 hrs (reference lab) |
| **Equipment needed** | None (visual read) or lateral flow reader | ELISA plate reader (lab) | PCR thermocycler or portable PCR unit |
| **Detects early infection** | After antigen accumulates (may miss very early) | Same as rapid antigen | Earliest detection — detects low viral loads before antigenemia |
| **Maternal antibody interference (FIV)** | Yes — false positive in kittens <6 months | Yes | No — detects proviral DNA directly |
| **Vaccine antibody interference (FIV)** | Yes | Yes | No |
| **Distinguishes regressive FeLV** | No — p27 negative in regressive cases | No | Yes — proviral DNA positive in regressive cases |
| **Cost per test** | Low ($) | Moderate ($$) | Moderate-High ($$–$$$) |
| **Setting** | Point of care | Reference laboratory | In-clinic (if portable PCR available) or reference lab |
| **Best for** | Initial screening, resource-limited settings, urgent decisions | Confirmation of equivocal rapid tests, batch testing | Kitten testing (FIV), equivocal results, regressive FeLV, outbreak investigation |

---

## Disease-Specific Testing Protocols

### FIV Testing Protocol

**Recommended test approach:**

For adult cats with no FIV vaccination history, the AAFP (American Association of Feline Practitioners) recommends starting with a rapid antigen/antibody combination test. A negative result in a clinically healthy adult cat with low-risk lifestyle is reliable for ruling out infection. A positive result requires confirmation.

For kittens under 6 months of age or cats with known or unknown FIV vaccination history, PCR is the test of choice. Antibody tests (rapid or ELISA) cannot distinguish maternal antibodies or vaccine-induced antibodies from antibodies generated by true infection.

**Confirmation algorithm:**
1. Rapid combo test positive → repeat with a second rapid test from a different manufacturer, or send blood for laboratory ELISA
2. Both positive → confirm with PCR (proviral DNA detection) — this definitively identifies infected vs. antibody-positive-only animals
3. Discordant results (one positive, one negative) → PCR is the tiebreaker

**Sample requirements:**
- Whole blood (EDTA or serum/plasma) for rapid and ELISA antibody/antigen tests
- Whole blood (EDTA) for PCR — buffy coat enrichment increases sensitivity
- Minimum volume: 0.5 mL whole blood for rapid tests; 1–2 mL for reference lab PCR

### FeLV Testing Protocol

**Recommended test approach:**

The AAFP recommends testing all cats at adoption/intake, after any known exposure to a FeLV-positive cat, and annually for high-risk cats (outdoor access, multi-cat households with unknown-status cats). Kittens should be tested before entering a multi-cat household regardless of vaccination status.

A single positive p27 antigen result in a clinically healthy cat without symptoms should not be the sole basis for euthanasia. The current AAFP guideline strongly recommends confirmatory testing 8–12 weeks after the initial positive to allow for the possibility of regressive (self-limiting) infection.

**Confirmation algorithm:**
1. Rapid p27 antigen test positive → confirm with laboratory ELISA (higher throughput, same antigen target)
2. ELISA positive → confirm with IFA (indirect fluorescent antibody) on blood smear, which detects antigen within circulating leukocytes (confirms progressive infection) or PCR for proviral DNA
3. IFA negative + PCR positive → regressive infection (latent provirus; cat is not currently shedding, lower transmission risk)
4. All three positive → progressive infection (highest transmission risk, guarded long-term prognosis)

**Sample requirements:**
- Serum or plasma for p27 antigen ELISA
- Whole blood (EDTA) for IFA and PCR
- Bone marrow aspirate for PCR in suspected regressive cases where peripheral blood PCR is negative

### FPV Testing Protocol

**Recommended test approach:**

For cats presenting with acute vomiting, diarrhea, and profound lethargy — particularly unvaccinated cats, kittens, or cats in shelter/cattery environments — FPV should be high on the differential list. The fecal antigen test (CPV/FPV cross-reactive ELISA strip) is the first-line point-of-care test.

**False-positive risk:** Cats vaccinated with modified live parvovirus vaccine within the preceding 5–12 days may shed vaccine virus detectable by fecal antigen test. Always confirm vaccination date before interpreting a positive fecal test.

**When fecal antigen is negative but suspicion remains high:**
1. Repeat antigen test 24–48 hours later — fecal shedding can be intermittent
2. Send fecal sample for quantitative PCR — detects lower viral concentrations than antigen test
3. In peracute/fatal cases, PCR on intestinal tissue (duodenum/ileum), lymph node, or spleen at necropsy

**Hematology correlation:** A complete blood count (CBC) showing severe leukopenia (total WBC < 2,000/µL) with profound lymphopenia and neutropenia is highly supportive of FPV in the appropriate clinical context. This is not pathognomonic but adds diagnostic weight when antigen testing is equivocal.

**Sample requirements:**
- Fecal swab or fresh feces (0.5–1 g) for antigen test and PCR
- Whole blood (EDTA) for CBC
- Rectal swab as alternative when defecation cannot be obtained

---

## When to Test: Clinical Decision Framework

### New Cat Intake (Shelter / Cattery / Adoption)

Every cat entering a multi-cat facility should be tested for FIV and FeLV at intake — before mixing with resident cats. FPV testing is indicated if clinical signs are present or if the source environment had known FPV exposure.

**Minimum intake testing panel:**
- FIV antibody + FeLV p27 antigen (combined rapid test)
- Fecal exam (including FPV antigen if diarrhea is present or source is unknown)

**Additional testing for kittens <6 months:**
- PCR for FIV (to avoid maternal antibody false positives)
- Repeat FeLV antigen test at 8–12 weeks if initial test is positive

### Pre-Vaccination Screening

Vaccinating a cat that is already FeLV-positive provides no therapeutic benefit and may create false security. AAFP guidelines recommend testing FeLV status before initiating the FeLV vaccine series in cats of unknown status. Similarly, knowing a cat's FIV status before vaccination guides risk-based lifestyle counseling.

**Pre-vaccination testing indicated when:**
- Cat's FIV/FeLV status is unknown
- Cat has not been previously tested
- Cat has had potential exposure (outdoor access, bite wounds, new housemate of unknown status)

### Clinical Signs Suggestive of FIV/FeLV

Test promptly when a cat presents with:
- Recurrent or refractory infections (upper respiratory, urinary, skin)
- Unexplained weight loss or chronic anorexia
- Persistent fever of unknown origin
- Oral ulcers, chronic stomatitis, or periodontal disease refractory to treatment
- Lymphadenopathy (especially generalized)
- Neurological signs (FIV can cause neuropathy; FeLV is associated with CNS lymphoma)
- Anemia (especially non-regenerative anemia in FeLV)
- Leukemia or lymphoma confirmed on cytology/histopathology

### Clinical Signs Suggestive of FPV

Test immediately when a cat presents with:
- Acute onset vomiting + profuse diarrhea (often hemorrhagic)
- Rapid dehydration
- Severe lethargy or collapse
- Fever followed by hypothermia in advanced cases
- Profound leukopenia on CBC
- History of exposure to sick cats or shelter environment
- Unvaccinated or incompletely vaccinated status

The combination of clinical signs, CBC findings, and fecal antigen testing in context allows a confident clinical diagnosis in the vast majority of cases.

---

## Point-of-Care PCR with the CarryOn Platform

The [CarryOn portable PCR analyzer](/en/products/carryon-device/) by Yinrui Bio addresses a longstanding gap in feline infectious disease diagnostics: the need for PCR-level accuracy without reference laboratory turnaround time.

The **[Feline FeLV-FIV-FPV Screening Triple Test Chip](/en/products/test-chips/feline-triple-screening/)** simultaneously detects all three pathogens from a single sample in under 60 minutes. This matters clinically because:

- **FIV PCR** on the same sample resolves the maternal antibody problem — kittens born to FIV-positive queens can be definitively cleared or confirmed without waiting months for antibody testing
- **FeLV PCR** identifies regressive infections that are p27-antigen negative, enabling more nuanced prognosis and household management guidance
- **FPV PCR** achieves the highest sensitivity available, catching early or low-shedding infections that rapid antigen tests miss

The closed microfluidic chip design eliminates cross-contamination risk — critical when running fecal samples from potentially FPV-infected cats alongside blood samples in the same clinic session. The room-temperature-stable reagents require no cold chain, and the fully automated extraction-to-result workflow demands no specialized laboratory training.

For cats presenting with upper respiratory signs that may suggest FIV/FeLV-associated immunosuppression plus primary respiratory infection, the [Feline FHV-FCV-Mycoplasma Respiratory Triple Test Chip](/en/products/test-chips/feline-triple-respiratory/) can be run concurrently on a second CarryOn chip to characterize the full infectious picture in a single clinic visit.

---

## Result Interpretation and Clinical Decision Points

### FIV Results

| Result | Interpretation | Next Step |
|--------|---------------|-----------|
| Antibody negative (adult, no vaccine history) | FIV negative — rule out | No further testing needed; retest if new exposure occurs |
| Antibody positive (adult, no vaccine history) | Presumed FIV infected | Confirm with PCR; counsel owner on long-term management |
| Antibody positive (kitten <6 months) | Likely maternal antibody — indeterminate | Retest at 6 months with antibody test OR test now with PCR |
| Antibody positive (prior FIV vaccination) | Cannot distinguish vaccine from infection | PCR required for definitive answer |
| PCR positive | True FIV infection confirmed | Long-term management, biannual wellness exams, indoor lifestyle recommendation |
| PCR negative, antibody positive | Vaccine- or maternal-antibody positive; not infected | No restrictions; re-test antibody at 6 months if kitten |

### FeLV Results

| Result | Interpretation | Next Step |
|--------|---------------|-----------|
| p27 antigen negative | No detectable FeLV antigenemia | Low risk; if exposure suspected, retest in 30 days |
| p27 antigen positive (first test) | Presumptive FeLV positive | Do NOT make irreversible decisions; confirm with ELISA + IFA or PCR in 8–12 weeks |
| ELISA positive + IFA positive | Progressive infection (viremic) | Guarded prognosis; household isolation from FeLV-negative cats; FeLV-specific wellness protocol |
| ELISA positive + IFA negative | Possible regressive infection | PCR for proviral DNA; if PCR positive = regressive; if negative = reconsider sampling/timing |
| PCR positive + IFA negative | Regressive infection confirmed | Low transmission risk; annual monitoring; no FeLV vaccine needed |

### FPV Results

| Result | Interpretation | Next Step |
|--------|---------------|-----------|
| Fecal antigen negative, low clinical suspicion | FPV unlikely | Pursue other differentials (dietary indiscretion, parasites, IBD, foreign body) |
| Fecal antigen negative, high clinical suspicion | Cannot rule out | Recheck CBC; repeat antigen in 24 hrs; send fecal PCR |
| Fecal antigen positive, unvaccinated | FPV confirmed — treat as infectious | Immediate isolation, aggressive supportive care, barrier nursing |
| Fecal antigen positive, MLV vaccine within 12 days | Probable false positive | Repeat in 48–72 hrs; correlate with CBC and clinical trajectory |
| PCR positive | FPV confirmed — highest specificity | Treat; isolate; environmental decontamination with sodium hypochlorite |

---

## Sample Collection Best Practices

Proper sample collection directly determines test accuracy. Common collection errors account for a significant proportion of false-negative results in feline infectious disease testing.

**For FIV and FeLV (blood-based testing):**
- Collect whole blood into an EDTA (purple-top) tube for PCR and CBC
- Collect serum or plasma (red-top or gold-top, allow to clot and centrifuge) for antigen ELISA
- Minimum volume: 0.5 mL whole blood for rapid tests; 1 mL for reference lab
- Store at 2–8 °C if not testing within 4 hours; do not freeze whole blood for rapid tests
- Severely hemolyzed or lipemic samples reduce rapid test accuracy — collect on a fasted cat when possible

**For FPV (fecal testing):**
- Rectal swab inserted 2–3 cm with gentle rotation is the most reliable sample when defecation cannot be obtained
- Fresh feces (0.5–1 g) collected within 2 hours is optimal
- Avoid samples contaminated with urine or litter substrate — interference with antigen detection
- Use viral transport medium (VTM) if sending to reference laboratory for PCR; refrigerate at 2–8 °C
- For the CarryOn FPV test chip: follow the swab input protocol in the chip insert — the microfluidic system handles extraction automatically

For a detailed walkthrough of collection techniques across sample types, see our [veterinary sample collection and handling guide](/en/blog/veterinary-sample-collection-handling-guide/).

---

## Take the Next Step

Accurate feline infectious disease testing is not merely a diagnostic exercise — it has direct consequences for patient welfare, household transmission risk, and responsible colony management. The combination of rapid antigen tests for initial screening and PCR for confirmation or complex cases provides the diagnostic resolution needed for confident clinical decision-making.

- [View the Feline FeLV-FIV-FPV Screening Triple Test Chip](/en/products/test-chips/feline-triple-screening/)
- [View the Feline FHV-FCV-Mycoplasma Respiratory Triple Test Chip](/en/products/test-chips/feline-triple-respiratory/)
- [Learn how CarryOn's microfluidic PCR technology works](/en/technology/)
- [Read our rapid test vs laboratory testing comparison](/en/blog/rapid-test-kit-vs-lab-testing-veterinary-diagnostics-guide/)
- [Request a demo or distributor pricing inquiry](/en/contact/)`,
    faqs: [
      {
        q: "Can I use a canine parvovirus rapid test to diagnose feline panleukopenia (FPV)?",
        a: "Yes — canine parvovirus (CPV-2) rapid antigen tests show high cross-reactivity with feline panleukopenia virus (FPV) because the two viruses are closely related parvoviruses sharing the same p27 capsid protein target. Most commercially available parvovirus fecal antigen strips are validated for both species. Sensitivity for FPV using CPV-2 test kits ranges from 85–95% in clinical studies. The main caveat is that modified live FPV vaccines given within 5–12 days prior to testing can produce transient false-positive results due to vaccine virus shedding in feces. Always check vaccination records before interpreting a positive fecal antigen test.",
      },
      {
        q: "My kitten tested FIV-antibody positive but has no clinical signs. What should I do?",
        a: "A positive FIV antibody result in a kitten under 6 months of age is most likely a false positive caused by maternal antibodies transferred from the queen. Kittens born to FIV-positive queens — or queens of unknown status — can carry maternal antibodies for up to 6 months without being infected themselves. Do not make permanent management or euthanasia decisions based solely on an antibody test in a young kitten. The recommended approach is either: (1) retest with an antibody test at 6–8 months of age after maternal antibodies have waned, or (2) test now using PCR for proviral DNA, which detects actual infection rather than antibodies and correctly identifies uninfected kittens regardless of maternal antibody status.",
      },
      {
        q: "A cat in my multi-cat household tested FeLV-positive. Do all other cats need to be tested?",
        a: "Yes — all cats in the household should be tested for FeLV immediately. FeLV is transmitted through prolonged close contact (mutual grooming, shared food bowls, bite wounds), so housemates of a confirmed FeLV-positive cat have meaningful exposure risk. The recommended protocol is to test all cats, separate confirmed FeLV-positive cats from FeLV-negative cats, and retest all negative-testing cats 8–12 weeks later to capture any cats that were in early infection at the time of initial testing. FeLV-negative cats in the household should be vaccinated if they are at ongoing risk. A single positive result does not necessarily mean the cat will remain viremic — some cats mount an effective immune response and control the infection — which is why confirmatory testing with IFA or PCR before permanent decisions is essential.",
      },
      {
        q: "How long does FPV survive in the environment and what disinfectants are effective?",
        a: "Feline panleukopenia virus is exceptionally environmentally stable. It survives at room temperature for up to 1 year on contaminated surfaces, resists freezing and thawing, and is stable at pH 3–9. Most standard hospital-grade disinfectants — including quaternary ammonium compounds, alcohols, and accelerated hydrogen peroxide at standard concentrations — are ineffective against FPV. The disinfectant of choice is sodium hypochlorite (household bleach) at a 1:32 dilution (approximately 1 part bleach to 32 parts water), applied to pre-cleaned surfaces with a contact time of at least 10 minutes. Potassium peroxymonosulfate (Virkon S, Trifectant) at labeled concentrations is also effective. Any area exposed to a confirmed FPV-infected cat — including runs, examination rooms, and equipment — should be treated accordingly, and new cats should not be admitted to the area for at least 1 week post-disinfection.",
      },
      {
        q: "What is the difference between progressive and regressive FeLV infection, and why does it matter?",
        a: "FeLV infection outcomes exist on a spectrum. Progressive infection occurs when the cat's immune system cannot control viral replication — the virus spreads to bone marrow progenitor cells and establishes systemic viremia. These cats remain p27-antigen positive on all tests, shed virus continuously, and face a guarded long-term prognosis with median survival times of 2–3 years. Regressive infection occurs when the immune system mounts a sufficient response to eliminate productive viral replication, but proviral DNA remains integrated in host cells. These cats are p27-antigen negative (appear negative on rapid tests and ELISA) but PCR-positive for proviral DNA. They are not currently shedding virus and pose minimal transmission risk, though immune suppression or stress could theoretically reactivate the virus. The distinction matters enormously: a cat with regressive infection that tests negative on rapid antigen test should not be separated from FeLV-negative housemates based solely on PCR-positive status, but should be monitored annually for signs of reactivation.",
      },
    ],
  },
  {
    slug: "tick-borne-disease-panel-testing-veterinary-guide",
    title: "Tick-Borne Disease Panel Testing for Dogs: PCR vs Serology Diagnostic Guide",
    excerpt: "A comprehensive guide for veterinary professionals on diagnosing canine tick-borne diseases — covering Ehrlichia, Anaplasma, Borrelia (Lyme), and Babesia detection via PCR and serology, with sensitivity/specificity data, seroconversion windows, and a pathogen-by-pathogen comparison table.",
    date: "2026-09-09",
    readTime: "10 min read",
    category: "Diagnostic Guide",
    coverImage: "/images/products/carryon-device.png",
    content: `## Tick-Borne Disease Testing in Dogs: Why a Panel Approach Is Essential

Tick-borne disease in dogs is a multi-pathogen problem masquerading as a single diagnosis. A dog presenting with acute fever, thrombocytopenia, and lethargy could have Ehrlichia canis monocytic ehrlichiosis, Anaplasma phagocytophilum granulocytic anaplasmosis, Babesia canis hemolytic anemia — or a co-infection of two or more simultaneously. Ixodes, Amblyomma, Rhipicephalus, and Dermacentor ticks commonly carry multiple pathogens, and single-agent testing misses the co-infections that worsen outcomes and complicate treatment.

Canine tick panel testing — a single test run that screens for Ehrlichia spp., Anaplasma spp., Borrelia burgdorferi (Lyme disease), and Babesia spp. in parallel — is now the clinical standard for any dog with fever, thrombocytopenia, anemia, polyarthritis, or recent tick exposure. This guide provides the diagnostic framework veterinary clinicians need to order the right tests, interpret results with confidence, and act on findings without delay.

For an overview of our portable molecular diagnostic platform, see our [CarryOn test chip products](/en/products/test-chips/) and the [technology behind microfluidic PCR](/en/technology/).

---

## Pathogen Overview: What Ticks Carry and When

Understanding the biology of each pathogen is the foundation of rational test selection and result interpretation.

### Ehrlichia canis (Canine Monocytic Ehrlichiosis — CME)

*E. canis* is transmitted by the brown dog tick (*Rhipicephalus sanguineus*) and is globally distributed wherever this tick is endemic. The organism is an obligate intracellular bacterium that infects mononuclear cells (monocytes and lymphocytes). Clinical stages are classically divided into:

- **Acute phase (1–4 weeks post-infection):** Fever (39.5–41°C), lethargy, anorexia, lymphadenopathy, thrombocytopenia (platelet counts typically 50,000–100,000/µL)
- **Subclinical phase (weeks to months):** Clinically inapparent but thrombocytopenia and antibody positivity persist
- **Chronic phase:** Pancytopenia, hyperglobulinemia, epistaxis, retinal hemorrhage — associated with high morbidity

**Incubation period:** 8–20 days post-tick bite. Antibodies appear 7–28 days post-exposure (seroconversion window). PCR becomes positive during the acute febrile phase, typically days 4–10 of illness.

### Anaplasma phagocytophilum (Canine Granulocytic Anaplasmosis — CGA)

Transmitted by *Ixodes scapularis* (black-legged tick) in the eastern US and *Ixodes pacificus* on the West Coast — the same tick vectors that transmit Lyme disease. This co-vector relationship makes Anaplasma-Borrelia co-infection common in endemic areas.

*A. phagocytophilum* infects neutrophils. Morulae (intracytoplasmic inclusion bodies) visible on blood smear in 20–50% of acute cases are pathognomonic but require experienced interpretation. Clinical presentation mirrors CME: fever, lethargy, thrombocytopenia, anorexia, and occasionally polyarthritis.

**Incubation period:** 1–2 weeks. PCR becomes positive 24–48 hours after infection, well before antibody seroconversion.

### Borrelia burgdorferi (Canine Lyme Disease)

Transmitted by *Ixodes* ticks (primarily *I. scapularis* in the northeast and upper midwest US). Tick attachment duration of at least 36–48 hours is required for transmission. Unlike in humans, the classic expanding skin lesion (erythema migrans) is rarely observed in dogs.

Most infected dogs remain subclinical. A subset develop:
- **Lyme arthritis:** Shifting-leg lameness, joint swelling, fever — typically appears 2–5 months post-infection
- **Lyme nephropathy:** Protein-losing nephropathy; Labrador and Golden Retrievers appear overrepresented; associated with high mortality

**Seroconversion window:** 3–5 weeks post-infection. Antibodies against the C6 peptide (the most diagnostically specific Lyme antigen) appear 3–6 weeks post-exposure. PCR sensitivity for *B. burgdorferi* in blood is notably lower than for Ehrlichia/Anaplasma (blood spirochetemia is transient); skin biopsy or synovial fluid PCR is more sensitive for confirmation of active disease.

### Babesia spp. (Canine Babesiosis)

Babesia are intraerythrocytic protozoan parasites transmitted by tick bite, blood transfusion, or vertical transmission. Two primary species in North American dogs:

- **Babesia canis vogeli:** Transmitted by *R. sanguineus*; tends to produce milder hemolysis; common in southern US
- **Babesia gibsoni:** Transmitted by *Haemaphysalis longicornis* and potentially dog bite wounds (high prevalence in American Pit Bull Terriers); small form, harder to detect on smear; associated with more severe, chronic hemolytic anemia

**Incubation period:** 10–21 days. Parasitemia detectable by blood smear in 20–40% of cases during the acute phase; PCR is significantly more sensitive.

---

## PCR vs Serology: The Core Diagnostic Distinction

The choice between PCR and serology is not a matter of preference — it is a matter of what clinical question you are asking.

| Feature | PCR | SNAP/4Dx ELISA / Serology |
|---------|-----|--------------------------|
| What it detects | Pathogen DNA/RNA directly | Host antibodies (IgG/IgM) against pathogen |
| Earliest positive | Hours to days post-infection | 7–28 days post-exposure (seroconversion) |
| Acute infection | High sensitivity | May be negative in first 1–2 weeks |
| Chronic/past exposure | Lower sensitivity (pathogen burden falls) | High sensitivity |
| Vaccination interference | None | Not applicable for tick-borne diseases (no licensed vaccines except Lyme) |
| Lyme vaccination interference | None | **Yes** — Lyme C6 ELISA is vaccine-independent, but whole-cell ELISA is not |
| Species differentiation | Yes (species-level identification) | No — cross-reactive (Ehrlichia spp., Anaplasma spp.) |
| Quantitative (Ct values) | Yes | No |
| Treatment monitoring | Yes (Ct values change with bacterial burden) | Antibody titers persist long after clearance |

**Key clinical rule:** For an acutely ill febrile dog in the first 1–2 weeks of illness, PCR is the appropriate first-line test. For a dog with vague chronic signs or suspected past exposure in an endemic area, serology (SNAP 4Dx Plus or equivalent) may be more sensitive due to persistent antibody titers.

---

## Pathogen-by-Pathogen Comparison: PCR vs SNAP/ELISA

| Pathogen | PCR Sensitivity | PCR Specificity | SNAP/ELISA Sensitivity | SNAP/ELISA Specificity | Preferred First-Line |
|----------|----------------|----------------|----------------------|----------------------|---------------------|
| Ehrlichia canis (acute) | 96–100% | 98–100% | 60–75% (acute, within 14 days) | 95–99% | **PCR** |
| Ehrlichia canis (chronic/subclinical) | 70–85% | 98–100% | 95–99% | 95–99% | **Serology** |
| Anaplasma phagocytophilum (acute) | 96–99% | 99–100% | 50–65% (first 7–10 days) | 97–99% | **PCR** |
| Anaplasma phagocytophilum (subacute/chronic) | 75–88% | 99–100% | 95–98% | 97–99% | **Serology** |
| Borrelia burgdorferi (blood) | 40–65% (blood) | 99–100% | 85–95% (C6 ELISA, 3+ wks post) | 97–99% | **Serology (C6-based)** |
| Borrelia burgdorferi (synovial/skin) | 70–90% | 99–100% | N/A (tissue) | N/A | **PCR on tissue** |
| Babesia canis vogeli | 98–100% | 99–100% | 70–85% | 90–95% | **PCR** |
| Babesia gibsoni | 98–100% | 99–100% | 60–75% | 88–93% | **PCR** |

### Why Babesia Serology Underperforms

Babesia serology cross-reactivity between species is significant, and commercially available in-clinic ELISA kits do not reliably distinguish *B. canis* from *B. gibsoni* — which matters because treatment protocols differ. Imidocarb dipropionate is effective for *B. canis vogeli* but has poor efficacy against *B. gibsoni* (which requires atovaquone plus azithromycin). PCR with species-level identification is essential for Babesia to guide correct treatment selection.

---

## Understanding Ct Values in Tick-Borne Disease PCR

Quantitative PCR reports a **cycle threshold (Ct value)** — the number of amplification cycles required to produce a detectable fluorescent signal. Ct values carry critical clinical information that serology cannot provide:

- **Ct ≤ 28:** High pathogen burden — acute active infection; immediate treatment indicated
- **Ct 29–34:** Moderate burden — consistent with early or subacute infection; treat promptly
- **Ct 35–38:** Low burden — early infection, post-treatment residual, or subclinical carrier state; clinical context essential
- **Ct > 38 or undetermined:** Below detection threshold for that sample — consider serology if clinical suspicion remains

**Using Ct to monitor treatment response:**

For Ehrlichia and Anaplasma, doxycycline (10 mg/kg PO q24h for 28 days) produces a rapid reduction in bacterial load. Serial PCR at day 7 and day 28 of treatment should show rising Ct values (lower pathogen burden). Persistently low Ct values at day 14 suggest treatment failure, possible doxycycline resistance, re-exposure, or co-infection with an untreated pathogen.

The CarryOn microfluidic PCR platform reports quantitative Ct values for each target in the tick panel, enabling serial monitoring without sending samples to a reference laboratory. Learn more about the [underlying PCR technology](/en/technology/).

---

## Co-Infection: The Rule, Not the Exception in Tick-Endemic Regions

Regional tick surveillance studies demonstrate that 10–30% of *Ixodes scapularis* ticks in hyperendemic northeastern US counties carry more than one pathogen. Clinical implications of co-infection:

- **Ehrlichia + Babesia:** Combined thrombocytopenia from CME and hemolytic anemia from Babesia causes severe anemia; higher transfusion requirement; higher mortality
- **Anaplasma + Borrelia:** Common in Ixodes-endemic regions; Lyme arthritis may be masked by acute Anaplasma febrile illness
- **Ehrlichia + Anaplasma:** Both require doxycycline; however, thrombocytopenia may be more severe in co-infected dogs
- **Babesia gibsoni + any co-pathogen:** Treatment protocol for *B. gibsoni* differs significantly from Ehrlichia/Anaplasma; a missed Babesia diagnosis means delayed species-specific therapy

Panel testing — running Ehrlichia, Anaplasma, Borrelia, and Babesia simultaneously — eliminates the diagnostic gap that single-agent testing creates. Every dog with suspected tick-borne disease should receive a full panel.

---

## Clinical Staging and When to Test

### Acute Presentation (Days 1–14)

A dog with acute fever (≥39.5°C), lethargy, anorexia, and thrombocytopenia within 2–4 weeks of known or suspected tick exposure is an ideal candidate for **PCR panel testing**. Pathogen DNA is present in circulation at detectable levels; serology may be negative because antibodies have not yet developed.

**Minimum CBC findings suggesting tick-borne disease:**
- Thrombocytopenia: platelet count < 150,000/µL (most sensitive single finding)
- Leukopenia or neutropenia (Ehrlichia, Anaplasma)
- Non-regenerative anemia (Ehrlichia chronic)
- Hemolytic anemia with spherocytosis (Babesia)

### Subacute Presentation (Days 14–60)

Dogs presenting 2–8 weeks after exposure may have partially seroconverted. A **combined approach** — both serology (SNAP 4Dx Plus) and PCR — provides maximum sensitivity. The SNAP captures antibodies from pathogens where PCR sensitivity has declined as bacteremia resolves; PCR catches active infections where antibody titers are still rising.

### Chronic or Screening Presentation

For dogs with vague chronic signs (intermittent lethargy, weight loss, hyperglobulinemia, epistaxis) or in endemic-area wellness screening, **serology is the primary test**. Antibodies persist for months to years and remain elevated long after pathogen burden has dropped below PCR detection thresholds.

---

## Geographic Considerations: Where to Suspect Which Pathogens

| Region | Primary Tick Vector | Most Common Tick-Borne Pathogens |
|--------|--------------------|---------------------------------|
| Northeast / Upper Midwest US | *Ixodes scapularis* | Borrelia, Anaplasma phagocytophilum |
| Southeast / South-Central US | *Amblyomma americanum*, *Rhipicephalus sanguineus* | Ehrlichia canis, Ehrlichia ewingii |
| Nationwide (dogs, kennels) | *Rhipicephalus sanguineus* | Ehrlichia canis, Babesia canis vogeli |
| West Coast US | *Ixodes pacificus* | Anaplasma phagocytophilum, Borrelia (lower prevalence) |
| Pit Bull Terrier breed-specific | *Haemaphysalis longicornis* / dog bite | Babesia gibsoni |
| Travel history (international) | Multiple | Ehrlichia canis, Babesia rossi, Hepatozoon |

Dogs with travel history or those recently imported require extended panel testing — *Ehrlichia canis* is hyperendemic in parts of Southeast Asia, Central America, and Southern Europe.

---

## Sample Collection Protocol for Tick-Borne Disease PCR

Correct sample collection is the single most controllable variable in PCR diagnostic accuracy.

**Blood collection:**
- Use an EDTA (purple top) tube — heparin (green top) inhibits Taq polymerase and causes false negatives
- Collect 1–3 mL whole blood; invert tube 8–10 times gently to mix with anticoagulant
- Do not centrifuge — PCR for Ehrlichia and Anaplasma targets white blood cells (buffy coat), and Babesia targets red blood cells; separation removes the cellular target
- Test within 24 hours of collection (stored at 2–8°C); do not freeze whole blood

**Blood smear (complementary to PCR):**
- Prepare within 30 minutes of collection for best cell morphology
- Examine 200 fields at 100× oil immersion for morulae (*Ehrlichia*, *Anaplasma*) and piroplasms (*Babesia*)
- Smear sensitivity: ~20–50% for morulae detection; ~20–40% for Babesia in low-parasitemia cases
- PCR detects what smear misses — always run both in acute cases

**For the CarryOn tick panel chip:** Load 100 µL of whole blood directly into the chip input well. The integrated microfluidic system performs lysis, nucleic acid extraction, and multiplex PCR amplification without manual pipetting steps. Results are reported in under 60 minutes with individual Ct values for each pathogen target.

For detailed sample handling guidance, see our [veterinary sample collection and handling guide](/en/blog/veterinary-sample-collection-handling-guide/).

---

## Interpreting Tick Panel Results: A Decision Framework

| PCR Result | Serology Result | Interpretation | Action |
|------------|----------------|----------------|--------|
| PCR positive (Ct ≤ 34) | Any | Active infection confirmed | Treat immediately; species-specific protocol |
| PCR positive (Ct 35–38) | Negative | Early infection or low-level bacteremia | Treat if clinical signs present; retest in 7 days |
| PCR negative | Serology positive | Past exposure or subacute/chronic infection | Treat if signs present; consider C6 quantitative titer |
| PCR negative | Serology negative | Tick-borne disease unlikely | Consider other causes; retest in 14 days if high suspicion |
| PCR positive for Babesia | Serology positive for Ehrlichia | Co-infection | **Must treat both** — different drug protocols |
| Borrelia serology positive | — | Exposure confirmed | Check C6 QC2 ratio; treat if clinical; evaluate for nephropathy |

---

## Treatment Implications by Pathogen

**Ehrlichia canis / Anaplasma phagocytophilum:**
- Doxycycline 10 mg/kg PO q24h × 28 days
- Clinical improvement typically within 24–72 hours of treatment initiation
- Platelet count recovery expected by days 7–14

**Borrelia burgdorferi (Lyme):**
- Doxycycline 10 mg/kg PO q24h × 28–30 days (joints/systemic)
- For Lyme nephropathy: aggressive supportive care; immunosuppression controversial; prognosis guarded

**Babesia canis vogeli:**
- Imidocarb dipropionate 6.6 mg/kg IM, two doses 14 days apart
- Atropine pretreatment (0.05 mg/kg SC) to prevent cholinergic effects

**Babesia gibsoni:**
- Atovaquone 13.3 mg/kg PO q8h + azithromycin 10 mg/kg PO q24h × 10 days (most evidence)
- Imidocarb alone has poor efficacy — PCR species confirmation before treatment is essential

This is why species-level PCR identification matters: giving imidocarb to a *B. gibsoni*-infected dog is inadequate therapy. The diagnostics directly determine the treatment protocol.

---

## Take the Next Step

Tick-borne disease diagnosis in dogs requires both the right tests and the right interpretation framework. Panel PCR testing — delivering simultaneous detection of Ehrlichia, Anaplasma, Borrelia, and Babesia with species-level resolution and quantitative Ct values — is the most clinically complete approach available for acute tick-borne disease presentations.

- [Browse CarryOn tick panel and test chips](/en/products/test-chips/)
- [Learn how microfluidic chip PCR delivers results in under 60 minutes](/en/technology/)
- [About Ningbo Yinrui Biomedical — veterinary diagnostic equipment manufacturer](/en/about/)
- [Read our PCR vs ELISA rapid test comparison guide](/en/blog/pcr-vs-elisa-veterinary-diagnostic-comparison/)
- [Request a demo or distributor inquiry](/en/contact/)`,
    faqs: [
      {
        q: "Can I use a SNAP 4Dx Plus test to diagnose tick-borne disease in the first week of illness?",
        a: "Not reliably. The SNAP 4Dx Plus detects host antibodies against Ehrlichia, Anaplasma, Borrelia, and Heartworm antigen. Antibodies take 7–28 days to develop after infection (seroconversion window), so a dog presenting in the first 7–14 days of acute illness may test negative on serology despite active infection. PCR is the appropriate first-line test for acutely ill dogs because it detects pathogen DNA directly — it becomes positive within 24–48 hours of infection for Anaplasma and within 4–10 days for Ehrlichia, well before antibodies appear. A negative SNAP result in an acutely febrile dog with thrombocytopenia does not rule out tick-borne disease. Always run PCR alongside or instead of serology in the first two weeks of illness.",
      },
      {
        q: "What Ct value on PCR indicates active Ehrlichia or Anaplasma infection requiring treatment?",
        a: "A Ct value of 35 or below is generally considered consistent with active infection and should prompt treatment in a clinically symptomatic dog. Ct values of 28 or lower indicate high pathogen burden and are associated with acute phase disease — immediate treatment is warranted. Ct values between 35–38 represent low pathogen load and require clinical context: a febrile, thrombocytopenic dog with Ct 37 should still be treated; an asymptomatic dog with Ct 38 found incidentally during wellness screening may represent a carrier state or early subclinical infection and warrants a recheck in 7–14 days. Use Ct values serially during treatment — rising Ct (decreasing pathogen load) at day 7 and day 28 of doxycycline confirms treatment response. Persistently low Ct at day 14 raises concern for treatment failure or re-exposure.",
      },
      {
        q: "Why does it matter whether Babesia is canis or gibsoni? Is the treatment not the same?",
        a: "The treatment is not the same — this distinction is clinically critical. Babesia canis vogeli responds well to imidocarb dipropionate (6.6 mg/kg IM, two doses 14 days apart), which is the standard labeled treatment for canine babesiosis. Babesia gibsoni, by contrast, is poorly responsive to imidocarb alone; current evidence strongly supports atovaquone (13.3 mg/kg q8h) combined with azithromycin (10 mg/kg q24h) for 10 days as the most effective protocol. Administering imidocarb to a B. gibsoni-infected dog may produce temporary clinical improvement without clearing the infection, leading to relapse and progressive chronic hemolytic anemia. Because blood smear morphology alone cannot always distinguish the two species (B. gibsoni piroplasms are smaller but overlap in appearance), species-level PCR identification is the only reliable way to select the correct treatment.",
      },
      {
        q: "My dog tested Lyme-positive on SNAP but has no joint pain or clinical signs. Should I treat?",
        a: "This is one of the most common clinical dilemmas in Lyme disease management. Studies estimate that 90–95% of dogs exposed to Borrelia burgdorferi and seropositive never develop clinical Lyme disease — their immune system controls the infection without symptoms. The decision to treat an asymptomatic Lyme-seropositive dog depends on several factors: First, evaluate the C6 quantitative antibody titer (Lyme Quant C6 test). A C6 titer below 30 U/mL in an asymptomatic dog may not require treatment; titers above 30 U/mL in combination with urinalysis abnormalities (proteinuria on a urine protein:creatinine ratio above 0.5) raise concern for subclinical Lyme nephropathy, which warrants treatment regardless of clinical signs. Breed also matters — Labrador Retrievers and Golden Retrievers appear predisposed to Lyme nephropathy and may justify a lower treatment threshold. If you treat, the standard protocol is doxycycline 10 mg/kg PO q24h for 28–30 days; recheck C6 titer at 6 months to confirm response.",
      },
      {
        q: "Can tick-borne diseases be transmitted directly between dogs without a tick vector?",
        a: "Yes, for some pathogens. Babesia gibsoni is the most important example of non-tick transmission in dogs: it can be transmitted through dog bite wounds (documented in kennel and dogfighting situations) and potentially via blood transfusion. This is why B. gibsoni prevalence is disproportionately high in American Pit Bull Terriers and why blood donors in endemic areas should be screened by PCR. Ehrlichia canis and Anaplasma phagocytophilum can also be transmitted by blood transfusion; all canine blood donors should be screened for tick-borne diseases by both serology and PCR before donation. Borrelia burgdorferi is not known to be transmitted directly between dogs — tick bite remains the obligatory route. Vertical transmission (dam to offspring) has been documented experimentally for Babesia but is not considered a major epidemiological route for Ehrlichia or Anaplasma under field conditions.",
      },
    ],
  },
  {
    slug: "portable-pcr-analyzer-veterinary-clinics-buyers-guide-2026",
    title: "Portable PCR Analyzer for Veterinary Clinics: Complete Buyer's Guide 2026",
    excerpt: "Everything you need to know before purchasing a portable PCR system for your veterinary practice in 2026 — from key specs and price ranges to ROI calculations and brand comparisons.",
    date: "2026-09-09",
    readTime: "14 min read",
    category: "Buyer's Guide",
    coverImage: "/images/products/carryon-device.png",
    content: `## Quick Answer: What Should You Look for in a Portable PCR Analyzer?

The three most important factors when selecting a portable PCR analyzer for your veterinary clinic in 2026 are: **detection time** (under 60 minutes is the new standard), **portability** (true handheld at under 3 kg vs. benchtop at 15+ kg), and **total cost of ownership** (device price plus per-test consumable cost over 3 years). The CarryOn by Yinrui Bio currently offers the best portability-to-accuracy ratio at 2.0 kg with real-time fluorescence PCR accuracy.

---

## Why Portable PCR Is Replacing Lab-Based Testing in Veterinary Medicine

The global veterinary diagnostics market reached **$4.2 billion in 2025** and is projected to hit **$7.1 billion by 2030** (Grand View Research). A key driver is the shift from centralized laboratory testing to **point-of-care (POC) molecular diagnostics**.

Here is what is driving this transition:

- **Speed**: Lab turnaround is 24-72 hours. Portable PCR delivers results in **40-60 minutes**
- **Cost**: Reference lab fees of $50-150 per test vs. **$15-40 per test** with in-house portable PCR
- **Revenue retention**: Every test you send to an external lab is revenue leaving your practice
- **Clinical outcomes**: Earlier diagnosis means earlier treatment initiation, better patient prognosis

For veterinary clinics performing **5+ diagnostic tests per week**, the ROI on a portable PCR system typically breaks even within **6-12 months**.

---

## Key Specifications to Compare

When evaluating portable PCR analyzers, these are the specifications that matter most for veterinary clinical use:

### Detection Technology

| Technology | Accuracy | Speed | Example Platforms |
|-----------|----------|-------|-------------------|
| Real-time fluorescence PCR | >99% sensitivity | 40-60 min | CarryOn (Yinrui Bio), BioNote Vcheck |
| Isothermal amplification (LAMP) | 85-95% sensitivity | 20-30 min | Various handheld devices |
| Antigen immunoassay | 70-90% sensitivity | 10-15 min | IDEXX SNAP, Zoetis VetScan |
| Lateral flow (rapid test) | 60-85% sensitivity | 5-10 min | Multiple brands |

**Our recommendation**: For clinical decision-making, only real-time fluorescence PCR provides the sensitivity required to detect early-stage infections. Isothermal methods are faster but miss low pathogen loads. Antigen tests are useful for screening but should not be relied upon for definitive diagnosis.

### Portability & Power

True portability means your device works **without AC power and without a laboratory environment**. Compare:

| Feature | CarryOn (Yinrui) | Typical Benchtop PCR | Lab PCR System |
|---------|------------------|---------------------|----------------|
| Weight | **2.0 kg** | 8-15 kg | 25-50 kg |
| Battery | **3.5 hrs runtime** | None (AC only) | None (AC only) |
| Lab required | **No** | Partial | Yes |
| Training needed | **30 min** | 2-4 hours | Weeks |
| Operating temp | 5-40 C | 15-30 C | 18-25 C |

### Reagent Storage: Cold Chain vs. Room Temperature

This is a critical and often overlooked factor. Most traditional PCR reagents require **-20 C storage and cold chain shipping**, which adds significant logistical cost and limits use in field settings.

The [CarryOn platform](/en/products/carryon-device/) uses **room-temperature-stable reagents** pre-loaded into sealed [microfluidic chips](/en/products/test-chips/). This eliminates cold chain requirements entirely -- a major advantage for clinics in tropical climates, mobile veterinary practices, and disaster response teams.

---

## Price Ranges and Total Cost of Ownership (2026)

Pricing for portable PCR systems varies widely. Here is what to expect:

| Cost Component | Budget Tier | Mid Tier | Premium Tier |
|---------------|------------|---------|-------------|
| Device | $3,000-5,000 | $8,000-15,000 | $20,000-50,000 |
| Per-test cost | $25-40 | $15-30 | $10-25 |
| Annual maintenance | $0-200 | $500-1,000 | $2,000-5,000 |
| Training | Included | Included | $500-2,000 |
| 3-year TCO (100 tests/yr) | **$10,500-17,000** | **$12,500-24,000** | **$23,000-57,500** |

**Key insight**: The cheapest device is not always the cheapest system. A $3,000 device with $40 per-test consumables costs more over 3 years than a $10,000 device with $15 consumables if you run 200+ tests annually.

The CarryOn falls in the **mid tier** for device pricing but offers **budget-tier per-test costs** due to the integrated microfluidic chip design that eliminates separate reagent purchases.

---

## Test Menu: What Diseases Can You Detect?

Your portable PCR system is only as useful as its available test panels. Here is what the CarryOn platform currently covers:

### Canine Panels
- **Triple Screening**: CDV + CPV + CCoV (Distemper, Parvo, Coronavirus)
- **Respiratory Triple**: CIV + CAV-2 + B. bronchiseptica
- **Tick-borne Triple**: Ehrlichia + Babesia + Anaplasma
- **Single targets**: Brucella canis, Canine Herpesvirus

### Feline Panels
- **Respiratory Triple**: FHV-1 + FCV + Mycoplasma felis
- **Screening Triple**: FeLV + FIV + FPV (Leukemia, Immunodeficiency, Panleukopenia)
- **FIP Panel**: FCoV detection with quantitative Ct values

### Pathogen & Food Safety
- Influenza A + B + SARS-CoV-2 triple
- Respiratory pathogen panels
- African Swine Fever (ASFV)
- PRRSV
- Meat species identification (beef/pork/chicken/duck/lamb/horse/donkey)

For the complete chip catalog, visit our [test chips page](/en/products/test-chips/).

---

## ROI Calculator: Is Portable PCR Worth It for Your Clinic?

Let us run a realistic calculation for a small-to-medium veterinary clinic:

**Assumptions:**
- Currently sending 8 tests/week to external lab at $75 average
- External lab annual cost: 8 x 52 x $75 = **$31,200/year**
- CarryOn device cost: ~$10,000 (one-time)
- CarryOn per-test cost: ~$20
- In-house annual cost: 8 x 52 x $20 = **$8,320/year**

**Annual savings: $22,880**
**Payback period: 5.2 months**

Even at just 4 tests per week, the payback period is under 12 months. And this calculation does not include the revenue from **same-day treatment initiation** that would otherwise be delayed by 2-3 days waiting for lab results.

---

## How to Evaluate a Portable PCR Manufacturer

If you are sourcing from China (where most portable PCR systems are manufactured), here is what to verify:

1. **Certifications**: CE marking is mandatory for European markets. ISO 13485 ensures quality management. FDA 510(k) for the US market
2. **Patent portfolio**: A manufacturer with 50+ patents is invested in genuine R&D, not just repackaging. Yinrui Bio holds **25 invention patents**
3. **Clinical validation data**: Ask for published sensitivity/specificity studies, not just marketing claims
4. **Factory audit**: ISO 13485 certified facility, GMP-compliant production. Yinrui operates a **3,000 m2 lab and GMP workshop**
5. **After-sales support**: Warranty terms, technical support availability, training materials
6. **Distributor terms**: MOQ requirements, pricing tiers, territory exclusivity options

---

## Distributor and OEM Partnership Opportunities

Yinrui Bio actively seeks [distribution partners](/en/contact/) worldwide. Current partnership models include:

- **Exclusive distribution**: Territory-exclusive rights with volume commitments
- **Non-exclusive distribution**: Flexible ordering with competitive pricing
- **OEM/ODM**: Private label devices and custom test chip panels
- **MOQ**: 1 unit (device), 50 pieces (test chips)
- **Sample**: Demo units available for qualified distributors
- **Lead time**: 7-14 days for stock items, 30 days for bulk orders

---

## Bottom Line: Our Recommendation

For veterinary clinics looking to bring PCR diagnostics in-house in 2026, the ideal system offers:

1. **True portability** (battery-powered, under 3 kg)
2. **Real-time fluorescence PCR accuracy** (not immunoassay or LAMP)
3. **Room-temperature reagent storage** (no cold chain dependency)
4. **Comprehensive test menu** (at minimum: parvo, distemper, FIV/FeLV, tick-borne)
5. **Competitive per-test cost** (under $25)
6. **CE/ISO 13485 certification**

The [CarryOn Portable PCR Analyzer](/en/products/carryon-device/) checks all six boxes. Request a free demo to evaluate it in your clinical setting.`,
    faqs: [
      {
        q: "What is the minimum order quantity for the CarryOn PCR system?",
        a: "The MOQ is 1 unit for the device and 50 pieces for test chips. We offer demo units for qualified buyers and distributors to evaluate before committing to larger orders.",
      },
      {
        q: "How does the per-test cost of portable PCR compare to sending samples to a lab?",
        a: "External reference lab fees typically range from $50 to $150 per PCR test depending on the pathogen panel. With the CarryOn system, the per-test cost (microfluidic chip) is approximately $15-25, representing a 50-80% cost reduction. For a clinic running 8 tests per week, this translates to annual savings of over $20,000.",
      },
      {
        q: "Can the CarryOn PCR analyzer be used in field conditions without electricity?",
        a: "Yes. The CarryOn weighs just 2.0 kg and runs on a rechargeable lithium battery with approximately 3.5 hours of runtime (enough for 3-4 complete tests). It operates in temperatures from 5 to 40 degrees Celsius, making it suitable for field use, mobile veterinary practices, animal shelters, and disaster response scenarios.",
      },
      {
        q: "What certifications should I look for when purchasing a portable PCR system?",
        a: "At minimum, look for CE marking (required for European markets) and ISO 13485 certification of the manufacturing facility (ensures quality management system compliance). For US markets, FDA 510(k) clearance is ideal. The CarryOn does not hold CE certification. Its manufacturing facility is ISO 13485 certified.",
      },
      {
        q: "Is the CarryOn available for OEM/private label?",
        a: "Yes. Yinrui Bio offers OEM and ODM partnerships including private label devices and custom test chip panels. This is ideal for veterinary product distributors who want to offer PCR diagnostics under their own brand.",
      },
      {
        q: "How long does it take to get results with the CarryOn PCR system?",
        a: "The complete workflow from sample loading to result display takes approximately 40-60 minutes depending on the test panel. The process is fully automated: you load the sample into the microfluidic chip, insert it into the device, and the system handles nucleic acid extraction, purification, and real-time PCR amplification automatically.",
      },
    ],
  },
  {
    slug: "point-of-care-pcr-testing-equipment-manufacturers-sourcing-china",
    title: "Point-of-Care PCR Testing Equipment Manufacturers: How to Source from China in 2026",
    excerpt: "A practical guide for distributors and procurement teams on sourcing portable PCR equipment from Chinese manufacturers. Covers factory evaluation, certifications, pricing, and partnership models.",
    date: "2026-09-09",
    readTime: "11 min read",
    category: "Sourcing Guide",
    coverImage: "/images/products/carryon-device.png",
    content: `## Quick Answer: Why Source PCR Equipment from China?

China manufactures over **60% of the world's in-vitro diagnostic (IVD) devices** and is home to the most competitive portable PCR ecosystem. The key advantages: **30-50% lower manufacturing costs** compared to US/EU alternatives, a mature supply chain for microfluidic components, and manufacturers with genuine R&D capabilities (not just contract assembly). The challenge is separating innovative manufacturers from low-quality assemblers.

---

## The Chinese Portable PCR Manufacturing Landscape

The portable PCR market in China has matured significantly since 2020. There are now roughly three tiers of manufacturers:

### Tier 1: R&D-Driven Manufacturers (5-10 companies)

Some manufacturers hold **50+ patents**, have their own microfluidic chip foundries, and maintain ISO 13485 certification. They invest 15-25% of revenue in R&D and employ PhDs and Masters-level scientists.

**Examples include:**
- **Yinrui Bio (Ningbo)**: 25 invention patents, [BGI co-founder leadership](/en/about/), 3,000 m2 GMP facility, 69 employees including 6 PhDs
- Coyote Bioscience (Beijing)
- Sansure Biotech (Changsha)
- Ustar Biotechnologies (Hangzhou)

### Tier 2: Established OEM Manufacturers (20-30 companies)

These companies have good manufacturing capabilities and ISO 13485 certification but limited proprietary R&D. They typically offer OEM/ODM services using licensed or adapted technology.

### Tier 3: Trading Companies and Assemblers (100+ entities)

These are not manufacturers. They purchase components, assemble devices, and resell under their own brand. Quality control is inconsistent, and after-sales support is often nonexistent. **Avoid this tier.**

---

## How to Evaluate a Chinese PCR Equipment Manufacturer

### Step 1: Verify Certifications (Non-Negotiable)

| Certification | What It Proves | How to Verify |
|--------------|---------------|---------------|
| **ISO 13485** | Quality management system for medical devices | Request certificate, verify with certification body |
| **CE Marking** | Compliance with EU Medical Device Regulation | Request Declaration of Conformity + Notified Body certificate |
| **NMPA Registration** | China's medical device regulatory approval | Search NMPA database (nmpa.gov.cn) |
| **National High-Tech Enterprise** | Government recognition of R&D capability | Public records (requires passing government audit) |

**Due diligence**: Ask for current ISO 13485 documentation and product-specific regulatory evidence required in your destination market. Verify every document against the exact model and intended use.

### Step 2: Evaluate the Patent Portfolio

A manufacturer's patent count is one of the most reliable indicators of genuine R&D investment:

- **60+ patents**: World-class innovation (e.g., Yinrui Bio with 25 invention patents)
- **20-60 patents**: Strong R&D capability
- **5-20 patents**: Moderate, likely focused on specific applications
- **Under 5 patents**: Likely an assembler, not an innovator

Search the Chinese patent database (CNIPA) or Google Patents to verify claims. Pay attention to **invention patents** (highest standard) vs. utility model patents.

### Step 3: Factory Audit Checklist

Whether you visit in person or commission a third-party audit (SGS, Bureau Veritas, TUV), verify these items:

1. **GMP-compliant cleanroom**: Medical device manufacturing requires ISO Class 7 or better cleanroom for chip production
2. **In-house testing laboratory**: The manufacturer should have their own PCR validation lab, not outsource validation
3. **Environmental controls**: Temperature and humidity monitoring records
4. **Raw material traceability**: Documented supply chain for reagents and microfluidic substrates
5. **Quality control documentation**: Batch testing records, out-of-spec handling procedures
6. **Staff qualifications**: PhD and Masters-level scientists on staff (not just assembly workers)

Yinrui Bio's facility includes a **3,000 m2 laboratory and GMP workshop** with in-house PCR validation — this is the standard you should expect from a Tier 1 manufacturer.

---

## Pricing Structure and Negotiation Guide

### Typical Pricing (FOB China, 2026)

| Component | Single Unit Price | 10-Unit Price | 50+ Unit Price |
|-----------|------------------|---------------|----------------|
| Portable PCR device | $8,000-15,000 | $6,000-12,000 | $4,500-9,000 |
| Test chips (per chip) | $18-30 | $14-22 | $10-18 |
| Accessories kit | $200-500 | $150-400 | $100-300 |
| Spare battery | $80-150 | $60-120 | $40-90 |

### What Affects Pricing

- **Volume commitment**: 50+ devices per year unlocks the best pricing tier
- **Payment terms**: T/T 30% deposit + 70% before shipping is standard. L/C at sight is accepted by established manufacturers
- **Customization**: OEM branding adds 5-10% to unit cost; custom chip panels depend on R&D complexity
- **Shipping**: FOB Ningbo/Shanghai is standard. DDP available at additional cost (typically $500-1,500 per shipment depending on destination)

### Negotiation Tips

1. **Never accept the first price** — standard practice in Chinese B2B; first quote has 20-30% margin built in
2. **Commit to a minimum annual volume** — even a non-binding forecast helps you negotiate
3. **Ask for demo units** — reputable manufacturers like [Yinrui Bio](/en/contact/) provide demo units for qualified buyers
4. **Negotiate per-chip pricing separately** — the recurring revenue from consumables is where margins are; negotiate this aggressively
5. **Include warranty and technical support** in the contract, not as an afterthought

---

## Partnership Models Available

### Exclusive Distribution

- **Territory**: Country-level or regional exclusivity
- **Requirements**: Minimum annual purchase commitment (typically 20-100 devices/year)
- **Benefits**: Protected territory, co-marketing support, first access to new products
- **Ideal for**: Established veterinary product distributors with sales teams

### Non-Exclusive Distribution

- **Requirements**: Lower MOQ (as low as 1 device, 50 chips)
- **Benefits**: Flexibility, no volume commitment
- **Ideal for**: Clinics buying direct, small distributors testing the market

### OEM/ODM

- **Private label**: Your brand on the device and chips
- **Custom panels**: Develop test chips for specific pathogens not in the standard menu
- **Minimum**: Typically 50-100 units for private label; R&D investment required for custom chips
- **Timeline**: 3-6 months for private label; 6-12 months for custom chip development

---

## Logistics and Regulatory Considerations

### Shipping

- **Standard**: FOB Ningbo (most Zhejiang-based manufacturers) or FOB Shanghai
- **Express**: DHL/FedEx for samples and small orders (3-5 business days)
- **Sea freight**: For bulk orders (20-35 days depending on destination)
- **Dangerous goods**: PCR devices contain lithium batteries — ensure proper UN38.3 certification and IATA packaging

### Import Regulations by Market

| Market | Regulatory Body | Key Requirement | Timeline |
|--------|----------------|-----------------|----------|
| EU | CE/IVDR | CE marking + Declaration of Conformity | 3-6 months |
| USA | FDA | 510(k) clearance or De Novo | 6-18 months |
| Japan | PMDA | Shonin approval | 12-24 months |
| Brazil | ANVISA | Registration | 6-12 months |
| India | CDSCO | Import license + registration | 3-6 months |

**Important**: Market access requirements vary by product, intended use, and destination country. Confirm the applicable registrations and supporting documents before sale.

---

## Red Flags: What to Watch Out For

1. **No factory visit allowed**: Legitimate manufacturers welcome factory audits
2. **Cannot provide original certificates**: Copies without verification codes are suspect
3. **Unrealistically low pricing**: If the device price is 50%+ below market, quality is compromised
4. **No published clinical data**: Real manufacturers have validation studies they can share
5. **Alibaba-only presence**: Serious medical device manufacturers have their own websites and attend industry trade shows (MEDICA, Interzoo, ARAB HEALTH)
6. **Delivery time under 7 days for devices**: Custom medical devices require quality control steps — instant shipping suggests pre-assembled stock of unknown quality

---

## Next Steps: How to Get Started

1. **Research**: Review manufacturer websites, patent databases, and certification records
2. **Request samples**: Ask for a demo unit and sample test chips — [contact Yinrui Bio here](/en/contact/)
3. **Factory audit**: Visit or commission a third-party audit before committing to volume orders
4. **Negotiate terms**: Use this guide's pricing data as a benchmark
5. **Start small**: Begin with a trial order of 1-5 devices and evaluate clinical performance before scaling
6. **Build the relationship**: Chinese business culture values long-term partnerships — invest in the relationship for better pricing and priority allocation over time`,
    faqs: [
      {
        q: "What is the typical lead time for portable PCR devices from Chinese manufacturers?",
        a: "Stock items typically ship within 7-14 days from order confirmation. Bulk orders (50+ units) or OEM/private label orders require 30-60 days for production. Custom test chip development takes 6-12 months including R&D and validation. Always confirm lead time during the quotation stage.",
      },
      {
        q: "Do Chinese portable PCR manufacturers offer CE certification?",
        a: "Some manufacturers offer CE-marked products; verify the specific device and test chips before purchase. Yinrui Bio does not currently hold CE certification for CarryOn or its test chips.",
      },
      {
        q: "What is the minimum order quantity (MOQ) for portable PCR systems from China?",
        a: "MOQ varies by manufacturer and partnership model. Yinrui Bio offers an MOQ of 1 unit for the CarryOn device and 50 pieces for test chips, making it accessible for small clinics and distributors testing the market. Volume pricing typically starts at 10+ units.",
      },
      {
        q: "Can I get a demo unit before placing a bulk order?",
        a: "Yes. Reputable manufacturers provide demo units for qualified buyers and potential distributors. Yinrui Bio offers demo devices for evaluation. Contact the sales team with your company information and intended market to request a demo.",
      },
      {
        q: "What payment terms do Chinese PCR equipment manufacturers accept?",
        a: "Standard terms are T/T (telegraphic transfer) with 30% deposit and 70% balance before shipping. Letter of Credit (L/C) at sight is also accepted by established manufacturers. For long-term distribution partners, some manufacturers offer NET 30 or NET 60 terms after building trust through initial orders.",
      },
      {
        q: "Is it safe to source medical devices from China?",
        a: "Yes, provided you source from Tier 1 manufacturers with proper certifications (ISO 13485, CE, NMPA). China manufactures over 60% of the world's IVD devices and has a mature regulatory framework. The key is due diligence: verify certifications, audit the factory, request clinical validation data, and start with a trial order before committing to volume.",
      },
    ],
  },
  {
    slug: "canine-parvovirus-pcr-test-kit-accuracy-speed-cost-vs-elisa",
    title: "Canine Parvovirus PCR Test Kit: Accuracy, Speed & Cost vs ELISA (2026 Clinical Guide)",
    excerpt: "A clinical comparison of PCR vs ELISA vs rapid antigen testing for canine parvovirus diagnosis. Includes sensitivity data, cost analysis, Ct value interpretation, and practical workflow recommendations for veterinary clinics.",
    date: "2026-09-09",
    readTime: "12 min read",
    category: "Clinical Guide",
    coverImage: "/images/products/carryon-device.png",
    content: `## Quick Answer: PCR vs ELISA for Canine Parvovirus — Which Is Better?

**PCR wins on accuracy.** Real-time PCR detects canine parvovirus (CPV-2) DNA with **sensitivity above 99%** and can identify infections as early as **1-2 days post-exposure** — before clinical signs appear. ELISA-based rapid antigen tests (like IDEXX SNAP Parvo) have sensitivity of only **50-80%** and produce false negatives in up to **50% of cases** when tested during the early viremic phase or after day 10-12 of infection. For definitive diagnosis, PCR is the gold standard.

---

## Why Accurate Parvovirus Diagnosis Matters

Canine parvovirus is one of the most lethal infectious diseases in dogs, with a **mortality rate of 70-90% in untreated puppies** and **10-30% even with aggressive treatment** (Goddard & Leisewitz, 2010). The critical factor in survival is **early diagnosis and immediate treatment initiation**.

Every hour of delayed treatment reduces survival probability. This is why diagnostic accuracy and speed are not academic concerns — they directly determine patient outcomes.

### The Clinical Dilemma

A 4-month-old unvaccinated puppy presents with acute vomiting and hemorrhagic diarrhea. You run a rapid antigen test — it comes back negative. Do you:

A) Send the puppy home with anti-emetics and "watch and wait"?
B) Start aggressive IV fluid therapy and antibiotics despite the negative result?

If you chose B, you understand why rapid antigen tests alone are insufficient. The false-negative rate of antigen tests in the first 3 days of clinical signs can exceed **50%**. A PCR test eliminates this diagnostic uncertainty.

---

## Head-to-Head Comparison: PCR vs ELISA vs Rapid Antigen

| Parameter | Real-time PCR (CarryOn) | ELISA (Lab-based) | Rapid Antigen (SNAP Parvo) |
|-----------|------------------------|-------------------|-----------------------------|
| **Sensitivity** | **>99%** (50 copies/test) | 85-95% | 50-80% |
| **Specificity** | **>99%** | 95-99% | 95-99% |
| **Time to result** | **40-60 minutes** | 2-4 hours (in-lab) | 10-15 minutes |
| **Send-out time** | N/A (point-of-care) | 24-72 hours | N/A (point-of-care) |
| **Detection window** | **Day 1-2 post-exposure** | Day 3-5 post-exposure | Day 4-7 post-exposure |
| **False negative rate** | **<1%** | 5-15% | 20-50% |
| **Quantitative** | **Yes (Ct values)** | Semi-quantitative | No (positive/negative only) |
| **Cost per test** | **$15-25** | $30-80 | $8-15 |
| **Equipment cost** | $8,000-15,000 | $50,000+ | $0 (visual read) |
| **Training required** | **30 minutes** | Lab technician | Minimal |

### Key Takeaway

Rapid antigen tests are useful as a **first-line screening tool** — a positive result is reliable (high specificity). But a **negative result does not rule out parvovirus**. PCR should be used for:

1. Confirmation of negative antigen tests in clinically suspicious cases
2. Early detection (before antigen tests become positive)
3. Monitoring viral load during treatment (Ct value trending)
4. Outbreak investigation in shelters and breeding facilities

---

## Understanding PCR Ct Values for Parvovirus

One of the most valuable features of real-time PCR is **quantitative Ct (cycle threshold) values**. The Ct value tells you how much virus is present — lower Ct means higher viral load.

### Ct Value Interpretation Guide

| Ct Value | Viral Load | Clinical Interpretation | Action |
|----------|-----------|------------------------|--------|
| <20 | **Very high** | Acute infection, peak shedding | Immediate aggressive treatment + isolation |
| 20-25 | **High** | Active infection, early-mid disease | Start treatment immediately |
| 25-30 | **Moderate** | Active infection, may be recovering | Continue treatment, monitor |
| 30-35 | **Low** | Late infection, recovering, or very early | Treat if symptomatic; recheck in 48h |
| 35-38 | **Very low** | Recovering, residual DNA, or very early exposure | Monitor; may not need treatment if asymptomatic |
| >38 or undetected | **Negative** | No infection or below detection limit | Rule out parvovirus |

### Serial Ct Monitoring During Treatment

This is where PCR provides clinical value that no antigen test can match. By running PCR tests on **Day 1, Day 3, and Day 7** of treatment:

- **Rising Ct values** (e.g., 18 -> 25 -> 32): Viral load decreasing, treatment working
- **Stable Ct values** (e.g., 20 -> 21 -> 20): Treatment may be insufficient, consider adjusting
- **Dropping Ct values** (e.g., 28 -> 22 -> 18): Viral rebound, investigate treatment compliance and secondary infections

The [CarryOn platform](/en/products/carryon-device/) provides Ct values on the touchscreen display for each test, enabling this level of clinical monitoring.

---

## When Antigen Tests Fail: False Negative Scenarios

Understanding when ELISA/antigen tests produce false negatives helps you decide when to order PCR:

### Scenario 1: Early Infection (Day 1-3)

CPV has an incubation period of 3-7 days. During the first 1-3 days post-exposure, viral replication is occurring in lymphoid tissue but fecal antigen shedding has not yet begun. **PCR detects viral DNA in blood as early as Day 1-2**, while antigen tests remain negative until Day 4-5.

### Scenario 2: Post-Vaccination Window (Day 5-12 After MLV Vaccine)

Modified live virus (MLV) parvovirus vaccines can cause **transient fecal shedding of vaccine-strain virus**. This is detected by both PCR and antigen tests. However, the clinical context differs:
- If the dog was vaccinated 5-12 days ago and has no clinical signs, a positive test may be vaccine-related
- PCR Ct values can help differentiate: vaccine shedding typically shows **Ct >30** (low viral load), while natural infection shows **Ct <25** (high viral load)

### Scenario 3: Late Infection / Immune-Mediated Clearance (Day 10+)

After Day 10-12 of infection, antibody production begins to neutralize fecal antigens. This causes antigen tests to turn **falsely negative** even though the dog is still symptomatic and still shedding virus. PCR remains positive because it detects viral **DNA**, not antigen-antibody complexes.

### Scenario 4: Low Titer Infection

Dogs with partial immunity (incomplete vaccination) may develop parvovirus with lower viral loads. Antigen tests require a minimum threshold of viral particles to trigger a positive result. PCR, with a sensitivity of **50 copies per test** (on the CarryOn platform), detects these subclinical or low-titer infections.

---

## Cost Analysis: In-House PCR vs. External Lab vs. Rapid Tests

For a veterinary clinic performing parvovirus testing, here is the real cost comparison:

### Scenario: 5 Parvo Suspects Per Week

| Method | Cost Per Test | Weekly Cost | Annual Cost | Result Time |
|--------|-------------|-------------|-------------|-------------|
| External lab PCR | $75-120 | $375-600 | **$19,500-31,200** | 24-72 hours |
| In-house CarryOn PCR | $20-25 | $100-125 | **$5,200-6,500** | 40-60 min |
| Rapid antigen (SNAP) | $8-12 | $40-60 | **$2,080-3,120** | 10-15 min |
| Antigen + PCR confirm | $28-37 | $140-185 | **$7,280-9,620** | 10-60 min |

### Recommended Workflow for Cost-Optimized Accuracy

The most cost-effective approach for most clinics is a **two-tier protocol**:

1. **Screen** all suspects with rapid antigen test ($8-12)
2. **Confirm** negatives with PCR ($20-25) — only the antigen-negative cases need PCR

This costs $28-37 per case but catches the 20-50% of true positives that antigen tests miss. Compared to sending everything to an external lab at $75-120, this saves **$47-83 per case**.

For shelters and high-volume practices (20+ suspects per week), running **PCR on everything** is actually cheaper than the two-tier approach because it eliminates the antigen test cost and provides faster results.

---

## Practical Workflow: Using CarryOn for Parvovirus Diagnosis

Here is the step-by-step clinical workflow:

### 1. Sample Collection
- **Rectal swab** is the preferred sample type for parvovirus
- Insert swab 2-3 cm into the rectum, rotate gently, and withdraw
- Place swab directly into the [microfluidic chip sample port](/en/technology/)

### 2. Load the Chip
- Select the **CDV-CPV-CCoV Triple Screening Chip** (tests for Distemper, Parvo, and Coronavirus simultaneously)
- Add sample to the chip using the integrated sample port — no pipetting required

### 3. Insert and Run
- Place chip into the [CarryOn device](/en/products/carryon-device/)
- Press start — the system handles extraction, purification, and PCR amplification automatically

### 4. Read Results (40 Minutes)
- Results display on the touchscreen: **Positive/Negative** for each target with Ct values
- WiFi transfer available for digital record-keeping

### Key Advantage: Triple Testing
With the CDV-CPV-CCoV chip, you test for the **three most common causes of acute gastroenteritis in puppies** simultaneously. If Parvo is negative but Coronavirus is positive, you avoid unnecessary aggressive treatment. If both are positive, you know the prognosis is more guarded.

---

## When to Use PCR vs. When Antigen Tests Are Sufficient

### PCR is Essential When:
- Antigen test is negative but clinical suspicion is high
- Early disease (first 1-3 days of clinical signs)
- Post-vaccination window (need to differentiate vaccine vs. natural infection)
- Shelter intake screening (high stakes, need maximum sensitivity)
- Monitoring treatment response (serial Ct values)
- Outbreak investigation (need definitive pathogen identification)
- Research or epidemiological studies

### Antigen Tests Are Sufficient When:
- Result is **positive** (high specificity — a positive SNAP Parvo is reliable)
- Low clinical suspicion (screening well-appearing dogs)
- Budget-constrained clinic with low case volume (<2 suspects per week)
- No PCR available and treatment decision cannot wait

---

## Conclusion: Elevate Your Parvovirus Diagnostic Protocol

The transition from antigen-only testing to PCR-integrated workflows represents the most significant improvement in parvovirus management since the development of modified live vaccines. With the availability of affordable, portable PCR platforms like the [CarryOn](/en/products/carryon-device/), there is no longer a clinical or economic justification for relying solely on antigen tests for parvovirus diagnosis.

For clinics and shelters that see regular parvovirus cases, the investment in point-of-care PCR pays for itself within months while dramatically improving diagnostic accuracy and patient outcomes.

[Request a demo](/en/contact/) to evaluate the CarryOn platform in your clinic.`,
    faqs: [
      {
        q: "Can canine parvovirus PCR detect the virus before symptoms appear?",
        a: "Yes. Real-time PCR can detect canine parvovirus DNA in blood samples as early as 1-2 days post-exposure, which is typically 1-5 days before clinical signs (vomiting, diarrhea) appear. This is a critical advantage over antigen tests, which generally only become positive 4-7 days post-exposure when fecal viral shedding reaches detectable levels.",
      },
      {
        q: "How accurate is the SNAP Parvo antigen test compared to PCR?",
        a: "SNAP Parvo (ELISA-based antigen test) has a sensitivity of approximately 50-80% compared to PCR's sensitivity above 99%. This means antigen tests can miss 20-50% of true parvovirus infections, particularly in early disease (first 3 days), late disease (after day 10-12), and low-titer infections in partially vaccinated dogs. A positive SNAP result is reliable (high specificity), but a negative result does not rule out parvovirus.",
      },
      {
        q: "What does the Ct value on a parvovirus PCR test mean?",
        a: "The Ct (cycle threshold) value indicates the viral load in the sample. Lower Ct values mean higher viral load. Generally: Ct below 20 indicates very high viral load (acute infection), Ct 20-30 indicates active infection, Ct 30-35 suggests low viral load (early or recovering), and Ct above 38 is considered negative. Serial Ct monitoring during treatment allows you to track treatment response — rising Ct values indicate the treatment is working.",
      },
      {
        q: "Can a parvovirus PCR test differentiate between vaccine strain and natural infection?",
        a: "PCR alone cannot definitively distinguish vaccine from field strain, but the Ct value provides important context. Vaccine-strain shedding typically produces Ct values above 30 (low viral load) and occurs 5-12 days after vaccination. Natural parvovirus infection typically produces Ct values below 25 (high viral load) and is accompanied by clinical signs. Some advanced PCR assays use specific primers that can distinguish CPV-2a, 2b, and 2c variants from vaccine strains.",
      },
      {
        q: "How much does a canine parvovirus PCR test cost compared to sending samples to a lab?",
        a: "In-house PCR testing with a portable system like CarryOn costs approximately $15-25 per test (the cost of the microfluidic chip). External laboratory PCR testing typically costs $75-120 per test plus 24-72 hours of turnaround time. For a clinic seeing 5 parvovirus suspects per week, in-house PCR saves approximately $14,000-25,000 per year compared to external lab testing.",
      },
      {
        q: "Is the CarryOn PCR system suitable for use in animal shelters?",
        a: "Yes, the CarryOn is ideal for shelter use. Its portability (2.0 kg), battery operation (3.5 hours runtime), room-temperature reagent storage, and zero training requirement make it practical for shelter intake screening. The CDV-CPV-CCoV Triple Screening Chip tests for the three most common infectious threats simultaneously, enabling rapid triage decisions at intake. Shelters performing 10+ tests per day will see significant cost savings compared to external lab testing.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}

/** Returns the post's text fields in the requested locale (falls back to English). */
export function localizePost(post: BlogPost, locale: string): BlogTranslation & { localized: boolean } {
  const t = post.translations?.[locale as Locale];
  if (t) return { ...t, seoTitle: t.seoTitle ?? t.title, localized: true };
  return {
    title: post.title,
    seoTitle: post.seoTitle ?? post.title,
    excerpt: post.excerpt,
    category: post.category,
    readTime: post.readTime,
    content: post.content,
    faqs: post.faqs,
    localized: false,
  };
}

export function getPostsForProduct(productSlug: string): BlogPost[] {
  return blogPosts.filter((p) => p.relatedProducts?.includes(productSlug));
}
