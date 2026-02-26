interface Props {
  open: boolean
  services: any[]
  onClose: () => void
  onCheckout: (subtotal: number) => void
}

export default function CheckoutDrawer({
  open,
  services,
  onClose,
  onCheckout,
}: Props) {
  if (!open) return null

  const subtotal = services.reduce(
    (sum, s) => sum + (s.price || 0),
    0
  )

  return (
    <>
      {/* 🔥 OVERLAY */}
      <div
        className="fixed inset-0 bg-black/30 z-40"
        onClick={onClose}
      />

      {/* 🔥 DRAWER PANEL */}
      <div
        className="fixed top-0 right-0 h-full w-[520px] bg-white shadow-2xl z-50 flex flex-col"
        onClick={(e) => e.stopPropagation()} // 🔥 VERY IMPORTANT
      >
        {/* HEADER */}
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">
            Checkout
          </h2>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-6">
          {services.length === 0 && (
            <div className="text-gray-500 text-sm">
              No services selected
            </div>
          )}

          {services.map((s, i) => (
            <div
              key={i}
              className="flex justify-between items-center mb-4"
            >
              <div>
                <div className="font-medium">
                  {s.name}
                </div>
                <div className="text-xs text-gray-500">
                  {s.duration} min
                </div>
              </div>
              <div className="font-semibold">
                ₹{s.price}
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER */}
        <div className="border-t p-6">
          <div className="flex justify-between font-semibold text-lg mb-4">
            <span>Total</span>
            <span>₹{subtotal}</span>
          </div>

          <button
            onClick={() => onCheckout(subtotal)}
            className="w-full bg-black text-white py-3 rounded-full hover:opacity-90 transition"
          >
            Checkout
          </button>
        </div>
      </div>
    </>
  )
}