export default function StatCard({
  label,
  value,
  unit,
}: {
  label: string;
  value: number;
  unit: string;
}) {
  return (
    <div className="glass p-6 rounded-2xl transition-transform hover:scale-[1.02]">
      <p className="text-emerald-800 font-semibold">{label}</p>
      <h3 className="text-3xl font-bold mt-2 text-emerald-900">
        {value} {unit}
      </h3>
    </div>
  );
}