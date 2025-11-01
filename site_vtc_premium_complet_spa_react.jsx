import { useMemo, useState } from "react";

// --- helpers
const nl = (s) => s; // tiny i18n placeholder if you add locales later

const VEHICLES = [
  {
    id: "berline",
    name: "Berline Luxe",
    capacity: "1–3 passagers, 2–3 bagages",
    features: ["Sellerie cuir", "Climatisation bi-zone", "Chargeurs USB-C", "Bouteilles d'eau"],
    basePerKm: 2.4,
    basePerHour: 80,
  },
  {
    id: "van",
    name: "Van Premium (Classe V)",
    capacity: "1–7 passagers, 7 bagages",
    features: ["Sièges capitonnés", "Wi‑Fi à bord", "Espace XXL", "Siège bébé sur demande"],
    basePerKm: 3.1,
    basePerHour: 110,
  },
  {
    id: "business",
    name: "Berline Business+",
    capacity: "1–3 passagers, 2–3 bagages",
    features: ["Confort majoré", "Silence renforcé", "Pack confidentialité"],
    basePerKm: 2.9,
    basePerHour: 95,
  },
];

const AIRPORTS = [
  { id: "cdg", name: "VTC Aéroport Roissy CDG" },
  { id: "ory", name: "VTC Aéroport Paris-Orly" },
  { id: "nce", name: "VTC Aéroport Nice Côte d'Azur" },
  { id: "gva", name: "VTC Aéroport Genève" },
];

const DESTINATIONS = [
  { id: "stt", name: "Transfert privé Saint‑Tropez" },
  { id: "mco", name: "Chauffeur privé Monaco" },
  { id: "cannes", name: "Chauffeur privé Cannes" },
  { id: "gvaCity", name: "Location de voiture avec chauffeur Genève" },
];

function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-16 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-neutral-600 max-w-3xl">{subtitle}</p>
        )}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

