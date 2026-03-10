import { useState, useMemo } from "react";

const tg = window.Telegram?.WebApp;
if (tg) { tg.expand(); tg.ready(); }

const C = {
  bg:"#050d1a", bg2:"#07111f", panel:"#0c1c30", panel2:"#0f2238",
  border:"rgba(30,120,200,.13)", border2:"rgba(30,120,200,.26)", border3:"rgba(30,120,200,.5)",
  blue:"#1e78c8", lblue:"#4da3e8", cyan:"#00d4ff",
  green:"#00e676", amber:"#ffb300", red:"#ff4444",
  white:"#d0e4f4", dim:"#2a4a6a", muted:"#4a7090",
};
const MONO = "'Space Mono',monospace";
const BEBAS = "'Bebas Neue',cursive";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body,#root{height:100%;overflow:hidden}
body{background:#050d1a;color:#d0e4f4;font-family:'DM Sans',sans-serif;font-weight:300;-webkit-font-smoothing:antialiased}
::-webkit-scrollbar{width:3px}::-webkit-scrollbar-track{background:#07111f}::-webkit-scrollbar-thumb{background:#1a3050}
input,select{appearance:none;-webkit-appearance:none;outline:none}
button{cursor:pointer}
@keyframes up{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
@keyframes slide{from{transform:translateY(100%)}to{transform:translateY(0)}}
`;

// ── COMPANY DATABASE ──────────────────────────────────────────────────────────
const STRUCTURES = [
  {
    id: "ge_vz",
    flag: "🇬🇪", name: "Georgia Virtual Zone",
    entity: "LLC / OÜ", region: "Europa del Este",
    score: 96,
    tags: ["Sin KYC presencial","0% crypto","Tech/IT","Rápido"],

    // Costs
    setup: 50, setupNote: "Registro online desde cualquier país · sin viaje necesario",
    annual: 200, annualNote: "Contabilidad + renovación anual",
    bankSetup: 200, bankNote: "TBC Bank o Bank of Georgia · apertura presencial o remote",

    // Tax
    corpTax: "0%", corpNote: "Virtual Zone: 0% si ingresos de clientes fuera Georgia",
    vatLocal: "18%", vatNote: "Solo servicios dentro de Georgia · exportación 0%",
    dividendTax: "5%", dividendNote: "Al distribuir a persona física residente",
    cryptoTax: "0%", cryptoNote: "Personas físicas 0% · empresas bajo régimen normal",

    // Operations
    setupTime: "1 día", setupTimeDays: 1,
    residencyRequired: false,
    directorRequired: false,
    localOffice: false,
    auditRequired: false,
    nominee: false,
    bankingDifficulty: "Fácil",
    bankOptions: ["TBC Bank","Bank of Georgia","Wise Business","Mercury (via LLC)"],

    // Compliance
    substanceRequired: "Mínima (Virtual Zone)",
    reportingBurden: "Bajo",
    oecdBlacklist: false,
    fatfRisk: "Bajo",
    euBlacklist: false,

    // Ideal for
    idealFor: ["Freelancers tech/IT","Consultores","Agencias digitales","Crypto traders"],
    notIdealFor: ["Clientes que necesiten factura UE","Empresas con activos físicos"],

    pros: [
      "0% impuesto corporativo (Virtual Zone) para servicios a clientes fuera Georgia",
      "Empresa lista en 1 día · registro 100% online",
      "Costo mínimo: ~$50 setup + $200/año mantenimiento",
      "0% crypto para personas físicas residentes",
      "Visa 1 año automática para 90+ países → fácil residencia",
      "Sin requerimiento de presencia física para director",
    ],
    cons: [
      "Virtual Zone solo aplica a tecnología/IT — otros sectores pagan 15% corporate",
      "Banco local requiere presencia física (1 viaje) o agente local",
      "Reputación moderada en bancos de países con alta regulación (US, UK, DE)",
      "No es parte de la UE — facturas no son 'facturas UE'",
    ],
    url: "https://rs.ge",
    learnMore: "Servicio de Rentas de Georgia · registro en rs.ge",
  },
  {
    id: "ee_oue",
    flag: "🇪🇪", name: "Estonia OÜ",
    entity: "OÜ (Ltd privada)", region: "Europa / UE",
    score: 91,
    tags: ["e-Residency","UE","0% si no distribuís","Tech"],

    setup: 190, setupNote: "e-Residency €120 + registro OÜ €70 · todo online",
    annual: 500, annualNote: "Contabilidad obligatoria + renovación · muy digital",
    bankSetup: 0, bankNote: "Wise Business gratuito · LHV Bank también disponible",

    corpTax: "0%", corpNote: "0% mientras no distribuyas dividendos · 20% al distribuir",
    vatLocal: "22%", vatNote: "IVA UE · si vendes a clientes UE necesitas registro VAT",
    dividendTax: "20%", dividendNote: "Flat 20% al distribuir dividendos",
    cryptoTax: "20%", cryptoNote: "20% sobre ganancias personas físicas residentes",

    setupTime: "1 día", setupTimeDays: 1,
    residencyRequired: false,
    directorRequired: false,
    localOffice: false,
    auditRequired: true, // para empresas grandes
    nominee: false,
    bankingDifficulty: "Muy fácil (Wise)",
    bankOptions: ["Wise Business","LHV Bank","Swedbank","Revolut Business"],

    substanceRequired: "Mínima",
    reportingBurden: "Medio",
    oecdBlacklist: false,
    fatfRisk: "Muy bajo",
    euBlacklist: false,

    idealFor: ["Freelancers que facturan a UE","Startups","SaaS / software","Consultores UE"],
    notIdealFor: ["Alta carga de dividendos","Operaciones con alto flujo de caja fuera UE"],

    pros: [
      "e-Residency: empresa UE sin vivir en Estonia · 100% online",
      "0% corporate mientras reinviertas — ideal para reinvertir en el negocio",
      "Acceso a Wise Business, Stripe, Revolut Business sin problemas",
      "Factura como empresa de la Unión Europea — máxima credibilidad",
      "Miembro UE: regulación sólida y predecible",
      "Ecosistema digital más avanzado del mundo",
    ],
    cons: [
      "20% al distribuir dividendos · no es 0% definitivo",
      "Auditoría anual obligatoria para empresas medianas/grandes",
      "Alta carga de seguridad social si te pagás salario (33%)",
      "No ideal si la mayor parte de ingresos va a dividendos personales",
    ],
    url: "https://e-resident.gov.ee",
    learnMore: "Solicita e-Residency en e-resident.gov.ee",
  },
  {
    id: "ae_freezone",
    flag: "🇦🇪", name: "UAE Freezone",
    entity: "FZ-LLC (varias opciones)", region: "Medio Oriente",
    score: 89,
    tags: ["0% corporativo","Crypto","Reputación global","Golden Visa"],

    setup: 1500, setupNote: "Varía: IFZA ~$1.5k · DMCC ~$3k · DIFC ~$5k+ · incluye licencia",
    annual: 1500, annualNote: "Renovación licencia anual · contabilidad adicional",
    bankSetup: 0, bankNote: "Emirates NBD, Mashreq, ADCB · proceso puede tardar 1-4 semanas",

    corpTax: "0%", corpNote: "Freezones exentas de 9% corporate · válido hasta 2054",
    vatLocal: "5%", vatNote: "VAT 5% solo en transacciones dentro UAE · exportación 0%",
    dividendTax: "0%", dividendNote: "0% dividendos a accionistas extranjeros",
    cryptoTax: "0%", cryptoNote: "VARA regula · 0% para empresas crypto en freezone",

    setupTime: "3-5 días", setupTimeDays: 4,
    residencyRequired: false,
    directorRequired: false,
    localOffice: false, // flex desk en freezone
    auditRequired: true,
    nominee: false,
    bankingDifficulty: "Medio",
    bankOptions: ["Emirates NBD","Mashreq","ADCB","Wio Bank","Wise Business (indirecto)"],

    substanceRequired: "Flex desk (incluida en licencia)",
    reportingBurden: "Medio-Alto",
    oecdBlacklist: false,
    fatfRisk: "Bajo-Medio",
    euBlacklist: false,

    idealFor: ["Crypto / web3","Grandes negocios","Quienes buscan Golden Visa","Importación/exportación"],
    notIdealFor: ["Micro-empresas (costo alto)","Freelancers con bajos ingresos"],

    pros: [
      "0% corporate tax en freezone · garantizado hasta 2054",
      "0% dividendos a extranjeros · 0% CGT · 0% IRPF en UAE",
      "Visa de residencia UAE con la empresa (2 años renovables)",
      "Mayor red de tratados del mundo (137 países)",
      "VARA: regulación crypto más clara del mundo",
      "Reputación global sólida · bancos internacionales aceptan sin problemas",
    ],
    cons: [
      "Costo setup relativamente alto (~$1.500-5.000 según freezone)",
      "Banco local puede tardar semanas y requiere presencia física",
      "Auditoría anual obligatoria",
      "Si haces negocios dentro UAE: 9% corporate tax (no freezone)",
    ],
    url: "https://www.ifza.com",
    learnMore: "IFZA: freezone más económica · desde $1.500",
  },
  {
    id: "pa_sa",
    flag: "🇵🇦", name: "Panama S.A.",
    entity: "Sociedad Anónima", region: "LATAM",
    score: 78,
    tags: ["Privacidad","Territorial","Holding","Acciones al portador"],

    setup: 800, setupNote: "Abogado local + registro público · sin requirement de presencia",
    annual: 600, annualNote: "Tasa anual $300 + abogado residente obligatorio",
    bankSetup: 500, bankNote: "Bancos panameños cada vez más exigentes en KYC",

    corpTax: "0%", corpNote: "Sistema territorial · ingresos fuera Panama 0%",
    vatLocal: "7%", vatNote: "ITBMS 7% solo operaciones en Panama",
    dividendTax: "5%", dividendNote: "5% sobre dividendos de fuente extranjera",
    cryptoTax: "0%", cryptoNote: "Sin regulación específica · zona gris favorable",

    setupTime: "3-5 días", setupTimeDays: 4,
    residencyRequired: false,
    directorRequired: true, // agente residente obligatorio
    localOffice: false,
    auditRequired: false,
    nominee: true,
    bankingDifficulty: "Difícil (KYC estricto)",
    bankOptions: ["Banco General","Banistmo","BAC Panama","Prival Bank"],

    substanceRequired: "Ninguna",
    reportingBurden: "Bajo",
    oecdBlacklist: false,
    fatfRisk: "Medio",
    euBlacklist: false,

    idealFor: ["Holdings y tenencia de activos","Privacidad accionistas","Comercio internacional","LATAM negocios"],
    notIdealFor: ["Negocios con clientes UE/US que exigen transparencia","Alta reputación bancaria"],

    pros: [
      "Sistema territorial: ingresos del exterior completamente exentos",
      "Privacidad accionistas histórica (acciones nominativas pero privadas)",
      "Hub financiero LATAM · sin restricciones de capital",
      "Sin auditoría obligatoria para la mayoría",
      "Reconocimiento internacional como holding clásico",
    ],
    cons: [
      "Banking muy difícil post-Panamá Papers · KYC extremadamente estricto",
      "Requiere abogado residente obligatorio (~$300/año)",
      "Reputación dañada internacionalmente · algunos bancos la rechazan automáticamente",
      "FATF gris list históricamente · revisión periódica",
    ],
    url: "https://www.registro.gob.pa",
    learnMore: "Registro Público de Panamá",
  },
  {
    id: "py_srl",
    flag: "🇵🇾", name: "Paraguay SRL / SA",
    entity: "SRL o SA", region: "LATAM",
    score: 82,
    tags: ["Territorial","Barato","Sin exit tax","Residencia fácil"],

    setup: 300, setupNote: "Notario + registro · proceso en 15-30 días",
    annual: 300, annualNote: "Contabilidad anual obligatoria · auditora local barata",
    bankSetup: 200, bankNote: "Banco Continental, Banco Atlas · proceso local",

    corpTax: "10%", corpNote: "10% flat sobre renta de fuente paraguaya · extranjero 0%",
    vatLocal: "10%", vatNote: "IVA 10% · muy bajo para la región",
    dividendTax: "8%", dividendNote: "8% sobre distribución de utilidades",
    cryptoTax: "0%", cryptoNote: "Sin ley específica · ingresos del exterior 0% territorial",

    setupTime: "15-30 días", setupTimeDays: 22,
    residencyRequired: false,
    directorRequired: false,
    localOffice: false,
    auditRequired: true,
    nominee: false,
    bankingDifficulty: "Fácil",
    bankOptions: ["Banco Continental","Banco Atlas","Sudameris","Vision Banco"],

    substanceRequired: "Ninguna",
    reportingBurden: "Bajo",
    oecdBlacklist: false,
    fatfRisk: "Bajo",
    euBlacklist: false,

    idealFor: ["LATAM freelancers","Nómadas que buscan residencia + empresa","Negocios digitales","Minería BTC (energía barata)"],
    notIdealFor: ["Clientes UE/US que necesiten factura reconocida","Negocios que requieran apertura bancaria internacional rápida"],

    pros: [
      "Sistema territorial: ingresos del exterior 0% impuesto",
      "Costo muy bajo de setup y mantenimiento",
      "Residencia permanente fácil: inversión $70k o renta vitalicia",
      "Sin exit tax · sin obligación fiscal al salir",
      "Energía eléctrica más barata de LATAM (hidroeléctrica) · ideal minería BTC",
    ],
    cons: [
      "Proceso registro más lento (15-30 días)",
      "Banco internacional difícil de conseguir desde Paraguay",
      "Sin red de tratados de doble imposición",
      "Reputación modesta internacionalmente",
    ],
    url: "https://www.dnit.gov.py",
    learnMore: "DNIT Paraguay · Dirección Nacional de Ingresos Tributarios",
  },
  {
    id: "bvi",
    flag: "🇻🇬", name: "British Virgin Islands",
    entity: "BVI Business Company (BC)", region: "Caribe",
    score: 74,
    tags: ["Privacidad","Holding","Offshore clásico","Activos"],

    setup: 1200, setupNote: "Agente registrado obligatorio · sin presencia física",
    annual: 1100, annualNote: "Government fee $550 + agente registrado $500+",
    bankSetup: 1000, bankNote: "Muy difícil apertura bancaria directa · usar corresponsal",

    corpTax: "0%", corpNote: "0% impuesto sobre la renta · sin tributación local",
    vatLocal: "0%", vatNote: "Sin VAT local",
    dividendTax: "0%", dividendNote: "0% retención sobre dividendos",
    cryptoTax: "0%", cryptoNote: "Sin regulación específica · 0% de facto",

    setupTime: "3-5 días", setupTimeDays: 4,
    residencyRequired: false,
    directorRequired: false,
    localOffice: false,
    auditRequired: false,
    nominee: true,
    bankingDifficulty: "Muy difícil",
    bankOptions: ["Offshore banks (difícil)","Correspondent banking","Crypto-friendly banks"],

    substanceRequired: "Ninguna (pero Economic Substance Act post-2019)",
    reportingBurden: "Bajo-Medio",
    oecdBlacklist: false,
    fatfRisk: "Medio",
    euBlacklist: true, // algunas listas grises UE

    idealFor: ["Holdings de activos","Joint ventures internacionales","Propiedad intelectual","Fondos privados"],
    notIdealFor: ["Operaciones activas","Banking directo","Clientes con compliance estricto"],

    pros: [
      "0% impuestos sobre la renta, dividendos, ganancias de capital",
      "Privacidad histórica · sin registro público de directores",
      "Reconocido globalmente como vehículo de holding",
      "Sin requerimiento de presencia física",
      "Flexible: acciones al portador, distintas clases",
    ],
    cons: [
      "⚠️ Banking extremadamente difícil post-2019",
      "Economic Substance Act 2019: algunas actividades requieren presencia real",
      "Lista gris en algunas jurisdicciones EU",
      "Costo anual relativamente alto para lo que ofrece hoy",
      "Reputación muy golpeada post-Pandora Papers",
    ],
    url: "https://www.bvifsc.vg",
    learnMore: "BVI Financial Services Commission",
  },
  {
    id: "ug_llc",
    flag: "🇺🇸", name: "USA LLC (Wyoming/Delaware)",
    entity: "LLC de responsabilidad limitada", region: "Norte América",
    score: 85,
    tags: ["Stripe/PayPal","Credibilidad","Fácil banking","Plataformas"],

    setup: 150, setupNote: "Wyoming: $100 filing fee · online en 24hs sin presencia",
    annual: 150, annualNote: "Annual report $60 + agente registrado $60/año",
    bankSetup: 0, bankNote: "Mercury, Relay, Brex: apertura 100% online · gratis",

    corpTax: "0%", corpNote: "LLC disregarded entity: pass-through · 0% a nivel federal si dueño no-residente sin nexo en USA",
    vatLocal: "0%", vatNote: "Sin federal VAT · solo sales tax estatal si nexo",
    dividendTax: "0%", dividendNote: "Distribuciones sin retención para no-residentes sin conexión USA",
    cryptoTax: "Depende", cryptoNote: "Si dueño es no-residente USA sin nexo: 0% federal. Consultar por tipo de ingreso.",

    setupTime: "1-2 días", setupTimeDays: 1,
    residencyRequired: false,
    directorRequired: false,
    localOffice: false,
    auditRequired: false,
    nominee: false,
    bankingDifficulty: "Muy fácil (Mercury)",
    bankOptions: ["Mercury","Relay","Brex","Stripe Atlas","Mercury","Wise Business","PayPal Business"],

    substanceRequired: "Ninguna",
    reportingBurden: "Bajo",
    oecdBlacklist: false,
    fatfRisk: "Muy bajo",
    euBlacklist: false,

    idealFor: ["Acceder a Stripe/PayPal/Shopify","SaaS y productos digitales","Credibilidad ante clientes americanos","Marketplaces US"],
    notIdealFor: ["Ciudadanos/residentes americanos (complica impuestos)","Negocios con nexo físico en USA"],

    pros: [
      "Acceso inmediato a Stripe, PayPal, Shopify, AWS, plataformas US",
      "Mercury Bank: apertura 100% online en 24hs · gratis · muy usado por startups",
      "0% corporate federal para LLC con dueño extranjero sin nexo USA",
      "Máxima credibilidad ante clientes y plataformas americanas",
      "Wyoming: sin impuesto estatal · privacidad accionistas",
    ],
    cons: [
      "⚠️ Ciudadanos/residentes USA: complica impuestos enormemente",
      "EIN (número fiscal) puede ser difícil de obtener sin SSN",
      "Posible obligación Form 5472 anual (sin costo pero burocracia)",
      "Si tienes nexo en USA: sales tax estatal y posible federal income tax",
    ],
    url: "https://wyomingllcattorney.com",
    learnMore: "Wyoming Secretary of State · sos.wyo.gov",
  },
  {
    id: "mt_ltd",
    flag: "🇲🇹", name: "Malta Ltd (Private Co.)",
    entity: "Private Limited Company", region: "Europa / UE",
    score: 83,
    tags: ["UE","5% efectivo","Crypto","6/7 refund"],

    setup: 1200, setupNote: "Abogado + MFSA filing · sin presencia física obligatoria",
    annual: 2000, annualNote: "Auditoría anual obligatoria + contabilidad",
    bankSetup: 500, bankNote: "BOV, HSBC Malta · más fácil que otras jurisdicciones",

    corpTax: "5%", corpNote: "Tasa nominal 35% · refund 6/7 a accionistas = 5% efectivo",
    vatLocal: "18%", vatNote: "IVA UE 18% · VAT ID europeo",
    dividendTax: "0%", dividendNote: "0% retención sobre dividendos a extranjeros",
    cryptoTax: "0%", cryptoNote: "0% CGT crypto long-term · MFSA regula (MiCA + VFAA)",

    setupTime: "1-2 semanas", setupTimeDays: 10,
    residencyRequired: false,
    directorRequired: false,
    localOffice: false,
    auditRequired: true,
    nominee: true,
    bankingDifficulty: "Medio",
    bankOptions: ["BOV","HSBC Malta","Lombard Bank","Revolut Business","Wise Business"],

    substanceRequired: "Mínima (1 director)",
    reportingBurden: "Alto",
    oecdBlacklist: false,
    fatfRisk: "Bajo",
    euBlacklist: false,

    idealFor: ["Crypto / blockchain empresas","iGaming","Servicios financieros UE","Non-dom residentes Malta"],
    notIdealFor: ["Microempresas (costo alto)","Operaciones simples que no necesiten UE"],

    pros: [
      "5% corporate efectivo con sistema de refund 6/7 — uno de los más bajos de la UE",
      "0% CGT crypto long-term · regulación más avanzada de UE",
      "Miembro UE + Schengen · VAT ID europeo",
      "Non-dom residencia: ingresos del exterior no remitidos = 0% personal",
      "iGaming y crypto: jurisdicción de referencia mundial",
    ],
    cons: [
      "Auditoría anual obligatoria · costo alto",
      "Burocracia maltesa puede ser lenta",
      "MFSA muy estricto en financial services",
      "Caro de mantener para negocios pequeños",
    ],
    url: "https://mfsa.mt",
    learnMore: "Malta Financial Services Authority · mfsa.mt",
  },
  {
    id: "uy_sas",
    flag: "🇺🇾", name: "Uruguay SAS / SRL",
    entity: "SAS (Sociedad por Acciones Simplificada)", region: "LATAM",
    score: 72,
    tags: ["Estable","LATAM","USD","Bancos sólidos"],

    setup: 600, setupNote: "Notario + DGI registro · proceso 5-10 días",
    annual: 800, annualNote: "Auditoría obligatoria + contabilidad",
    bankSetup: 300, bankNote: "BROU, BBVA, Santander · proceso relativamente fácil",

    corpTax: "25%", corpNote: "25% sobre renta de fuente uruguaya · exterior exento",
    vatLocal: "22%", vatNote: "IVA 22% · servicios dentro Uruguay",
    dividendTax: "7%", dividendNote: "7% retención sobre dividendos",
    cryptoTax: "12%", cryptoNote: "12% CGT sobre ganancias de capital",

    setupTime: "5-10 días", setupTimeDays: 7,
    residencyRequired: false,
    directorRequired: false,
    localOffice: false,
    auditRequired: true,
    nominee: false,
    bankingDifficulty: "Fácil",
    bankOptions: ["BROU","BBVA","Santander Uruguay","Itaú","HSBC Uruguay","Prex"],

    substanceRequired: "Ninguna",
    reportingBurden: "Medio",
    oecdBlacklist: false,
    fatfRisk: "Muy bajo",
    euBlacklist: false,

    idealFor: ["LATAM operaciones que necesitan credibilidad","Holding LATAM","Residencia fiscal + empresa combinada"],
    notIdealFor: ["Optimización fiscal agresiva","Alta carga impositiva si tributa en Uruguay"],

    pros: [
      "País más estable y confiable de LATAM",
      "Sistema bancario sólido en USD · sin controles de capital",
      "Excelente reputación internacional · no está en listas negras",
      "Residencia fiscal con 60 días · combo empresa + residencia muy eficiente",
      "IRAE exonera ingresos del exterior para empresas con actividad fuera Uruguay",
    ],
    cons: [
      "25% corporate sobre renta local · no es jurisdiction de 0%",
      "Auditoría obligatoria → costo moderado",
      "No ideal para optimización fiscal agresiva",
    ],
    url: "https://www.dgi.gub.uy",
    learnMore: "Dirección General Impositiva Uruguay",
  },
];

// ── FILTERS / SORT ───────────────────────────────────────────────────────────
const REGIONS = ["Todos", ...new Set(STRUCTURES.map(s => s.region))];
const TAGS_ALL = [...new Set(STRUCTURES.flatMap(s => s.tags))];

const scoreColor = s => s >= 90 ? C.green : s >= 80 ? C.cyan : s >= 70 ? C.amber : C.red;
const scoreLabel = s => s >= 90 ? "AAA" : s >= 80 ? "AA" : s >= 70 ? "A" : "BBB";

// ── COMPONENTS ────────────────────────────────────────────────────────────────
function Tag({ label, color }) {
  return (
    <span style={{ fontFamily: MONO, fontSize: 7, color: color || C.lblue, border: `1px solid ${color || C.blue}40`, padding: "1px 6px", background: `${color || C.blue}10`, whiteSpace: "nowrap" }}>
      {label}
    </span>
  );
}

function DataRow({ label, value, color, sub }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "6px 0", borderBottom: `1px solid ${C.border}` }}>
      <span style={{ fontFamily: MONO, fontSize: 8, color: C.muted, letterSpacing: ".08em", textTransform: "uppercase", flexShrink: 0, marginRight: 6 }}>{label}</span>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontFamily: MONO, fontSize: 9.5, color: color || C.white }}>{value}</div>
        {sub && <div style={{ fontFamily: MONO, fontSize: 7.5, color: C.dim, marginTop: 1 }}>{sub}</div>}
      </div>
    </div>
  );
}

function StructureCard({ s, onClick }) {
  const sc = scoreColor(s.score);
  return (
    <div onClick={onClick} style={{ background: C.panel, border: `1px solid ${C.border2}`, padding: "12px 12px 10px", cursor: "pointer", transition: "all .2s", animation: "up .3s ease", position: "relative", overflow: "hidden" }}
      onMouseEnter={e => e.currentTarget.style.background = C.panel2}
      onMouseLeave={e => e.currentTarget.style.background = C.panel}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: sc }} />
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginTop: 4 }}>
        <div style={{ flexShrink: 0, textAlign: "center" }}>
          <div style={{ fontSize: 22, lineHeight: 1 }}>{s.flag}</div>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 3 }}>
            <div>
              <div style={{ fontFamily: MONO, fontSize: 10.5, fontWeight: 700, color: C.white }}>{s.name}</div>
              <div style={{ fontFamily: MONO, fontSize: 7.5, color: C.muted }}>{s.entity} · {s.region}</div>
            </div>
            <div style={{ textAlign: "center", flexShrink: 0 }}>
              <div style={{ fontFamily: "Bebas Neue,cursive", fontSize: 22, color: sc, lineHeight: 1 }}>{s.score}</div>
              <div style={{ fontFamily: MONO, fontSize: 7, color: sc, letterSpacing: ".15em", padding: "1px 4px", border: `1px solid ${sc}50` }}>{scoreLabel(s.score)}</div>
            </div>
          </div>
          {/* Key numbers */}
          <div style={{ display: "flex", gap: 8, marginBottom: 7 }}>
            <div style={{ fontFamily: MONO, fontSize: 8, color: C.dim }}>
              <span style={{ color: C.muted }}>Corp: </span>
              <span style={{ color: s.corpTax === "0%" ? C.green : C.amber }}>{s.corpTax}</span>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 8, color: C.dim }}>
              <span style={{ color: C.muted }}>Setup: </span>
              <span style={{ color: C.white }}>${s.setup}</span>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 8, color: C.dim }}>
              <span style={{ color: C.muted }}>Tiempo: </span>
              <span style={{ color: C.white }}>{s.setupTime}</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            {s.tags.map((t, i) => <Tag key={i} label={t} />)}
          </div>
        </div>
        <div style={{ fontFamily: MONO, fontSize: 12, color: C.dim, flexShrink: 0, marginTop: 4 }}>›</div>
      </div>
    </div>
  );
}

function StructureModal({ s, onClose }) {
  const sc = scoreColor(s.score);
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(5,13,26,.95)", zIndex: 100, display: "flex", flexDirection: "column", animation: "slide .2s ease" }} onClick={onClose}>
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 14px 40px" }} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div style={{ background: C.panel2, border: `1px solid ${C.border2}`, padding: "14px", marginBottom: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ fontSize: 32 }}>{s.flag}</span>
              <div>
                <div style={{ fontFamily: BEBAS, fontSize: 22, letterSpacing: ".1em", color: C.white, lineHeight: 1 }}>{s.name}</div>
                <div style={{ fontFamily: MONO, fontSize: 8, color: C.muted, marginTop: 2 }}>{s.entity} · {s.region}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: BEBAS, fontSize: 30, color: sc, lineHeight: 1 }}>{s.score}</div>
                <div style={{ fontFamily: MONO, fontSize: 7.5, color: sc, letterSpacing: ".15em" }}>{scoreLabel(s.score)}</div>
              </div>
              <button onClick={onClose} style={{ background: "none", border: `1px solid ${C.border2}`, color: C.muted, fontFamily: MONO, fontSize: 12, padding: "4px 10px" }}>✕</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 8 }}>
            {s.tags.map((t, i) => <Tag key={i} label={t} />)}
            {s.oecdBlacklist && <Tag label="⚠️ OCDE lista" color={C.red} />}
            {s.euBlacklist && <Tag label="⚠️ Lista gris UE" color={C.amber} />}
          </div>
        </div>

        {/* Costs */}
        <SectionM title="COSTOS">
          <DataRow label="Setup" value={`$${s.setup}`} color={s.setup < 300 ? C.green : s.setup < 1000 ? C.cyan : C.amber} sub={s.setupNote} />
          <DataRow label="Anual" value={`$${s.annual}/año`} color={s.annual < 400 ? C.green : s.annual < 1200 ? C.cyan : C.amber} sub={s.annualNote} />
          <DataRow label="Banking setup" value={s.bankSetup === 0 ? "Gratis" : `$${s.bankSetup}`} color={s.bankSetup === 0 ? C.green : C.amber} sub={s.bankNote} />
          <DataRow label="Tiempo apertura" value={s.setupTime} color={s.setupTimeDays <= 2 ? C.green : s.setupTimeDays <= 7 ? C.cyan : C.amber} />
        </SectionM>

        {/* Tax */}
        <SectionM title="IMPUESTOS">
          <DataRow label="Corp. Tax" value={s.corpTax} color={s.corpTax === "0%" || s.corpTax === "5%" ? C.green : s.corpTax <= "15%" ? C.cyan : C.amber} sub={s.corpNote} />
          <DataRow label="IVA/VAT local" value={s.vatLocal} sub={s.vatNote} />
          <DataRow label="Dividendos" value={s.dividendTax} color={s.dividendTax === "0%" ? C.green : C.amber} sub={s.dividendNote} />
          <DataRow label="Crypto CGT" value={s.cryptoTax} color={s.cryptoTax === "0%" ? C.green : C.amber} sub={s.cryptoNote} />
        </SectionM>

        {/* Operations */}
        <SectionM title="OPERACIONES">
          <DataRow label="Residencia requerida" value={s.residencyRequired ? "Sí" : "No"} color={s.residencyRequired ? C.amber : C.green} />
          <DataRow label="Director local" value={s.directorRequired ? "Obligatorio" : "No necesario"} color={s.directorRequired ? C.amber : C.green} />
          <DataRow label="Oficina local" value={s.localOffice ? "Sí" : "No (flex desk)"} color={s.localOffice ? C.amber : C.green} />
          <DataRow label="Auditoría" value={s.auditRequired ? "Obligatoria" : "No requerida"} color={s.auditRequired ? C.amber : C.green} />
          <DataRow label="Dificultad bancaria" value={s.bankingDifficulty} color={s.bankingDifficulty.includes("fácil") || s.bankingDifficulty.includes("Fácil") ? C.green : s.bankingDifficulty.includes("Medio") ? C.amber : C.red} />
          <DataRow label="Carga de reporting" value={s.reportingBurden} />
          <DataRow label="Sustancia requerida" value={s.substanceRequired} />
        </SectionM>

        {/* Banking */}
        <SectionM title="OPCIONES BANCARIAS">
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
            {s.bankOptions.map((b, i) => (
              <span key={i} style={{ fontFamily: MONO, fontSize: 8, color: C.white, border: `1px solid ${C.border}`, padding: "3px 8px", background: C.bg2 }}>{b}</span>
            ))}
          </div>
        </SectionM>

        {/* Ideal for */}
        <SectionM title="IDEAL PARA">
          {s.idealFor.map((item, i) => (
            <div key={i} style={{ fontFamily: MONO, fontSize: 8.5, color: C.muted, padding: "4px 0", borderBottom: `1px solid ${C.border}`, lineHeight: 1.5 }}>✅ {item}</div>
          ))}
          {s.notIdealFor.map((item, i) => (
            <div key={i} style={{ fontFamily: MONO, fontSize: 8.5, color: C.dim, padding: "4px 0", borderBottom: `1px solid ${C.border}`, lineHeight: 1.5 }}>❌ {item}</div>
          ))}
        </SectionM>

        {/* Pros / Cons */}
        <SectionM title="VENTAJAS">
          {s.pros.map((p, i) => (
            <div key={i} style={{ fontFamily: MONO, fontSize: 8, color: C.muted, padding: "4px 0", borderBottom: `1px solid ${C.border}`, lineHeight: 1.6 }}>+ {p}</div>
          ))}
        </SectionM>
        <SectionM title="DESVENTAJAS">
          {s.cons.map((c, i) => (
            <div key={i} style={{ fontFamily: MONO, fontSize: 8, color: C.muted, padding: "4px 0", borderBottom: `1px solid ${C.border}`, lineHeight: 1.6 }}>- {c}</div>
          ))}
        </SectionM>

        {/* CTA */}
        <a href={s.url} target="_blank" rel="noopener noreferrer"
          style={{ display: "block", width: "100%", fontFamily: MONO, fontSize: 9, letterSpacing: ".2em", padding: "13px", background: C.blue, color: "#fff", textAlign: "center", textDecoration: "none", fontWeight: 700 }}>
          ▶ MÁS INFO — {s.learnMore}
        </a>

        <div style={{ fontFamily: MONO, fontSize: 7.5, color: C.dim, textAlign: "center", marginTop: 8, lineHeight: 1.6 }}>
          ⚠️ Datos orientativos 2024-2025. Consulta asesor fiscal antes de constituir.
        </div>
      </div>
    </div>
  );
}

function SectionM({ title, children }) {
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.border}`, padding: "10px 12px", marginBottom: 8 }}>
      <div style={{ fontFamily: MONO, fontSize: 7.5, letterSpacing: ".22em", color: C.dim, textTransform: "uppercase", marginBottom: 8, paddingBottom: 5, borderBottom: `1px solid ${C.border}` }}>{title}</div>
      {children}
    </div>
  );
}

