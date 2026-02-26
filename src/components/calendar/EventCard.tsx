import type { EventContentArg } from "@fullcalendar/core"

interface Props {
  arg: EventContentArg
}

export default function EventCard({ arg }: Props) {
  const event = arg.event

  const start = event.start
  const end = event.end

  const timeRange =
    start && end
      ? `${start.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })} – ${end.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}`
      : ""

  const clientName =
    event.extendedProps?.clientName || "Walk-in"

  const services =
    event.extendedProps?.services || []

  const serviceNames = services
    .map((s: any) => s.name)
    .join(", ")

  const isPaid = event.extendedProps?.paid

  return (
    <div className="rounded-xl px-3 py-2 shadow-md text-white text-xs font-semibold backdrop-blur-sm">

      {/* Top Section */}
      <div>
        <div className="text-[11px] opacity-80">
          {timeRange}
        </div>

        <div className="font-semibold text-sm mt-1">
          {clientName}
        </div>

        <div className="opacity-80 mt-1">
          {serviceNames}
        </div>
      </div>

      {/* Bottom Status */}
      {isPaid && (
        <div className="text-[10px] mt-2 opacity-80">
          ✓ Paid
        </div>
      )}
    </div>
  )
}