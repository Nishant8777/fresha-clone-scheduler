import StaffSelector from "../staff/StaffSelector"
import { format } from "date-fns"

interface Staff {
  id: string
  title: string
  color?: string
}

interface Props {
  currentDate?: Date
  view: string
  staffList: Staff[]
  activeStaffId: string
  onSelectStaff: (id: string) => void
  onToday: () => void
  onPrev: () => void
  onNext: () => void
  onChangeView: (view: string) => void
  onAdd: () => void
  onAddStaff: () => void
  onEditStaff: (staff: Staff) => void
  onDeleteStaff: (id: string) => void
}

export default function TopToolbar({
  currentDate,
  view,
  staffList,
  onToday,
  onPrev,
  onNext,
  onChangeView,
  onAddStaff,
  onEditStaff,
  onDeleteStaff,
}: Props) {
  const safeDate = currentDate ? new Date(currentDate) : new Date()

  return (
    <div className="h-16 bg-white border-b flex items-center justify-between px-6">

      {/* LEFT */}
      <div className="flex items-center gap-4">

        <button
          onClick={onToday}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition rounded-full text-sm font-medium"
        >
          Today
        </button>

        <div className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-full text-sm">
          <button onClick={onPrev}>←</button>

          <span className="font-semibold">
            {format(safeDate, "EEE dd MMM")}
          </span>

          <button onClick={onNext}>→</button>
        </div>

        {/* STAFF SELECTOR */}
        <StaffSelector
          staffList={staffList}
          onAddStaff={onAddStaff}
          onEditStaff={onEditStaff}
          onDeleteStaff={onDeleteStaff}
        />
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        <select
          value={view}
          onChange={(e) => onChangeView(e.target.value)}
          className="bg-gray-100 px-4 py-2 rounded-full text-sm outline-none"
        >
          <option value="resourceTimeGridDay">Day</option>
          <option value="resourceTimeGridThreeDay">3 Days</option>
          <option value="resourceTimeGridFiveDay">5 Days</option>
          <option value="resourceTimeGridWeek">Week</option>
        </select>

        

      </div>
    </div>
  )
}