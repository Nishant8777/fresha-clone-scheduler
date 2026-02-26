import { useState } from "react"

interface Props {
  open: boolean
  subtotal: number
  onBack: () => void
  onClose: () => void
  onContinue: (total: number) => void
}

export default function TipDrawer({
  open,
  subtotal,
  onBack,
  onClose,
  onContinue,
}: Props) {
  const [tipPercent, setTipPercent] = useState(0)

  if (!open) return null

  const total = subtotal + (subtotal * tipPercent) / 100

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/30 z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-[520px] bg-white shadow-2xl z-50 flex flex-col">
        <div className="p-6 border-b flex justify-between items-center">
          <button onClick={onBack}>← Back</button>
          <span className="font-semibold text-lg">
            Select Tip
          </span>
          <div />
        </div>

        <div className="flex-1 p-6 space-y-4">
          {[0, 10, 18, 25].map((p) => (
            <div
              key={p}
              onClick={() => setTipPercent(p)}
              className={`border p-4 rounded-lg cursor-pointer ${
                tipPercent === p
                  ? "border-blue-600"
                  : "hover:bg-gray-50"
              }`}
            >
              {p === 0
                ? "No tip"
                : `${p}% (₹${(
                    (subtotal * p) /
                    100
                  ).toFixed(0)})`}
            </div>
          ))}
        </div>

        <div className="border-t p-6">
          <div className="flex justify-between font-semibold text-lg mb-4">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <button
            onClick={() => onContinue(total)}
            className="w-full bg-black text-white py-3 rounded-full"
          >
            Continue to payment
          </button>
        </div>
      </div>
    </>
  )
}