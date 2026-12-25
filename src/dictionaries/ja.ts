import type { Dictionary } from "./en";

const ja: Dictionary = {
  meta: {
    brand: "Yinrui Bio",
    siteName: "胤瑞バイオ — ポータブルPCRプラットフォーム",
    siteDescription:
      "約2.0kgのポータブルリアルタイム蛍光PCRアナライザー。抽出から増幅まで40〜60分（増幅約40分）、密閉マイクロ流体チップで自動処理。獣医診断・病原体検出・食肉種鑑定に対応。",
  },
  nav: {
    home: "ホーム",
    products: "製品",
    technology: "技術",
    applications: "用途",
    about: "会社概要",
    blog: "ブログ",
    faq: "よくある質問",
    contact: "お問い合わせ",
    requestDemo: "評価・見積依頼",
  },
  hero: {
    title: "手のひらサイズのPCR精密診断",
    subtitle: "40〜60分でサンプルから結果まで（増幅約40分）· 約2.0kg · 密閉マイクロ流体チップ自動抽出",
    cta: "販売代理店向け評価パックを請求",
    ctaClinic: "動物病院向け評価・明細見積を依頼",
    ctaSecondary: "仕組みを見る",
    badge: "手のひらラボ",
  },
  painPoints: {
    title: "従来の診断の課題",
    items: [
      {
        problem: "48〜72時間の待ち時間",
        description: "外部ラボへの送付により、結果を得るまで数日かかります。",
      },
      {
        problem: "50,000ドル以上の機器費用",
        description: "ラボグレードのPCR機器は小規模クリニックには高すぎます。",
      },
      {
        problem: "専門スタッフが必要",
        description: "従来のPCRには専門技術者が必要で、多くのクリニックでは確保困難です。",
      },
    ],
  },
  advantages: {
    title: "CarryOnが選ばれる理由",
    items: [
      {
        title: "真のポータブル",
        description: "約2.0kg・バッテリー駆動（約3.5時間）。動物病院、農場、シェルター、現場で使用可能。",
        stat: "約 2.0 kg",
      },
      {
        title: "リアルタイム蛍光PCR",
        description: "密閉マイクロ流体チップによる5色蛍光検出。公称検出限界50コピー/テスト（性能資料は要問い合わせ）。",
        stat: "50 copies/test",
      },
      {
        title: "簡略化されたワークフロー",
        description: "密閉チップ内で抽出・増幅を自動実行。約30分の導入研修で操作可能、専用PCRラボ不要。",
        stat: "40〜60分",
      },
    ],
  },
  scenarios: {
    title: "3つの強力なアプリケーション",
    items: [
      {
        title: "コンパニオンアニマル診断",
        description:
          "パルボ、FIP、ジステンパー、CDVなどの迅速PCR検査。ポイントオブケアで60分以内に結果。",
        icon: "pet",
      },
      {
        title: "病原体検出",
        description:
          "インフルエンザ、アフリカ豚熱、結核菌などの現場検出。検疫・防疫に最適。",
        icon: "pathogen",
      },
      {
        title: "食肉種鑑定",
        description:
          "牛・豚・羊・馬などの食肉DNA検査。60分以内に偽装を検出。従来のラボ検査（3〜5日）を置き換え。",
        icon: "meat",
      },
    ],
  },
  stats: {
    patents: "25件の発明特許",
    certifications: "ISO13485",
    resultTime: "60分以内で結果",
    labSpace: "3,000m² ラボ＆GMP",
  },
  cta: {
    title: "CarryOn PCRプラットフォームの導入・評価をご相談ください",
    subtitle: "技術仕様書、対応パネル一覧、市場別の販売・評価条件をメーカーから直接ご案内します。",
    button: "販売代理店向け評価パックを請求",
    clinicButton: "動物病院向け評価・明細見積を依頼",
    downloadCatalog: "カタログダウンロード",
  },
  footer: {
    company: "寧波胤瑞生物医学機器有限公司",
    tagline: "手のひらラボ — いつでも、どこでも、誰でも",
    products: "製品",
    support: "サポート",
    legal: "法的情報",
    privacyPolicy: "プライバシーポリシー",
    termsOfService: "利用規約",
    allRightsReserved: "無断転載禁止",
  },
  contact: {
    title: "お問い合わせ",
    subtitle: "製品に関するお問い合わせ、デモ申請、販売代理店の提携をお待ちしております。",
    form: {
      name: "氏名",
      email: "メールアドレス",
      company: "会社名 / 機関名",
      country: "国 / 地域",
      organizationType: "機関タイプ",
      orgTypes: {
        clinic: "動物病院",
        shelter: "動物保護施設",
        breeding: "繁殖施設",
        laboratory: "検査ラボ",
        distributor: "販売代理店",
        government: "政府機関",
        other: "その他",
      },
      interests: "関心のある検査",
      interestOptions: {
        parvo: "犬パルボウイルス",
        distemper: "犬ジステンパー(CDV)",
        fip: "猫伝染性腹膜炎(FIP)",
        felv: "猫白血病(FeLV/FIV)",
        brucella: "ブルセラ症",
        asf: "アフリカ豚熱",
        meatId: "食肉種鑑定",
        other: "その他",
      },
      message: "メッセージ（任意）",
      submit: "お問い合わせを送信",
      success: "ありがとうございます！24時間以内にご返信いたします。",
    },
  },
  products: {
    title: "CarryOnポータブルPCRプラットフォーム",
    subtitle: "ワンストップのポイントオブケア分子診断ソリューション",
    device: {
      title: "CarryOn検出デバイス",
      description:
        "ハンドヘルド・バッテリー駆動のリアルタイム蛍光PCRアナライザー。マイクロ流体チップ技術搭載。",
    },
    chips: {
      title: "検査チップ",
      description:
        "使い捨てマイクロ流体チップ。サンプルから結果まで全自動。室温保存、コールドチェーン不要。",
      canine: "犬用パネル",
      feline: "猫用パネル",
    },
    specs: {
      title: "技術仕様",
      items: {
        technology: "リアルタイム蛍光PCR",
        time: "40〜60分",
        automation: "全自動（サンプルイン→結果アウト）",
        storage: "室温保存（コールドチェーン不要）",
        chip: "使い捨てマイクロ流体チップ",
        contamination: "使い捨て密閉チップ — 交差汚染リスクを大幅に低減",
        power: "バッテリー駆動（約3.5時間）",
        portability: "ハンドヘルド、約 2.0 kg",
      },
    },
  },
  technology: {
    title: "マイクロ流体PCR技術",
    subtitle: "手のひらサイズの分子診断を支える科学",
    howItWorks: {
      title: "動作原理",
      steps: [
        { title: "サンプル投入", description: "マイクロ流体チップにサンプルを加えます。" },
        { title: "チップ挿入", description: "チップをCarryOnデバイスに装着します。" },
        { title: "自動処理", description: "抽出・精製・PCR増幅を自動で実行します。" },
        { title: "結果確認", description: "抽出から増幅まで40〜60分でPCRレベルの精度の結果を取得します。" },
      ],
    },
    comparison: {
      title: "CarryOn vs 従来の検査方法",
      headers: ["特徴", "CarryOn", "ラボPCR", "迅速抗原検査"],
      rows: [
        ["結果までの時間", "40〜60分", "24〜72時間", "10〜15分"],
        ["精度", "PCRレベル", "PCRレベル", "やや低い"],
        ["機器コスト", "$$", "$$$$", "$"],
        ["研修の必要性", "約30分の導入研修", "必要", "最小限"],
        ["ラボ環境", "不要", "必須", "不要"],
        ["試薬保存", "室温", "コールドチェーン", "室温"],
      ],
    },
  },
  about: {
    title: "胤瑞バイオメディカルについて",
    subtitle: "2018年創業、ポータブル分子診断のパイオニア",
    founder: {
      title: "業界のパイオニアが設立",
      description:
        "創業者の于軍博士は、BGI（華大基因）共同創業者、ニューヨーク大学生物医学博士。数十年の分子診断の専門知識を胤瑞に注いでいます。",
    },
    company: {
      employees: "従業員69名",
      phds: "博士6名、修士12名",
      patents: "特許62件",
      designPatents: "意匠権12件",
      softwareCopyrights: "ソフトウェア著作権6件",
      labSpace: "3,000m² ラボ＋GMP工場",
      location: "中国浙江省慈溪市",
      certifications: "ISO13485、国家ハイテク企業、専精特新企業",
    },
  },
  faq: {
    title: "よくある質問",
    items: [
      {
        q: "CarryOn PCRシステムの性能はどうですか？",
        a: "CarryOnは密閉マイクロ流体チップによるリアルタイム蛍光PCRを採用し、公称分析検出限界50コピー/テスト、再現性CV ≤ 3%です。各パネルの性能資料はお問い合わせ時に提供可能です。届出伝染病については各国の規制に従い認定検査機関での確認検査が必要です。",
      },
      {
        q: "使用に特別な研修は必要ですか？",
        a: "抽出・精製・PCR増幅が密閉チップ内で自動化されており、40〜60分（増幅約40分）で結果が得られます。動物病院や農場スタッフは約30分の導入研修でルーチン操作を習得でき、専用PCRラボは不要です。",
      },
      {
        q: "検査チップはどう保存しますか？",
        a: "CarryOnの検査チップはすべて室温保存可能です。冷蔵やコールドチェーンは不要で、現場使用や遠隔地のクリニックに最適です。",
      },
      {
        q: "どんな疾患を検出できますか？",
        a: "現在、犬用（パルボウイルス、ジステンパー、ブルセラ）、猫用（FIP、FeLV/FIV）、病原体検出パネル、食肉種鑑定パネルを提供しています。",
      },
      {
        q: "CE認証を取得していますか？",
        a: "いいえ。CarryOnデバイスと検査チップはCE認証を取得していません。ISO13485品質管理システム認証は維持しています。",
      },
      {
        q: "販売代理店になれますか？",
        a: "はい、世界中で販売パートナーを積極的に募集しています。お問い合わせフォームまたはWhatsAppからご連絡ください。",
      },
    ],
  },
};

export default ja;
