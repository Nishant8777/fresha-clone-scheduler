import { useState, useEffect } from "react"

interface Props {
  open: boolean
  onClose: () => void
  onSave: (staff: any) => void
  editingStaff?: any
}

export default function AddStaffDrawer({
  open,
  onClose,
  onSave,
  editingStaff,
}: Props) {
  const [name, setName] = useState("")
  const [color, setColor] = useState("#3b82f6")

  /* ✅ Prefill when editing */
  useEffect(() => {
    if (editingStaff) {
      setName(editingStaff.title || editingStaff.name || "")
      setColor(editingStaff.color || "#3b82f6")
    } else {
      setName("")
      setColor("#3b82f6")
    }
  }, [editingStaff, open])

  if (!open) return null

  const handleSave = () => {
    if (!name.trim()) return

    const newStaff = {
      id: editingStaff ? editingStaff.id : Date.now().toString(),
      title: name,
      color,
    }

    onSave(newStaff)
    onClose()
  }

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/30 z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-[400px] bg-white shadow-2xl z-50 p-6 flex flex-col">

        <h2 className="text-lg font-semibold mb-6">
          {editingStaff ? "Edit Staff" : "Add Staff"}
        </h2>

        <input
          type="text"
          placeholder="Staff name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-4 py-2 rounded-lg mb-4"
        />

        <label className="text-sm mb-2">Color</label>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-full h-10 mb-6"
        />

        <button
          onClick={handleSave}
          className="bg-black text-white py-3 rounded-full"
        >
          {editingStaff ? "Update Staff" : "Save Staff"}
        </button>
      </div>
    </>
  )
}