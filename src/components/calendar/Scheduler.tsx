import BookingDrawer from "../drawer/BookingDrawer"
import TipDrawer from "../drawer/TipDrawer"
import CheckoutDrawer from "../drawer/CheckoutDrawer"
import PaymentDrawer from "../drawer/PaymentDrawer"
import ReceiptDrawer from "../drawer/ReceiptDrawer"
import EventCard from "./EventCard"
import TopToolbar from "../layout/TopToolbar"
import AddStaffDrawer from "../staff/AddStaffDrawer"

import FullCalendar from "@fullcalendar/react"
import resourceTimeGridPlugin from "@fullcalendar/resource-timegrid"
import interactionPlugin from "@fullcalendar/interaction"

import { useState, useRef } from "react"

export default function Scheduler() {
  const calendarRef = useRef<any>(null)

  const [editingStaff, setEditingStaff] = useState<any>(null)
  const [currentView, setCurrentView] = useState("resourceTimeGridDay")

  /* ---------------- DRAWER STATES ---------------- */

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [tipOpen, setTipOpen] = useState(false)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [receiptOpen, setReceiptOpen] = useState(false)
  const [addStaffOpen, setAddStaffOpen] = useState(false)
  const [currentDate, setCurrentDate] = useState(new Date())

  /* ---------------- BOOKING STATE ---------------- */

  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [editingEvent, setEditingEvent] = useState<any>(null)

  const [activeId, setActiveId] = useState("")
  const [activeServices, setActiveServices] = useState<any[]>([])
  const [clientName, setClientName] = useState("")
  const [clientMobile, setClientMobile] = useState("")
  const [amount, setAmount] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState("")

  /* ---------------- STAFF ---------------- */

  const [staffList, setStaffList] = useState([
    { id: "1", title: "Danial", color: "#3b82f6" },
  ])

  /* ---------------- EVENTS ---------------- */

  const [events, setEvents] = useState<any[]>([
    {
      id: "1",
      title: "Classic Fill",
      start: "2026-02-25T10:00:00",
      end: "2026-02-25T11:00:00",
      resourceId: "1",
      backgroundColor: "#3b82f6",
      extendedProps: {
        services: [{ name: "Classic Fill", duration: 60, price: 60 }],
        clientName: "Walk-in",
        clientMobile: "N/A",
        status: "booked",
        paid: false,
      },
    },
  ])

  /* ---------------- PAYMENT COMPLETE ---------------- */

  const completePayment = (id: string) => {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === id
          ? {
              ...ev,
              backgroundColor: "#43a047",
              extendedProps: {
                ...ev.extendedProps,
                paid: true,
                status: "completed",
              },
            }
          : ev
      )
    )
  }

  return (
    <div className="h-full bg-white flex flex-col">

      {/* ---------------- TOP TOOLBAR ---------------- */}

      <TopToolbar
        currentDate={currentDate}
        view={currentView}
        staffList={staffList}
        activeStaffId=""
        onSelectStaff={() => {}}

        onToday={() => {
          const api = calendarRef.current?.getApi()
          api?.today()
          setCurrentDate(api?.getDate())
        }}

        onPrev={() => {
          const api = calendarRef.current?.getApi()
          api?.prev()
          setCurrentDate(api?.getDate())
        }}

        onNext={() => {
          const api = calendarRef.current?.getApi()
          api?.next()
          setCurrentDate(api?.getDate())
        }}

        onChangeView={(view) => {
          const api = calendarRef.current?.getApi()
          api?.changeView(view)
          setCurrentView(view)
          setCurrentDate(api?.getDate())
        }}

        onAdd={() => {
          setEditingEvent(null)
          setDrawerOpen(true)
        }}

        /* ✅ STAFF ACTIONS */
        onAddStaff={() => {
          setEditingStaff(null)
          setAddStaffOpen(true)
        }}

        onEditStaff={(staff: any) => {
          setEditingStaff(staff)
          setAddStaffOpen(true)
        }}

        onDeleteStaff={(id: string) => {
          setStaffList((prev) =>
            prev.filter((s) => s.id !== id)
          )
        }}
      />

      {/* ---------------- CALENDAR ---------------- */}

      <div className="flex-1">
        <FullCalendar
          ref={calendarRef}
          plugins={[resourceTimeGridPlugin, interactionPlugin]}
          initialView="resourceTimeGridDay"
          headerToolbar={false}
          selectable
          editable
          eventResizableFromStart
          nowIndicator
          height="100%"
          slotMinTime="08:00:00"
          slotMaxTime="21:00:00"
          resources={staffList}
          events={events}
          views={{
            resourceTimeGridThreeDay: {
              type: "resourceTimeGrid",
              duration: { days: 3 },
            },
            resourceTimeGridFiveDay: {
              type: "resourceTimeGrid",
              duration: { days: 5 },
            },
          }}
          eventDrop={(info) => {
            setEvents((prev) =>
              prev.map((ev) =>
                ev.id === info.event.id
                  ? {
                      ...ev,
                      start: info.event.start?.toISOString(),
                      end: info.event.end?.toISOString(),
                      resourceId: info.event.getResources()[0]?.id,
                    }
                  : ev
              )
            )
          }}
          eventResize={(info) => {
            setEvents((prev) =>
              prev.map((ev) =>
                ev.id === info.event.id
                  ? {
                      ...ev,
                      start: info.event.start?.toISOString(),
                      end: info.event.end?.toISOString(),
                    }
                  : ev
              )
            )
          }}
          eventContent={(arg) => <EventCard arg={arg} />}
          eventClick={(info) => {
            const rawEvent = events.find(
              (e) => e.id === info.event.id
            )
            setEditingEvent(rawEvent)
            setSelectedTime(info.event.start?.toISOString() || null)
            setDrawerOpen(true)
          }}
          select={(info) => {
            setEditingEvent(null)
            setSelectedTime(info.startStr)
            setDrawerOpen(true)
          }}
        />
      </div>

      {/* ---------------- BOOKING DRAWER ---------------- */}

      <BookingDrawer
        open={drawerOpen}
        selectedTime={selectedTime}
        activeStaffId={editingEvent?.resourceId || "1"}
        editingEvent={editingEvent}
        onClose={() => {
          setDrawerOpen(false)
          setEditingEvent(null)
        }}
        onSave={(newEvent) => {
          if (editingEvent) {
            setEvents((prev) =>
              prev.map((ev) =>
                ev.id === editingEvent.id ? newEvent : ev
              )
            )
          } else {
            setEvents((prev) => [...prev, newEvent])
          }
          setEditingEvent(null)
        }}
        onProceedToCheckout={() => {
          if (!editingEvent) return
          setActiveId(editingEvent.id)
          setActiveServices(editingEvent.extendedProps?.services || [])
          setClientName(editingEvent.extendedProps?.clientName || "")
          setClientMobile(editingEvent.extendedProps?.clientMobile || "")
          setDrawerOpen(false)
          setCheckoutOpen(true)
        }}
      />

      {/* ---------------- CHECKOUT ---------------- */}

      <CheckoutDrawer
        open={checkoutOpen}
        services={activeServices}
        onClose={() => setCheckoutOpen(false)}
        onCheckout={(subtotal) => {
          setAmount(subtotal)
          setCheckoutOpen(false)
          setTipOpen(true)
        }}
      />

      {/* ---------------- TIP ---------------- */}

      <TipDrawer
        open={tipOpen}
        subtotal={amount}
        onClose={() => setTipOpen(false)}
        onBack={() => {
          setTipOpen(false)
          setCheckoutOpen(true)
        }}
        onContinue={(total) => {
          setAmount(total)
          setTipOpen(false)
          setPaymentOpen(true)
        }}
      />

      {/* ---------------- PAYMENT ---------------- */}

      <PaymentDrawer
        open={paymentOpen}
        total={amount}
        onClose={() => setPaymentOpen(false)}
        onSuccess={(method) => {
          completePayment(activeId)
          setPaymentMethod(method)
          setPaymentOpen(false)
          setReceiptOpen(true)
        }}
      />

      {/* ---------------- RECEIPT ---------------- */}

      <ReceiptDrawer
        open={receiptOpen}
        services={activeServices}
        total={amount}
        clientName={clientName}
        clientMobile={clientMobile}
        paymentMethod={paymentMethod}
        onClose={() => setReceiptOpen(false)}
      />

      {/* ---------------- ADD STAFF ---------------- */}

      <AddStaffDrawer
        open={addStaffOpen}
        editingStaff={editingStaff}
        onClose={() => {
          setAddStaffOpen(false)
          setEditingStaff(null)
        }}
        onSave={(newStaff) => {
          if (editingStaff) {
            setStaffList((prev) =>
              prev.map((s) =>
                s.id === editingStaff.id ? newStaff : s
              )
            )
          } else {
            setStaffList((prev) => [...prev, newStaff])
          }
        }}
      />
    </div>
  )
}