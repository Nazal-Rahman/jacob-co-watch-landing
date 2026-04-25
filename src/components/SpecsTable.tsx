import { cn } from "@/lib/utils";

const specs = [
  { label: "Reference", value: "EC422.40.BW.RD.A" },
  { label: "Case Size", value: "47mm" },
  { label: "Material", value: "18K Rose Gold" },
  { label: "Water Resistance", value: "200m" },
  { label: "Movement", value: "Caliber JCAA05" },
  { label: "Power Reserve", value: "48-Hour" },
  { label: "Components", value: "260 Parts" },
  { label: "Edition", value: "Limited Edition" },
];

export default function SpecsTable({ className }: { className?: string }) {
  return (
    <div className={cn("glass-card rounded-2xl p-8", className)}>
      <h3 className="text-xl font-serif text-(--rose-gold) mb-6 border-b border-(--rose-gold)/20 pb-4">Key Specifications</h3>
      <div className="flex flex-col space-y-4">
        {specs.map((spec, i) => (
          <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0 last:pb-0">
            <span className="text-gray-400 text-sm tracking-widest">{spec.label}</span>
            <span className="text-white text-sm md:text-base font-light text-right">{spec.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
