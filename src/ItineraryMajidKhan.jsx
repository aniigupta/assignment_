import React from "react";
import { Calendar, Car, ChevronDown, ChevronRight, Clock, Hotel, IndianRupee, Mail, MapPin, MapPinned, Phone, Printer, Users, Utensils } from "lucide-react";
const images = import.meta.glob('./images/*.{jpg,jpeg,png}', { eager: true });
const imageUrls = Object.values(images).map(img => img.default);

const trip = {
  title: "Customized Trip for Majid Khan",
  destination: "Himachal Pradesh",
  startDate: "Sunday, 17 August 2025",
  endDate: "Sunday, 24 August 2025",
  duration: "7 Nights / 8 Days",
  pax: 4,
  tripId: "2047802",
  price: 105110,
  currency: "INR",
  vehicle: "1-HIM – Ertiga",
  banner: imageUrls[0],
  contact: {
    company: "Deyor Adventures Private Limited",
    address:
      "Deyor, 2nd Floor, Enkay Centre, Wing - B, Udyog Vihar Phase V, Sector 19, Gurugram, Haryana 122022",
    upi: "deyor.adventures@icici",
    bank: {
      account: "50200020693595",
      ifsc: "HDFC0000485",
      name: "HDFC Bank (Udyog Vihar, Gurgaon)",
      beneficiary: "Deyor Adventures Private Limited",
    },
  },
};

const accommodations = [
  {
    night: 1,
    date: "Check-in on 17 Aug",
    place: "shimla",
    name: "Shimla Mansion",
    rooms: "2 × Deluxe Room (4 Pax)",
    meal: "Dinner + Breakfast",
    img: imageUrls[7],
  }, {
    night: 2,
    date: "Check-in on 18 Aug",
    place: "Sangla",
    name: "Sangla Mansion",
    rooms: "2 × Deluxe Room (4 Pax)",
    meal: "Dinner + Breakfast",
    img: imageUrls[8],
  },
  {
    night: 3,
    date: "Check-in on 19 Aug",
    place: "Kalpa",
    name: "Kalpa Mansion",
    rooms: "2 × Deluxe Room (4 Pax)",
    meal: "Dinner + Breakfast",
    img: imageUrls[9],
  },
  {
    night: 4,
    date: "Check-in on 20 Aug",
    place: "Kaza (Nights 4 & 5)",
    name: "Dekit Homestay",
    rooms: "2 × Deluxe (4 Pax)",
    meal: "Dinner + Breakfast",
    img: imageUrls[10],
  },
  {
    night: 6,
    date: "Check-in on 22 Aug",
    place: "Chandrataal",
    name: "Chandrataal Camps",
    rooms: "2 × Deluxe Room (4 Pax)",
    meal: "Dinner + Breakfast",
    img: imageUrls[11],
  },
  {
    night: 7,
    date: "Check-in on 23 Aug",
    place: "Manali",
    name: "River Pine Resorts & Spa",
    rooms: "2 × Deluxe Room (4 Pax)",
    meal: "Dinner + Breakfast",
    img: imageUrls[12],
  },
];


const transport = [
  { day: 1, date: "Sun, 17 Aug", service: "Chandigarh → Shimla — Transfer" },
  { day: 2, date: "Mon, 18 Aug", service: "Shimla → Sangla — Transfer & Sightseeing" },
  { day: 3, date: "Tue, 19 Aug", service: "Sangla → Kalpa (via Chitkul) — Transfer & Sightseeing" },
  { day: 4, date: "Wed, 20 Aug", service: "Kalpa → Kaza — Transfer & Sightseeing" },
  { day: 5, date: "Thu, 21 Aug", service: "Kaza — Local Sightseeing" },
  { day: 6, date: "Fri, 22 Aug", service: "Kaza → Chandrataal — Transfer & Sightseeing" },
  { day: 7, date: "Sat, 23 Aug", service: "Chandrataal → Manali — Transfer & Sightseeing" },
  { day: 8, date: "Sun, 24 Aug", service: "Manali → Chandigarh — Transfer to Airport" },
];

