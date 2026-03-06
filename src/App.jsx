import { useState, useCallback, useMemo } from "react";
// ================================================================
// BESLAGSET DATABASE — exact match met brondocumenten
// Elke entry = 1 fysieke doos om in te pakken
// ================================================================
const DB = {
  // ── BEDFRAME ALTAIA ──────────────────────────────────────────
  "altaia-2elek": {
    label: "Bedframe Altaia – Frame & Elektrische Inlegboxen",
    box: "Kleine Doos", color: "#2563eb",
    items: [
      { qty: 4, name: "Hoekmontages Poten" },
      { qty: 4, name: "Poten Conisch 60-25x20 Zwart" },
      { qty: 1, name: "Beslagset Hoekmontage Poten" },
      { qty: 1, name: "Installatiehandleiding Frame" },
      { qty: 2, name: "Voedingsadapters" },
      { qty: 2, name: "Beslagsets Metalen Frame" },
      { qty: 2, name: "Beslagsets Ophangbeugels Bedkader" },
      { qty: 1, name: "Installatiehandleiding Koppeling Afstandsbediening" },
    ],
  },
  "altaia-1vast-1elek": {
    label: "Bedframe Altaia – Frame & Vaste Bodem & Elektrische Inlegbox",
    box: "Kleine Doos", color: "#2563eb",
    items: [
      { qty: 4, name: "Ophangbeugels Bevestiging" },
      { qty: 4, name: "Ophangbeugels Ophanging" },
      { qty: 1, name: "Steunpoot Middenlat 22-26 cm" },
      { qty: 1, name: "Ophoging Middenlat" },
      { qty: 4, name: "Hoekmontages Poten" },
      { qty: 4, name: "Poten Conisch 60-25x20 Zwart" },
      { qty: 1, name: "Beslagset Ophangbeugels Bodem & Middenlat (1 Vaste + 1 Elektrische Bodem)" },
      { qty: 1, name: "Beslagset Hoekmontage Poten" },
      { qty: 1, name: "Installatiehandleiding Frame" },
      { qty: 1, name: "Voedingsadapter" },
      { qty: 1, name: "Beslagset Metalen Frame" },
      { qty: 1, name: "Beslagset Ophangbeugels Bedkader" },
      { qty: 1, name: "Installatiehandleiding Koppeling Afstandsbediening" },
    ],
  },
  "altaia-2vast": {
    label: "Bedframe Altaia – Frame & Vaste Bodems",
    box: "Kleine Doos", color: "#2563eb",
    items: [
      { qty: 6, name: "Ophangbeugels Bevestiging" },
      { qty: 6, name: "Ophangbeugels Ophanging" },
      { qty: 1, name: "Steunpoot Middenlat 22-26 cm" },
      { qty: 4, name: "Hoekmontages Poten" },
      { qty: 4, name: "Poten Conisch 60-25x20 Zwart" },
      { qty: 1, name: "Beslagset Ophangbeugels Bodem & Middenlat (2 Vaste Bodems)" },
      { qty: 1, name: "Beslagset Hoekmontage Poten" },
      { qty: 1, name: "Installatiehandleiding Frame" },
    ],
  },
  // ── BEDFRAME LESS ────────────────────────────────────────────
  "less-frame-wit": {
    label: "Bedframe Less – Frame Wit",
    box: "Kleine Doos", color: "#7c3aed",
    items: [
      { qty: 2, name: "Ophangbeugels Frame Wit", note: "verpakt als 1 colli" },
      { qty: 2, name: "Steunpoten Inlegbox 17.5-21.5 cm" },
      { qty: 1, name: "Beslagset Sledepoten" },
      { qty: 1, name: "Beslagset Ophangbeugels Frame" },
      { qty: 1, name: "Wit Logo" },
      { qty: 1, name: "Installatiehandleiding Frame" },
    ],
  },
  "less-frame-zwart": {
    label: "Bedframe Less – Frame Zwart",
    box: "Kleine Doos", color: "#7c3aed",
    items: [
      { qty: 2, name: "Ophangbeugels Frame Zwart", note: "verpakt als 1 colli" },
      { qty: 2, name: "Steunpoten Inlegbox 17.5-21.5 cm" },
      { qty: 1, name: "Beslagset Sledepoten" },
      { qty: 1, name: "Beslagset Ophangbeugels Frame" },
      { qty: 1, name: "Zwart Logo" },
      { qty: 1, name: "Installatiehandleiding Frame" },
    ],
  },
  "less-frame-hb-wit": {
    label: "Bedframe Less – Frame & Hoofdbord Wit",
    box: "Kleine Doos", color: "#7c3aed",
    items: [
      { qty: 2, name: "Ophangbeugels Frame Wit", note: "verpakt als 1 colli" },
      { qty: 2, name: "Koppelstukken Hoofdbord Wit", note: "verpakt als 1 colli" },
      { qty: 2, name: "Steunpoten Inlegbox 17.5-21.5 cm" },
      { qty: 1, name: "Beslagset Sledepoten" },
      { qty: 1, name: "Beslagset Ophangbeugels Frame" },
      { qty: 1, name: "Beslagset Koppelstukken Hoofdbord" },
      { qty: 1, name: "Wit Logo" },
      { qty: 1, name: "Installatiehandleiding Frame" },
      { qty: 1, name: "Installatiehandleiding Hoofdbord" },
    ],
  },
  "less-frame-hb-zwart": {
    label: "Bedframe Less – Frame & Hoofdbord Zwart",
    box: "Kleine Doos", color: "#7c3aed",
    items: [
      { qty: 2, name: "Ophangbeugels Frame Zwart", note: "verpakt als 1 colli" },
      { qty: 2, name: "Koppelstukken Hoofdbord Zwart", note: "verpakt als 1 colli" },
      { qty: 2, name: "Steunpoten Inlegbox 17.5-21.5 cm" },
      { qty: 1, name: "Beslagset Sledepoten" },
      { qty: 1, name: "Beslagset Ophangbeugels Frame" },
      { qty: 1, name: "Beslagset Koppelstukken Hoofdbord" },
      { qty: 1, name: "Zwart Logo" },
      { qty: 1, name: "Installatiehandleiding Frame" },
      { qty: 1, name: "Installatiehandleiding Hoofdbord" },
    ],
  },
  "less-nachttafels-wit": {
    label: "Bedframe Less – Nachttafels Wit",
    box: "Grote Doos", color: "#7c3aed",
    items: [
      { qty: 2, name: "Nachttafel Ophangingen Wit" },
      { qty: 1, name: "Beslag Nachttafel Ophanging" },
      { qty: 1, name: "Installatiehandleiding Nachttafel Ophanging" },
    ],
  },
  "less-nachttafels-zwart": {
    label: "Bedframe Less – Nachttafels Zwart",
    box: "Grote Doos", color: "#7c3aed",
    items: [
      { qty: 2, name: "Nachttafel Ophangingen Zwart" },
      { qty: 1, name: "Beslag Nachttafel Ophanging" },
      { qty: 1, name: "Installatiehandleiding Nachttafel Ophanging" },
    ],
  },
  // ── HOOFDBORD INSPIRATIONS ───────────────────────────────────
  "insp-hb": {
    label: "Inspirations – Hoofdbord 3/4-delig",
    box: "Kleine Doos", color: "#059669",
    items: [
      { qty: 1, name: "Beslagset Houten Kader 3/4-delig" },
      { qty: 1, name: "Beslagset Koppelingslatten 3/4-delig" },
      { qty: 1, name: "Beslagset Muurbevestiging" },
      { qty: 1, name: "Installatiehandleiding Hoofdbord" },
    ],
  },
  "insp-hb-nt": {
    label: "Inspirations – Hoofdbord 3/4-delig & Nachttafels",
    box: "Grote Doos", color: "#059669",
    items: [
      { qty: 1, name: "Beslagset Houten Kader 3/4-delig" },
      { qty: 1, name: "Beslagset Koppelingslatten 3/4-delig" },
      { qty: 1, name: "Beslagset Muurbevestiging" },
      { qty: 2, name: "Nachttafel Ophangingen Zwart" },
      { qty: 1, name: "Beslagset Nachttafel Ophanging" },
      { qty: 1, name: "Installatiehandleiding Hoofdbord" },
    ],
  },
  "insp-hb-verl": {
    label: "Inspirations – Hoofdbord 3/4-delig & Verlichting",
    box: "Grote Doos", color: "#059669", needsLightColor: true,
    items: [
      { qty: 1, name: "Beslagset Houten Kader 3/4-delig" },
      { qty: 1, name: "Beslagset Koppelingslatten 3/4-delig" },
      { qty: 1, name: "Beslagset Muurbevestiging" },
      { qty: 2, name: "Verlichtingen", isColorItem: true },
      { qty: 1, name: "Verlichting Connector" },
      { qty: 1, name: "Verlichting Netsnoer met Stekker" },
      { qty: 1, name: "Verlichting Aansluitsnoer 1 m" },
      { qty: 1, name: "Verlichting Aansluitsnoer 3 m" },
      { qty: 1, name: "Installatiehandleiding Hoofdbord" },
    ],
  },
  "insp-hb-verl-nt": {
    label: "Inspirations – Hoofdbord 3/4-delig & Verlichting & Nachttafels",
    box: "Grote Doos", color: "#059669", needsLightColor: true,
    items: [
      { qty: 1, name: "Beslagset Houten Kader 3/4-delig" },
      { qty: 1, name: "Beslagset Koppelingslatten 3/4-delig" },
      { qty: 1, name: "Beslagset Muurbevestiging" },
      { qty: 2, name: "Verlichtingen", isColorItem: true },
      { qty: 1, name: "Verlichting Connector" },
      { qty: 1, name: "Verlichting Netsnoer met Stekker" },
      { qty: 1, name: "Verlichting Aansluitsnoer 1 m" },
      { qty: 1, name: "Verlichting Aansluitsnoer 3 m" },
      { qty: 2, name: "Nachttafel Ophangingen Zwart" },
      { qty: 1, name: "Beslagset Nachttafel Ophanging" },
      { qty: 1, name: "Installatiehandleiding Hoofdbord" },
    ],
  },
  // ── BOXSPRING BALANCE ────────────────────────────────────────
  "bal-nachttafels": {
    label: "Boxspring Balance – Nachttafels",
    box: "Grote Doos", color: "#dc2626",
    items: [
      { qty: 2, name: "Nachttafel Ophangingen Zwart" },
      { qty: 1, name: "Beslag Nachttafel Ophanging" },
      { qty: 1, name: "Installatiehandleiding Nachttafel Ophanging" },
    ],
  },
  "bal-1bodem": {
    label: "Balance Elek. – Eén Bodem",
    box: "Kleine Doos", color: "#dc2626",
    items: [
      { qty: 1, name: "Voedingsadapter" },
      { qty: 1, name: "Afstandsbedieninghouder" },
      { qty: 1, name: "Beslagset Metalen Frame" },
      { qty: 1, name: "Installatiehandleiding Koppeling Afstandsbediening" },
    ],
  },
  "bal-1bodem-hb": {
    label: "Balance Elek. – Eén Bodem & Hoofdbord",
    box: "Kleine Doos", color: "#dc2626",
    items: [
      { qty: 2, name: "Koppelstukken Hoofdbord" },
      { qty: 1, name: "Voedingsadapter" },
      { qty: 1, name: "Afstandsbedieninghouder" },
      { qty: 1, name: "Beslagset Metalen Frame" },
      { qty: 1, name: "Installatiehandleiding Koppeling Afstandsbediening" },
    ],
  },
  "bal-2bodem": {
    label: "Balance Elek. – Twee Bodems",
    box: "Kleine Doos", color: "#dc2626",
    items: [
      { qty: 2, name: "Voedingsadapters" },
      { qty: 2, name: "Afstandsbedieninghouders" },
      { qty: 2, name: "Beslagsets Metalen Frame" },
      { qty: 1, name: "Installatiehandleiding Koppeling Afstandsbediening" },
    ],
  },
  "bal-2bodem-hb": {
    label: "Balance Elek. – Twee Bodems & Hoofdbord",
    box: "Kleine Doos", color: "#dc2626",
    items: [
      { qty: 2, name: "Koppelstukken Hoofdbord" },
      { qty: 2, name: "Voedingsadapters" },
      { qty: 2, name: "Afstandsbedieninghouders" },
      { qty: 2, name: "Beslagsets Metalen Frame" },
      { qty: 1, name: "Installatiehandleiding Koppeling Afstandsbediening" },
    ],
  },
  "bal-1nek": {
    label: "Balance Elek. – Eén Nekmotor",
    box: "Kleine Doos", color: "#dc2626",
    items: [
      { qty: 1, name: "Nekmotor" },
      { qty: 2, name: "Nekmotor Beugels (incl. motorpin)" },
      { qty: 1, name: "Beslagset Nekmotor" },
      { qty: 1, name: "Set AAA Batterijen (2 stuks)" },
    ],
  },
  "bal-2nek": {
    label: "Balance Elek. – Twee Nekmotors",
    box: "Kleine Doos", color: "#dc2626",
    items: [
      { qty: 2, name: "Nekmotors" },
      { qty: 4, name: "Nekmotor Beugels (incl. motorpin)" },
      { qty: 2, name: "Beslagsets Nekmotor" },
      { qty: 2, name: "Sets AAA Batterijen (2 x 2 stuks)" },
    ],
  },
};
// ================================================================
// RESOLVER: answers → list of beslagset keys
// Dit is de kern: het bepaalt ALLE dozen voor één bestelling
// ================================================================
function resolveOrder(product, a) {
  const keys = [];
  if (product === "altaia") {
    if (a.bodem === "2elek") keys.push("altaia-2elek");
    else if (a.bodem === "1+1") keys.push("altaia-1vast-1elek");
    else if (a.bodem === "2vast") keys.push("altaia-2vast");
  }
  if (product === "less") {
    const k = a.kleur; // "wit" | "zwart"
    if (a.hoofdbord === "ja") keys.push(`less-frame-hb-${k}`);
    else keys.push(`less-frame-${k}`);
    if (a.nachttafels === "ja") keys.push(`less-nachttafels-${k}`);
  }
  if (product === "balance") {
    // 1) Elektrische bodems (bepaalt ook of hoofdbord-koppelstukken nodig zijn)
    if (a.bodems !== "geen") {
      const hasHb = a.inspHoofdbord === "ja"; // Inspirations HB → koppelstukken nodig
      const b = a.bodems === "1" ? "1bodem" : "2bodem";
      const hb = hasHb ? "-hb" : "";
      keys.push(`bal-${b}${hb}`);
    }
    // 2) Nekmotors
    if (a.nekmotors === "1") keys.push("bal-1nek");
    else if (a.nekmotors === "2") keys.push("bal-2nek");
    // 3) Inspirations Hoofdbord (met alle opties)
    if (a.inspHoofdbord === "ja") {
      const v = a.inspVerlichting === "ja";
      const n = a.inspNachttafels === "ja";
      if (v && n) keys.push("insp-hb-verl-nt");
      else if (v) keys.push("insp-hb-verl");
      else if (n) keys.push("insp-hb-nt");
      else keys.push("insp-hb");
    }
    // 4) Nachttafels — alleen apart als NIET al via Inspirations
    if (a.nachttafels === "ja" && !(a.inspHoofdbord === "ja" && a.inspNachttafels === "ja")) {
      keys.push("bal-nachttafels");
    }
  }
  // Standalone Inspirations (niet via Balance)
  if (product === "inspirations") {
    const v = a.verlichting === "ja";
    const n = a.nachttafels === "ja";
    if (v && n) keys.push("insp-hb-verl-nt");
    else if (v) keys.push("insp-hb-verl");
    else if (n) keys.push("insp-hb-nt");
    else keys.push("insp-hb");
  }
  return keys;
}
// ================================================================
// UI COMPONENTS
// ================================================================
const S = {
  wrap: { maxWidth: 640, margin: "0 auto", padding: 20, fontFamily: "system-ui, -apple-system, sans-serif" },
  card: (sel, col) => ({
    display: "flex", alignItems: "center", gap: 14, padding: "18px 22px",
    borderRadius: 14, border: sel ? `3px solid ${col}` : "2px solid #e5e7eb",
    background: sel ? `${col}12` : "#fff", cursor: "pointer", width: "100%",
    textAlign: "left", fontSize: 17, fontWeight: 600, transition: "all 0.12s",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  }),
  btn: (col, dis) => ({
    padding: "14px 32px", borderRadius: 12, border: "none",
    background: dis ? "#d1d5db" : col, color: "#fff", fontSize: 18,
    fontWeight: 700, cursor: dis ? "not-allowed" : "pointer",
    width: "100%", maxWidth: 360, margin: "0 auto", display: "block",
  }),
  badge: (bg, fg) => ({
    display: "inline-block", background: bg, color: fg,
    padding: "3px 12px", borderRadius: 7, fontSize: 13, fontWeight: 700,
  }),
  back: { background: "none", border: "none", fontSize: 15, color: "#6b7280", cursor: "pointer", padding: "6px 0", marginBottom: 6 },
  h1: { margin: 0, fontSize: 26, fontWeight: 800, color: "#111827" },
  h2: { margin: 0, fontSize: 20, fontWeight: 800, color: "#111827" },
  sub: { margin: "4px 0 0", fontSize: 15, color: "#6b7280" },
};
function OptionButton({ label, desc, selected, color, onClick, icon }) {
  return (
    <button onClick={onClick} style={S.card(selected, color)}>
      {icon && <span style={{ fontSize: 26 }}>{icon}</span>}
      <div style={{ flex: 1 }}>
        <div style={{ color: "#111827" }}>{label}</div>
        {desc && <div style={{ fontSize: 13, fontWeight: 400, color: "#6b7280", marginTop: 2 }}>{desc}</div>}
      </div>
      {selected && <span style={{ color, fontSize: 22 }}>✓</span>}
    </button>
  );
}
function ProgressBar({ steps, current }) {
  return (
    <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
      {steps.map((s, i) => (
        <div key={i} style={{ flex: 1 }}>
          <div style={{
            height: 5, borderRadius: 3, marginBottom: 3,
            background: i < current ? "#059669" : i === current ? "#2563eb" : "#e5e7eb",
          }} />
          <div style={{ fontSize: 10, color: i <= current ? "#374151" : "#d1d5db", fontWeight: i === current ? 700 : 400 }}>
            {s}
          </div>
        </div>
      ))}
    </div>
  );
}
// ================================================================
// MAIN APP
// ================================================================
export default function App() {
  const [page, setPage] = useState("home"); // home | config | pick | warehouse
  const [product, setProduct] = useState(null);
  const [a, setA] = useState({});
  const [configStep, setConfigStep] = useState(0);
  const [checks, setChecks] = useState({});
  const [lightColor, setLightColor] = useState(null);
  const [activeBox, setActiveBox] = useState(0);
  const set = (key, val) => setA(prev => ({ ...prev, [key]: val }));
  const reset = () => { setPage("home"); setProduct(null); setA({}); setConfigStep(0); setChecks({}); setLightColor(null); setActiveBox(0); };
  // Resolved beslagset keys for current config
  const boxes = useMemo(() => {
    if (page !== "pick") return [];
    return resolveOrder(product, a).map(k => DB[k]).filter(Boolean);
  }, [page, product, a]);
  // ──────────────────────────────────────────────────────────────
  // HOME SCREEN
  // ──────────────────────────────────────────────────────────────
  if (page === "home") {
    return (
      <div style={S.wrap}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 44, marginBottom: 4 }}>📦</div>
          <h1 style={{ ...S.h1, fontSize: 30 }}>Beslagset Picker</h1>
          <p style={S.sub}>Kies het product — de app bepaalt alle dozen</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { id: "altaia", icon: "🛏️", label: "Bedframe Altaia", color: "#2563eb", desc: "Frame met vaste of elektrische bodems" },
            { id: "less", icon: "🪟", label: "Bedframe Less", color: "#7c3aed", desc: "Frame, hoofdbord & nachttafels — wit of zwart" },
            { id: "balance", icon: "⚙️", label: "Boxspring Balance", color: "#dc2626", desc: "Bodems, nekmotors, hoofdbord & nachttafels" },
            { id: "inspirations", icon: "💡", label: "Hoofdbord Inspirations", color: "#059669", desc: "Standalone hoofdbord 3/4-delig" },
          ].map(pl => (
            <OptionButton key={pl.id} icon={pl.icon} label={pl.label} desc={pl.desc}
              color={pl.color} onClick={() => { setProduct(pl.id); setA({}); setConfigStep(0); setPage("config"); }} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button onClick={() => setPage("warehouse")} style={{ ...S.back, fontSize: 14, border: "1px solid #e5e7eb", borderRadius: 8, padding: "8px 18px" }}>
            🏭 Magazijn-indeling
          </button>
        </div>
      </div>
    );
  }
  // ──────────────────────────────────────────────────────────────
  // WAREHOUSE GUIDE
  // ──────────────────────────────────────────────────────────────
  if (page === "warehouse") {
    return (
      <div style={S.wrap}>
        <button onClick={() => setPage("home")} style={S.back}>← Terug</button>
        <h1 style={{ ...S.h1, marginBottom: 20 }}>🏭 Magazijn-indeling</h1>
        <p style={{ fontSize: 15, color: "#6b7280", marginBottom: 20 }}>
          Organiseer het magazijn in zones die het pickpad volgen. De picker loopt van Zone 1 → 6.
        </p>
        {[
          { z: "1", title: "Dozen (begin)", color: "#b45309", desc: "De picker pakt eerst de juiste doos.",
            items: ["Kleine Dozen — blauw label", "Grote Dozen — geel label"] },
          { z: "2", title: "Voorverpakte beslagsets (zakjes)", color: "#7c3aed",
            desc: "Per type in aparte bak. Label = artikelnaam.",
            items: [
              "Beslagset Sledepoten", "Beslagset Ophangbeugels Frame",
              "Beslagset Koppelstukken Hoofdbord", "Beslagset Hoekmontage Poten",
              "Beslagset Ophangbeugels Bodem (2 Vast)", "Beslagset Ophangbeugels Bodem (1V+1E)",
              "Beslagset Ophangbeugels Bedkader", "Beslagset Metalen Frame",
              "Beslagset Nekmotor", "Beslagset Nachttafel Ophanging",
              "Beslagset Houten Kader 3/4-delig", "Beslagset Koppelingslatten 3/4-delig",
              "Beslagset Muurbevestiging",
            ] },
          { z: "3", title: "Losse onderdelen", color: "#2563eb",
            desc: "Per type in telbakken met duidelijke aantallen op het label.",
            items: [
              "Ophangbeugels Bevestiging", "Ophangbeugels Ophanging",
              "Hoekmontages Poten", "Poten Conisch 60-25x20 Zwart",
              "Steunpoten Inlegbox 17.5-21.5 cm", "Steunpoot Middenlat 22-26 cm",
              "Ophoging Middenlat", "Koppelstukken Hoofdbord (Balance)",
              "Voedingsadapters", "Afstandsbedieninghouders",
              "Nekmotors", "Nekmotor Beugels (incl. motorpin)",
              "AAA Batterijen sets",
            ] },
          { z: "4", title: "Kleurgebonden items (Less + Inspirations)", color: "#dc2626",
            desc: "WIT en ZWART fysiek gescheiden — gebruik kleurstickers op bakken.",
            items: [
              "Ophangbeugels Frame Wit ↔ Zwart (colli's)",
              "Koppelstukken Hoofdbord Wit ↔ Zwart (colli's)",
              "Nachttafel Ophangingen Wit ↔ Zwart",
              "Logo Wit ↔ Zwart",
            ] },
          { z: "5", title: "Verlichting (Inspirations)", color: "#059669",
            desc: "4 kleuren apart! Connector en snoeren samen in 1 zone.",
            items: [
              "Verlichtingen ZWART", "Verlichtingen WIT",
              "Verlichtingen STAAL", "Verlichtingen GOUD",
              "Verlichting Connector", "Verlichting Netsnoer met Stekker",
              "Verlichting Aansluitsnoer 1 m", "Verlichting Aansluitsnoer 3 m",
            ] },
          { z: "6", title: "Handleidingen", color: "#9333ea",
            desc: "Per type gesorteerd in brievenbusbakken.",
            items: [
              "Installatiehandleiding Frame (Altaia)",
              "Installatiehandleiding Frame (Less)",
              "Installatiehandleiding Hoofdbord (Less)",
              "Installatiehandleiding Hoofdbord (Inspirations)",
              "Installatiehandleiding Koppeling Afstandsbediening",
              "Installatiehandleiding Nachttafel Ophanging",
            ] },
        ].map(zone => (
          <div key={zone.z} style={{ marginBottom: 20, background: "#fafafa", borderRadius: 14, padding: 16, border: `2px solid ${zone.color}25` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <span style={{ ...S.badge(zone.color, "#fff"), fontSize: 15, padding: "4px 12px" }}>Zone {zone.z}</span>
              <span style={{ fontWeight: 700, fontSize: 16 }}>{zone.title}</span>
            </div>
            <p style={{ margin: "0 0 8px", fontSize: 13, color: "#6b7280" }}>{zone.desc}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {zone.items.map((it, i) => (
                <span key={i} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 6, padding: "3px 10px", fontSize: 12 }}>{it}</span>
              ))}
            </div>
          </div>
        ))}
        <div style={{ background: "#eff6ff", borderRadius: 12, padding: 16, marginTop: 12 }}>
          <h4 style={{ margin: "0 0 6px", color: "#1d4ed8", fontSize: 15 }}>Tips voor foutloos picken</h4>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.8, color: "#374151" }}>
            <li>Pickpad = <strong>Zone 1 → 6</strong>, dan inpak-station</li>
            <li><strong>Kleurcodering</strong> op bakken = zelfde kleuren als in de app</li>
            <li>Eén <strong>QR-code per bak</strong> → linkt naar Exact Online artikelcode</li>
            <li><strong>Minimumvoorraad</strong> aangeven op elke bak (rode lijn)</li>
            <li>WIT en ZWART items altijd <strong>fysiek gescheiden</strong></li>
            <li>Verlichtingen per kleur <strong>apart geëtiketteerd</strong></li>
          </ul>
        </div>
      </div>
    );
  }
  // ──────────────────────────────────────────────────────────────
  // CONFIGURATION WIZARD
  // ──────────────────────────────────────────────────────────────
  if (page === "config") {
    const goHome = () => { setPage("home"); setProduct(null); setA({}); };
    const goBack = () => { if (configStep > 0) setConfigStep(configStep - 1); else goHome(); };
    const goPick = () => { setChecks({}); setLightColor(null); setActiveBox(0); setPage("pick"); };
    // Each product has its own wizard steps
    // Return { title, subtitle, options[], key, stepNames[] }
    const getStepConfig = () => {
      if (product === "altaia") {
        return {
          stepNames: ["Bodemtype"],
          steps: [{
            title: "Bodemtype", sub: "Welke bodemconfiguratie?", key: "bodem",
            opts: [
              { id: "2vast", label: "2 Vaste Bodems", desc: "Twee vaste lattenbodems", icon: "═" },
              { id: "2elek", label: "2 Elektrische Inlegboxen", desc: "Twee elektrisch verstelbare boxen", icon: "⚡" },
              { id: "1+1", label: "1 Vaste + 1 Elektrische", desc: "Combinatie van vast en elektrisch", icon: "½" },
            ],
          }],
        };
      }
      if (product === "less") {
        return {
          stepNames: ["Hoofdbord", "Nachttafels", "Kleur"],
          steps: [
            {
              title: "Hoofdbord", sub: "Wordt er een Less hoofdbord meegeleverd?", key: "hoofdbord",
              opts: [
                { id: "ja", label: "Ja, met hoofdbord", icon: "🪑" },
                { id: "nee", label: "Nee, alleen frame", icon: "🖼️" },
              ],
            },
            {
              title: "Nachttafels", sub: "Worden er nachttafels meegeleverd?", key: "nachttafels",
              opts: [
                { id: "ja", label: "Ja, met nachttafels", desc: "Extra doos", icon: "🗄️" },
                { id: "nee", label: "Nee, zonder nachttafels", icon: "✕" },
              ],
            },
            {
              title: "Kleur", sub: "Alle Less-onderdelen in welke kleur?", key: "kleur",
              opts: [
                { id: "wit", label: "Wit", icon: "⬜" },
                { id: "zwart", label: "Zwart", icon: "⬛" },
              ],
            },
          ],
        };
      }
      if (product === "inspirations") {
        return {
          stepNames: ["Delig", "Verlichting", "Nachttafels"],
          steps: [
            {
              title: "Hoofdbord type", sub: "Hoeveel delen heeft het hoofdbord?", key: "delig",
              opts: [
                { id: "3", label: "3-delig", icon: "③" },
                { id: "4", label: "4-delig", icon: "④" },
              ],
            },
            {
              title: "Verlichting", sub: "Met ingebouwde verlichting?", key: "verlichting",
              opts: [
                { id: "ja", label: "Ja, met verlichting", desc: "Kleurkeuze volgt", icon: "💡" },
                { id: "nee", label: "Nee, zonder verlichting", icon: "✕" },
              ],
            },
            {
              title: "Nachttafels", sub: "Met hangende nachttafels?", key: "nachttafels",
              opts: [
                { id: "ja", label: "Ja, met nachttafels", desc: "Zit in dezelfde doos als hoofdbord", icon: "🗄️" },
                { id: "nee", label: "Nee, zonder nachttafels", icon: "✕" },
              ],
            },
          ],
        };
      }
      if (product === "balance") {
        const steps = [
          {
            title: "Elektrische bodems", sub: "Hoeveel elektrische bodems?", key: "bodems",
            opts: [
              { id: "geen", label: "Geen elektrische bodems", icon: "✕" },
              { id: "1", label: "1 elektrische bodem", icon: "①" },
              { id: "2", label: "2 elektrische bodems", icon: "②" },
            ],
          },
          {
            title: "Nekmotors", sub: "Hoeveel nekmotors?", key: "nekmotors",
            opts: [
              { id: "geen", label: "Geen nekmotors", icon: "✕" },
              { id: "1", label: "1 nekmotor", icon: "①" },
              { id: "2", label: "2 nekmotors", icon: "②" },
            ],
          },
          {
            title: "Inspirations Hoofdbord", sub: "Wordt er een Inspirations hoofdbord meegeleverd? (Dit bepaalt ook of er koppelstukken in de bodem-set komen!)", key: "inspHoofdbord",
            highlight: true,
            opts: [
              { id: "ja", label: "Ja, met Inspirations hoofdbord", desc: "→ koppelstukken worden automatisch toegevoegd aan bodem-set", icon: "💡" },
              { id: "nee", label: "Nee, zonder hoofdbord", icon: "✕" },
            ],
          },
        ];
        // Conditionally add Inspirations sub-questions
        if (a.inspHoofdbord === "ja") {
          steps.push({
            title: "Hoofdbord type", sub: "3-delig of 4-delig?", key: "inspDelig",
            opts: [
              { id: "3", label: "3-delig", icon: "③" },
              { id: "4", label: "4-delig", icon: "④" },
            ],
          });
          steps.push({
            title: "Hoofdbord verlichting", sub: "Met ingebouwde verlichting?", key: "inspVerlichting",
            opts: [
              { id: "ja", label: "Ja, met verlichting", icon: "💡" },
              { id: "nee", label: "Nee", icon: "✕" },
            ],
          });
          steps.push({
            title: "Nachttafels bij hoofdbord", sub: "Nachttafels via Inspirations? (zit dan in dezelfde doos als het hoofdbord)", key: "inspNachttafels",
            opts: [
              { id: "ja", label: "Ja, nachttafels bij hoofdbord", desc: "Zit in Inspirations-doos", icon: "🗄️" },
              { id: "nee", label: "Nee", icon: "✕" },
            ],
          });
        }
        // Standalone nachttafels — always ask if not already handled by Inspirations
        steps.push({
          title: "Nachttafels (apart)", sub: a.inspHoofdbord === "ja" && a.inspNachttafels === "ja"
            ? "Al meegeleverd via Inspirations-doos — extra aparte set nodig?"
            : "Aparte nachttafels-set meeleveren?",
          key: "nachttafels",
          opts: [
            { id: "ja", label: "Ja, aparte nachttafels-set", desc: "Aparte grote doos", icon: "🗄️" },
            { id: "nee", label: "Nee", icon: "✕" },
          ],
        });
        return { stepNames: steps.map(s => s.title), steps };
      }
      return { stepNames: [], steps: [] };
    };
    const config = getStepConfig();
    const currentStepDef = config.steps[configStep];
    const isLast = configStep >= config.steps.length - 1;
    if (!currentStepDef) {
      // All steps done, go to pick
      goPick();
      return null;
    }
    const hasAnswer = a[currentStepDef.key] !== undefined;
    return (
      <div style={S.wrap}>
        <button onClick={goBack} style={S.back}>← {configStep === 0 ? "Productlijnen" : "Vorige stap"}</button>
        <ProgressBar steps={config.stepNames} current={configStep} />
        <div style={{ marginBottom: 22 }}>
          <h2 style={S.h1}>{currentStepDef.title}</h2>
          <p style={{ ...S.sub, ...(currentStepDef.highlight ? { color: "#dc2626", fontWeight: 600 } : {}) }}>
            {currentStepDef.sub}
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
          {currentStepDef.opts.map(opt => (
            <OptionButton key={opt.id} label={opt.label} desc={opt.desc} icon={opt.icon}
              selected={a[currentStepDef.key] === opt.id}
              color={({ altaia: "#2563eb", less: "#7c3aed", inspirations: "#059669", balance: "#dc2626" })[product]}
              onClick={() => set(currentStepDef.key, opt.id)} />
          ))}
        </div>
        {hasAnswer && (
          <button
            onClick={() => {
              if (isLast) goPick();
              else setConfigStep(configStep + 1);
            }}
            style={S.btn(({ altaia: "#2563eb", less: "#7c3aed", inspirations: "#059669", balance: "#dc2626" })[product])}
          >
            {isLast ? `📦 Toon ${resolveOrder(product, a).length} beslagset(s)` : "Volgende →"}
          </button>
        )}
      </div>
    );
  }
  // ──────────────────────────────────────────────────────────────
  // PICK SCREEN — multiple boxes
  // ──────────────────────────────────────────────────────────────
  if (page === "pick" && boxes.length > 0) {
    const box = boxes[activeBox];
    if (!box) { setActiveBox(0); return null; }
    const boxKey = `${activeBox}`;
    const boxChecks = checks[boxKey] || {};
    const totalItems = box.items.length;
    const checkedCount = Object.values(boxChecks).filter(Boolean).length;
    const boxComplete = totalItems > 0 && totalItems === checkedCount;
    const allBoxesDone = boxes.every((b, bi) => {
      const bc = checks[`${bi}`] || {};
      return b.items.every((_, ii) => bc[ii]);
    });
    const needsColor = box.needsLightColor;
    const toggleItem = (idx) => {
      setChecks(prev => ({
        ...prev,
        [boxKey]: { ...prev[boxKey], [idx]: !(prev[boxKey] || {})[idx] }
      }));
    };
    // Delig info for display
    const delig = a.delig || a.inspDelig;
    return (
      <div style={S.wrap}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <button onClick={reset} style={S.back}>← Nieuwe bestelling</button>
          {allBoxesDone && (
            <span style={S.badge("#059669", "#fff")}>✓ ALLES COMPLEET</span>
          )}
        </div>
        {/* Order summary bar */}
        <div style={{
          background: "#f8fafc", borderRadius: 12, padding: "10px 16px", marginBottom: 16,
          border: "1px solid #e2e8f0", fontSize: 14,
        }}>
          <div style={{ fontWeight: 700, marginBottom: 6, color: "#475569" }}>
            Bestelling: {boxes.length} {boxes.length === 1 ? "doos" : "dozen"}
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {boxes.map((b, i) => {
              const bc = checks[`${i}`] || {};
              const done = b.items.every((_, ii) => bc[ii]);
              return (
                <button key={i} onClick={() => setActiveBox(i)} style={{
                  padding: "5px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600,
                  border: i === activeBox ? `2px solid ${b.color}` : "1px solid #e5e7eb",
                  background: done ? "#d1fae5" : i === activeBox ? `${b.color}10` : "#fff",
                  color: done ? "#059669" : i === activeBox ? b.color : "#6b7280",
                  cursor: "pointer",
                }}>
                  {done ? "✓ " : ""}{i + 1}. {b.box === "Grote Doos" ? "GROOT" : "KLEIN"}
                </button>
              );
            })}
          </div>
        </div>
        {/* Active box header */}
        <div style={{
          background: `${box.color}08`, borderRadius: 14, padding: 16, marginBottom: 14,
          border: `2px solid ${box.color}30`,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: box.color, marginBottom: 4 }}>
                DOOS {activeBox + 1} / {boxes.length}
              </div>
              <h2 style={{ ...S.h2, fontSize: 18 }}>{box.label}</h2>
              {delig && box.label.includes("3/4") && (
                <span style={{
                  ...S.badge("#fbbf24", "#92400e"),
                  marginTop: 6, display: "inline-block", fontSize: 14,
                }}>
                  ⚠️ Dit is een {delig}-DELIG hoofdbord
                </span>
              )}
            </div>
            <span style={{
              ...S.badge(
                box.box === "Grote Doos" ? "#fbbf24" : "#93c5fd",
                box.box === "Grote Doos" ? "#92400e" : "#1e40af"
              ),
              fontSize: 14, padding: "5px 14px",
            }}>
              📦 {box.box}
            </span>
          </div>
          <div style={{
            marginTop: 10, height: 6, background: "#e5e7eb", borderRadius: 3, overflow: "hidden",
          }}>
            <div style={{
              height: "100%", borderRadius: 3, transition: "width 0.3s",
              width: `${(checkedCount / totalItems) * 100}%`,
              background: boxComplete ? "#059669" : box.color,
            }} />
          </div>
          <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>
            {checkedCount} / {totalItems} items
          </div>
        </div>
        {/* Light color selector */}
        {needsColor && !lightColor && (
          <div style={{
            background: "#fef3c7", borderRadius: 12, padding: 14, marginBottom: 12,
            border: "2px solid #f59e0b",
          }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>⚠️ Kleur verlichting:</div>
            <div style={{ display: "flex", gap: 8 }}>
              {["Zwart", "Wit", "Staal", "Goud"].map(c => (
                <button key={c} onClick={() => setLightColor(c)} style={{
                  padding: "8px 16px", borderRadius: 8, border: "2px solid #d97706",
                  background: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer", flex: 1,
                }}>{c}</button>
              ))}
            </div>
          </div>
        )}
        {needsColor && lightColor && (
          <div style={{
            background: "#d1fae5", borderRadius: 10, padding: "8px 14px", marginBottom: 12,
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <span style={{ fontWeight: 700, fontSize: 14 }}>Verlichting: {lightColor}</span>
            <button onClick={() => setLightColor(null)} style={{
              background: "none", border: "none", color: "#059669", cursor: "pointer", fontWeight: 600, fontSize: 13,
            }}>Wijzig</button>
          </div>
        )}
        {/* Item checklist */}
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {box.items.map((item, i) => {
            const done = boxChecks[i];
            const displayName = item.isColorItem && lightColor ? `${item.name} ${lightColor}` : item.name;
            return (
              <button key={i} onClick={() => toggleItem(i)} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "12px 16px",
                borderRadius: 10, border: done ? "2px solid #059669" : "2px solid #f3f4f6",
                background: done ? "#f0fdf4" : "#fff", cursor: "pointer", textAlign: "left",
                width: "100%", transition: "all 0.1s",
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                  background: done ? "#059669" : "#f3f4f6",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, color: "#fff", fontWeight: 800,
                }}>
                  {done ? "✓" : ""}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: 16, fontWeight: 600,
                    color: done ? "#059669" : "#111827",
                    textDecoration: done ? "line-through" : "none",
                  }}>
                    <span style={{
                      display: "inline-block", background: box.color, color: "#fff",
                      borderRadius: 5, padding: "1px 7px", fontSize: 13, fontWeight: 800,
                      marginRight: 8, minWidth: 24, textAlign: "center",
                    }}>{item.qty}x</span>
                    {displayName}
                  </div>
                  {item.note && (
                    <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 1, marginLeft: 40 }}>
                      ℹ️ {item.note}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
        {/* Box complete message */}
        {boxComplete && (
          <div style={{
            marginTop: 16, background: "#059669", borderRadius: 14, padding: 18,
            textAlign: "center", color: "#fff",
          }}>
            <div style={{ fontSize: 36, marginBottom: 4 }}>✅</div>
            <div style={{ fontSize: 18, fontWeight: 800 }}>Doos {activeBox + 1} compleet!</div>
            <div style={{ fontSize: 14, opacity: 0.9, marginBottom: 10 }}>
              {box.label} — {box.box}
            </div>
            {activeBox < boxes.length - 1 ? (
              <button onClick={() => setActiveBox(activeBox + 1)} style={{
                ...S.btn("#047857"), maxWidth: 300, marginTop: 4,
              }}>
                Volgende doos →
              </button>
            ) : allBoxesDone ? (
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, marginTop: 8 }}>
                  🎉 Alle {boxes.length} dozen compleet!
                </div>
                <button onClick={reset} style={{ ...S.btn("#047857"), maxWidth: 300, marginTop: 10 }}>
                  Nieuwe bestelling →
                </button>
              </div>
            ) : (
              <div style={{ fontSize: 14, opacity: 0.8 }}>
                Nog niet alle dozen afgevinkt — selecteer hierboven
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
  return null;
}
