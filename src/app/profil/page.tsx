import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { gtrUltra, runnerProfile } from "@/data/event";
import { jakim2027 } from "@/data/jakim";
import { ownerProfile, type OwnerLink } from "@/data/owner";
import { dataRange, sessions } from "@/data/sessions";
import { workoutTypeLabel, type WorkoutType } from "@/data/types";
import { formatDate, formatDuration, formatInteger } from "@/lib/format";
import { summarize } from "@/lib/metrics";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Profil Owner",
  description:
    "Profil Muhammad Harist Nazili, founder Ruang Fisio: track record latihan lari, trail, dan hiking, event yang diikuti, dan data fisiologis.",
};

const fmt1 = (value: number) =>
  new Intl.NumberFormat("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);

function LinkIcon({ kind, className }: { kind: OwnerLink["kind"]; className?: string }) {
  if (kind === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
        <path d="M14.2 3.2c.7 2.2 2.3 3.8 4.6 4.3v2.5c-1.6-.05-3.1-.55-4.4-1.4v6.4c0 3.3-2.6 5.8-5.9 5.8S2.6 18.3 2.6 15s2.6-5.8 5.9-5.8c.3 0 .6 0 .9.1v2.6c-.3-.1-.6-.1-.9-.1-1.8 0-3.2 1.5-3.2 3.2s1.4 3.2 3.2 3.2 3.2-1.4 3.2-3.2V3.2h2.5Z" />
      </svg>
    );
  }
  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
        <path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 9h3v12H3V9Zm6 0h2.9v1.7h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6V21h-3v-6.3c0-1.5-.03-3.43-2.09-3.43-2.09 0-2.41 1.63-2.41 3.32V21H9V9Z" />
      </svg>
    );
  }
  if (kind === "medium") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
        <ellipse cx="7" cy="12" rx="5" ry="5.6" />
        <ellipse cx="16" cy="12" rx="2.6" ry="5.3" />
        <ellipse cx="21" cy="12" rx="1" ry="4.8" />
      </svg>
    );
  }
  return <ExternalLink className={className} aria-hidden="true" />;
}

