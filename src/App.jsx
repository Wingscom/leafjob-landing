import { useState, useEffect, useRef } from "react";
import {
  Leaf,
  BarChart3,
  Shield,
  Zap,
  BookOpen,
  ArrowRight,
  CheckCircle,
  Sparkles,
  PieChart,
  Building2,
  Menu,
  X,
  Users,
  FileCheck,
  ChevronDown,
} from "lucide-react";

// ─── i18n ───
const t = {
  en: {
    nav: {
      features: "Features",
      ai: "AI Insights",
      how: "How It Works",
      pricing: "Pricing",
      team: "Team",
      cta: "Request Access",
    },
    badge: "AI-Powered · Multi-Chain · Audit-Ready",
    h1a: "Digital Asset Accounting,",
    h1b: "Intelligent.",
    sub: "From CEX trades to complex DeFi protocols — automated parsing, double-entry bookkeeping, portfolio analytics, and compliance-ready reports for every crypto activity.",
    compliance:
      "Supporting latest digital asset regulations across jurisdictions",
    ctaPrimary: "Request Early Access",
    ctaSecondary: "Learn More",
    stats: [
      { v: "12+", l: "Chains" },
      { v: "50+", l: "Protocols" },
      { v: "95%", l: "Accuracy" },
    ],
    chains: "Multi-Chain Support",
    featTitle: "Everything You Need",
    featSub: "for Crypto & On-Chain Accounting",
    featDesc:
      "From exchange trades to DeFi protocols, NFTs to cross-chain bridges — LeafJots handles the full accounting pipeline.",
    feats: [
      {
        t: "Double-Entry Bookkeeping",
        d: "Every transaction — spot trades, swaps, staking rewards, airdrops — auto-mapped to proper journal entries. Balance sheets and trial balances generated instantly.",
      },
      {
        t: "Portfolio Analytics",
        d: "Unified view across CEX holdings and on-chain assets. Performance attribution, allocation analysis, and historical NAV across all activity.",
      },
      {
        t: "Smart Parsing",
        d: "AI classifies 95%+ of transactions — CEX trades, DEX swaps, lending, staking, LP positions, bridges, NFTs, and 50+ protocol types.",
      },
      {
        t: "Audit-Ready Reports",
        d: "14+ sheet Excel reports: journals, balance sheets, capital gains, open lots, cost basis tracking, and complete audit trails.",
      },
      {
        t: "Compliance Support",
        d: "Stay ahead of digital asset regulations. Auto-generate reports in required formats across multiple jurisdictions.",
      },
      {
        t: "Multi-Entity",
        d: "Manage clients, funds, or entities from one dashboard. Isolated data, wallets, and reports. Built for accounting firms and fund managers.",
      },
    ],
    aiTag: "AI-POWERED",
    aiH1: "Your Intelligent",
    aiH2: "Accounting Assistant",
    aiDesc:
      "Goes beyond parsing. Understands your full portfolio — CEX and DeFi — answers questions, and surfaces insights that matter.",
    aiCaps: [
      {
        t: "Smart Classification",
        d: "Auto-categorize any crypto activity — CEX trades, DeFi interactions, even novel protocols.",
      },
      {
        t: "Portfolio Q&A",
        d: '"What\'s my total P&L across Binance and Aave?" Get instant, unified answers.',
      },
      {
        t: "Trend Detection",
        d: "Spot hidden patterns — unusual trades, gas spikes, impermanent loss warnings, cost basis anomalies.",
      },
      {
        t: "Compliance Copilot",
        d: "AI-assisted regulatory guidance. Stay current across jurisdictions.",
      },
    ],
    aiQ: "What's my total realized gains across all platforms this quarter?",
    aiA: "Q4 total realized gains: <b>+$18,720</b>. Binance spot: +$9.4K, Uniswap swaps: +$5.1K, Aave interest: +$2.8K, staking rewards: +$1.42K. 247 taxable events across 3 chains.",
    howTag: "HOW IT WORKS",
    howTitle: "4 Simple Steps",
    howSteps: [
      {
        t: "Connect Everything",
        d: "Link exchange APIs (Binance, OKX, Bybit), add wallet addresses, or upload CSVs. All synced automatically.",
      },
      {
        t: "Auto-Classify",
        d: "AI parses every transaction — trades, transfers, DeFi interactions, staking — into double-entry journals. 95%+ accuracy.",
      },
      {
        t: "Review & Adjust",
        d: "Check the ~5% that need attention. Fix classifications, books update automatically.",
      },
      {
        t: "Export Reports",
        d: "Generate comprehensive reports — audit-ready for regulators, accountants, or your own records.",
      },
    ],
    priceTag: "PRICING",
    priceH: "Simple, Transparent Pricing",
    priceSub: "No hidden fees. No setup costs. Pay only for what you use.",
    priceFaq:
      "All plans include unlimited wallets, CEX + DEX support, and portfolio tracking. Billed monthly, cancel anytime. Annual plans save 20%.",
    plans: [
      {
        n: "Starter",
        p: "$0",
        per: "",
        d: "Track your portfolio across exchanges and wallets for free.",
        feats: [
          "1,000 transactions/mo",
          "Portfolio tracking",
          "All chains & exchanges",
          "Capital gains preview",
          "Community support",
        ],
        cta: "Request Access",
        pop: false,
      },
      {
        n: "Growth",
        p: "$49",
        per: "/month",
        d: "For active traders needing real reports across CEX and DeFi.",
        feats: [
          "10,000 transactions/mo",
          "Full report suite (14 sheets)",
          "AI Insights (Beta)",
          "FIFO/LIFO cost basis",
          "Email support",
          "Compliance templates",
        ],
        cta: "Request Access",
        pop: true,
      },
      {
        n: "Pro",
        p: "$149",
        per: "/month",
        d: "For power users, portfolio managers, and multi-entity needs.",
        feats: [
          "100,000 transactions/mo",
          "Everything in Growth",
          "Multi-entity management",
          "API access",
          "Priority support",
          "Custom report templates",
        ],
        cta: "Request Access",
        pop: false,
      },
      {
        n: "Institution",
        p: "Contact",
        per: "",
        d: "For funds, accounting firms, and enterprises.",
        feats: [
          "Unlimited transactions",
          "Dedicated account manager",
          "White-label options",
          "Custom integrations",
          "SLA & onboarding",
          "Volume discounts",
        ],
        cta: "Contact Sales",
        pop: false,
      },
    ],
    teamTag: "TEAM",
    teamH: "Built by Practitioners",
    teamSub:
      "We built LeafJots because we needed it. Deep crypto and DeFi expertise meets enterprise accounting.",
    team: [
      {
        n: "Founder",
        r: "Chief Executive Officer",
        d: "Crypto investor and serial entrepreneur. Deep experience in blockchain finance and emerging market regulations.",
      },
      {
        n: "CTO",
        r: "Chief Technology Officer",
        d: "Full-stack architect, 10+ years fintech. Leads protocol integration and the accounting engine.",
      },
      {
        n: "COO",
        r: "Chief Operating Officer",
        d: "Operations leader in financial services. Product strategy and enterprise partnerships.",
      },
    ],
    ctaH: "Ready to Simplify Your Crypto Accounting?",
    ctaSub:
      "We're onboarding select partners for early access. Get in touch to secure your spot.",
    ctaBtn1: "Request Early Access",
    ctaBtn2: "Schedule Demo",
    footDesc: "Automated digital asset accounting for the on-chain era.",
    footCols: [
      {
        t: "Product",
        l: ["Features", "Pricing", "AI Insights", "Integrations"],
      },
      { t: "Company", l: ["About", "Team", "Careers", "Blog"] },
      { t: "Resources", l: ["Docs", "API", "Support", "Status"] },
    ],
    copy: "© 2026 LeafJots. All rights reserved.",
    privacy: "Privacy",
    terms: "Terms",
  },
  vi: {
    nav: {
      features: "Tính năng",
      ai: "AI Insights",
      how: "Quy trình",
      pricing: "Bảng giá",
      team: "Đội ngũ",
      cta: "Liên hệ",
    },
    badge: "AI · Đa chuỗi · Sẵn sàng kiểm toán",
    h1a: "Kế toán Tài sản số",
    h1b: "Thông minh.",
    sub: "Từ giao dịch CEX đến DeFi protocol phức tạp — phân loại tự động, sổ kế toán kép, phân tích portfolio, và báo cáo sẵn sàng kiểm toán cho mọi hoạt động crypto.",
    compliance: "Hỗ trợ tuân thủ quy định mới nhất về tài sản số tại Việt Nam",
    ctaPrimary: "Đăng ký sớm",
    ctaSecondary: "Tìm hiểu thêm",
    stats: [
      { v: "12+", l: "Blockchain" },
      { v: "50+", l: "Giao thức" },
      { v: "95%", l: "Chính xác" },
    ],
    chains: "Hỗ trợ đa chuỗi",
    featTitle: "Tất cả những gì bạn cần",
    featSub: "cho kế toán Crypto & On-chain",
    featDesc:
      "Từ giao dịch sàn đến DeFi, NFT đến cross-chain bridge — LeafJots xử lý toàn bộ quy trình kế toán.",
    feats: [
      {
        t: "Kế toán kép chuẩn mực",
        d: "Mọi giao dịch — mua bán spot, swap, staking rewards, airdrop — tự động ghi nhận chuẩn kế toán kép. Bảng cân đối tạo ngay.",
      },
      {
        t: "Phân tích Portfolio",
        d: "Tổng hợp tài sản CEX và on-chain. Hiệu suất đầu tư, phân bổ tài sản, NAV chính xác trên mọi hoạt động.",
      },
      {
        t: "Phân loại thông minh",
        d: "AI phân loại 95%+ giao dịch — CEX trades, DEX swaps, lending, staking, LP, bridge, NFT, và 50+ loại protocol.",
      },
      {
        t: "Báo cáo kiểm toán",
        d: "14+ sheet Excel: bút toán, bảng cân đối, lãi/lỗ vốn, open lots, cost basis, audit trail đầy đủ.",
      },
      {
        t: "Hỗ trợ tuân thủ",
        d: "Cập nhật quy định tài sản số. Tạo báo cáo theo định dạng yêu cầu cho nhiều thị trường.",
      },
      {
        t: "Quản lý đa khách hàng",
        d: "Quản lý khách hàng, quỹ từ một dashboard. Dữ liệu tách biệt. Lý tưởng cho công ty kế toán và quỹ đầu tư.",
      },
    ],
    aiTag: "TÍCH HỢP AI",
    aiH1: "Trợ lý kế toán",
    aiH2: "thông minh",
    aiDesc:
      "Không chỉ phân loại. Hiểu toàn bộ portfolio — CEX lẫn DeFi — trả lời câu hỏi, và chủ động đưa ra insights.",
    aiCaps: [
      {
        t: "Phân loại thông minh",
        d: "Tự phân loại mọi hoạt động crypto — giao dịch sàn, DeFi, kể cả protocol mới.",
      },
      {
        t: "Hỏi đáp Portfolio",
        d: '"Tổng lãi/lỗ trên Binance và Aave?" Trả lời ngay, tổng hợp tất cả.',
      },
      {
        t: "Phát hiện xu hướng",
        d: "Pattern ẩn, giao dịch bất thường, gas tăng, cảnh báo impermanent loss.",
      },
      {
        t: "Trợ lý tuân thủ",
        d: "AI hỗ trợ tìm hiểu quy định tại Việt Nam và quốc tế.",
      },
    ],
    aiQ: "Tổng lãi thực hiện trên tất cả sàn quý này?",
    aiA: "Q4 tổng lãi thực hiện: <b>+462 triệu VNĐ</b>. Binance spot: +232tr, Uniswap: +126tr, Aave lãi suất: +69tr, staking: +35tr. 247 sự kiện chịu thuế trên 3 chain.",
    howTag: "QUY TRÌNH",
    howTitle: "4 bước đơn giản",
    howSteps: [
      {
        t: "Kết nối tất cả",
        d: "Liên kết API sàn (Binance, OKX, Bybit), thêm địa chỉ ví, hoặc upload CSV. Tự động sync.",
      },
      {
        t: "Tự động phân loại",
        d: "AI phân tích mọi giao dịch — trades, transfers, DeFi, staking — vào sổ kế toán kép. 95%+ chính xác.",
      },
      {
        t: "Review & điều chỉnh",
        d: "Xem lại ~5% cần kiểm tra. Sửa phân loại, sổ sách tự cập nhật.",
      },
      {
        t: "Xuất báo cáo",
        d: "Tạo báo cáo toàn diện — sẵn sàng cho kiểm toán, cơ quan quản lý, hoặc lưu trữ nội bộ.",
      },
    ],
    priceTag: "BẢNG GIÁ",
    priceH: "Giá minh bạch, đơn giản",
    priceSub: "Không phí ẩn. Không phí khởi tạo. Chỉ trả cho phần bạn dùng.",
    priceFaq:
      "Tất cả gói đều gồm ví không giới hạn, hỗ trợ CEX + DEX, và theo dõi portfolio. Thanh toán hàng tháng, huỷ bất cứ lúc nào. Gói năm giảm 20%.",
    plans: [
      {
        n: "Starter",
        p: "Miễn phí",
        per: "",
        d: "Theo dõi portfolio trên sàn và ví miễn phí.",
        feats: [
          "1.000 giao dịch/tháng",
          "Theo dõi portfolio",
          "Mọi chain & sàn giao dịch",
          "Preview lãi/lỗ vốn",
          "Hỗ trợ cộng đồng",
        ],
        cta: "Đăng ký sớm",
        pop: false,
      },
      {
        n: "Growth",
        p: "499.000",
        per: " VNĐ/tháng",
        d: "Cho trader cần báo cáo chuyên nghiệp trên CEX và DeFi.",
        feats: [
          "10.000 giao dịch/tháng",
          "Báo cáo đầy đủ (14 sheet)",
          "AI Insights (Beta)",
          "FIFO/LIFO cost basis",
          "Hỗ trợ email",
          "Template tuân thủ",
        ],
        cta: "Đăng ký sớm",
        pop: true,
      },
      {
        n: "Pro",
        p: "2.499.000",
        per: " VNĐ/tháng",
        d: "Cho portfolio manager và quản lý đa khách hàng.",
        feats: [
          "100.000 giao dịch/tháng",
          "Mọi tính năng Growth",
          "Quản lý đa entity",
          "API access",
          "Hỗ trợ ưu tiên",
          "Template báo cáo tuỳ chỉnh",
        ],
        cta: "Đăng ký sớm",
        pop: false,
      },
      {
        n: "Doanh nghiệp",
        p: "Liên hệ",
        per: "",
        d: "Cho quỹ, công ty kế toán, tổ chức tài chính.",
        feats: [
          "Giao dịch không giới hạn",
          "Account manager riêng",
          "White-label",
          "Tích hợp tuỳ chỉnh",
          "SLA & onboarding",
          "Giảm giá theo volume",
        ],
        cta: "Liên hệ tư vấn",
        pop: false,
      },
    ],
    teamTag: "ĐỘI NGŨ",
    teamH: "Xây dựng bởi người trong ngành",
    teamSub:
      "Chúng tôi xây LeafJots vì chính mình cần nó. Chuyên môn crypto và DeFi kết hợp kế toán doanh nghiệp.",
    team: [
      {
        n: "Founder",
        r: "Giám đốc Điều hành",
        d: "Nhà đầu tư crypto và doanh nhân. Kinh nghiệm sâu về tài chính blockchain và bối cảnh pháp lý thị trường mới nổi.",
      },
      {
        n: "CTO",
        r: "Giám đốc Công nghệ",
        d: "Kiến trúc sư full-stack, 10+ năm fintech. Dẫn dắt tích hợp protocol và engine kế toán.",
      },
      {
        n: "COO",
        r: "Giám đốc Vận hành",
        d: "Chuyên gia vận hành dịch vụ tài chính. Chiến lược sản phẩm và quan hệ đối tác.",
      },
    ],
    ctaH: "Sẵn sàng đơn giản hóa kế toán crypto?",
    ctaSub:
      "Chúng tôi đang mở đăng ký sớm cho đối tác. Liên hệ để nhận ưu đãi early access.",
    ctaBtn1: "Đăng ký sớm",
    ctaBtn2: "Đặt lịch demo",
    footDesc: "Nền tảng kế toán tài sản số tự động cho kỷ nguyên on-chain.",
    footCols: [
      {
        t: "Sản phẩm",
        l: ["Tính năng", "Bảng giá", "AI Insights", "Tích hợp"],
      },
      { t: "Công ty", l: ["Giới thiệu", "Đội ngũ", "Tuyển dụng", "Blog"] },
      { t: "Hỗ trợ", l: ["Tài liệu", "API", "Liên hệ", "Trạng thái"] },
    ],
    copy: "© 2026 LeafJots Vietnam. Bảo lưu mọi quyền.",
    privacy: "Bảo mật",
    terms: "Điều khoản",
  },
};

