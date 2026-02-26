import { useMemo } from "react"

interface Props {
  open: boolean
  services: any[]
  total: number
  clientName: string
  clientMobile: string
  paymentMethod: string
  onClose: () => void
}

export default function ReceiptDrawer({
  open,
  services,
  total,
  clientName,
  clientMobile,
  paymentMethod,
  onClose,
}: Props) {
  if (!open) return null

  const receiptId = useMemo(() => {
    return "RCPT-" + Math.floor(Math.random() * 100000)
  }, [])

  const now = new Date()

  const handlePrint = () => {
    window.print()
  }

  const handleWhatsApp = () => {
    const message = `
🧾 Receipt: ${receiptId}
Client: ${clientName}
Mobile: ${clientMobile}
Date: ${now.toLocaleString()}
Total Paid: ₹${total}
Payment: ${paymentMethod}
    `

    if (clientMobile && clientMobile !== "N/A") {
      window.open(
        `https://wa.me/91${clientMobile}?text=${encodeURIComponent(message)}`
      )
    } else {
      window.open(
        `https://wa.me/?text=${encodeURIComponent(message)}`
      )
    }
  }

  const handleDownload = () => {
    const blob = new Blob(
      [
        `Receipt ID: ${receiptId}
Client: ${clientName}
Mobile: ${clientMobile}
Date: ${now.toLocaleString()}
Payment Method: ${paymentMethod}

Services:
${services.map((s) => `${s.name} - ₹${s.price}`).join("\n")}

Total Paid: ₹${total}
        `,
      ],
      { type: "text/plain" }
    )

    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `${receiptId}.txt`
    link.click()
  }

  return (
    <>
      <div
        className="fixed inset-0 bg-black/30 z-40"
        onClick={onClose}
      />

      <div className="fixed top-0 right-0 h-full w-[520px] bg-white shadow-2xl z-50 flex flex-col">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">
            Payment Successful 🎉
          </h2>
        </div>

        <div id="print-area" className="flex-1 p-6 space-y-4 overflow-y-auto">

          <div>
            <div className="text-sm text-gray-500">
              Receipt ID
            </div>
            <div className="font-semibold">
              {receiptId}
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-500">
              Client Name
            </div>
            <div className="font-semibold">
              {clientName || "Walk-in"}
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-500">
              Mobile
            </div>
            <div className="font-semibold">
              {clientMobile || "N/A"}
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-500">
              Date & Time
            </div>
            <div className="font-semibold">
              {now.toLocaleString()}
            </div>
          </div>

          <div className="border-t pt-4">
            {services.map((s, i) => (
              <div key={i} className="flex justify-between mb-2">
                <span>{s.name}</span>
                <span>₹{s.price}</span>
              </div>
            ))}
          </div>

          <div className="border-t pt-4 flex justify-between font-semibold text-lg">
            <span>Total Paid</span>
            <span>₹{total}</span>
          </div>

          <div className="text-sm text-gray-500">
            Payment Method: {paymentMethod}
          </div>
        </div>

       <div className="border-t p-6 space-y-3 no-print">
          <button
            onClick={handleDownload}
            className="w-full border py-2 rounded-full"
          >
            Download Receipt
          </button>

          <button
            onClick={handlePrint}
            className="w-full border py-2 rounded-full"
          >
            Print
          </button>

          <button
            onClick={handleWhatsApp}
            className="w-full border py-2 rounded-full"
          >
            Share via WhatsApp
          </button>

          <button
            onClick={onClose}
            className="w-full bg-black text-white py-3 rounded-full"
          >
            Done
          </button>
        </div>
      </div>
    </>
  )
}