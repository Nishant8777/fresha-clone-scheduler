import { useState, useEffect } from "react"

interface Props {
  open: boolean
  onClose: () => void
  selectedTime: string | null
  onSave: (event: any) => void
  activeStaffId: string
  editingEvent?: any
  onProceedToCheckout?: () => void
}

const servicesData = [
  { name: "Classic Fill", duration: 60, price: 60 },
  { name: "Volume Fill", duration: 75, price: 85 },
  { name: "Brow Tint", duration: 15, price: 20 },
  { name: "Hybrid Fill", duration: 75, price: 95 },
  { name: "Haircut", duration: 45, price: 40 },
]

export default function BookingDrawer({
  open,
  onClose,
  selectedTime,
  onSave,
  activeStaffId,
  editingEvent,
  onProceedToCheckout,
}: Props) {
  const [search, setSearch] = useState("")
  const [selectedServices, setSelectedServices] = useState<any[]>([])
  const [showServiceList, setShowServiceList] = useState(true)

  const [clientName, setClientName] = useState("")
  const [clientMobile, setClientMobile] = useState("")

  /* 🔥 Reset when opening new booking */
  useEffect(() => {
    if (open && !editingEvent) {
      setSelectedServices([])
      setShowServiceList(true)
      setClientName("")
      setClientMobile("")
      setSearch("")
    }
  }, [open, editingEvent])

  /* 🔥 Prefill when editing */
  useEffect(() => {
    if (editingEvent) {
      setSelectedServices(editingEvent.extendedProps?.services || [])
      setClientName(editingEvent.extendedProps?.clientName || "")
      setClientMobile(editingEvent.extendedProps?.clientMobile || "")
      setShowServiceList(false)
    }
  }, [editingEvent])

  const filtered = servicesData.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  const addService = (service: any) => {
    setSelectedServices((prev) => [...prev, service])
    setShowServiceList(false)
  }

  const totalPrice = selectedServices.reduce(
    (sum, s) => sum + s.price,
    0
  )

  const totalDuration = selectedServices.reduce(
    (sum, s) => sum + s.duration,
    0
  )

  const handleSave = () => {
    if (!selectedTime || selectedServices.length === 0) return

    const start = new Date(selectedTime)
    const end = new Date(start.getTime() + totalDuration * 60000)

    const newEvent = {
      id: editingEvent ? editingEvent.id : Date.now().toString(),
      title:
        selectedServices.length > 1
          ? `${selectedServices[0].name} +${selectedServices.length - 1}`
          : selectedServices[0].name,
      start: start.toISOString(),
      end: end.toISOString(),
      resourceId: activeStaffId,
      backgroundColor:
        editingEvent?.backgroundColor || "#3b82f6",
      extendedProps: {
        services: selectedServices,
        clientName: clientName || "Walk-in",
        clientMobile: clientMobile || "N/A",
        total: totalPrice,
        status: editingEvent?.extendedProps?.status || "booked",
        paid: editingEvent?.extendedProps?.paid || false,
      },
    }

    onSave(newEvent)
    onClose()
  }

  const handleCancelBooking = () => {
    if (!editingEvent) return

    onSave({
      ...editingEvent,
      backgroundColor: "#ef4444", // 🔴 RED
      extendedProps: {
        ...editingEvent.extendedProps,
        status: "cancelled",
      },
    })

    onClose()
  }

  if (!open) return null

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />

      <div className="fixed top-0 right-0 h-full w-[420px] bg-white z-50 shadow-2xl flex flex-col">

        {/* HEADER */}
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">
            {editingEvent ? "Edit Booking" : "New Booking"}
          </h2>
          {selectedTime && (
            <div className="text-sm text-gray-500 mt-1">
              {new Date(selectedTime).toLocaleString()}
            </div>
          )}
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-6">

          <input
            type="text"
            placeholder="Client name"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 mb-4"
          />

          <input
            type="tel"
            placeholder="Mobile number"
            value={clientMobile}
            onChange={(e) => setClientMobile(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 mb-6"
          />

          {showServiceList && (
            <>
              <input
                type="text"
                placeholder="Search service"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 mb-4"
              />

              {filtered.map((service, i) => (
                <div
                  key={i}
                  onClick={() => addService(service)}
                  className="flex justify-between items-center border-b py-4 cursor-pointer hover:bg-gray-50"
                >
                  <div>
                    <div className="font-medium">
                      {service.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {service.duration} min
                    </div>
                  </div>
                  <div className="font-semibold">
                    ₹{service.price}
                  </div>
                </div>
              ))}
            </>
          )}

          {!showServiceList && (
            <>
              <h3 className="font-semibold mb-4">
                Services
              </h3>

              {selectedServices.map((s, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center border-l-4 border-blue-400 pl-4 mb-4"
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

              <button
                onClick={() => setShowServiceList(true)}
                className="border px-4 py-2 rounded-full text-sm hover:bg-gray-100"
              >
                + Add service
              </button>
            </>
          )}
        </div>

        {/* FOOTER */}
        {selectedServices.length > 0 && (
          <div className="border-t p-6 space-y-3">

            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>

            <button
              onClick={handleSave}
              className="w-full bg-black text-white py-3 rounded-full"
            >
              {editingEvent ? "Update Booking" : "Save Booking"}
            </button>

            {editingEvent && (
              <button
                onClick={handleCancelBooking}
                className="w-full border border-red-500 text-red-500 py-2 rounded-full"
              >
                Cancel Booking
              </button>
              
            )}
            {editingEvent && (
  <button
    onClick={() => {
      onClose()
      onProceedToCheckout && onProceedToCheckout()
    }}
    className="w-full border py-2 rounded-full"
  >
    Proceed to Checkout
  </button>
)}

          </div>
        )}
      </div>
    </>
  )
}