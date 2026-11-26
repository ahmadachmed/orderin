import { StepIllustration } from "@/components/CoffeeVectors";

const STEPS = [
  {
    num: "01 / PILIH",
    step: 1 as const,
    title: "Cek antrean & pilih kopi",
    description:
      "Buka halaman kedai langsung dari browser. Lihat estimasi tunggu real-time sebelum memesan.",
  },
  {
    num: "02 / BAYAR",
    step: 2 as const,
    title: "Scan QRIS atau transfer",
    description:
      "Bayar langsung ke rekening kedai tanpa biaya perantara. Barista mulai meracik segera setelah lunas.",
  },
  {
    num: "03 / AMBIL",
    step: 3 as const,
    title: "Tunjukkan PIN 4 digit",
    description:
      "Tiba pas status berubah jadi Siap Diambil. Tunjukkan PIN ke barista, ambil kopimu, langsung jalan.",
  },
];

/**
 * 3-panel monochrome illustrated strip (ui-prototype-v2).
 */
export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-y border-border bg-muted px-6 py-14 md:px-10"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-8 text-center">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
            Cara Kerja
          </p>
          <h2 className="font-serif text-2xl font-bold text-foreground md:text-[32px]">
            Tiga langkah simpel skip antre
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((item) => (
            <div
              key={item.num}
              className="flex flex-col gap-4 rounded-[6px] border border-border bg-card p-6"
            >
              <span className="font-mono text-[11.5px] font-semibold text-muted-foreground">
                {item.num}
              </span>
              <div className="flex h-[120px] items-center justify-center">
                <StepIllustration step={item.step} />
              </div>
              <div>
                <h3 className="mb-1.5 font-serif text-xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
