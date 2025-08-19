import React from "react";
// Heroicons (v2)
import {
  CalendarIcon,
  CheckCircleIcon,
  UserCircleIcon,
  ChevronDownIcon,
  Cog6ToothIcon,
  QuestionMarkCircleIcon,
  ClipboardDocumentListIcon,
  StarIcon,
  UsersIcon,
  ClipboardDocumentCheckIcon,
  ArrowRightOnRectangleIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

const sidebarLinks = [
  { name: "Dashboard", icon: ClipboardDocumentListIcon },
  { name: "Meetings", icon: UsersIcon },
  
];



const announcements = [
  {
    title: "Employee Recognition Program Launch",
    desc: "We're thrilled to announce the launch of...",
  },
  {
    title: "Company Town Hall Meeting",
    desc: "We'll come together to discuss our achi...",
  },
];

const attendanceData = [
  {
    date: "Jan 1, 2025",
    punchIn: "09:43 AM",
    punchOut: "06:34 PM",
    location: "In Range",
  },
  {
    date: "Jan 2, 2025",
    punchIn: "09:43 AM",
    punchOut: "06:34 PM",
    location: "In Range",
  },
  {
    date: "Jan 3, 2025",
    punchIn: "09:28 AM",
    punchOut: "06:34 PM",
    location: "In Range",
  },
  {
    date: "Jan 4, 2025",
    punchIn: "09:33 AM",
    punchOut: "06:32 PM",
    location: "Out of Range",
  },
];

function Sidebar() {
  return (
    <aside className="w-64 bg-white h-screen border-r flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 p-6">
          <UserCircleIcon className="w-12 h-12 text-gray-400" />
          <div>
            <div className="font-semibold">Akshita Nayar</div>
            <div className="text-xs text-gray-400">CRM</div>
          </div>
        </div>
        <nav className="px-4">
          <ul className="space-y-2">
            {sidebarLinks.map((link) =>
              link.dropdown ? (
                <li key={link.name}>
                  <div className="flex items-center justify-between cursor-pointer hover:bg-gray-100 rounded px-2 py-2">
                    <div className="flex items-center gap-2">
                      <link.icon className="w-5 h-5 text-gray-400" />
                      <span>{link.name}</span>
                    </div>
                    <ChevronDownIcon className="w-4 h-4 text-gray-400" />
                  </div>
                  <ul className="ml-8 mt-1 space-y-1">
                    {link.dropdown.map((sublink) => (
                      <li
                        key={sublink.name}
                        className="text-sm text-gray-600 hover:text-black cursor-pointer"
                      >
                        {sublink.name}
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li
                  key={link.name}
                  className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded px-2 py-2"
                >
                  <link.icon className="w-5 h-5 text-gray-400" />
                  <span>{link.name}</span>
                </li>
              )
            )}
            <li className="mt-4 text-xs text-gray-400 px-2">PERSONALIZED TABS</li>
            
          </ul>
        </nav>
      </div>
      <div className="px-4 pb-6 space-y-2">
        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded px-2 py-2">
          <Cog6ToothIcon className="w-5 h-5 text-gray-400" />
          <span>Settings</span>
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded px-2 py-2">
          <QuestionMarkCircleIcon className="w-5 h-5 text-gray-400" />
          <span>Help</span>
        </div>
        <div className="flex items-center gap-2 text-red-500 cursor-pointer hover:bg-red-50 rounded px-2 py-2">
          <ArrowRightOnRectangleIcon className="w-5 h-5" />
          <span>Logout Account</span>
        </div>
      </div>
    </aside>
  );
}

function Header() {
  return (
    <header className="flex items-center justify-between px-8 py-6 bg-white border-b">
      <div className="flex items-center gap-4">
        <button className="p-2 rounded hover:bg-gray-100">
          <ChevronDownIcon className="w-6 h-6 text-gray-400" />
        </button>
        <div className="text-lg font-semibold">Monday, November 29</div>
      </div>
      <div></div>
    </header>
  );
}

function StatsCards() {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      <div className="bg-white rounded-xl shadow-sm border p-4 flex flex-col items-center">
        <div className="text-xs text-gray-400 mb-1">Punch In</div>
        <div className="text-2xl font-semibold">7:14 AM</div>
        <CheckCircleIcon className="w-6 h-6 text-green-500 mt-2" />
      </div>
      <div className="bg-white rounded-xl shadow-sm border p-4 flex flex-col items-center">
        <div className="text-xs text-gray-400 mb-1">Punch Out</div>
        <div className="text-2xl font-semibold">3:04 PM</div>
        <CheckCircleIcon className="w-6 h-6 text-red-500 mt-2" />
      </div>
      <div className="bg-white rounded-xl shadow-sm border p-4 flex flex-col items-center">
        <div className="text-xs text-gray-400 mb-1">Daily Working Hours</div>
        <div className="text-2xl font-semibold">9:04 Hrs</div>
        <ClockIcon className="w-6 h-6 text-gray-400 mt-2" />
      </div>
      <div className="bg-white rounded-xl shadow-sm border p-4 flex flex-col items-center">
        <div className="text-xs text-gray-400 mb-1">Total leave taken</div>
        <div className="text-2xl font-semibold">4</div>
        <div className="flex gap-2 mt-2 text-xs">
          <span className="text-green-600">Paid 1</span>
          <span className="text-gray-400">|</span>
          <span className="text-red-500">Unpaid 3</span>
        </div>
      </div>
    </div>
  );
}

function TaskCard() {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-4 mb-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <input type="checkbox" checked readOnly className="accent-green-500" />
          <span className="font-semibold">Today Task</span>
        </div>
        <button className="w-6 h-6 flex items-center justify-center rounded hover:bg-gray-100">
          <PlusIcon className="w-5 h-5 text-gray-400" />
        </button>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <div className="font-medium">New social media post <span className="ml-2 text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded">Marketing</span></div>
          <div className="text-xs text-gray-400 mt-1">Sed mi ac ac sagittis mi. Interdum varius cursus non lorem metus.</div>
          <div className="text-xs text-gray-400 mt-2 flex items-center gap-1">
            <CalendarIcon className="w-4 h-4" /> Feb 12
          </div>
        </div>
        <a href="#" className="text-xs text-blue-500 hover:underline">View more &gt;</a>
      </div>
    </div>
  );
}

function MeetingsCard() {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-4 mb-4">
      <div className="font-semibold mb-2">Scheduled Meetings</div>
      <div>
        <div className="text-blue-700 font-medium mb-1">BMA WEB BACKEND DISCUSSION</div>
        <div className="text-xs text-gray-400 mb-2">2 March · 9:00 AM – 12:00 PM</div>
        <button className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 text-sm">RSVP Now</button>
      </div>
    </div>
  );
}

function AnnouncementsCard() {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-4 mb-4">
      <div className="font-semibold mb-2">Holidays & Announcements</div>
      <ul>
        {announcements.map((item, idx) => (
          <li key={idx} className="mb-2">
            <div className="font-medium">{item.title}</div>
            <div className="text-xs text-gray-400">{item.desc}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AttendanceTable() {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-4 mt-4">
      <div className="font-semibold mb-2">Attendance History</div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-400 text-xs">
            <th className="text-left py-2">Date</th>
            <th className="text-left py-2">Punch In Time</th>
            <th className="text-left py-2">Punch out Time</th>
            <th className="text-left py-2">Location</th>
          </tr>
        </thead>
        <tbody>
          {attendanceData.map((row, idx) => (
            <tr key={idx} className="border-t">
              <td className="py-2 flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-gray-400" />
                {row.date}
              </td>
              <td className="py-2">{row.punchIn}</td>
              <td className="py-2">{row.punchOut}</td>
              <td className="py-2 flex items-center gap-2">
                <MapPinIcon className="w-4 h-4" />
                <span
                  className={`px-2 py-0.5 rounded text-xs ${
                    row.location === "In Range"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {row.location}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Extra icons
function PlusIcon(props) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}
function ClockIcon(props) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx={12} cy={12} r={10} stroke="currentColor" strokeWidth={2} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
    </svg>
  );
}

function MainContent() {
  return (
    <main className="flex-1 bg-gray-50 min-h-screen p-8">
      <StatsCards />
      <div className="grid grid-cols-3 gap-4">
        <div>
          <TaskCard />
        </div>
        <div>
          <MeetingsCard />
        </div>
        <div>
          <AnnouncementsCard />
        </div>
      </div>
      <AttendanceTable />
    </main>
  );
}

export default function App() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <MainContent />
      </div>
    </div>
  );
}
