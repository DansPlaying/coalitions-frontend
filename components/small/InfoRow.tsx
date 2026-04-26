interface Props {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export default function InfoRow({ icon, label, value }: Props) {
  return (
    <div className="flex items-start gap-3 py-2">
      <div className="w-9 h-9 shrink-0 rounded-full bg-[#F6F7F8] flex items-center justify-center text-primary">
        {icon}
      </div>
      <div>
        <p className="text-xs text-primary">{label}</p>
        <p className="text-sm font-semibold text-primary">{value}</p>
      </div>
    </div>
  );
}
