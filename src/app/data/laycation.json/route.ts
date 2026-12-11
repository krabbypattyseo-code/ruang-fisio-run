/**
 * Feed data untuk laycation.id (halaman /lari/, /gear/, /tentang/).
 * WordPress membaca file ini dan menyimpannya di cache, jadi data tetap diupdate di repo ini saja.
 * Program latihan sengaja tidak ikut (bagian yang direview fisio tetap di Ruang Fisio).
 */
import { sessions, dataRange } from "@/data/sessions";
import { gearItems } from "@/data/gear";
import { gtrUltra } from "@/data/event";
import { jakim2027 } from "@/data/jakim";

export const dynamic = "force-static";

const SITE = "https://ruang-fisio-run.vercel.app";

export function GET() {
  const data = {
    version: 1,
    updated: dataRange.to,
    range: dataRange,
    source: SITE,
    sessions: sessions.map((s) => ({
      id: s.id,
      date: s.date,
      type: s.type,
      title: s.title,
      route: s.route,
      km: s.distanceKm,
      sec: s.durationSec,
      pace: s.paceSecPerKm,
      up: s.elevGainM,
      hr: s.avgHr,
      url: `${SITE}/sesi/${s.id}`,
    })),
    gear: gearItems.map((g) => ({
      id: g.id,
      brand: g.brand,
      name: g.nickname,
      type: g.type,
      status: g.status,
      img: g.images[0] ? `${SITE}${g.images[0]}` : "",
      notes: g.notes ?? "",
      price: g.price ?? "",
      shops: (g.shops ?? []).filter((s) => s.url),
      url: `${SITE}/gear/${g.id}`,
    })),
    events: [
      {
        slug: jakim2027.slug,
        name: jakim2027.name,
        category: jakim2027.category,
        date: jakim2027.date,
        location: jakim2027.location,
        km: jakim2027.distanceKm,
        up: null,
        status: jakim2027.status,
        headline: `COT ${jakim2027.cutoffHours} jam · ${jakim2027.route}`,
        url: `${SITE}/event/${jakim2027.slug}`,
      },
      {
        slug: gtrUltra.slug,
        name: gtrUltra.name,
        category: gtrUltra.category,
        date: gtrUltra.date,
        location: gtrUltra.location,
        km: gtrUltra.result?.courseKm ?? gtrUltra.distanceKm,
        up: gtrUltra.result?.courseAscentM ?? gtrUltra.elevGainM,
        status: gtrUltra.status,
        headline: gtrUltra.result?.headline ?? "",
        url: `${SITE}/event/${gtrUltra.slug}`,
      },
    ],
  };
  return Response.json(data, { headers: { "Access-Control-Allow-Origin": "*" } });
}
