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
  UsersIcon,
  ArrowRightOnRectangleIcon,
  MapPinIcon,
  MegaphoneIcon,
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
    <aside className="w-64 bg-white h-screen border-r border-neutral-200 flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 p-6">
          <UserCircleIcon className="w-12 h-12 text-neutral-400" />
          <div>
            <div className="font-semibold">Akshita Nayar</div>
            <div className="text-xs text-neutral-400">CRM</div>
          </div>
        </div>
        <nav className="px-4">
          <ul className="space-y-2">
            {sidebarLinks.map((link) =>
              link.dropdown ? (
                <li key={link.name}>
                  <div className="flex items-center justify-between cursor-pointer hover:bg-neutral-100 rounded px-2 py-2">
                    <div className="flex items-center gap-2">
                      <link.icon className="w-5 h-5 text-neutral-400" />
                      <span>{link.name}</span>
                    </div>
                    <ChevronDownIcon className="w-4 h-4 text-neutral-400" />
                  </div>
                  <ul className="ml-8 mt-1 space-y-1">
                    {link.dropdown.map((sublink) => (
                      <li
                        key={sublink.name}
                        className="text-sm text-neutral-600 hover:text-black cursor-pointer"
                      >
                        {sublink.name}
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li
                  key={link.name}
                  className="flex items-center gap-2 cursor-pointer hover:bg-neutral-100 rounded px-2 py-2"
                >
                  <link.icon className="w-5 h-5 text-neutral-400" />
                  <span>{link.name}</span>
                </li>
              )
            )}
            <li className="mt-4 text-xs text-neutral-400 px-2">PERSONALIZED TABS</li>
            
          </ul>
        </nav>
      </div>
      <div className="px-4 pb-6 space-y-2">
        <div className="flex items-center gap-2 cursor-pointer hover:bg-neutral-100 rounded px-2 py-2">
          <Cog6ToothIcon className="w-5 h-5 text-neutral-400" />
          <span>Settings</span>
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:bg-neutral-100 rounded px-2 py-2">
          <QuestionMarkCircleIcon className="w-5 h-5 text-neutral-400" />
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
    <header className="flex items-center justify-between px-8 py-6 bg-white border-b border-neutral-200">
      <div className="flex items-center gap-4">
        <button className="p-2 rounded hover:bg-neutral-100">
          <ChevronDownIcon className="w-6 h-6 text-neutral-400" />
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
      {/* Punch In */}
      <div className="bg-white rounded-xl border border-neutral-200 p-4">
        <div className="flex items-center justify-between text-xs text-neutral-500">
          <span>Punch In</span>
          <CheckCircleIcon className="w-4 h-4 text-green-500" />
        </div>
        <div className="mt-3 text-xl font-semibold text-neutral-900">7:14 AM</div>
      </div>

      {/* Punch Out */}
      <div className="bg-white rounded-xl border border-neutral-200 p-4">
        <div className="flex items-center justify-between text-xs text-neutral-500">
          <span>Punch Out</span>
          <ArrowRightOnRectangleIcon className="w-4 h-4 text-rose-500" />
        </div>
        <div className="mt-3 text-xl font-semibold text-neutral-900">3:04 PM</div>
      </div>

      {/* Daily Working Hours */}
      <div className="bg-white rounded-xl border border-neutral-200 p-4">
        <div className="flex items-center justify-between text-xs text-neutral-500">
          <span>Daily Working Hours</span>
          <ClockIcon className="w-4 h-4 text-neutral-500" />
        </div>
        <div className="mt-3 text-xl font-semibold text-neutral-900">9:04 Hrs</div>
      </div>

      {/* Total leave taken */}
      <div className="bg-white rounded-xl border border-neutral-200 p-4">
        <div className="flex items-center justify-between">
          <div className="text-xs text-neutral-500">Total leave taken</div>
          <div className="text-2xl font-semibold text-neutral-900">4</div>
        </div>
        <div className="mt-3 text-[11px] flex items-center gap-4 text-neutral-500">
          <span>
            Paid <span className="text-blue-600 font-medium">1</span>
          </span>
          <span>
            Unpaid <span className="text-rose-500 font-medium">3</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function TaskCard() {
  return (
    <div className="bg-white rounded-xl shadow-none border border-neutral-200 p-4 mb-4">
      <div className="flex items-center justify-between mb-3 pb-3 border-b">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-neutral-100 text-green-600 flex items-center justify-center">
            <CheckIcon className="w-3.5 h-3.5" />
          </div>
          <span className="font-semibold">Today Task</span>
        </div>
        <button className="w-6 h-6 flex items-center justify-center rounded border border-neutral-200 hover:bg-neutral-100">
          <PlusIcon className="w-4 h-4 text-neutral-400" />
        </button>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <div className="font-medium">New social media post <span className="ml-2 text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded">Marketing</span></div>
          <div className="text-xs text-neutral-400 mt-1">Sed mi ac ac sagittis mi. Interdum varius cursus non lorem metus.</div>
          <div className="text-xs text-neutral-400 mt-2 flex items-center gap-1">
            <CalendarIcon className="w-4 h-4" /> Feb 12
          </div>
        </div>
        <button type="button" className="text-xs text-neutral-500 hover:underline">View more &gt;</button>
      </div>
    </div>
  );
}

function MeetingsCard() {
  return (
    <div className="bg-white rounded-xl shadow-none border border-neutral-200 p-4 mb-4">
      <div className="flex items-center gap-2 mb-3 pb-3 border-b">
        <div className="w-6 h-6 rounded-md bg-neutral-100 text-neutral-500 flex items-center justify-center">
          <CalendarIcon className="w-4 h-4" />
        </div>
        <div className="font-semibold">Scheduled Meetings</div>
      </div>
      <div>
        <div className="text-blue-600 font-medium mb-1">BMA WEB BACKEND DISCUSSION</div>
        <div className="text-xs text-neutral-400 mb-2">2 March · 9:00 AM – 12:00 PM</div>
        <button className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 text-sm">RSVP Now</button>
      </div>
    </div>
  );
}

function AnnouncementsCard() {
  return (
    <div className="bg-white rounded-xl shadow-none border border-neutral-200 p-4 mb-4">
      <div className="flex items-center gap-2 mb-3 pb-3 border-b">
        <div className="w-6 h-6 rounded-md bg-neutral-100 text-neutral-500 flex items-center justify-center">
          <MegaphoneIcon className="w-4 h-4" />
        </div>
        <div className="font-semibold">Holidays & Announcements</div>
      </div>
      <ul>
        {announcements.map((item, idx) => (
          <li key={idx} className="py-2 border-b last:border-b-0">
            <div className="flex items-start gap-2">
              <MegaphoneIcon className="w-4 h-4 text-neutral-400 mt-0.5" />
              <div>
                <div className="font-medium">{item.title}</div>
                <div className="text-xs text-neutral-400">{item.desc}</div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AttendanceTable() {
  return (
    <div className="bg-white rounded-xl shadow-none border border-neutral-200 p-4 mt-4">
      <div className="font-semibold mb-2">Attendance History</div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-400 text-xs">
            <th className="text-left py-2 text-neutral-400">Date</th>
            <th className="text-left py-2 text-neutral-400">Punch In Time</th>
            <th className="text-left py-2 text-neutral-400">Punch out Time</th>
            <th className="text-left py-2 text-neutral-400">Location</th>
          </tr>
        </thead>
        <tbody>
          {attendanceData.map((row, idx) => (
            <tr key={idx} className="border-t">
              <td className="py-2 flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-neutral-400" />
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
function CheckIcon(props) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function MainContent() {
  return (
    <main className="flex-1 bg-neutral-50 min-h-screen p-8">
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
    <div className="flex h-screen bg-neutral-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <MainContent />
      </div>
    </div>
  );
}
