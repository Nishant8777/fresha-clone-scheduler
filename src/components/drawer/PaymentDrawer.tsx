interface Props {
  open: boolean
  total: number
  onClose: () => void
  onSuccess: (method: string) => void
}

export default function PaymentDrawer({
  open,
  total,
  onClose,
  onSuccess,
}: Props) {
  if (!open) return null

  const methods = ["Cash", "Card", "UPI"]

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/30 z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-[520px] bg-white shadow-2xl z-50 flex flex-col">
        <div className="p-6 border-b font-semibold text-lg">
          Select Payment Method
        </div>

        <div className="flex-1 p-6 space-y-4">
          {methods.map((m) => (
            <div
              key={m}
              onClick={() => onSuccess(m)}   // ✅ PASS METHOD
              className="border p-6 rounded-lg cursor-pointer hover:bg-gray-50"
            >
              {m}
            </div>
          ))}
        </div>

        <div className="border-t p-6 flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>
    </>
  )
}