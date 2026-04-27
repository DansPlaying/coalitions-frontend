interface Props {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

export default function NavLink({ icon, label, active = false }: Props) {
  return (
    <span
      className={`flex items-center gap-2 px-2 md:px-3 py-2 rounded-full text-sm font-semibold transition-colors cursor-default shrink-0 ${
        active ? "bg-teal text-primary" : "text-primary hover:bg-[#E3E4E6]"
      }`}
    >
      {icon}
      <span className="hidden xl:inline">{label}</span>
    </span>
  );
}
