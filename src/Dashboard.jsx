import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
const C = {
  navy: "#060d1a", navyL: "#0d1829", navyM: "#1a2540", navyB: "#2d3f5c",
  gold: "#c9a84c", goldL: "#e8c46a",
  red: "#e53e3e", redBg: "#1a0707",
  orange: "#dd6b20", orangeBg: "#1a0d04",
  green: "#38a169", greenBg: "#041a0d",
  blue: "#4299e1", purple: "#9f7aea",
  text: "#edf2f7", textM: "#a0aec0", textD: "#718096",
  border: "#1a2540",
};
const profile = {
  name: "Charlotte Ashford",
  role: "Executive Vice President — APAC",
  company: "Eurocorp Belgium NV",
  homeCountry: "Formeel: Singapore 🇸🇬",
  nationality: "Brits 🇬🇧",
  contract: "Werknemer (gedetacheerd naar SG)",
  salary: "> €350.000",
  detachering: "Formele detachering naar Singapore",
  taxSG: "100% betaald in Singapore (24%)",
  presence: "< 25% fysiek in Singapore",
  presenceDetail: "~45 dgn SG / ~110 dgn VK / ~95 dgn BE / ~25 dgn overig",
  gezin: "Ongehuwd — 3 dochters",
  dochters: "BE (thuiswonend) | NL (kot Leiden) | VK (internaat)",
  analysisDate: "4 maart 2026",
  overallRisk: 91,
};
const KEY_ISSUES = [
  {
    rank: 1,
    icon: "🏠",
    title: "Fiscale woonplaats: België of Singapore?",
    severity: "red",
    summary: "Fysieke aanwezigheid < 25% in SG + dochter in BE + sterk economisch centrum in BE = zeer hoog risico dat België de fiscale woonplaats opeist. De detachering op papier volstaat niet.",
    detail: "Art. 2 WIB: fiscale woonplaats = waar de werkelijke woning of zetel van fortuin is gevestigd. Belgische fiscus kijkt naar feiten, niet naar papier. Met een dochter woonachtig in BE, economische banden met BE (werkgever is een Belgische NV) en minder dan 60 werkdagen in SG zijn de risico-indicatoren voor Belgisch inwonerschap sterk aanwezig. Als België de woonplaats opeist: belasting op WERELDWIJD inkomen aan 50% + gemeentebelasting, met verrekening van reeds betaalde SG-belasting (24%), resulterend in een bijbetaling van ca. 26–30% op het volledige inkomen.",
  },
  {
    rank: 2,
    icon: "🇬🇧",
    title: "Verenigd Koninkrijk: Statutory Residence Test",
    severity: "red",
    summary: "Britse nationaliteit + dochter op internaat VK + ~110 werkdagen in VK = mogelijk UK-resident onder de SRT. UK kan ook claimen.",
    detail: "HMRC's Statutory Residence Test (SRT): als iemand 3+ 'significant UK ties' heeft en >90 dagen aanwezig is, kan UK-resident worden. Ties: (1) woning beschikbaar in VK (internaat telt niet, maar als ze een flat heeft = tie), (2) werk in VK >40 dgn, (3) UK-nationals of close family in VK (dochter!), (4) aanwezigheid > 90 dgn vorig jaar. Met 110 dagen en dochter in VK: serieus UK-residency risico. Marginaal tarief VK: 45% boven £125.140. Remittance basis beschikbaar als non-domicile (Brits maar niet domiciled), maar recent beperkt door nieuwe wetgeving (april 2025).",
  },
  {
    rank: 3,
    icon: "⚖️",
    title: "Driehoekssituatie: BE – SG – VK claimen simultaan",
    severity: "red",
    summary: "Drie landen kunnen gelijktijdig heffingsrecht claimen. Geen trilateraal verdrag. BE-SG: geen verdrag. BE-VK: beperkt post-Brexit verdrag.",
    detail: "Er is GEEN belastingverdrag tussen België en Singapore. Dit betekent dat bij overlap van heffingsrechten (beide landen claimen resident), er geen verdragsregels zijn voor tiebreakers. Dubbele belasting kan alleen vermeden worden via intern Belgisch recht (vrijstelling met progressievoorbehoud, indien aan voorwaarden voldaan). Het BE-VK verdrag bestaat post-Brexit, maar de SRT-regels zijn complexer. Een simultane claim door alle drie landen is het absolute worst-case scenario.",
  },
  {
    rank: 4,
    icon: "🇬🇧",
    title: "UK Non-Domicile status: vangnet maar recent ingeperkt",
    severity: "orange",
    summary: "Als Brits staatsburger kan Charlotte mogelijk 'non-domiciled' zijn als haar vader niet-Brits was. Remittance basis = groot belastingvoordeel, maar nieuwe regels (april 2025) beperken dit.",
    detail: "UK non-dom status: personen met Britse nationaliteit maar domicile buiten VK (bv. vader was Singaporees/Indisch) konden buitenlands inkomen onbelast houden zolang het niet naar VK werd overgemaakt (remittance basis). Nieuw regime per april 2025: de non-dom status wordt afgeschaft voor verblijf > 4 jaar. Vervangen door Foreign Income & Gains (FIG) regime, maar alleen voor de eerste 4 jaar UK-verblijf. Indien Charlotte > 4 jaar in VK heeft gewoond (bv. internaat + universiteit als kind): geen FIG bescherming meer.",
  },
  {
    rank: 5,
    icon: "👧",
    title: "Dochters als indicator fiscale woonplaats",
    severity: "orange",
    summary: "Drie dochters in drie landen (BE, NL, VK) maakt woonplaatsbepaling bijzonder complex maar ook bijzonder aanvechtbaar.",
    detail: "Elke fiscale administratie zal de dochters gebruiken als argument: BE-fiscus wijst op de thuiswonende dochter in BE als 'centrum levensbelangen'. UK-HMRC wijst op de dochter in VK als 'close family tie'. De dochter in NL (kot) is minder relevant voor NL-residency, maar creëert wel een extra administratieve verplichting (aanwezigheidsdocumentatie). Het feit dat Charlotte ongehuwd is verzwaart dit: geen partner om de woonplaats te verankeren op één locatie.",
  },
  {
    rank: 6,
    icon: "🛡️",
    title: "Belgische sociale zekerheid: onzekerheid",
    severity: "orange",
    summary: "Werkgever is Belgische NV. Bij detachering buiten EU/EER: Belgische sociale zekerheid blijft in principe van toepassing (geen bilateraal BE-SG akkoord).",
    detail: "Er is geen socialezekerheidsovereenkomst tussen België en Singapore. Belgische werknemers gedetacheerd naar SG blijven in principe onderworpen aan Belgische sociale zekerheid (wet van 29/04/1999). RSZ-bijdragen zijn verschuldigd op het volledig loon. Werkgever moet dit opvolgen. Bijkomend: bij terugkeer naar BE of bij vaststelling Belgische woonplaats: retroactieve bijdragen + rente mogelijk.",
  },
];
const countries = [
  {
    flag: "🇸🇬", name: "Singapore", days: 45, threshold: 183, role: "Formele werkplek (detachering)",
    status: "red", rate: "24% (betaald)",
    risks: [
      "Fysieke aanwezigheid slechts 45 dgn (< 25% van werktijd)",
      "SG-belasting betaald: 24% — maar dit is het lage tarief",
      "Geen verdrag BE-SG: geen tiebreaker bij conflict",
      "IRAS (SG-fiscus) kan resident status heroverwegen bij < 183 dgn",
    ],
    actions: [
      "Documenteer elk verblijf in SG nauwkeurig",
      "Overweeg meer fysieke aanwezigheid in SG opbouwen",
      "Vraag formele tax ruling aan bij IRAS over resident status",
    ],
    taxEstimate: 84000, penalties: 0,
  },
  {
    flag: "🇧🇪", name: "België", days: 95, threshold: 183, role: "Werkgever + dochter + economisch centrum",
    status: "red", rate: "50% + ~7% gem.bel.",
    risks: [
      "Belgische NV = werkgever: economische binding met BE",
      "Dochter woonachtig in België: 'centrum levensbelangen'",
      "95 werkdagen: onder 183-drempel, maar woonplaatsargument overstijgt dit",
      "Geen verdrag BE-SG: BE kan volledig heffingsrecht claimen",
      "Verrekening SG-belasting: slechts deels mogelijk",
    ],
    actions: [
      "DRINGEND: legal opinion laten opmaken over Belgische woonplaats",
      "Documenteer dat 'zetel van fortuin' formeel in SG is",
      "Belgische aangifte indienen als niet-resident (of verdediging opbouwen)",
      "Overweeg dochter uit rijksregister BE te deregistreren (als dit verantwoord is)",
    ],
    taxEstimate: 105000, penalties: 52500,
  },
  {
    flag: "🇬🇧", name: "Verenigd Koninkrijk", days: 110, threshold: 183, role: "Nationaliteit + dochter + werkdagen",
    status: "red", rate: "45% boven £125.140",
    risks: [
      "110 werkdagen in VK: aanzienlijk",
      "Dochter op internaat VK = 'close family tie' in SRT",
      "Britse nationaliteit + ties = risico UK-resident",
      "SRT: bij 3 ties + 90+ dgn = possibly resident",
      "Non-dom regime beperkt per april 2025",
    ],
    actions: [
      "Laat Statutory Residence Test formeel uitvoeren door UK tax advisor",
      "Inventariseer alle 'significant ties' (woning VK? bankrekening? werk?)",
      "Indien non-dom: check of FIG-regime (eerste 4 jaar) nog beschikbaar",
      "Vermijd > 183 dgn in VK absoluut",
    ],
    taxEstimate: 78750, penalties: 15750,
  },
  {
    flag: "🇳🇱", name: "Nederland", days: 15, threshold: 183, role: "Dochter op kot (geen werkdagen)",
    status: "green", rate: "49,5%",
    risks: [
      "Enkel familieverband (dochter op kot): geen werkrisico",
      "Geen of minimale werkdagen in NL",
      "NL-fiscus: lage kans op claim",
    ],
    actions: [
      "Houd werkdagen in NL onder controle (0 indien mogelijk)",
      "Documenteer dat bezoeken privé (kind) zijn, niet zakelijk",
    ],
    taxEstimate: 0, penalties: 0,
  },
];
const worstCase = [
  { land: "BE claim", belasting: 105000, boetes: 52500, interest: 8400, social: 18000 },
  { land: "VK claim", belasting: 78750, boetes: 15750, interest: 3150, social: 0 },
  { land: "SG (betaald)", belasting: 84000, boetes: 0, interest: 0, social: 0 },
];
const totalExposure = 183900;
const srtTies = [
  { tie: "Woning beschikbaar in VK", present: "?", note: "Afhankelijk van of ze een flat bezit/huurt in VK", risk: "orange" },
  { tie: "Werk in VK (>40 dgn)", present: "JA", note: "110 werkdagen bevestigd", risk: "red" },
  { tie: "Close family in VK", present: "JA", note: "Dochter op internaat VK", risk: "red" },
  { tie: "Aanwezigheid >90 dgn vorig jaar", present: "MOGELIJK", note: "Te verifiëren", risk: "orange" },
  { tie: "UK-bank/investeringen substantieel", present: "?", note: "Te inventariseren", risk: "orange" },
];
const woonplaatsFactoren = [
  { factor: "Werkgever", belgie: "✓✓ Belgische NV", singapore: "∅ Formeel werkland", vk: "∅" },
  { factor: "Fysieke aanwezigheid", belgie: "95 dgn", singapore: "45 dgn (!)", vk: "110 dgn" },
  { factor: "Kinderen", belgie: "✓ Dochter woonachtig", singapore: "∅", vk: "✓ Dochter internaat" },
  { factor: "Economische binding", belgie: "✓✓ Sterk", singapore: "Formeel", vk: "✓ Significant" },
  { factor: "Woning", belgie: "?", singapore: "?", vk: "?" },
  { factor: "Rijksregister/officieel", belgie: "?", singapore: "Residency card?", vk: "Nationaal" },
  { factor: "Belastingverdrag met SG", belgie: "✗ GEEN", singapore: "n.v.t.", vk: "✗ GEEN (SG-VK wel)" },
];
const reportingItems = [
  { item: "Belgische aangifte niet-resident / resident?", status: "red", detail: "Positie bepalen en documenteren", urgency: "DRINGEND" },
  { item: "UK Self Assessment (SRT-analyse)", status: "red", detail: "SRT formeel uitvoeren, eventueel aangifte VK", urgency: "DRINGEND" },
  { item: "Singapore IRAS tax return", status: "green", detail: "Reeds gedaan (100% betaald)", urgency: "OK" },
  { item: "A1-attest / sociale zekerheid", status: "red", detail: "Geen BE-SG akkoord: RSZ-bijdragen Belgische NV?", urgency: "DRINGEND" },
  { item: "NBB buitenlandse rekeningen", status: "orange", detail: "SG-bankrekeningen melden in BE aangifte", urgency: "Dit kwartaal" },
  { item: "UK non-dom / FIG regime check", status: "orange", detail: "Beschikbaarheid na april 2025 wetgeving", urgency: "Dit kwartaal" },
  { item: "Detacheringsovereenkomst review", status: "orange", detail: "Juridisch nakijken op tax-consequenties", urgency: "Dit kwartaal" },
];
const actions = [
  { urgency: "red", label: "Legal opinion woonplaats", desc: "Laat een internationaal fiscaal adviseur een legal opinion opmaken over uw fiscale woonplaats (BE vs SG vs VK). Dit is de meest urgente stap.", deadline: "DEZE MAAND" },
  { urgency: "red", label: "UK Statutory Residence Test", desc: "Formele SRT-analyse door UK tax advisor (HMRC-registered). Ties inventariseren. Mogelijke Self Assessment aangifte.", deadline: "DRINGEND" },
  { urgency: "red", label: "RSZ/sociale zekerheid BE", desc: "Belgische werkgever (Eurocorp NV) moet RSZ-positie bepalen. Geen BE-SG akkoord: kans op Belgische bijdragen.", deadline: "DRINGEND" },
  { urgency: "red", label: "Woonplaatsdocumentatie opbouwen", desc: "Verzamel bewijs van werkelijk verblijf: vliegtuigtickets, hotel, creditcard, telefoonnota's per land. Cruciaal bij fiscale audit.", deadline: "Continu" },
  { urgency: "orange", label: "Detacheringsovereenkomst reviseren", desc: "De huidige overeenkomst moet fiscale consequenties adresseren: welk land draagt belasting? Hoe verrekening? Split payroll?", deadline: "Q2 2026" },
  { urgency: "orange", label: "Non-dom FIG check VK", desc: "Nagaan of Charlotte < 4 jaar UK-resident is in de relevante periode. Zo ja: FIG-regime beschikbaar (100% vrijstelling buitenlands inkomen jaar 1-4).", deadline: "Q2 2026" },
  { urgency: "orange", label: "SG aanwezigheid verhogen", desc: "Overweeg werkelijk verblijf in SG structureel te verhogen (> 183 dgn) als de detachering fiscaal verdedigbaar moet blijven.", deadline: "Strategisch" },
  { urgency: "orange", label: "NBB-melding SG rekeningen", desc: "Singaporese bankrekeningen melden bij NBB en in Belgische aangifte (code 1075) — ook al wordt woonplaats betwist.", deadline: "Volgende aangifte" },
];
const statusC = { red: C.red, orange: C.orange, green: C.green };
const statusLabel = { red: "KRITIEK RISICO", orange: "AANDACHT", green: "OK" };
const statusBg = { red: C.redBg, orange: C.orangeBg, green: C.greenBg };
function Gauge({ score }) {
  const angle = -135 + (score / 100) * 270;
  const color = score > 65 ? C.red : score > 35 ? C.orange : C.green;
  const label = score > 80 ? "KRITIEK" : score > 65 ? "HOOG" : score > 35 ? "MATIG" : "LAAG";
  const nx = 95 + 54 * Math.cos(((angle - 90) * Math.PI) / 180);
  const ny = 100 + 54 * Math.sin(((angle - 90) * Math.PI) / 180);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width="200" height="120" viewBox="0 0 200 120">
        <defs>
          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={C.green} /><stop offset="50%" stopColor={C.orange} /><stop offset="100%" stopColor={C.red} />
          </linearGradient>
        </defs>
        <path d="M 24 105 A 71 71 0 1 1 176 105" fill="none" stroke={C.navyB} strokeWidth="14" strokeLinecap="round" />
        <path d="M 24 105 A 71 71 0 1 1 176 105" fill="none" stroke="url(#g)" strokeWidth="14" strokeLinecap="round"
          strokeDasharray={`${(score / 100) * 222} 222`} opacity="0.9" />
        <line x1="100" y1="105" x2={nx} y2={ny} stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="100" cy="105" r="8" fill={color} />
        <text x="100" y="78" textAnchor="middle" fill={color} fontSize="30" fontWeight="800">{score}</text>
        <text x="100" y="95" textAnchor="middle" fill={C.textM} fontSize="10">/100</text>
      </svg>
      <span style={{ color, fontSize: 13, fontWeight: 900, letterSpacing: "0.15em", marginTop: -8 }}>{label} RISICO</span>
    </div>
  );
}
function CountryCard({ c }) {
  const [open, setOpen] = useState(false);
  const pct = Math.min((c.days / c.threshold) * 100, 100);
  const col = statusC[c.status];
  return (
    <div onClick={() => setOpen(!open)} style={{
      background: statusBg[c.status], border: `1px solid ${col}40`,
      borderRadius: 10, marginBottom: 10, cursor: "pointer", overflow: "hidden"
    }}>
      <div style={{ padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 24 }}>{c.flag}</span>
          <div>
            <div style={{ fontWeight: 700, color: C.text, fontSize: 15 }}>{c.name}</div>
            <div style={{ color: C.textM, fontSize: 11 }}>{c.role}</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 10, color: C.textD }}>Werkdagen/jaar</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{c.days} <span style={{ color: C.textD, fontSize: 11 }}>/ {c.threshold}</span></div>
          </div>
          <span style={{ background: col + "22", color: col, border: `1px solid ${col}44`, borderRadius: 20, padding: "3px 12px", fontSize: 10, fontWeight: 800, letterSpacing: "0.06em", whiteSpace: "nowrap" }}>
            {statusLabel[c.status]}
          </span>
          <span style={{ color: C.textD }}>{open ? "▲" : "▼"}</span>
        </div>
      </div>
      <div style={{ padding: "0 18px 10px" }}>
        <div style={{ height: 4, background: C.navyB, borderRadius: 2, overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: col, borderRadius: 2 }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
          <span style={{ fontSize: 10, color: C.textD }}>{pct.toFixed(0)}% van 183-dgn drempel</span>
          <span style={{ fontSize: 10, color: C.textM }}>Tarief: {c.rate}</span>
        </div>
      </div>
      {open && (
        <div style={{ padding: "12px 18px 16px", borderTop: `1px solid ${col}22`, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <div style={{ fontSize: 10, color: C.textM, letterSpacing: "0.1em", marginBottom: 8 }}>⚠ RISICO'S</div>
            {c.risks.map((r, i) => <div key={i} style={{ fontSize: 12, color: C.text, marginBottom: 5, paddingLeft: 8, borderLeft: `2px solid ${col}` }}>{r}</div>)}
          </div>
          <div>
            <div style={{ fontSize: 10, color: C.textM, letterSpacing: "0.1em", marginBottom: 8 }}>→ ACTIES</div>
            {c.actions.map((a, i) => <div key={i} style={{ fontSize: 12, color: C.text, marginBottom: 5, paddingLeft: 8, borderLeft: `2px solid ${C.gold}` }}>{a}</div>)}
          </div>
        </div>
      )}
    </div>
  );
}
export default function Dashboard() {
  const [activeIssue, setActiveIssue] = useState(0);
  const [activeTab, setActiveTab] = useState("landen");
  const tabs = [
    { id: "landen", label: "Landanalyse" },
    { id: "woonplaats", label: "Woonplaatsdebat" },
    { id: "srt", label: "UK Residence Test" },
    { id: "rapportering", label: "Verplichtingen" },
  ];
  return (
    <div style={{ minHeight: "100vh", background: C.navy, color: C.text, fontFamily: "'Georgia', serif", paddingBottom: 60 }}>
      {/* HEADER */}
      <div style={{
        background: "linear-gradient(135deg, #03080f 0%, #0a1628 40%, #030a15 100%)",
        borderBottom: `1px solid ${C.gold}55`, padding: "28px 38px 24px", position: "relative", overflow: "hidden"
      }}>
        <div style={{ position: "absolute", right: 40, top: 10, fontSize: 130, opacity: 0.03, userSelect: "none", fontStyle: "italic" }}>§</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 10, color: C.gold, letterSpacing: "0.22em", marginBottom: 10 }}>
              VERTROUWELIJK • INTERNATIONALE FISCALE RISICOANALYSE • PERSOONLIJK
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#fff", letterSpacing: "-0.02em" }}>{profile.name}</div>
            <div style={{ fontSize: 13, color: C.textM, marginTop: 4 }}>{profile.role} — {profile.company}</div>
            <div style={{ display: "flex", gap: 22, marginTop: 18, flexWrap: "wrap" }}>
              {[
                ["Nationaliteit", "Brits 🇬🇧"],
                ["Formeel werkland", "Singapore 🇸🇬"],
                ["Fysieke aanwezigheid SG", "< 25% (!!)"],
                ["Gezin", "3 dochters — BE / NL / VK"],
                ["Burgerlijke staat", "Ongehuwd"],
                ["Contract", "Gedetacheerde werknemer"],
              ].map(([l, v]) => (
                <div key={l}>
                  <div style={{ fontSize: 9, color: C.textD, letterSpacing: "0.1em" }}>{l.toUpperCase()}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: v.includes("!!") ? C.red : C.text }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 10, color: C.textM }}>Analysedatum</div>
            <div style={{ color: C.text, fontWeight: 700, fontSize: 13 }}>{profile.analysisDate}</div>
            <div style={{ marginTop: 16, background: C.red + "20", border: `1px solid ${C.red}55`, borderRadius: 8, padding: "8px 14px", textAlign: "center" }}>
              <div style={{ fontSize: 10, color: C.red, fontWeight: 800, letterSpacing: "0.1em" }}>DETACHERING</div>
              <div style={{ fontSize: 11, color: C.textM, marginTop: 2 }}>Fiscaal onvoldoende</div>
              <div style={{ fontSize: 11, color: C.textM }}>onderbouwd</div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ padding: "24px 38px 0" }}>
        {/* KPI ROW */}
        <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 1fr 1fr", gap: 14, marginBottom: 24 }}>
          <div style={{ background: C.navyL, border: `1px solid ${C.navyB}`, borderRadius: 12, padding: "20px 14px", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ fontSize: 10, color: C.textM, letterSpacing: "0.1em", marginBottom: 8 }}>OVERALL RISICO</div>
            <Gauge score={profile.overallRisk} />
          </div>
          {[
            { l: "Landen die heffingsrecht claimen", v: "3", u: "BE + VK + SG simultaan", c: C.red, s: "Geen trilateraal verdrag" },
            { l: "Extra belastingexposure", v: "€184K", u: "bovenop reeds betaalde SG-belasting", c: C.orange, s: "Worst case scenario" },
            { l: "Dochters als complicerende factor", v: "3", u: "landen — BE / NL / VK", c: C.purple, s: "Woonplaatsdispuut versterkt" },
          ].map(kpi => (
            <div key={kpi.l} style={{ background: C.navyL, border: `1px solid ${kpi.c}33`, borderRadius: 12, padding: "18px 22px" }}>
              <div style={{ fontSize: 10, color: C.textM, letterSpacing: "0.07em", marginBottom: 8 }}>{kpi.l.toUpperCase()}</div>
              <div style={{ fontSize: 40, fontWeight: 900, color: kpi.c, lineHeight: 1 }}>{kpi.v}</div>
              <div style={{ fontSize: 11, color: C.textM, marginTop: 3 }}>{kpi.u}</div>
              <div style={{ fontSize: 10, color: kpi.c, background: kpi.c + "18", borderRadius: 4, padding: "3px 8px", display: "inline-block", marginTop: 8, fontWeight: 700 }}>{kpi.s}</div>
            </div>
          ))}
        </div>
        {/* KEY ISSUES */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, color: C.gold, letterSpacing: "0.15em", marginBottom: 14 }}>KERNPROBLEMATIEK — KLIK OP EEN ISSUE VOOR DETAIL</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
            {KEY_ISSUES.map((issue, i) => (
              <div key={i} onClick={() => setActiveIssue(i)} style={{
                background: activeIssue === i ? (issue.severity === "red" ? C.redBg : C.orangeBg) : C.navyL,
                border: `1px solid ${activeIssue === i ? statusC[issue.severity] : C.navyB}55`,
                borderRadius: 10, padding: "12px 16px", cursor: "pointer",
                transition: "all 0.2s",
                outline: activeIssue === i ? `2px solid ${statusC[issue.severity]}44` : "none"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 18 }}>{issue.icon}</span>
                  <span style={{ background: statusC[issue.severity] + "22", color: statusC[issue.severity], fontSize: 9, fontWeight: 800, padding: "1px 7px", borderRadius: 10 }}>
                    {issue.severity === "red" ? "KRITIEK" : "AANDACHT"}
                  </span>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.text, lineHeight: 1.4 }}>{issue.title}</div>
              </div>
            ))}
          </div>
          {/* Detail panel */}
          <div style={{
            background: KEY_ISSUES[activeIssue].severity === "red" ? C.redBg : C.orangeBg,
            border: `1px solid ${statusC[KEY_ISSUES[activeIssue].severity]}33`,
            borderRadius: 10, padding: "18px 22px"
          }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: statusC[KEY_ISSUES[activeIssue].severity], marginBottom: 8 }}>
              {KEY_ISSUES[activeIssue].icon} {KEY_ISSUES[activeIssue].title}
            </div>
            <div style={{ fontSize: 12, color: C.textM, marginBottom: 8, fontStyle: "italic" }}>{KEY_ISSUES[activeIssue].summary}</div>
            <div style={{ fontSize: 12, color: C.text, lineHeight: 1.7 }}>{KEY_ISSUES[activeIssue].detail}</div>
          </div>
        </div>
        {/* TABS */}
        <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              background: activeTab === t.id ? C.gold : C.navyM, color: activeTab === t.id ? C.navy : C.textM,
              border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 12, fontWeight: 700,
              cursor: "pointer", fontFamily: "Georgia, serif", letterSpacing: "0.04em"
            }}>{t.label}</button>
          ))}
        </div>
        {activeTab === "landen" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 20 }}>
            <div>
              <div style={{ fontSize: 11, color: C.gold, letterSpacing: "0.15em", marginBottom: 12 }}>LANDANALYSE — KLIK VOOR DETAILS</div>
              {countries.map((c, i) => <CountryCard key={i} c={c} />)}
            </div>
            <div>
              <div style={{ fontSize: 11, color: C.gold, letterSpacing: "0.15em", marginBottom: 12 }}>FINANCIËLE IMPACT (WORST CASE)</div>
              <div style={{ background: C.navyL, border: `1px solid ${C.navyB}`, borderRadius: 12, padding: 16, marginBottom: 18 }}>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={worstCase} margin={{ top: 5, right: 0, left: -10, bottom: 5 }}>
                    <XAxis dataKey="land" tick={{ fill: C.textM, fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: C.textM, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `€${v / 1000}K`} />
                    <Tooltip contentStyle={{ background: C.navyM, border: `1px solid ${C.navyB}`, borderRadius: 8, fontSize: 11 }}
                      formatter={v => [`€${v.toLocaleString()}`, ""]} labelStyle={{ color: C.text }} />
                    <Bar dataKey="belasting" stackId="a" name="Belasting" fill={C.blue} />
                    <Bar dataKey="boetes" stackId="a" name="Boetes" fill={C.red} />
                    <Bar dataKey="interest" stackId="a" name="Interest" fill={C.gold} />
                    <Bar dataKey="social" stackId="a" name="Sociale zek." fill={C.orange} radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 8 }}>
                  {[["Belasting", C.blue], ["Boetes", C.red], ["Interest", C.gold], ["Soc.zek.", C.orange]].map(([l, c]) => (
                    <div key={l} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <div style={{ width: 9, height: 9, borderRadius: 2, background: c }} /><span style={{ fontSize: 10, color: C.textM }}>{l}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 12, paddingTop: 10, borderTop: `1px solid ${C.navyB}`, display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 11, color: C.textM }}>Extra exposure (bovenop SG reeds betaald)</span>
                  <span style={{ fontSize: 16, fontWeight: 900, color: C.red }}>€{totalExposure.toLocaleString()}</span>
                </div>
                <div style={{ marginTop: 6, fontSize: 10, color: C.textD, fontStyle: "italic" }}>
                  NB: SG-betaalde belasting (€84K) deels verrekenbaar bij dubbele heffing — netto impact lager.
                </div>
              </div>
              {/* Actions */}
              <div style={{ fontSize: 11, color: C.gold, letterSpacing: "0.15em", marginBottom: 12 }}>PRIORITAIRE ACTIES</div>
              {actions.map((a, i) => (
                <div key={i} style={{
                  background: C.navyL, borderLeft: `3px solid ${statusC[a.urgency]}`,
                  borderRadius: "0 8px 8px 0", padding: "10px 14px", marginBottom: 7,
                  display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.text, marginBottom: 2 }}>{a.label}</div>
                    <div style={{ fontSize: 11, color: C.textM }}>{a.desc}</div>
                  </div>
                  <span style={{ fontSize: 9, color: statusC[a.urgency], background: statusC[a.urgency] + "18", padding: "2px 7px", borderRadius: 4, whiteSpace: "nowrap", fontWeight: 800, marginTop: 1 }}>{a.deadline}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === "woonplaats" && (
          <div>
            <div style={{ fontSize: 11, color: C.gold, letterSpacing: "0.15em", marginBottom: 16 }}>WOONPLAATSDEBAT — DRIE LANDEN CLAIMEN SIMULTAAN</div>
            <div style={{ background: C.redBg, border: `1px solid ${C.red}44`, borderRadius: 10, padding: "16px 20px", marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.red, marginBottom: 8 }}>⚠ KRITIEKE SITUATIE: GEEN BELASTINGVERDRAG TUSSEN BELGIË EN SINGAPORE</div>
              <div style={{ fontSize: 12, color: C.text, lineHeight: 1.7 }}>
                Het ontbreken van een belastingverdrag tussen België en Singapore is de kern van het probleem.
                Zonder verdrag kunnen <strong>beide landen onbeperkt heffen</strong> op hetzelfde inkomen, zonder dat er een
                wettelijk mechanisme bestaat voor tiebreaking of verrekening (buiten intern Belgisch recht).
                Het VK heeft wél een verdrag met Singapore (UK-SG Treaty), maar post-Brexit is het BE-VK verdrag beperkt.
              </div>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ background: C.navyM }}>
                    {["Criterium", "België 🇧🇪", "Singapore 🇸🇬", "VK 🇬🇧"].map(h => (
                      <th key={h} style={{ padding: "10px 16px", color: C.gold, fontWeight: 700, textAlign: "left", fontSize: 11, letterSpacing: "0.08em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {woonplaatsFactoren.map((row, i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? C.navyL : C.navy, borderBottom: `1px solid ${C.navyB}` }}>
                      <td style={{ padding: "10px 16px", color: C.textM, fontWeight: 600 }}>{row.factor}</td>
                      <td style={{ padding: "10px 16px", color: row.belgie.includes("✓✓") ? C.red : row.belgie.includes("✓") ? C.orange : C.textD }}>{row.belgie}</td>
                      <td style={{ padding: "10px 16px", color: row.singapore.includes("Formeel") ? C.gold : C.textD }}>{row.singapore}</td>
                      <td style={{ padding: "10px 16px", color: row.vk.includes("✓") ? C.orange : C.textD }}>{row.vk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
              {[
                { country: "België 🇧🇪", score: 75, color: C.red, verdict: "HOOG RISICO", args: ["Werkgever = Belgische NV", "Dochter woonachtig in BE", "Economische binding BE", "95 werkdagen aanwezig", "Geen verdrag BE-SG"] },
                { country: "Singapore 🇸🇬", score: 30, color: C.orange, verdict: "ZWAK CLAIM", args: ["Formele detachering (papier)", "Slechts 45 werkdagen", "< 25% fysieke aanwezigheid", "Geen kinderen/familie in SG", "IRAS kan resident in twijfel trekken"] },
                { country: "VK 🇬🇧", score: 60, color: C.orange, verdict: "SIGNIFICANT", args: ["110 werkdagen aanwezig", "Dochter op internaat VK", "Britse nationaliteit", "Mogelijk woning beschikbaar", "SRT: 2-3 ties bevestigd"] },
              ].map(c => (
                <div key={c.country} style={{ background: C.navyL, border: `1px solid ${c.color}33`, borderRadius: 10, padding: "16px" }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: c.color, marginBottom: 4 }}>{c.country}</div>
                  <div style={{ fontSize: 11, color: c.color, background: c.color + "18", borderRadius: 4, padding: "2px 8px", display: "inline-block", marginBottom: 10, fontWeight: 700 }}>{c.verdict}</div>
                  <div style={{ height: 6, background: C.navyB, borderRadius: 3, overflow: "hidden", marginBottom: 10 }}>
                    <div style={{ width: `${c.score}%`, height: "100%", background: c.color, borderRadius: 3 }} />
                  </div>
                  {c.args.map((a, i) => <div key={i} style={{ fontSize: 11, color: C.textM, marginBottom: 3, paddingLeft: 8, borderLeft: `2px solid ${c.color}55` }}>{a}</div>)}
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === "srt" && (
          <div>
            <div style={{ fontSize: 11, color: C.gold, letterSpacing: "0.15em", marginBottom: 16 }}>UK STATUTORY RESIDENCE TEST (SRT) — ANALYSE</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
              <div style={{ background: C.navyL, border: `1px solid ${C.navyB}`, borderRadius: 10, padding: 18 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: C.text, marginBottom: 12 }}>Automatic Overseas Tests (zou niet-resident maken)</div>
                {[
                  ["Minder dan 16 dgn aanwezig in VK", "FAALT — 110 dgn aanwezig", "red"],
                  ["Minder dan 46 dgn + geen UK-werk", "FAALT — werkt in VK", "red"],
                  ["Volledig werkend buitenland + < 91 dgn VK", "MOGELIJK — te evalueren", "orange"],
                ].map(([test, result, s], i) => (
                  <div key={i} style={{ marginBottom: 10, padding: "8px 12px", background: statusBg[s], borderRadius: 6, borderLeft: `3px solid ${statusC[s]}` }}>
                    <div style={{ fontSize: 11, color: C.textM }}>{test}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: statusC[s] }}>{result}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: C.navyL, border: `1px solid ${C.navyB}`, borderRadius: 10, padding: 18 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: C.text, marginBottom: 12 }}>Automatic UK Residence Tests (zou resident maken)</div>
                {[
                  ["183+ dgn in VK", "NIET bereikt (110 dgn)", "green"],
                  ["UK woning beschikbaar + 30+ dgn", "MOGELIJK — te verifiëren", "orange"],
                  ["Full-time werk in VK", "NIET van toepassing", "green"],
                ].map(([test, result, s], i) => (
                  <div key={i} style={{ marginBottom: 10, padding: "8px 12px", background: statusBg[s], borderRadius: 6, borderLeft: `3px solid ${statusC[s]}` }}>
                    <div style={{ fontSize: 11, color: C.textM }}>{test}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: statusC[s] }}>{result}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ fontSize: 11, color: C.gold, letterSpacing: "0.15em", marginBottom: 12 }}>SIGNIFICANT UK TIES (bij 90+ dgn aanwezig: 2 ties = resident)</div>
            <div style={{ background: C.navyL, border: `1px solid ${C.navyB}`, borderRadius: 10, overflow: "hidden" }}>
              {srtTies.map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 18px", borderBottom: i < srtTies.length - 1 ? `1px solid ${C.navyB}` : "none", background: i % 2 === 0 ? "transparent" : C.navy + "44" }}>
                  <span style={{ fontSize: 18, minWidth: 24, textAlign: "center" }}>{t.present === "JA" ? "🔴" : t.present === "MOGELIJK" ? "🟡" : "⚪"}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{t.tie}</div>
                    <div style={{ fontSize: 11, color: C.textM }}>{t.note}</div>
                  </div>
                  <span style={{ background: statusC[t.risk] + "20", color: statusC[t.risk], padding: "3px 12px", borderRadius: 20, fontSize: 11, fontWeight: 800 }}>{t.present}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16, background: C.orangeBg, border: `1px solid ${C.orange}44`, borderRadius: 10, padding: "14px 18px" }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: C.orange, marginBottom: 6 }}>CONCLUSIE SRT: 2 TIES BEVESTIGD (werk + dochter) + 110 DAGEN = HOOG RESIDENCY RISICO</div>
              <div style={{ fontSize: 12, color: C.text }}>
                Bij 90+ dagen aanwezig in het VK en 2+ bevestigde ties, kwalificeert Charlotte als UK-resident onder de SRT — tenzij de "overseas work test" succesvol wordt ingeroepen. Een formele SRT-analyse door een HMRC-geregistreerde UK tax advisor is dringend noodzakelijk.
              </div>
            </div>
          </div>
        )}
        {activeTab === "rapportering" && (
          <div>
            <div style={{ fontSize: 11, color: C.gold, letterSpacing: "0.15em", marginBottom: 16 }}>RAPPORTERINGSVERPLICHTINGEN & COMPLIANCE STATUS</div>
            <div style={{ background: C.navyL, border: `1px solid ${C.navyB}`, borderRadius: 12, overflow: "hidden", marginBottom: 20 }}>
              {reportingItems.map((r, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 18px", borderBottom: i < reportingItems.length - 1 ? `1px solid ${C.navyB}` : "none", background: i % 2 === 0 ? "transparent" : C.navy + "44" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{r.item}</div>
                    <div style={{ fontSize: 11, color: C.textM }}>{r.detail}</div>
                  </div>
                  <span style={{ background: statusC[r.status] + "20", color: statusC[r.status], padding: "3px 14px", borderRadius: 20, fontSize: 10, fontWeight: 800, letterSpacing: "0.06em", marginLeft: 12, whiteSpace: "nowrap" }}>{r.urgency}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {/* Disclaimer */}
        <div style={{ marginTop: 28, padding: "12px 18px", background: C.navyL, borderRadius: 8, border: `1px solid ${C.navyB}`, fontSize: 11, color: C.textD, fontStyle: "italic" }}>
          <strong style={{ color: C.textM }}>Disclaimer:</strong> Deze analyse is puur informatief en gebaseerd op algemene fiscale vuistregels en verdragsprincipes. Dit is <strong>geen fiscaal advies</strong>. De situatie van Charlotte Ashford is bijzonder complex en vereist dringend advies van een internationaal fiscaal adviseur met expertise in Belgisch, Brits en Singaporees belastingrecht. Tarieven en regels zijn indicatief per {profile.analysisDate}.
        </div>
      </div>
    </div>
  );
}
