import Image from "next/image";
import {
  IconHome,
  IconPatients,
  IconSchedule,
  IconMessage,
  IconTransactions,
  IconSettings,
  IconDotsMenu,
} from "@/components/icons";
import NavLink from "@/components/small/NavLink";

export default function TopNav() {
  return (
    <header className="flex items-center justify-between bg-white rounded-[70px] px-6 py-3 mb-6 shadow-sm">
      <Image
        src="/images/TestLogo.png"
        alt="Tech.Care"
        width={211}
        height={48}
        priority
        className="h-10 w-auto"
      />

      <nav className="flex items-center gap-y-1 gap-x-6">
        <NavLink icon={<IconHome />} label="Overview" />
        <NavLink icon={<IconPatients />} label="Patients" active />
        <NavLink icon={<IconSchedule />} label="Schedule" />
        <NavLink icon={<IconMessage />} label="Message" />
        <NavLink icon={<IconTransactions />} label="Transactions" />
      </nav>

      <div className="flex items-center gap-3">
        <Image
          src="/images/profile-login.png"
          alt="Dr. Jose Simmons"
          width={40}
          height={40}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="leading-tight">
          <p className="text-sm font-bold text-primary">Dr. Jose Simmons</p>
          <p className="text-xs text-secondary">General Practitioner</p>
        </div>
        <div className="w-px h-10 bg-[#E8E9EB] mx-1 shrink-0" />
        <div className="flex items-center gap-1">
          <button
            className="hover:opacity-70 transition-opacity"
            aria-label="Settings"
          >
            <IconSettings />
          </button>
          <button
            className="hover:opacity-70 transition-opacity"
            aria-label="More options"
          >
            <IconDotsMenu />
          </button>
        </div>
      </div>
    </header>
  );
}
