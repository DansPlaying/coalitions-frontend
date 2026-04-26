import { IconDownload } from "@/components/icons";

interface Props {
  results: string[];
}

export default function LabResults({ results }: Props) {
  return (
    <div className="bg-white rounded-2xl p-6">
      <h2 className="text-xl font-extrabold text-primary mb-4">Lab Results</h2>
      <ul>
        {results.map((result, i) => (
          <li
            key={result}
            className={`flex items-center justify-between py-3 ${i < results.length - 1 ? "border-b border-[#E8E9EB]" : ""}`}
          >
            <span className="text-sm text-primary">{result}</span>
            <button
              type="button"
              aria-label={`Download ${result}`}
              className="text-primary hover:text-[#01BAEF] transition-colors"
            >
              <IconDownload />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