const daywise = [
  {
    n: 1,
    date: "Sunday 17th August, 2025",
    title: "Chandigarh to Shimla — Transfer",
    dist: "~115 km | 4–5 hrs",
    desc:
      "Drive through the scenic Shivalik Hills via Parwanoo & Solan. Lush pine forests and cool mountain air as you ascend into Shimla's colonial charm.",
    photo:
      imageUrls[13],
  },
  {
    n: 2,
    date: "Monday 18th August, 2025",
    title: "Shimla to Sangla — Transfer & Sightseeing",
    dist: "~220 km | 7–8 hrs",
    desc:
      "Scenic drive via Rampur following the Baspa River. Explore Sangla’s villages, Bering Nag Temple, orchards, and views of Kinner Kailash Range.",
    photo: imageUrls[5],
  },
  {
    n: 3,
    date: "Tuesday 19th August, 2025",
    title: "Sangla to Kalpa via Chitkul — Transfer & Sightseeing",
    dist: "Baspa valley route",
    desc:
      "Visit Chitkul (last Indian village). Continue via Reckong Peo. In Kalpa, enjoy Kinnaur Kailash views, Suicide Point, and Roghi village.",
    photo: imageUrls[1],
  },
  {
    n: 4,
    date: "Wednesday 20th August, 2025",
    title: "Kalpa to Kaza — Transfer & Sightseeing",
    dist: "~200 km",
    desc:
      "Route via Nako Lake, Tabo & Dhankar monasteries, Pin Valley; pass Malling Nallah and enter Spiti’s dramatic terrain.",
    photo: imageUrls[2],
  },
  {
    n: 5,
    date: "Thursday 21st August, 2025",
    title: "Kaza — Local Sightseeing",
    dist: "Local",
    desc:
      "Explore Kaza town & market; visit Key Monastery, Sakya Tangyud Monastery, and Chicham Bridge (Asia’s highest).",
    photo: imageUrls[3],
  },
  {
    n: 6,
    date: "Friday 22nd August, 2025",
    title: "Kaza to Chandrataal — Transfer & Sightseeing",
    dist: "via Losar & Kunzum (4,551 m)",
    desc:
      "Ascend Kunzum Pass for sweeping Himalayan vistas; off-road detour to the sapphire waters of Chandrataal; overnight camp under starry skies.",
    photo: imageUrls[4],
  },
  {
    n: 7,
    date: "Saturday 23rd August, 2025",
    title: "Chandrataal to Manali — Transfer & Sightseeing",
    dist: "via Batal, Gramphu & Atal Tunnel",
    desc:
      "Traverse rugged tracks past Batal & the iconic Chacha-Chachi Dhaba; cross Kunzum; descend to Manali’s pine valleys and cafés.",
    photo: imageUrls[5],
  },
  {
    n: 8,
    date: "Sunday 24th August, 2025",
    title: "Manali to Chandigarh — Airport Transfer",
    dist: "~310 km | 8–10 hrs",
    desc:
      "Descend through Kullu Valley with rest stops en route; arrive Chandigarh for onward journey.",
    photo: imageUrls[6],
  },
];

const inclusions = [
  "Private vehicle transfers",
  "Accommodation as per plan",
  "Meals as mentioned",
  "All tolls, parking & driver charges",
  "Pickup & drop",
  "5% GST",
];

const exclusions = [
  "Personal expenses / Tips / Permit",
  "Guide / Porters",
  "Meals not mentioned in itinerary",
  "Activities/transfers not in itinerary",
  "Costs due to unforeseen events (incl. medical, force majeure)",
  "Extra charges for Rohtang Pass",
  "Anything not listed in inclusions",
];

const terms = [
  "Provide accurate details during booking; discrepancies can lead to cancellation.",
  "Hotel may be shifted to similar category if required.",
  "Payment due as specified; booking confirmed post payment & confirmation.",
  "Changes/cancellations subject to provider & Deyor policies and fees.",
  "Traveler responsible for passports/visas/health requirements.",
  "Strongly recommended to purchase travel insurance.",
  "Deyor may change itinerary/accommodation due to unforeseen circumstances.",
  "Deyor acts as intermediary; not liable for actions of service providers.",
  "Force majeure events exempt liability.",
  "Governing law & jurisdiction: Gurgaon; disputes in Gurgaon courts.",
];