// ── MAIN ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [region, setRegion] = useState("Todos");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("score");
  const [filterZeroTax, setFilterZeroTax] = useState(false);
  const [filterFastSetup, setFilterFastSetup] = useState(false);
  const [filterNoAudit, setFilterNoAudit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const filtered = useMemo(() => {
    let list = STRUCTURES;
    if (region !== "Todos") list = list.filter(s => s.region === region);
    if (filterZeroTax) list = list.filter(s => s.corpTax === "0%");
    if (filterFastSetup) list = list.filter(s => s.setupTimeDays <= 2);
    if (filterNoAudit) list = list.filter(s => !s.auditRequired);
    if (search) list = list.filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.tags.some(t => t.toLowerCase().includes(search.toLowerCase())) ||
      s.region.toLowerCase().includes(search.toLowerCase()) ||
      s.idealFor.some(f => f.toLowerCase().includes(search.toLowerCase()))
    );
    return [...list].sort((a, b) =>
      sortBy === "score" ? b.score - a.score :
      sortBy === "cost" ? a.setup - b.setup :
      sortBy === "speed" ? a.setupTimeDays - b.setupTimeDays : 0
    );
  }, [region, search, sortBy, filterZeroTax, filterFastSetup, filterNoAudit]);

  const selectedStructure = STRUCTURES.find(s => s.id === selectedId);

  return (
    <>
      <style>{CSS}</style>
      <div style={{ background: C.bg, height: "100vh", display: "flex", flexDirection: "column" }}>
        <div style={{ position: "fixed", inset: 0, backgroundImage: `linear-gradient(${C.border} 1px,transparent 1px),linear-gradient(90deg,${C.border} 1px,transparent 1px)`, backgroundSize: "40px 40px", pointerEvents: "none", zIndex: 0 }} />
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 160, background: `radial-gradient(ellipse 80% 100% at 50% 0%,rgba(30,120,200,.07) 0%,transparent 70%)`, pointerEvents: "none", zIndex: 0 }} />

        <div style={{ position: "relative", zIndex: 1, flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* NAV */}
          <div style={{ height: 46, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px", background: "rgba(5,13,26,.97)", borderBottom: `1px solid ${C.border2}`, flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontFamily: MONO, fontSize: 11, color: C.blue, fontWeight: 700 }}>◈</span>
              <span style={{ fontFamily: BEBAS, fontSize: 13, letterSpacing: ".18em" }}>OFFSHORE <span style={{ color: C.blue }}>//</span> COMPARATOR</span>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 7.5, color: C.dim }}>{filtered.length} estructuras</div>
          </div>

          {/* REGION TABS */}
          <div style={{ overflowX: "auto", flexShrink: 0, borderBottom: `1px solid ${C.border}`, background: C.bg2 }}>
            <div style={{ display: "flex", minWidth: "max-content", padding: "0 10px" }}>
              {REGIONS.map(r => (
                <div key={r} onClick={() => setRegion(r)}
                  style={{ padding: "9px 12px", fontFamily: MONO, fontSize: 7.5, letterSpacing: ".12em", cursor: "pointer", color: region === r ? C.lblue : C.dim, borderBottom: region === r ? `2px solid ${C.blue}` : "2px solid transparent", whiteSpace: "nowrap", textTransform: "uppercase" }}>
                  {r}
                </div>
              ))}
            </div>
          </div>

          {/* FILTERS */}
          <div style={{ padding: "8px 12px 6px", flexShrink: 0, background: C.bg2, borderBottom: `1px solid ${C.border}` }}>
            <input type="text" placeholder="Buscar estructura, tag, caso de uso…" value={search} onChange={e => setSearch(e.target.value)}
              style={{ width: "100%", background: C.panel, border: `1px solid ${C.border2}`, color: C.white, padding: "7px 11px", fontFamily: MONO, fontSize: 9.5, marginBottom: 7 }}
              onFocus={e => e.target.style.borderColor = C.border3}
              onBlur={e => e.target.style.borderColor = C.border2}
            />
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}>
              {[
                { label: "0% Corp", val: filterZeroTax, set: setFilterZeroTax },
                { label: "< 2 días", val: filterFastSetup, set: setFilterFastSetup },
                { label: "Sin auditoría", val: filterNoAudit, set: setFilterNoAudit },
              ].map(f => (
                <button key={f.label} onClick={() => f.set(!f.val)}
                  style={{ fontFamily: MONO, fontSize: 7.5, letterSpacing: ".1em", padding: "4px 10px", border: `1px solid ${f.val ? C.border3 : C.border}`, background: f.val ? `${C.blue}25` : "none", color: f.val ? C.lblue : C.muted, transition: "all .2s", textTransform: "uppercase" }}>
                  {f.val ? "✓ " : ""}{f.label}
                </button>
              ))}
              <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
                {["score", "cost", "speed"].map(s => (
                  <button key={s} onClick={() => setSortBy(s)}
                    style={{ fontFamily: MONO, fontSize: 7, padding: "3px 7px", border: `1px solid ${sortBy === s ? C.border3 : C.border}`, background: sortBy === s ? `${C.blue}20` : "none", color: sortBy === s ? C.lblue : C.muted, textTransform: "uppercase" }}>
                    {s === "score" ? "Score" : s === "cost" ? "Costo" : "Velocidad"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* LIST */}
          <div style={{ flex: 1, overflowY: "auto", padding: "10px 12px 16px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {filtered.map(s => <StructureCard key={s.id} s={s} onClick={() => setSelectedId(s.id)} />)}
              {filtered.length === 0 && (
                <div style={{ textAlign: "center", padding: "40px", fontFamily: MONO, fontSize: 9, color: C.dim }}>SIN RESULTADOS</div>
              )}
            </div>
            <div style={{ marginTop: 12, padding: "9px 12px", background: C.panel, border: `1px solid ${C.border}` }}>
              <div style={{ fontFamily: MONO, fontSize: 7.5, color: C.dim, letterSpacing: ".12em", marginBottom: 3 }}>⚠️ DISCLAIMER</div>
              <div style={{ fontFamily: MONO, fontSize: 8, color: C.dim, lineHeight: 1.6 }}>
                Costos y tasas orientativos 2024-2025. Varía según freezone, agente, complejidad. Consulta asesor fiscal antes de constituir.
              </div>
            </div>
          </div>
        </div>

        {selectedStructure && <StructureModal s={selectedStructure} onClose={() => setSelectedId(null)} />}
      </div>
    </>
  );
}
