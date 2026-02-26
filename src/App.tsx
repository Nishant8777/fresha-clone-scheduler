
import Scheduler from "./components/calendar/Scheduler"

export default function App() {
  return (
    <div className="h-screen flex flex-col bg-gray-100">
      

      {/* Calendar Area */}
      <div className="flex-1 bg-white">
        <Scheduler />
      </div>

    </div>
  )
}