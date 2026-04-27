import { DiagnosticItem } from "@/lib/types";

interface Props {
  items: DiagnosticItem[];
}

export default function DiagnosticList({ items }: Props) {
  return (
    <div className="bg-white rounded-2xl p-6 flex flex-col flex-1 min-h-0">
      <h2 className="text-xl font-extrabold text-primary mb-4">
        Diagnostic List
      </h2>
      <div className="overflow-y-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#F6F7F8] text-primary">
              <th className="text-left font-semibold px-4 py-3 rounded-l-full">
                Problem / Diagnosis
              </th>
              <th className="hidden sm:table-cell text-left font-semibold px-4 py-3">Description</th>
              <th className="text-left font-semibold px-4 py-3 rounded-r-full">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr
                key={item.name}
                className={i < items.length - 1 ? "border-b border-[#E8E9EB]" : ""}
              >
                <td className="px-4 py-3 font-medium text-primary">{item.name}</td>
                <td className="hidden sm:table-cell px-4 py-3 text-primary">{item.description}</td>
                <td className="px-4 py-3 text-primary">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