function Nav() {
  const items = [
    ["Accueil", "#accueil"],
    ["Services", "#services"],
    ["Véhicules", "#vehicules"],
    ["Tarifs", "#tarifs"],
    ["À propos", "#apropos"],
    ["FAQ", "#faq"],
    ["Blog", "#blog"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center gap-6">
        <a href="#accueil" className="font-semibold text-xl">VTC <span className="tracking-tight">Premium</span></a>
        <nav className="hidden md:flex gap-4 text-sm text-neutral-700">
          {items.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-black transition">{label}</a>
          ))}
        </nav>
        <a href="#reservation" className="ml-auto inline-flex items-center justify-center rounded-2xl px-5 py-2 text-sm font-medium bg-black text-white shadow hover:shadow-lg transition">Réserver</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-100 via-white to-neutral-100" />
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">Chauffeur privé & VTC premium — luxe, ponctualité, discrétion.</h1>
          <p className="mt-4 text-neutral-600 max-w-xl">Transferts aéroport, mises à disposition à l'heure, inter‑villes & événements. Service sur‑mesure, véhicules haut de gamme, accueil personnalisé.</p>
          <div className="mt-6 flex gap-3">
            <a href="#reservation" className="rounded-2xl bg-black text-white px-6 py-3 text-sm font-medium shadow hover:shadow-lg">Réserver maintenant</a>
            <a href="#tarifs" className="rounded-2xl border border-neutral-300 px-6 py-3 text-sm font-medium hover:border-neutral-900">Voir les tarifs</a>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-6">
            <Stat kpi="<10 min" label="Temps de réponse" />
            <Stat kpi="4.9/5" label="Avis clients" />
            <Stat kpi="24/7" label="Disponibilité" />
          </div>
        </div>
        <div className="relative h-72 md:h-[420px] rounded-3xl shadow-2xl">
          <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-200 via-neutral-100 to-white" />
          <div className="absolute inset-4 rounded-3xl bg-[conic-gradient(from_90deg_at_50%_50%,#0a0a0a, #1a1a1a, #0a0a0a)]" />
          <div className="absolute inset-4 rounded-3xl border border-white/20" />
          <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur rounded-2xl p-4 shadow">
            <p className="text-sm text-neutral-600">Exemples de services populaires :</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {AIRPORTS.concat(DESTINATIONS).slice(0,4).map((x) => (
                <a key={x.id} href="#services" className="text-xs px-3 py-1 rounded-full border border-neutral-300 hover:border-neutral-900">{x.name}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ kpi, label }) {
  return (
    <div className="rounded-2xl border border-neutral-200 p-4">
      <div className="text-2xl font-semibold">{kpi}</div>
      <div className="text-neutral-600 text-sm">{label}</div>
    </div>
  );
}

function Services() {
  const [tab, setTab] = useState("aeroport");
  return (
    <Section id="services" title="Services" subtitle="Transferts aéroport, mises à disposition, inter‑villes et services spécifiques.">
      <div className="flex gap-2 flex-wrap">
        {[
          ["aeroport", "Transferts Aéroport"],
          ["horaire", "Mises à disposition / Location à l'heure"],
          ["intervilles", "Inter‑villes / Longs trajets"],
          ["specifiques", "Services spécifiques"],
        ].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} className={`px-4 py-2 rounded-2xl text-sm border ${tab===id?"bg-black text-white border-black":"border-neutral-300 hover:border-neutral-900"}`}>{label}</button>
        ))}
      </div>

      {tab === "aeroport" && (
        <div className="mt-8 grid md:grid-cols-2 gap-8">
          <div className="rounded-3xl border p-6">
            <h3 className="text-xl font-semibold">Ponctualité, confort, accueil personnalisé</h3>
            <p className="mt-2 text-neutral-600">Nous suivons votre vol en temps réel, incluons un panneau d'accueil et une attente gratuite (conditions précises dans la FAQ). Cible SEO locale optimisée pour chaque aéroport.</p>
            <ul className="mt-4 list-disc ml-5 text-neutral-700 space-y-1">
              {AIRPORTS.map(a => (
                <li key={a.id}><a href="#aeroports" className="underline hover:no-underline">{a.name}</a></li>
              ))}
            </ul>
            <div className="mt-4">
              <a href="#reservation" className="inline-flex rounded-xl bg-black text-white px-4 py-2 text-sm">Réserver un transfert aéroport</a>
            </div>
          </div>
          <div className="rounded-3xl border p-6">
            <h3 className="text-xl font-semibold">Images & véhicules</h3>
            <p className="mt-2 text-neutral-600">Berlines de luxe et vans premium. Sièges enfant sur demande, Wi‑Fi, bouteilles d'eau, lingettes.</p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[1,2,3].map(i => (
                <div key={i} className="h-24 rounded-2xl bg-gradient-to-br from-neutral-200 to-white border" />
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "horaire" && (
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {[
            ["Événements professionnels", "Congrès, salons, roadshows.", "Demande de devis dédiée"],
            ["Mariages & soirées", "Chauffeur dress code, itinéraires coordonnés.", "Fiche brief à joindre"],
            ["Shopping & visites privées", "Itinéraires sur‑mesure avec attente.", "Guide bilingue en option"],
          ].map(([title, desc, extra]) => (
            <div key={title} className="rounded-3xl border p-6 flex flex-col">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-neutral-600">{desc}</p>
              <p className="mt-2 text-xs text-neutral-500">{extra}</p>
              <a href="#reservation" className="mt-4 inline-flex rounded-xl border px-4 py-2 text-sm hover:border-neutral-900">Demander un devis</a>
            </div>
          ))}
        </div>
      )}

      {tab === "intervilles" && (
        <div className="mt-8 grid md:grid-cols-2 gap-8">
          <div className="rounded-3xl border p-6">
            <h3 className="text-xl font-semibold">Destinations prisées</h3>
            <ul className="mt-3 list-disc ml-5 text-neutral-700 space-y-1">
              {DESTINATIONS.map(d => (
                <li key={d.id}><a href="#destinations" className="underline hover:no-underline">{d.name}</a></li>
              ))}
            </ul>
            <p className="mt-2 text-neutral-600">Confort, discrétion, Wi‑Fi, trajets sans rupture, pauses à la demande.</p>
          </div>
          <div className="rounded-3xl border p-6">
            <h3 className="text-xl font-semibold">Expérience de voyage</h3>
            <ul className="mt-3 list-disc ml-5 text-neutral-700 space-y-1">
              <li>Trajets porte‑à‑porte</li>
              <li>Eau, lingettes, chargeurs</li>
              <li>Confidentialité et sécurité</li>
              <li>Facture détaillée immédiate</li>
            </ul>
          </div>
        </div>
      )}

      {tab === "specifiques" && (
        <div className="mt-8 grid md:grid-cols-2 gap-8">
          <div className="rounded-3xl border p-6">
            <h3 className="text-xl font-semibold">Personnalisation du service</h3>
            <ul className="mt-2 list-disc ml-5 text-neutral-700 space-y-1">
              <li>Chauffeur bilingue (FR/EN/ES)</li>
              <li>Connaissances locales et conciergerie</li>
              <li>Sièges enfant / réhausseurs</li>
              <li>Etiquettes bagages & accueil VIP</li>
            </ul>
          </div>
          <div className="rounded-3xl border p-6">
            <h3 className="text-xl font-semibold">Entreprises & MICE</h3>
            <p className="mt-2 text-neutral-600">Gestion de flottes événementielles, coordinations multi‑arrivées, desk hôtes(ses) en option.</p>
          </div>
        </div>
      )}
    </Section>
  );
}