function Currency({ value }) {
  return (
    <span className="tabular-nums">₹{value.toLocaleString("en-IN")}</span>
  );
}

function Section({ title, icon, children, actions }) {
  return (
    <section className="bg-slate-800 border border-slate-700 rounded-2xl shadow-sm p-5 md:p-7 mb-10">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-10 w-10 rounded-xl bg-slate-700 text-slate-100 grid place-items-center">
          {icon}
        </div>
        <h2 className="text-xl md:text-2xl font-semibold text-slate-100">{title}</h2>
        <div className="ml-auto">{actions}</div>
      </div>
      {children}
    </section>
  );
}

function TimelineItem({ d }) {
  return (
    <li className="relative pl-8 pb-10 last:pb-0">
      <span className="absolute left-1 top-1.5 h-4 w-4 rounded-full bg-slate-100"></span>
      <span className="absolute left-3.5 top-5 bottom-0 w-px bg-slate-200" />
      <div className="flex flex-col gap-1">
        <div className="text-sm text-slate-400">{d.date}</div>
        <h3 className="text-lg md:text-xl font-semibold text-slate-100 flex items-center gap-2">
          <ChevronRight className="size-4 shrink-0" /> Day {d.n}: {d.title}
        </h3>
        <div className="text-sm text-slate-300 flex items-center gap-2">
          <Clock className="size-4" /> {d.dist}
        </div>
        <p className="text-slate-200 leading-relaxed mt-1">{d.desc}</p>
        <img
          src={d.photo}
          alt={d.title}
          className="mt-3 w-full rounded-xl object-cover aspect-[16/9]"
          loading="lazy"
        />
      </div>
    </li>
  );
}

function KeyValue({ label, value, icon }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800 border border-slate-700">
      <div className="h-9 w-9 rounded-lg bg-slate-700 text-slate-100 grid place-items-center">
        {icon}
      </div>
      <div>
        <div className="text-xs uppercase tracking-wide text-slate-400">{label}</div>
        <div className="font-medium text-slate-100">{value}</div>
      </div>
    </div>
  );
}

function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 hover:border-slate-900 hover:shadow-sm transition bg-white text-slate-900 print:hidden"
    >
      <Printer className="size-4" />
      Print / Save as PDF
    </button>
  );
}

