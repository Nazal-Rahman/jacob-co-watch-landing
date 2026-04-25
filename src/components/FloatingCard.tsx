import { cn } from "@/lib/utils";

interface FloatingCardProps {
  title: string;
  value: string;
  className?: string;
  delay?: number;
}

export default function FloatingCard({ title, value, className, delay = 0 }: FloatingCardProps) {
  return (
    <div className={cn("glass-card p-6 rounded-2xl flex flex-col justify-center", className)} style={{ animationDelay: `${delay}s` }}>
      <p className="text-sm text-gray-400 mb-2 uppercase tracking-widest">{title}</p>
      <p className="text-2xl font-serif text-white">{value}</p>
    </div>
  );
}
