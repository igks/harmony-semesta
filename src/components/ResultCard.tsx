import type { CycleResult } from "../constants/wewaran";

export interface ResultCardProps {
  userName: string;
  combinedUrip: number;
  caturResult: CycleResult;
  pancaResult: CycleResult;
}

export function ResultCard({
  userName,
  combinedUrip,
  caturResult,
  pancaResult,
}: ResultCardProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-2 mb-3">
          <h3 className="text-sm font-semibold text-gray-500">
            Keselarasan (Guru – Ratu – Lara – Pati)
          </h3>
<code className="text-xs bg-gray-100 px-2 py-1 rounded w-fit mx-auto">
            {combinedUrip} mod 4 = {caturResult.remainder}
          </code>
        </div>
        <span
          className={`inline-block px-3 py-1 rounded-full border text-sm font-semibold ${caturResult.badgeColor}`}
        >
          {caturResult.label}
        </span>
        <p className="mt-3 text-gray-800 whitespace-pre-line">
          {`Hi, ${userName} keselarasan semestamu hari ini adalah ${caturResult.label}.\n${caturResult.summary}\n${caturResult.message}`}
        </p>
      </section>

      {false && (
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3 className="text-sm font-semibold text-gray-500">
              Siklus 5 (Sri – Lungguh – Gedhong – Loro – Pati)
            </h3>
<code className="text-xs bg-gray-100 px-2 py-1 rounded w-fit">
            {combinedUrip} mod 4 = {caturResult.remainder}
          </code>
          </div>
          <span
            className={`inline-block px-3 py-1 rounded-full border text-sm font-semibold ${pancaResult.badgeColor}`}
          >
            {pancaResult.label}
          </span>
          <p className="mt-3 text-gray-800 whitespace-pre-line">
            {`Hi, ${userName} keselarasan semestamu hari ini adalah ${pancaResult.label}.\n${pancaResult.summary}\n${pancaResult.message}`}
          </p>
        </section>
      )}
    </div>
  );
}