export default function ItineraryMajidKhan() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-slate-100">
      <header className="relative">
        <img
          src={trip.banner}
          alt="Himachal Pradesh"
          className="w-full h-[36vh] md:h-[48vh] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
          <div className="flex flex-wrap items-end gap-4">
            <h1 className="text-2xl md:text-4xl font-bold drop-shadow-sm">
              {trip.title}
            </h1>
            <span className="text-sm md:text-base opacity-90">Trip ID: {trip.tripId}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-sm md:text-base">
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-3 py-1"><MapPin className="size-4" /> {trip.destination}</span>
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-3 py-1"><Calendar className="size-4" /> {trip.startDate} → {trip.endDate}</span>
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-3 py-1"><Users className="size-4" /> {trip.pax} Adults</span>
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-3 py-1"><IndianRupee className="size-4" /> <Currency value={trip.price} /> (incl. GST)</span>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-4 md:p-8">
        <div className="mb-6 flex items-center gap-3 print:hidden">
          <PrintButton />
        </div>

        {/* SUMMARY GRID */}
        <div className="grid md:grid-cols-3 gap-4 mb-8 print:grid-cols-3">
          <KeyValue label="Destination" value={trip.destination} icon={<MapPinned className="size-4" />} />
          <KeyValue label="Duration" value={trip.duration} icon={<Clock className="size-4" />} />
          <KeyValue label="Vehicle" value={trip.vehicle} icon={<Car className="size-4" />} />
        </div>

        {/* ACCOMMODATIONS */}
        <Section title="Hotels / Accommodations" icon={<Hotel className="size-5" />}>
          <div className="grid md:grid-cols-2 gap-5">
            {accommodations.map((h) => (
              <div
                key={h.night + h.name}
                className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-800"
              >
                <img
                  src={h.img}
                  alt={h.name}
                  className="w-full aspect-[16/9] object-cover"
                />
                <div className="p-4">
                  <div className="text-xs text-slate-400">
                    {h.date} • Night {h.night}{h.place.includes("Nights") ? "" : ""}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-100 mt-1">
                    {h.name} — {h.place}
                  </h3>
                  <div className="mt-2 grid gap-2 text-sm text-slate-300">
                    <div className="flex items-center gap-2">
                      <Users className="size-4" /> {h.rooms}
                    </div>
                    <div className="flex items-center gap-2">
                      <Utensils className="size-4" /> {h.meal}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>


        {/* DAY WISE ITINERARY */}
        <Section title="Day-wise Itinerary" icon={<MapPin className="size-5" />}>
          <ol className="mt-2">
            {daywise.map((d) => (
              <TimelineItem key={d.n} d={d} />
            ))}
          </ol>
        </Section>

        {/* INCLUSIONS & EXCLUSIONS */}
        <div className="grid md:grid-cols-2 gap-5">
          <Section title="Inclusions" icon={<ChevronDown className="size-5" />}>
            <ul className="grid gap-2 text-sm list-disc pl-5">
              {inclusions.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </Section>
          <Section title="Exclusions" icon={<ChevronDown className="size-5" />}>
            <ul className="grid gap-2 text-sm list-disc pl-5">
              {exclusions.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </Section>
        </div>

        {/* TERMS & PAYMENT */}
        <Section title="Terms & Conditions" icon={<ChevronDown className="size-5" />}>
          <details className="group">
            <summary className="cursor-pointer select-none text-sm font-medium text-slate-100 flex items-center gap-2">
              <ChevronRight className="size-4 transition-transform group-open:rotate-90" /> View Terms
            </summary>
            <ul className="mt-3 grid gap-2 text-sm list-disc pl-5 text-slate-300">
              {terms.map((t, idx) => (
                <li key={idx}>{t}</li>
              ))}
            </ul>
          </details>

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-700 p-4 bg-slate-800">
              <h4 className="font-semibold mb-2 text-slate-100">Payment Info</h4>
              <div className="text-sm grid gap-1 text-slate-300">
                <div><span className="font-medium text-slate-100">UPI:</span> {trip.contact.upi}</div>
                <div><span className="font-medium text-slate-100">Bank:</span> {trip.contact.bank.name}</div>
                <div><span className="font-medium text-slate-100">Beneficiary:</span> {trip.contact.bank.beneficiary}</div>
                <div><span className="font-medium text-slate-100">A/C No:</span> {trip.contact.bank.account}</div>
                <div><span className="font-medium text-slate-100">IFSC:</span> {trip.contact.bank.ifsc}</div>
              </div>
            </div>
            <div className="rounded-xl border border-slate-700 p-4 bg-slate-800">
              <h4 className="font-semibold mb-2 text-slate-100">Contact</h4>
              <div className="text-sm grid gap-1 text-slate-300">
                <div className="flex items-start gap-2"><MapPin className="size-4 mt-0.5" /> {trip.contact.address}</div>
                <div className="flex items-center gap-2"><Phone className="size-4" /> +91-XXXXXXXXXX</div>
                <div className="flex items-center gap-2"><Mail className="size-4" /> info@deyor.in</div>
              </div>
            </div>
          </div>
        </Section>

        <footer className="text-xs text-slate-500 mt-8 text-center">
          Built with ❤️ by Aniket Gupta for travelers • Print this page to export a polished PDF
        </footer>
      </div>

      {/* PRINT STYLES */}
      <style>{`
        @media print {
          header img { filter: brightness(0.95); }
          header .absolute { position: static; background: none !important; color: #0f172a; }
          header h1, header span { color: #0f172a !important; text-shadow: none !important; }
          .print\\:hidden { display: none !important; }
          main { background: white !important; }
          section { break-inside: avoid; }
        }
      `}</style>
    </main>
  );
}