export default function ProfilPage() {
  const total = summarize(sessions);
  const types: WorkoutType[] = ["road", "trail", "hiking"];
  const byType = types.map((type) => {
    const list = sessions.filter((session) => session.type === type);
    return { type, km: list.reduce((sum, session) => sum + session.distanceKm, 0), count: list.length };
  });
  const result = gtrUltra.result;

  const stats = [
    { label: "Total jarak", value: `${fmt1(total.distanceKm)} km` },
    { label: "Sesi tercatat", value: `${formatInteger(total.sessions)} sesi` },
    { label: "Waktu bergerak", value: formatDuration(total.durationSec) },
    { label: "Elevasi naik", value: `${formatInteger(total.elevGainM)} m` },
    { label: "Sesi terjauh", value: `${fmt1(total.longestKm)} km` },
    { label: "Hari aktif", value: `${formatInteger(total.activeDays)} hari` },
  ];

  const body = [
    { label: "Berat badan", value: `${runnerProfile.weightKg} kg` },
    { label: "HR maksimum", value: `${runnerProfile.maxHr} bpm` },
    { label: "HR istirahat", value: `${runnerProfile.restingHr} bpm` },
    { label: "Sweat rate", value: `${runnerProfile.sweatRateLPerHour.toLocaleString("id-ID")} L/jam`, note: "uji di Jakarta 30–32 °C" },
    { label: "Sodium keringat", value: `${formatInteger(runnerProfile.sodiumMgPerLiter)} mg/L` },
    { label: "Toleransi karbohidrat", value: `${runnerProfile.carbTolerancePerHour} g/jam` },
    { label: "Target cairan lomba", value: `${runnerProfile.raceFluidMlPerHour} ml/jam`, note: "dataran tinggi, start malam" },
  ];

  return (
    <div className="w-full px-4 py-5">
      <header className="flex flex-col items-center text-center">
        <div className="w-[148px] overflow-hidden rounded-[1.75rem] shadow-[0_12px_40px_rgba(0,90,100,0.18)] ring-1 ring-[var(--brand-teal)]/15">
          <Image
            src={ownerProfile.photoSrc}
            alt={`Foto ${ownerProfile.name}`}
            width={296}
            height={296}
            priority
            unoptimized
            className="aspect-square h-auto w-full object-cover"
          />
        </div>
        <p className="mt-4 text-xs font-medium tracking-[0.16em] text-[var(--brand-cyan)] uppercase">
          Profil Owner
        </p>
        <h1 className="mt-1 font-heading text-[1.45rem] leading-tight font-semibold text-[var(--brand-teal)]">
          {ownerProfile.name}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{ownerProfile.role}</p>
        <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3.5" />
          {ownerProfile.location}
        </p>
        <ul className="mt-4 flex flex-wrap justify-center gap-2.5">
          {ownerProfile.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${link.label} ${link.handle}`}
                className="grid size-11 place-items-center rounded-full bg-white text-[var(--brand-teal)] shadow-sm ring-1 ring-foreground/10 transition-transform hover:scale-105"
              >
                <LinkIcon kind={link.kind} className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </header>

      <section className="mt-6 space-y-2.5 text-[15px] leading-relaxed text-foreground">
        {ownerProfile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="mt-7">
        <h2 className="font-heading text-lg font-semibold">Track record latihan</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {formatDate(dataRange.from, "long")} – {formatDate(dataRange.to, "long")} · dihitung otomatis dari arsip sesi
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-2.5">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-[14px] bg-[#e6f4f5] px-3.5 py-3">
              <dt className="text-[11px] font-medium text-muted-foreground">{stat.label}</dt>
              <dd className="mt-0.5 font-heading text-lg font-semibold text-[var(--brand-teal)]">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-3 space-y-1.5">
          {byType.map((row) => {
            const share = total.distanceKm ? (row.km / total.distanceKm) * 100 : 0;
            return (
              <li key={row.type} className="text-sm">
                <div className="flex justify-between gap-3">
                  <span>{workoutTypeLabel[row.type]}</span>
                  <span className="whitespace-nowrap text-muted-foreground">
                    {fmt1(row.km)} km · {row.count} sesi
                  </span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-[var(--brand-teal)]" style={{ width: `${share}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
        <Link href="/dashboard" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-4")}>
          Buka dashboard
          <ArrowRight data-icon="inline-end" className="size-3.5" />
        </Link>
      </section>

      <section className="mt-7">
        <h2 className="font-heading text-lg font-semibold">Event</h2>
        <div className="mt-3 space-y-3">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{jakim2027.category}</Badge>
                <Badge variant="outline">Target</Badge>
              </div>
              <CardTitle className="mt-1">{jakim2027.name}</CardTitle>
              <CardDescription>
                {formatDate(jakim2027.date, "long")} · {jakim2027.location} · COT {jakim2027.cutoffHours} jam
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href={`/event/${jakim2027.slug}`} className={buttonVariants({ size: "sm" })}>
                Lihat persiapan
                <ArrowRight data-icon="inline-end" className="size-3.5" />
              </Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{gtrUltra.category}</Badge>
                <StatusBadge status={gtrUltra.status} />
              </div>
              <CardTitle className="mt-1">
                {gtrUltra.name} {gtrUltra.category}
              </CardTitle>
              <CardDescription>
                {formatDate(gtrUltra.date, "long")} · {result?.headline ?? gtrUltra.location}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href={`/event/${gtrUltra.slug}`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Hasil & evaluasi
                <ArrowRight data-icon="inline-end" className="size-3.5" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-7">
        <h2 className="font-heading text-lg font-semibold">Data fisiologis</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Dipakai untuk menghitung strategi cairan dan intensitas lomba. Data pribadi, bukan target untuk orang lain.
        </p>
        <dl className="mt-3 overflow-hidden rounded-[14px] ring-1 ring-foreground/10">
          {body.map((item, index) => (
            <div
              key={item.label}
              className={cn("flex items-start justify-between gap-3 px-4 py-2.5 text-sm", index > 0 && "border-t border-foreground/8")}
            >
              <dt className="text-muted-foreground">
                {item.label}
                {item.note ? <span className="block text-[11px]">{item.note}</span> : null}
              </dt>
              <dd className="font-semibold whitespace-nowrap text-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-7">
        <h2 className="font-heading text-lg font-semibold">Di luar lari</h2>
        <ul className="mt-3 space-y-2.5">
          {ownerProfile.work.map((item) => (
            <li key={item.name} className="rounded-[14px] px-4 py-3.5 ring-1 ring-foreground/10">
              <p className="font-semibold text-foreground">{item.name}</p>
              <p className="text-[13px] text-[var(--brand-teal)]">{item.role}</p>
              <p className="mt-1 text-[13px] text-muted-foreground">{item.detail}</p>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-medium text-[var(--brand-cyan)]"
              >
                {item.cta}
                <ExternalLink className="size-3" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
