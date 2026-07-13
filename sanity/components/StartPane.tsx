import { useEffect, useState } from "react";
import { useClient } from "sanity";

const API_VERSION = "2025-01-01";

interface Counts {
  services: number;
  courses: number;
  portfolio: number;
  testimonials: number;
}

const QUICK_ACTIONS: { label: string; href: string; description: string }[] = [
  {
    label: "Editează pagina principală",
    href: "/studio/structure/homepage",
    description: "Titluri, imagini, video și vizibilitatea secțiunilor de pe homepage.",
  },
  {
    label: "Schimbă Hero",
    href: "/studio/structure/homepage",
    description: "Fotografia sau videoclipul din prima scenă a site-ului (tab „Hero”).",
  },
  {
    label: "Adaugă lucrare în portofoliu",
    href: "/studio/structure/portfolio;portfolioItem",
    description: "O fotografie sau un video nou, cu categoria potrivită.",
  },
  {
    label: "Editează servicii",
    href: "/studio/structure/service",
    description: "Machiaj de ocazie, machiaj de mireasă — prețuri, descrieri, fotografii.",
  },
  {
    label: "Editează cursuri",
    href: "/studio/structure/course",
    description: "Cursurile Academy — preț, locuri disponibile, statut.",
  },
  {
    label: "Modifică datele de contact",
    href: "/studio/structure/studio-locatie",
    description: "Telefon, WhatsApp, adresă, program, rețele sociale.",
  },
];

/**
 * Landing pane for the Studio, first item in the menu. Deliberately built
 * with plain <a> links (full navigation, not Studio's internal SPA router) —
 * simpler and more robust than depending on undocumented router internals,
 * at the small cost of a full page reload per click. Counts are fetched
 * live from the dataset via the Studio's own authenticated client — no
 * invented numbers.
 */
export function StartPane() {
  const client = useClient({ apiVersion: API_VERSION });
  const [counts, setCounts] = useState<Counts | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    client
      .fetch<Counts>(
        `{
          "services": count(*[_type == "service" && active != false]),
          "courses": count(*[_type == "course" && active != false]),
          "portfolio": count(*[_type == "portfolioItem" && active != false]),
          "testimonials": count(*[_type == "testimonial"])
        }`,
      )
      .then((result) => {
        if (!cancelled) setCounts(result);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [client]);

  return (
    <div style={{ padding: "2rem", maxWidth: 960, fontFamily: "inherit" }}>
      <p style={{ fontSize: 13, letterSpacing: 1, textTransform: "uppercase", color: "#8f8073", marginBottom: 4 }}>
        Alexandra Make Up
      </p>
      <h1 style={{ fontSize: 28, fontWeight: 600, margin: "0 0 8px" }}>Panou de administrare</h1>
      <p style={{ color: "#666", maxWidth: 560, marginBottom: 28 }}>
        Bine ai venit! Alege mai jos ce vrei să modifici. Orice schimbare rămâne doar o ciornă
        până apeși <strong>Publish</strong> — nu poți „strica” site-ul umblând prin panou.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 12,
          marginBottom: 36,
        }}
      >
        {QUICK_ACTIONS.map((action) => (
          <a
            key={action.label}
            href={action.href}
            style={{
              display: "block",
              padding: "16px 18px",
              border: "1px solid #e2ddd6",
              borderRadius: 4,
              textDecoration: "none",
              color: "#211c19",
              background: "#fcfaf7",
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{action.label}</div>
            <div style={{ fontSize: 13, color: "#7a675c", lineHeight: 1.4 }}>
              {action.description}
            </div>
          </a>
        ))}
      </div>

      <a
        href="/studio/presentation"
        style={{
          display: "inline-block",
          padding: "10px 20px",
          background: "#211c19",
          color: "#fcfaf7",
          borderRadius: 4,
          textDecoration: "none",
          fontSize: 14,
          marginBottom: 36,
        }}
      >
        Previzualizează site-ul →
      </a>

      <h2 style={{ fontSize: 15, textTransform: "uppercase", letterSpacing: 1, color: "#8f8073", marginBottom: 12 }}>
        Conținut activ acum
      </h2>
      {error ? (
        <p style={{ color: "#a35b3f", fontSize: 14 }}>
          Nu am putut încărca numerele acum (verifică proiectul Sanity conectat).
        </p>
      ) : !counts ? (
        <p style={{ color: "#999", fontSize: 14 }}>Se încarcă…</p>
      ) : (
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          <Stat label="Servicii active" value={counts.services} />
          <Stat label="Cursuri active" value={counts.courses} />
          <Stat label="Lucrări în portofoliu" value={counts.portfolio} />
          <Stat label="Testimoniale" value={counts.testimonials} />
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div style={{ fontSize: 32, fontWeight: 600, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 13, color: "#7a675c", marginTop: 4 }}>{label}</div>
    </div>
  );
}
