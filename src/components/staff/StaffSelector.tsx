import { useState } from "react"

interface Props {
  staffList: any[]
  onAddStaff: () => void
  onEditStaff: (staff: any) => void
  onDeleteStaff: (id: string) => void
}

export default function StaffSelector({
  staffList,
  onAddStaff,
  onEditStaff,
  onDeleteStaff,
}: Props) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)

  return (
    <div className="flex items-center gap-3 relative">

      {staffList.map((staff) => (
        <div key={staff.id} className="relative">

          {/* STAFF CHIP */}
          <div
            onClick={() =>
              setOpenMenuId(
                openMenuId === staff.id ? null : staff.id
              )
            }
            className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full cursor-pointer hover:bg-gray-200 transition"
          >
            <div className="w-7 h-7 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-semibold">
              {staff.title?.[0] || "S"}
            </div>
            <span className="text-sm font-medium">
              {staff.title}
            </span>
          </div>

          {/* POPUP MENU */}
          {openMenuId === staff.id && (
            <div className="fixed top-0 right-0 h-full w-[420px] bg-white z-50 shadow-2xl flex flex-col rounded-l-2xl transition-transform duration-300">

              <div
                onClick={() => {
                onEditStaff(staff)
                  setOpenMenuId(null)
                }}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer"
              >
                ✏ Edit
              </div>

              <div
                onClick={() => {
                  onDeleteStaff && onDeleteStaff(staff.id)
                  setOpenMenuId(null)
                }}
                className="px-4 py-2 hover:bg-red-50 text-red-600 cursor-pointer"
              >
                🗑 Delete
              </div>
            </div>
          )}
        </div>
      ))}

      {/* ADD STAFF BUTTON */}
      <button
        onClick={onAddStaff}
        className="text-sm font-medium hover:text-black"
      >
        Add 👤
      </button>
    </div>
  )
}