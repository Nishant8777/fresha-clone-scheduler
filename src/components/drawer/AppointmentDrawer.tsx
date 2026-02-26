import Drawer from "../ui/Drawer"

interface Props {
  open: boolean
  onClose: () => void
  startTime: string | null
}

export default function AppointmentDrawer({
  open,
  onClose,
  startTime,
}: Props) {
  return (
    <Drawer open={open} onClose={onClose}>
      <div className="p-6">
        <h2 className="text-xl font-semibold mb-4">
          New Booking
        </h2>

        <div className="mb-4">
          <label className="text-sm text-gray-500">Start Time</label>
          <div className="mt-1 p-2 border rounded">
            {startTime || "Not selected"}
          </div>
        </div>

        <button className="w-full bg-black text-white py-2 rounded-lg">
          Save Booking
        </button>
      </div>
    </Drawer>
  )
}