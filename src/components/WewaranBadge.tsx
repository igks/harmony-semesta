export interface WewaranBadgeProps {
  saptawaraName: string
  pancawaraName: string
  totalUrip: number
}

export function WewaranBadge({ saptawaraName, pancawaraName, totalUrip }: WewaranBadgeProps) {
  return (
    <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg border border-gray-200">
      <span className="text-sm font-medium text-gray-800">{saptawaraName}</span>
      <span className="text-xs px-2 py-0.5 bg-white border border-gray-300 rounded text-gray-700 font-mono">{pancawaraName}</span>
      <span className="text-xs font-bold text-blue-600">{totalUrip}</span>
    </div>
  )
}