function Vehicles() {
  return (
    <Section id="vehicules" title="Véhicules" subtitle="Choisissez le modèle adapté : berlines de luxe et vans premium.">
      <div className="grid md:grid-cols-3 gap-6">
        {VEHICLES.map(v => (
          <div key={v.id} className="rounded-3xl border p-6 flex flex-col">
            <div className="h-36 rounded-2xl bg-gradient-to-br from-neutral-200 to-white border" />
            <h3 className="mt-4 text-lg font-semibold">{v.name}</h3>
            <p className="text-neutral-600 text-sm">{v.capacity}</p>
            <ul className="mt-3 text-sm text-neutral-700 list-disc ml-5 space-y-1">
              {v.features.map(f => <li key={f}>{f}</li>)}
            </ul>
            <div className="mt-4 text-sm text-neutral-600">À partir de <span className="font-semibold">{v.basePerKm.toFixed(2)} €/km</span> ou <span className="font-semibold">{v.basePerHour} €/h</span></div>
            <a href="#tarifs" className="mt-4 inline-flex rounded-xl border px-4 py-2 text-sm hover:border-neutral-900">Comparer les tarifs</a>
          </div>
        ))}
      </div>
    </Section>
  );
}

function PriceCalculator() {
  const [vehicle, setVehicle] = useState(VEHICLES[0].id);
  const [mode, setMode] = useState("km");
  const [distanceKm, setDistanceKm] = useState(25);
  const [hours, setHours] = useState(2);
  const [night, setNight] = useState(false);
  const [luggage, setLuggage] = useState(false);
  const [waiting, setWaiting] = useState(0);

  const price = useMemo(() => {
    const v = VEHICLES.find(x => x.id === vehicle);
    if (!v) return 0;
    let p = mode === "km" ? v.basePerKm * distanceKm : v.basePerHour * hours;
    // supplements
    if (night) p += 15; // forfait nuit
    if (luggage) p += 8; // bagages volumineux
    p += waiting * 0.6; // €/min d'attente
    return Math.max(0, Math.round(p * 100) / 100);
  }, [vehicle, mode, distanceKm, hours, night, luggage, waiting]);

  return (
    <div className="rounded-3xl border p-6">
      <h3 className="text-lg font-semibold">Calculateur de prix (indicatif)</h3>
      <div className="mt-4 grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <label className="block text-sm">Véhicule
            <select value={vehicle} onChange={e=>setVehicle(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2">
              {VEHICLES.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
            </select>
          </label>
          <div className="flex gap-2 text-sm">
            <button onClick={()=>setMode("km")} className={`px-3 py-1 rounded-xl border ${mode==="km"?"bg-black text-white border-black":"border-neutral-300"}`}>Au kilomètre</button>
            <button onClick={()=>setMode("h")} className={`px-3 py-1 rounded-xl border ${mode==="h"?"bg-black text-white border-black":"border-neutral-300"}`}>À l'heure</button>
          </div>
          {mode === "km" ? (
            <label className="block text-sm">Distance (km)
              <input type="number" min={0} value={distanceKm} onChange={e=>setDistanceKm(Number(e.target.value)||0)} className="mt-1 w-full rounded-xl border px-3 py-2" />
            </label>
          ) : (
            <label className="block text-sm">Durée (heures)
              <input type="number" min={1} value={hours} onChange={e=>setHours(Number(e.target.value)||1)} className="mt-1 w-full rounded-xl border px-3 py-2" />
            </label>
          )}
          <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={night} onChange={e=>setNight(e.target.checked)} /> Supplément nuit</label>
          <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={luggage} onChange={e=>setLuggage(e.target.checked)} /> Bagages volumineux</label>
          <label className="block text-sm">Attente (minutes)
            <input type="number" min={0} value={waiting} onChange={e=>setWaiting(Number(e.target.value)||0)} className="mt-1 w-full rounded-xl border px-3 py-2" />
          </label>
        </div>
        <div className="flex items-center justify-center">
          <div className="rounded-3xl border px-8 py-10 text-center">
            <div className="text-sm text-neutral-600">Estimation</div>
            <div className="text-4xl font-semibold mt-2">{price.toFixed(2)} €</div>
            <div className="text-xs text-neutral-500 mt-2">Tarif indicatif — confirmez votre prix au moment de la réservation.</div>
            <a href="#reservation" className="mt-4 inline-flex rounded-xl bg-black text-white px-5 py-2 text-sm">Réserver</a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tarifs() {
  return (
    <Section id="tarifs" title="Tarification" subtitle="Grille transparente et simulateur en ligne.">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="rounded-3xl border p-6">
          <h3 className="text-lg font-semibold">Grille (à partir de)</h3>
          <table className="mt-4 w-full text-sm">
            <thead>
              <tr className="text-left text-neutral-500">
                <th className="py-2">Véhicule</th>
                <th>€/km</th>
                <th>€/h</th>
              </tr>
            </thead>
            <tbody>
              {VEHICLES.map(v => (
                <tr key={v.id} className="border-t">
                  <td className="py-2">{v.name}</td>
                  <td>{v.basePerKm.toFixed(2)}</td>
                  <td>{v.basePerHour}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="mt-4 text-xs text-neutral-500 list-disc ml-5 space-y-1">
            <li>Suppléments possibles : attente, nuit, bagages volumineux (détails en FAQ).</li>
            <li>Paiements acceptés : CB, AMEX, virement, espèces.</li>
          </ul>
        </div>
        <PriceCalculator />
      </div>
    </Section>
  );
}

function APropos() {
  return (
    <Section id="apropos" title="À propos" subtitle="Excellence de service, confidentialité, exigence premium.">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="rounded-3xl border p-6">
          <h3 className="text-lg font-semibold">Notre histoire & valeurs</h3>
          <p className="mt-2 text-neutral-700">Née au service d'une clientèle affaires et loisirs haut de gamme, notre maison cultive la ponctualité, la courtoisie et la sécurité. Chauffeurs expérimentés, standards 5★, attention portée au détail.</p>
          <ul className="mt-4 list-disc ml-5 text-neutral-700 space-y-1">
            <li>Service client réactif & 24/7</li>
            <li>Véhicules récents, entretenus, assurés pro</li>
            <li>Facturation claire, devis rapides</li>
          </ul>
        </div>
        <div className="rounded-3xl border p-6">
          <h3 className="text-lg font-semibold">Témoignages</h3>
          <div className="mt-3 space-y-3">
            {[
              ["Impeccable de bout en bout.", "Céline, Paris"],
              ["Parfait pour nos roadshows.", "Alexandre, Genève"],
              ["Discrétion et confort absolu.", "Maria, Monaco"],
            ].map(([q, a]) => (
              <blockquote key={q} className="rounded-2xl border p-4">
                <p className="text-neutral-800">“{q}”</p>
                <footer className="text-xs text-neutral-500 mt-2">{a}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function FAQ() {
  const items = [
    ["Comment réserver ?", "Via le bouton Réserver, WhatsApp ou téléphone — confirmation et récapitulatif par email."],
    ["Politique d'annulation", "Annulation gratuite jusqu'à 24h avant (sauf événements). Voir conditions sur le récapitulatif de devis."],
    ["Attente incluse", "Aéroports : 45 min d'attente incluses après atterrissage. Gares : 20 min. Au‑delà : 0,60 €/min."],
    ["Suivi de vol", "Oui, nous suivons votre vol en temps réel et ajustons l'heure de prise en charge."],
    ["Paiements", "CB, AMEX, virement, espèces. Facture PDF instantanée."],
  ];
  return (
    <Section id="faq" title="FAQ" subtitle="Vos questions, nos réponses.">
      <div className="grid md:grid-cols-2 gap-4">
        {items.map(([q,a]) => (
          <details key={q} className="rounded-2xl border p-4">
            <summary className="cursor-pointer font-medium">{q}</summary>
            <p className="mt-2 text-neutral-600 text-sm">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

function Blog() {
  const posts = [
    {
      title: "Les plus beaux hôtels de la Côte d'Azur",
      excerpt: "Sélection d'adresses 5★ pour un séjour d'exception — accès en chauffeur privé.",
      link: "#",
    },
    {
      title: "Que faire à Monaco ?",
      excerpt: "Tables étoilées, boutiques de luxe, événements — itinéraires avec mise à disposition.",
      link: "#",
    },
    {
      title: "Conseils bagages cabine pour voyages d'affaires",
      excerpt: "Optimiser le temps et voyager léger : nos astuces premium.",
      link: "#",
    },
  ];
  return (
    <Section id="blog" title="Blog — Luxe, voyage & art de vivre" subtitle="Guides, tendances, conseils pros et partenaires.">
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((p) => (
          <article key={p.title} className="rounded-3xl border p-6 flex flex-col">
            <div className="h-36 rounded-2xl bg-gradient-to-br from-neutral-200 to-white border" />
            <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
            <p className="text-neutral-600 text-sm mt-1">{p.excerpt}</p>
            <div className="mt-auto pt-4">
              <a href={p.link} className="text-sm underline">Lire l'article</a>
            </div>
            <div className="mt-3 text-xs text-neutral-500">
              Liens internes : {AIRPORTS[0].name}, {DESTINATIONS[0].name}, <a href="#services" className="underline">Mises à disposition</a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Contact & Réservation" subtitle="Demande de devis, réservation, ou information.">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="rounded-3xl border p-6">
          <h3 className="text-lg font-semibold">Nous écrire</h3>
          <form className="mt-4 space-y-3" onSubmit={(e)=>{e.preventDefault(); alert('Merci ! Nous revenons vers vous rapidement.');}}>
            <div className="grid grid-cols-2 gap-3">
              <input required placeholder="Prénom" className="rounded-xl border px-3 py-2" />
              <input required placeholder="Nom" className="rounded-xl border px-3 py-2" />
            </div>
            <input required type="email" placeholder="Email" className="w-full rounded-xl border px-3 py-2" />
            <input required placeholder="Téléphone" className="w-full rounded-xl border px-3 py-2" />
            <textarea placeholder="Votre message" className="w-full rounded-xl border px-3 py-2 h-28" />
            <button className="rounded-2xl bg-black text-white px-6 py-2 text-sm">Envoyer</button>
          </form>
          <div className="mt-6 text-sm text-neutral-600">
            <p>Tél. : +33 6 12 34 56 78</p>
            <p>Email : contact@vtc-premium.fr</p>
            <p>Disponibilité : 24/7</p>
          </div>
        </div>
        <div className="rounded-3xl border p-6">
          <h3 className="text-lg font-semibold">Localisation</h3>
          <div className="mt-3 h-64 rounded-2xl bg-gradient-to-br from-neutral-200 to-white border flex items-center justify-center text-neutral-500">Carte Google Maps (intégration)</div>
          <div className="mt-4 text-sm text-neutral-600">Zones : Paris & Île‑de‑France, Côte d'Azur, Genève, Monaco, Cannes, Saint‑Tropez.</div>
        </div>
      </div>
    </Section>
  );
}

function Aéroports() {
  return (
    <Section id="aeroports" title="Transferts Aéroport — Pages dédiées" subtitle="Optimisées pour le référencement local.">
      <div className="grid md:grid-cols-4 gap-4">
        {AIRPORTS.map(a => (
          <div key={a.id} className="rounded-2xl border p-4 text-sm">
            <h4 className="font-semibold">{a.name}</h4>
            <ul className="list-disc ml-5 mt-2 text-neutral-700 space-y-1">
              <li>Suivi de vol & attente incluse</li>
              <li>Accueil avec panneau nominatif</li>
              <li>Itinéraires optimisés</li>
            </ul>
            <a href="#reservation" className="mt-3 inline-flex rounded-xl border px-3 py-1 text-xs hover:border-neutral-900">Réserver</a>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Destinations() {
  return (
    <Section id="destinations" title="Inter‑villes & Longs trajets — Destinations phares" subtitle="Confort, discrétion, Wi‑Fi.">
      <div className="grid md:grid-cols-4 gap-4">
        {DESTINATIONS.map(d => (
          <div key={d.id} className="rounded-2xl border p-4 text-sm">
            <h4 className="font-semibold">{d.name}</h4>
            <p className="mt-2 text-neutral-700">Trajets porte‑à‑porte, pauses à la demande, facturation transparente.</p>
            <a href="#reservation" className="mt-3 inline-flex rounded-xl border px-3 py-1 text-xs hover:border-neutral-900">Obtenir un devis</a>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Reservation() {
  const [done, setDone] = useState(false);
  return (
    <Section id="reservation" title="Réservation instantanée" subtitle="Tarif indicatif affiché puis confirmation par nos soins.">
      {done ? (
        <div className="rounded-3xl border p-8 text-center">
          <h3 className="text-xl font-semibold">Merci !</h3>
          <p className="mt-2 text-neutral-600">Votre demande a été transmise. Nous revenons vers vous sous 10 minutes en journée.</p>
        </div>
      ) : (
        <form className="rounded-3xl border p-6 grid md:grid-cols-2 gap-6" onSubmit={(e)=>{e.preventDefault(); setDone(true);}}>
          <div className="space-y-3">
            <label className="block text-sm">Type de service
              <select className="mt-1 w-full rounded-xl border px-3 py-2">
                <option>Transfert aéroport</option>
                <option>Mise à disposition</option>
                <option>Inter‑villes</option>
              </select>
            </label>
            <label className="block text-sm">Date & heure
              <input type="datetime-local" className="mt-1 w-full rounded-xl border px-3 py-2" />
            </label>
            <label className="block text-sm">Départ
              <input placeholder="Adresse complète" className="mt-1 w-full rounded-xl border px-3 py-2" />
            </label>
            <label className="block text-sm">Arrivée
              <input placeholder="Adresse ou aéroport" className="mt-1 w-full rounded-xl border px-3 py-2" />
            </label>
          </div>
          <div className="space-y-3">
            <label className="block text-sm">Véhicule
              <select className="mt-1 w-full rounded-xl border px-3 py-2">
                {VEHICLES.map(v => <option key={v.id}>{v.name}</option>)}
              </select>
            </label>
            <label className="block text-sm">Passagers
              <input type="number" min={1} defaultValue={2} className="mt-1 w-full rounded-xl border px-3 py-2" />
            </label>
            <label className="block text-sm">Email
              <input type="email" className="mt-1 w-full rounded-xl border px-3 py-2" />
            </label>
            <label className="block text-sm">Téléphone
              <input className="mt-1 w-full rounded-xl border px-3 py-2" />
            </label>
            <button className="w-full mt-2 rounded-2xl bg-black text-white px-6 py-2 text-sm">Demander la confirmation</button>
          </div>
        </form>
      )}
    </Section>
  );
}

function Footer() {
  return (
    <footer className="mt-16 bg-neutral-950 text-neutral-100">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="text-xl font-semibold">VTC Premium</div>
          <p className="text-sm text-neutral-400 mt-2">Chauffeur privé — Paris, Côte d'Azur, Genève, Monaco.</p>
        </div>
        <div>
          <div className="font-semibold">Liens</div>
          <ul className="mt-3 text-sm space-y-1">
            <li><a href="#services" className="hover:underline">Services</a></li>
            <li><a href="#vehicules" className="hover:underline">Véhicules</a></li>
            <li><a href="#tarifs" className="hover:underline">Tarifs</a></li>
            <li><a href="#reservation" className="hover:underline">Réserver</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Silos thématiques</div>
          <ul className="mt-3 text-sm space-y-1">
            <li><a href="#aeroports" className="hover:underline">Transferts aéroport</a></li>
            <li><a href="#destinations" className="hover:underline">Inter‑villes premium</a></li>
            <li><a href="#blog" className="hover:underline">Luxe & lifestyle</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Contact</div>
          <ul className="mt-3 text-sm space-y-1">
            <li>+33 6 12 34 56 78</li>
            <li>contact@vtc-premium.fr</li>
            <li><a href="#contact" className="hover:underline">Formulaire</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-xs text-neutral-400 text-center">© {new Date().getFullYear()} VTC Premium — Mentions légales & CGV — <a href="#faq" className="underline">FAQ</a></div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="min-h-screen text-neutral-900">
      {/* SEO & structured data */}
      <head>
        <title>VTC Premium — Chauffeur privé luxe</title>
        <meta name="description" content="Chauffeur privé & VTC premium : transferts aéroport, mises à disposition, inter‑villes. Ponctualité, confort, discrétion. Réservez en 1 minute." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "VTC Premium",
          telephone: "+33612345678",
          areaServed: ["Paris", "Côte d'Azur", "Genève", "Monaco", "Cannes", "Saint‑Tropez"],
          url: "https://vtc-premium.fr",
          sameAs: ["https://www.instagram.com/", "https://www.facebook.com/"],
          openingHours: "Mo-Su 00:00-23:59",
          priceRange: "€€€",
          makesOffer: [
            {"@type":"Offer","name":"Transfert aéroport"},
            {"@type":"Offer","name":"Mise à disposition"},
            {"@type":"Offer","name":"Inter‑villes"}
          ]
        }) }} />
      </head>

      <Nav />
      <Hero />
      <Services />
      <Vehicles />
      <Tarifs />
      <APropos />
      <FAQ />
      <Blog />
      <Aéroports />
      <Destinations />
      <Reservation />
      <Contact />
      <Footer />
    </main>
  );
}