// ─── Hooks ───
function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true);
      },
      { threshold: 0.12 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(28px)",
        transition: `all 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Colors ───
const C = {
  green: "#16a34a",
  greenDark: "#15803d",
  greenDeep: "#166534",
  gold: "#d97706",
  goldLight: "#fbbf24",
  goldBg: "#fffbeb",
  navy: "#0c1222",
  navyLight: "#1e293b",
  bg: "#fafbfc",
  white: "#ffffff",
};

// ─── Main App ───
export default function LeafJots() {
  const [lang, setLang] = useState("en");
  const L = t[lang];
  const f = "'DM Sans', system-ui, sans-serif";

  // ─── Nav ───
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const navLinks = [
    { l: L.nav.features, id: "features" },
    { l: L.nav.ai, id: "ai" },
    { l: L.nav.how, id: "how" },
    { l: L.nav.pricing, id: "pricing" },
    { l: L.nav.team, id: "team" },
  ];

  return (
    <div
      style={{
        fontFamily: f,
        margin: 0,
        padding: 0,
        overflowX: "hidden",
        background: C.bg,
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&display=swap"
        rel="stylesheet"
      />
      <style>
        {`*{margin:0;padding:0;box-sizing:border-box}html{scroll-behavior:smooth}
        @media(max-width:900px){.dN{display:none!important}.mShow{display:flex!important}}
        @media(min-width:901px){.mShow{display:none!important}.mMenu{display:none!important}}
        @media(max-width:700px){.g4{grid-template-columns:1fr 1fr!important}.g3{grid-template-columns:1fr!important}.g2c{grid-template-columns:1fr!important}}
        @media(max-width:500px){.g4{grid-template-columns:1fr!important}}`}
      </style>

      {/* ── NAV ── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(255,255,255,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? `1px solid rgba(22,163,74,0.07)` : "none",
          transition: "all 0.3s",
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 68,
          }}
        >
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 9,
                background: `linear-gradient(135deg, ${C.green}, ${C.greenDark})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 2px 8px rgba(22,163,74,0.25)",
              }}
            >
              <Leaf size={20} color="white" strokeWidth={2.5} />
            </div>
            <span
              style={{
                fontSize: 21,
                fontWeight: 700,
                color: C.greenDark,
                letterSpacing: "-0.03em",
              }}
            >
              Leaf<span style={{ color: C.greenDeep }}>Jots</span>
            </span>
          </a>
          <div
            style={{ display: "flex", alignItems: "center", gap: 28 }}
            className="dN"
          >
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(l.id);
                }}
                style={{
                  textDecoration: "none",
                  color: "#4b5563",
                  fontSize: 14,
                  fontWeight: 500,
                  transition: "color 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.target.style.color = C.green)}
                onMouseLeave={(e) => (e.target.style.color = "#4b5563")}
              >
                {l.l}
              </a>
            ))}
            <button
              onClick={() => setLang(lang === "en" ? "vi" : "en")}
              style={{
                background: "none",
                border: `1px solid #e5e7eb`,
                borderRadius: 6,
                padding: "5px 10px",
                fontSize: 12,
                fontWeight: 600,
                color: "#6b7280",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = C.green;
                e.target.style.color = C.green;
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = "#e5e7eb";
                e.target.style.color = "#6b7280";
              }}
            >
              {lang === "en" ? "🇻🇳 VI" : "🌐 EN"}
            </button>
            <a
              href="#pricing"
              style={{
                background: `linear-gradient(135deg, ${C.green}, ${C.greenDark})`,
                color: "white",
                padding: "9px 20px",
                borderRadius: 9,
                textDecoration: "none",
                fontSize: 13,
                fontWeight: 600,
                boxShadow: "0 2px 10px rgba(22,163,74,0.25)",
                transition: "all 0.2s",
              }}
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
            >
              {L.nav.cta}
            </a>
          </div>
          <button
            className="mShow"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "none",
            }}
          >
            {menuOpen ? (
              <X size={22} color="#374151" />
            ) : (
              <Menu size={22} color="#374151" />
            )}
          </button>
        </div>
        {menuOpen && (
          <div
            className="mMenu"
            style={{
              background: "white",
              padding: "16px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              borderTop: "1px solid #f3f4f6",
            }}
          >
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  scrollTo(l.id);
                }}
                style={{
                  textDecoration: "none",
                  color: "#374151",
                  fontSize: 15,
                  fontWeight: 500,
                }}
              >
                {l.l}
              </a>
            ))}
            <button
              onClick={() => {
                setLang(lang === "en" ? "vi" : "en");
                setMenuOpen(false);
              }}
              style={{
                background: "none",
                border: "1px solid #e5e7eb",
                borderRadius: 8,
                padding: "8px",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              {lang === "en" ? "🇻🇳 Tiếng Việt" : "🌐 English"}
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          paddingTop: 68,
          background: `linear-gradient(165deg, #f0fdf4 0%, #fff 35%, ${C.goldBg} 100%)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 450,
            height: 450,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(22,163,74,0.05) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -60,
            left: -60,
            width: 350,
            height: 350,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(217,119,6,0.04) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.025,
            backgroundImage:
              "linear-gradient(rgba(22,163,74,1) 1px, transparent 1px), linear-gradient(90deg, rgba(22,163,74,1) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "60px 24px",
            position: "relative",
            zIndex: 1,
            width: "100%",
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <FadeIn>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(22,163,74,0.07)",
                  borderRadius: 100,
                  padding: "6px 14px 6px 10px",
                  marginBottom: 24,
                  border: "1px solid rgba(22,163,74,0.12)",
                }}
              >
                <Sparkles size={13} color={C.green} />
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: C.greenDark,
                    letterSpacing: "0.02em",
                  }}
                >
                  {L.badge}
                </span>
              </div>
            </FadeIn>
            <FadeIn delay={80}>
              <h1
                style={{
                  fontSize: "clamp(38px, 5.2vw, 60px)",
                  fontWeight: 800,
                  lineHeight: 1.08,
                  color: C.navy,
                  letterSpacing: "-0.035em",
                  marginBottom: 20,
                }}
              >
                {L.h1a}{" "}
                <span
                  style={{
                    background: `linear-gradient(135deg, ${C.green}, ${C.gold})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {L.h1b}
                </span>
              </h1>
            </FadeIn>
            <FadeIn delay={150}>
              <p
                style={{
                  fontSize: 17,
                  lineHeight: 1.7,
                  color: "#4b5563",
                  maxWidth: 540,
                  marginBottom: 20,
                }}
              >
                {L.sub}
              </p>
            </FadeIn>
            <FadeIn delay={200}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  background: "rgba(217,119,6,0.06)",
                  borderRadius: 8,
                  padding: "8px 14px",
                  marginBottom: 32,
                  border: "1px solid rgba(217,119,6,0.12)",
                }}
              >
                <Shield size={14} color={C.gold} />
                <span
                  style={{ fontSize: 12, color: "#78350f", fontWeight: 500 }}
                >
                  {L.compliance}
                </span>
              </div>
            </FadeIn>
            <FadeIn delay={260}>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("contact");
                  }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    background: `linear-gradient(135deg, ${C.green}, ${C.greenDark})`,
                    color: "white",
                    padding: "13px 26px",
                    borderRadius: 11,
                    textDecoration: "none",
                    fontSize: 15,
                    fontWeight: 600,
                    boxShadow: "0 3px 16px rgba(22,163,74,0.3)",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 6px 24px rgba(22,163,74,0.35)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "";
                    e.currentTarget.style.boxShadow =
                      "0 3px 16px rgba(22,163,74,0.3)";
                  }}
                >
                  {L.ctaPrimary} <ArrowRight size={16} />
                </a>
                <a
                  href="#features"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("features");
                  }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    background: "white",
                    color: "#374151",
                    padding: "13px 26px",
                    borderRadius: 11,
                    textDecoration: "none",
                    fontSize: 15,
                    fontWeight: 600,
                    border: "1.5px solid #e5e7eb",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = C.gold;
                    e.currentTarget.style.color = C.gold;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#e5e7eb";
                    e.currentTarget.style.color = "#374151";
                  }}
                >
                  <ChevronDown size={15} /> {L.ctaSecondary}
                </a>
              </div>
            </FadeIn>
            <FadeIn delay={350}>
              <div style={{ display: "flex", gap: 36, marginTop: 48 }}>
                {L.stats.map((s, i) => (
                  <div key={i}>
                    <div
                      style={{ fontSize: 26, fontWeight: 800, color: C.green }}
                    >
                      {s.v}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#6b7280",
                        fontWeight: 500,
                        marginTop: 2,
                      }}
                    >
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── CHAINS ── */}
      <section
        style={{
          background: "white",
          borderTop: "1px solid #f3f4f6",
          borderBottom: "1px solid #f3f4f6",
          padding: "24px 0",
        }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <p
            style={{
              textAlign: "center",
              fontSize: 11,
              fontWeight: 600,
              color: "#9ca3af",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            {L.chains}
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 28,
              flexWrap: "wrap",
            }}
          >
            {[
              "Ethereum",
              "BNB Chain",
              "Polygon",
              "Arbitrum",
              "Solana",
              "Base",
              "Optimism",
              "Avalanche",
            ].map((c) => (
              <span
                key={c}
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#b5b5b5",
                  transition: "color 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => (e.target.style.color = C.green)}
                onMouseLeave={(e) => (e.target.style.color = "#b5b5b5")}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section
        id="features"
        style={{ padding: "88px 24px", background: "white" }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: C.green,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                FEATURES
              </span>
              <h2
                style={{
                  fontSize: "clamp(28px, 3.5vw, 40px)",
                  fontWeight: 800,
                  color: C.navy,
                  marginTop: 10,
                  letterSpacing: "-0.03em",
                }}
              >
                {L.featTitle}
                <br />
                <span style={{ color: C.greenDark }}>{L.featSub}</span>
              </h2>
              <p
                style={{
                  fontSize: 15,
                  color: "#6b7280",
                  maxWidth: 500,
                  margin: "12px auto 0",
                  lineHeight: 1.6,
                }}
              >
                {L.featDesc}
              </p>
            </div>
          </FadeIn>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 20,
            }}
          >
            {L.feats.map((ft, i) => {
              const icons = [
                <BookOpen size={22} />,
                <BarChart3 size={22} />,
                <Zap size={22} />,
                <FileCheck size={22} />,
                <Shield size={22} />,
                <Building2 size={22} />,
              ];
              const colors = [
                C.green,
                "#0d9488",
                "#7c3aed",
                "#0369a1",
                C.gold,
                "#b45309",
              ];
              return (
                <FadeIn key={i} delay={i * 60}>
                  <div
                    style={{
                      padding: 28,
                      borderRadius: 14,
                      border: "1px solid #f0f0f0",
                      background: "white",
                      transition: "all 0.3s",
                      cursor: "default",
                      height: "100%",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#d1fae5";
                      e.currentTarget.style.boxShadow =
                        "0 6px 24px rgba(22,163,74,0.06)";
                      e.currentTarget.style.transform = "translateY(-3px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#f0f0f0";
                      e.currentTarget.style.boxShadow = "none";
                      e.currentTarget.style.transform = "";
                    }}
                  >
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 10,
                        background: `${colors[i]}0D`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: colors[i],
                        marginBottom: 16,
                      }}
                    >
                      {icons[i]}
                    </div>
                    <h3
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: C.navy,
                        marginBottom: 8,
                      }}
                    >
                      {ft.t}
                    </h3>
                    <p
                      style={{
                        fontSize: 14,
                        color: "#6b7280",
                        lineHeight: 1.6,
                      }}
                    >
                      {ft.d}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── AI ── */}
      <section
        id="ai"
        style={{
          padding: "88px 24px",
          background: `linear-gradient(170deg, #f0fdf4 0%, #fefce8 50%, #fff 100%)`,
        }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 56,
              alignItems: "center",
            }}
            className="g2c"
          >
            <FadeIn>
              <div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: C.green,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  {L.aiTag}
                </span>
                <h2
                  style={{
                    fontSize: "clamp(28px, 3.2vw, 38px)",
                    fontWeight: 800,
                    color: C.navy,
                    marginTop: 10,
                    lineHeight: 1.15,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {L.aiH1}{" "}
                  <span
                    style={{
                      background: `linear-gradient(135deg, ${C.green}, ${C.gold})`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {L.aiH2}
                  </span>
                </h2>
                <p
                  style={{
                    fontSize: 15,
                    color: "#6b7280",
                    lineHeight: 1.7,
                    marginTop: 14,
                  }}
                >
                  {L.aiDesc}
                </p>
              </div>
            </FadeIn>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              }}
              className="g4"
            >
              {L.aiCaps.map((c, i) => (
                <FadeIn key={i} delay={i * 80}>
                  <div
                    style={{
                      padding: 20,
                      borderRadius: 12,
                      background: "white",
                      border: "1px solid #e5e7eb",
                      transition: "all 0.3s",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#bbf7d0";
                      e.currentTarget.style.boxShadow =
                        "0 3px 12px rgba(22,163,74,0.08)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#e5e7eb";
                      e.currentTarget.style.boxShadow =
                        "0 1px 3px rgba(0,0,0,0.03)";
                    }}
                  >
                    <Sparkles
                      size={16}
                      color={C.gold}
                      style={{ marginBottom: 10 }}
                    />
                    <h4
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: C.navy,
                        marginBottom: 6,
                      }}
                    >
                      {c.t}
                    </h4>
                    <p
                      style={{
                        fontSize: 12,
                        color: "#6b7280",
                        lineHeight: 1.55,
                      }}
                    >
                      {c.d}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
          <FadeIn delay={200}>
            <div
              style={{
                marginTop: 48,
                background: "white",
                borderRadius: 14,
                border: "1px solid #e5e7eb",
                overflow: "hidden",
                boxShadow: "0 3px 16px rgba(0,0,0,0.03)",
                maxWidth: 640,
                margin: "48px auto 0",
              }}
            >
              <div
                style={{
                  padding: "12px 18px",
                  borderBottom: "1px solid #f3f4f6",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Sparkles size={14} color={C.green} />
                <span
                  style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}
                >
                  LeafJots AI
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: C.green,
                    background: "#f0fdf4",
                    padding: "2px 7px",
                    borderRadius: 100,
                    fontWeight: 500,
                  }}
                >
                  Beta
                </span>
              </div>
              <div
                style={{
                  padding: 20,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <div
                    style={{
                      background: C.green,
                      color: "white",
                      padding: "9px 14px",
                      borderRadius: "12px 12px 3px 12px",
                      fontSize: 13,
                      maxWidth: "72%",
                    }}
                  >
                    {L.aiQ}
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-start" }}>
                  <div
                    style={{
                      background: "#f8fafc",
                      color: "#374151",
                      padding: "12px 16px",
                      borderRadius: "12px 12px 12px 3px",
                      fontSize: 13,
                      maxWidth: "82%",
                      lineHeight: 1.6,
                      border: "1px solid #f0f0f0",
                    }}
                    dangerouslySetInnerHTML={{ __html: L.aiA }}
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── HOW ── */}
      <section id="how" style={{ padding: "88px 24px", background: "white" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: C.gold,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {L.howTag}
              </span>
              <h2
                style={{
                  fontSize: "clamp(28px, 3.5vw, 38px)",
                  fontWeight: 800,
                  color: C.navy,
                  marginTop: 10,
                  letterSpacing: "-0.03em",
                }}
              >
                {L.howTitle}
              </h2>
            </div>
          </FadeIn>
          {L.howSteps.map((s, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "56px 1fr",
                  gap: 20,
                  padding: "28px 0",
                  borderBottom: i < 3 ? "1px solid #f3f4f6" : "none",
                }}
              >
                <div
                  style={{
                    fontSize: 32,
                    fontWeight: 800,
                    color:
                      i === 0
                        ? C.green
                        : i === 1
                          ? "#0d9488"
                          : i === 2
                            ? C.gold
                            : C.greenDark,
                    opacity: 0.25,
                    lineHeight: 1,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: C.navy,
                      marginBottom: 6,
                    }}
                  >
                    {s.t}
                  </h3>
                  <p
                    style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.6 }}
                  >
                    {s.d}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ padding: "88px 24px", background: C.bg }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: C.green,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {L.priceTag}
              </span>
              <h2
                style={{
                  fontSize: "clamp(28px, 3.5vw, 38px)",
                  fontWeight: 800,
                  color: C.navy,
                  marginTop: 10,
                  letterSpacing: "-0.03em",
                }}
              >
                {L.priceH}
              </h2>
              <p
                style={{
                  fontSize: 14,
                  color: "#6b7280",
                  maxWidth: 440,
                  margin: "10px auto 0",
                  lineHeight: 1.55,
                }}
              >
                {L.priceSub}
              </p>
            </div>
          </FadeIn>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 18,
              maxWidth: 1100,
              margin: "0 auto",
            }}
            className="g4"
          >
            {L.plans.map((p, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div
                  style={{
                    padding: "30px 24px",
                    borderRadius: 14,
                    height: "100%",
                    background: p.pop
                      ? `linear-gradient(170deg, #f0fdf4, ${C.goldBg})`
                      : "white",
                    border: `${p.pop ? 2 : 1}px solid ${p.pop ? C.green : "#ececec"}`,
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: p.pop
                      ? "0 6px 24px rgba(22,163,74,0.1)"
                      : "none",
                  }}
                >
                  {p.pop && (
                    <div
                      style={{
                        position: "absolute",
                        top: -11,
                        left: "50%",
                        transform: "translateX(-50%)",
                        background: `linear-gradient(135deg, ${C.green}, ${C.gold})`,
                        color: "white",
                        padding: "3px 14px",
                        borderRadius: 100,
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      {lang === "en" ? "Most Popular" : "Phổ biến nhất"}
                    </div>
                  )}
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: C.navy }}>
                    {p.n}
                  </h3>
                  <div
                    style={{
                      marginTop: 14,
                      display: "flex",
                      alignItems: "baseline",
                      gap: 2,
                    }}
                  >
                    <span
                      style={{
                        fontSize: p.p.length > 6 ? 28 : 36,
                        fontWeight: 800,
                        color: C.navy,
                      }}
                    >
                      {p.p}
                    </span>
                    {p.per && (
                      <span style={{ fontSize: 13, color: "#6b7280" }}>
                        {p.per}
                      </span>
                    )}
                  </div>
                  <p
                    style={{
                      fontSize: 13,
                      color: "#6b7280",
                      marginTop: 6,
                      lineHeight: 1.45,
                    }}
                  >
                    {p.d}
                  </p>
                  <div style={{ marginTop: 20, flex: 1 }}>
                    {p.feats.map((f2, fi) => (
                      <div
                        key={fi}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 8,
                          marginBottom: 10,
                        }}
                      >
                        <CheckCircle
                          size={14}
                          color={C.green}
                          style={{ marginTop: 2, flexShrink: 0 }}
                        />
                        <span
                          style={{
                            fontSize: 13,
                            color: "#4b5563",
                            lineHeight: 1.4,
                          }}
                        >
                          {f2}
                        </span>
                      </div>
                    ))}
                  </div>
                  <a
                    href="#"
                    style={{
                      display: "block",
                      textAlign: "center",
                      marginTop: 20,
                      padding: "10px 20px",
                      borderRadius: 9,
                      background: p.pop
                        ? `linear-gradient(135deg, ${C.green}, ${C.greenDark})`
                        : "white",
                      color: p.pop ? "white" : C.green,
                      border: p.pop ? "none" : `1.5px solid ${C.green}`,
                      textDecoration: "none",
                      fontSize: 14,
                      fontWeight: 600,
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "translateY(-1px)";
                      e.target.style.boxShadow =
                        "0 3px 10px rgba(22,163,74,0.15)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "";
                      e.target.style.boxShadow = "none";
                    }}
                  >
                    {p.cta}
                  </a>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={300}>
            <p
              style={{
                textAlign: "center",
                fontSize: 12,
                color: "#9ca3af",
                marginTop: 24,
                lineHeight: 1.5,
              }}
            >
              {L.priceFaq}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section id="team" style={{ padding: "88px 24px", background: "white" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: C.green,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {L.teamTag}
              </span>
              <h2
                style={{
                  fontSize: "clamp(28px, 3.5vw, 38px)",
                  fontWeight: 800,
                  color: C.navy,
                  marginTop: 10,
                  letterSpacing: "-0.03em",
                }}
              >
                {L.teamH}
              </h2>
              <p
                style={{
                  fontSize: 15,
                  color: "#6b7280",
                  maxWidth: 460,
                  margin: "12px auto 0",
                  lineHeight: 1.6,
                }}
              >
                {L.teamSub}
              </p>
            </div>
          </FadeIn>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
            className="g3"
          >
            {L.team.map((m, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div
                  style={{
                    background: C.bg,
                    borderRadius: 14,
                    overflow: "hidden",
                    border: "1px solid #f0f0f0",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 6px 24px rgba(0,0,0,0.05)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "";
                  }}
                >
                  <div
                    style={{
                      height: 180,
                      background: `linear-gradient(135deg, #dcfce7, #fef3c7)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Users size={40} color="#86efac" strokeWidth={1.5} />
                  </div>
                  <div style={{ padding: "22px 24px 26px" }}>
                    <h3
                      style={{ fontSize: 17, fontWeight: 700, color: C.navy }}
                    >
                      {m.n}
                    </h3>
                    <p
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: C.green,
                        marginTop: 3,
                      }}
                    >
                      {m.r}
                    </p>
                    <p
                      style={{
                        fontSize: 13,
                        color: "#6b7280",
                        lineHeight: 1.55,
                        marginTop: 10,
                      }}
                    >
                      {m.d}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA / CONTACT ── */}
      <section
        id="contact"
        style={{
          padding: "88px 24px",
          background: `linear-gradient(160deg, ${C.greenDeep}, ${C.greenDark}, ${C.green})`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "rgba(251,191,36,0.06)",
          }}
        />
        <div
          style={{
            maxWidth: 640,
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <FadeIn>
            <h2
              style={{
                fontSize: "clamp(28px, 3.8vw, 40px)",
                fontWeight: 800,
                color: "white",
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
              }}
            >
              {L.ctaH}
            </h2>
            <p
              style={{
                fontSize: 16,
                color: "rgba(255,255,255,0.75)",
                marginTop: 16,
                lineHeight: 1.6,
              }}
            >
              {L.ctaSub}
            </p>
            {/* Email capture */}
            <div
              style={{
                display: "flex",
                gap: 10,
                justifyContent: "center",
                marginTop: 32,
                flexWrap: "wrap",
                maxWidth: 460,
                margin: "32px auto 0",
              }}
            >
              <input
                type="email"
                placeholder={
                  lang === "en" ? "your@email.com" : "email@cuaban.com"
                }
                style={{
                  flex: 1,
                  minWidth: 220,
                  padding: "13px 18px",
                  borderRadius: 11,
                  border: "1.5px solid rgba(255,255,255,0.25)",
                  background: "rgba(255,255,255,0.1)",
                  color: "white",
                  fontSize: 14,
                  fontFamily: f,
                  outline: "none",
                  backdropFilter: "blur(4px)",
                }}
              />
              <button
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  background: "white",
                  color: C.greenDeep,
                  padding: "13px 24px",
                  borderRadius: 11,
                  border: "none",
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: f,
                  cursor: "pointer",
                  boxShadow: "0 3px 16px rgba(0,0,0,0.12)",
                  transition: "transform 0.2s",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-2px)")
                }
                onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
              >
                {L.ctaBtn1} <ArrowRight size={15} />
              </button>
            </div>
            <p
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.45)",
                marginTop: 14,
              }}
            >
              {lang === "en"
                ? "We'll reach out with early access details. No spam."
                : "Chúng tôi sẽ liên hệ với thông tin early access. Không spam."}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: C.navy, padding: "52px 24px 28px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr 1fr",
              gap: 40,
              marginBottom: 40,
            }}
            className="g3"
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 7,
                    background: `linear-gradient(135deg, ${C.green}, ${C.greenDark})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Leaf size={16} color="white" strokeWidth={2.5} />
                </div>
                <span style={{ fontSize: 17, fontWeight: 700, color: "white" }}>
                  LeafJots
                </span>
              </div>
              <p
                style={{
                  fontSize: 13,
                  color: "#94a3b8",
                  lineHeight: 1.6,
                  maxWidth: 280,
                }}
              >
                {L.footDesc}
              </p>
            </div>
            {L.footCols.map((col, i) => (
              <div key={i}>
                <h4
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#64748b",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: 14,
                  }}
                >
                  {col.t}
                </h4>
                {col.l.map((l, li) => (
                  <a
                    key={li}
                    href="#"
                    style={{
                      display: "block",
                      fontSize: 13,
                      color: "#94a3b8",
                      textDecoration: "none",
                      marginBottom: 9,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "white")}
                    onMouseLeave={(e) => (e.target.style.color = "#94a3b8")}
                  >
                    {l}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div
            style={{
              borderTop: "1px solid #1e293b",
              paddingTop: 20,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <p style={{ fontSize: 12, color: "#64748b" }}>{L.copy}</p>
            <div style={{ display: "flex", gap: 20 }}>
              {[L.privacy, L.terms].map((l, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    fontSize: 12,
                    color: "#64748b",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#94a3b8")}
                  onMouseLeave={(e) => (e.target.style.color = "#64748b")}
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ── Scroll to top button ── */}
      {scrolled && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            position: "fixed",
            bottom: 28,
            right: 28,
            zIndex: 99,
            width: 44,
            height: 44,
            borderRadius: 12,
            background: `linear-gradient(135deg, ${C.green}, ${C.greenDark})`,
            color: "white",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 16px rgba(22,163,74,0.35)",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 24px rgba(22,163,74,0.45)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "";
            e.currentTarget.style.boxShadow = "0 4px 16px rgba(22,163,74,0.35)";
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      )}
    </div>
  );
}
