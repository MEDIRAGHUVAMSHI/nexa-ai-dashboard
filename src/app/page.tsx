
"use client";

import { useState } from "react";
import {
  LayoutDashboard, Users, BarChart3, Bot, Settings,
  Menu, Search, Bell, TrendingUp, UserPlus,
  Activity, Send, X, Sparkles, LogOut,
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis,
  YAxis, CartesianGrid, Tooltip, BarChart, Bar,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 12000, users: 120 },
  { month: "Feb", revenue: 18000, users: 180 },
  { month: "Mar", revenue: 15000, users: 160 },
  { month: "Apr", revenue: 24000, users: 240 },
  { month: "May", revenue: 21000, users: 220 },
  { month: "Jun", revenue: 32000, users: 310 },
  { month: "Jul", revenue: 38000, users: 390 },
];

const initialUsers = [
  { name: "John Smith", email: "john@example.com", role: "Admin", status: "Active" },
  { name: "Sarah Johnson", email: "sarah@example.com", role: "User", status: "Active" },
  { name: "Michael Brown", email: "michael@example.com", role: "Editor", status: "Pending" },
  { name: "Emily Davis", email: "emily@example.com", role: "User", status: "Active" },
  { name: "David Wilson", email: "david@example.com", role: "User", status: "Active" },
];

const navItems = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Analytics", icon: BarChart3 },
  { name: "Users", icon: Users },
  { name: "AI Assistant", icon: Bot },
  { name: "Settings", icon: Settings },
];

type Message = {
  role: "user" | "assistant";
  text: string;
};

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [chat, setChat] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hello! I'm your NexaAI assistant. Ask me about analytics, business performance, or artificial intelligence.",
    },
  ]);

  const filteredUsers = initialUsers.filter((user) =>
    `${user.name} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  async function sendMessage() {
    const question = message.trim();

    if (!question || loading) return;

    setChat((old) => [...old, { role: "user", text: question }]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
  message: question,
  dashboardData: {
    metrics: [
      { title: "Total Revenue", value: "$48,294", change: "+12.5%" },
      { title: "Total Users", value: "2,420", change: "+8.2%" },
      { title: "Active Sessions", value: "1,840", change: "+18.4%" },
      { title: "New Signups", value: "384", change: "+6.8%" },
    ],
    monthlyRevenue: revenueData,
    users: initialUsers,
  },
}),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setChat((old) => [
        ...old,
        { role: "assistant", text: data.reply },
      ]);
    } catch (error) {
      setChat((old) => [
        ...old,
        {
          role: "assistant",
          text: error instanceof Error
            ? error.message
            : "Unable to connect to AI. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const stats = [
    { title: "Total Revenue", value: "$48,294", change: "+12.5%", icon: TrendingUp },
    { title: "Total Users", value: "2,420", change: "+8.2%", icon: Users },
    { title: "Active Sessions", value: "1,840", change: "+18.4%", icon: Activity },
    { title: "New Signups", value: "384", change: "+6.8%", icon: UserPlus },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-800 bg-slate-900 p-5 transition-transform md:static md:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-600 p-2">
              <Sparkles size={23} />
            </div>
            <span className="text-xl font-bold">NexaAI</span>
          </div>
          <button className="md:hidden" onClick={() => setMobileOpen(false)}>
            <X />
          </button>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => {
                  setActive(item.name);
                  setMobileOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition ${active === item.name ? "bg-violet-600 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-4">
          <div className="mb-2 flex items-center gap-2 text-violet-400">
            <Sparkles size={17} />
            <span className="font-semibold">NexaAI Pro</span>
          </div>
          <p className="text-xs text-slate-400">
            Your intelligent business dashboard.
          </p>
        </div>

        <button className="mt-5 flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-white">
          <LogOut size={18} /> Sign out
        </button>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex h-20 items-center justify-between border-b border-slate-800 px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button className="md:hidden" onClick={() => setMobileOpen(true)}>
              <Menu />
            </button>
            <div>
              <h1 className="text-xl font-bold">{active}</h1>
              <p className="text-xs text-slate-500">Welcome to your workspace</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-slate-400 hover:text-white">
              <Bell size={20} />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 font-bold">
              N
            </div>
          </div>
        </header>

        <div className="space-y-7 p-5 md:p-8">
          {active === "Overview" && (
            <>
              <div>
                <h2 className="text-2xl font-bold">Dashboard Overview</h2>
                <p className="mt-1 text-sm text-slate-400">
                  Monitor your business performance at a glance.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-400">{stat.title}</span>
                        <Icon className="text-violet-400" size={21} />
                      </div>
                      <p className="mt-4 text-3xl font-bold">{stat.value}</p>
                      <p className="mt-2 text-sm text-emerald-400">{stat.change} this month</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-5 xl:grid-cols-3">
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 xl:col-span-2">
                  <h3 className="mb-5 font-semibold">Revenue Analytics</h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueData}>
                        <defs>
                          <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                        <XAxis dataKey="month" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #334155" }} />
                        <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fill="url(#revenueFill)" strokeWidth={3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                  <h3 className="mb-5 font-semibold">AI Insights</h3>
                  <div className="rounded-xl bg-violet-500/10 p-4">
                    <Sparkles className="mb-3 text-violet-400" />
                    <p className="font-semibold">Business growth</p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      Your sample dashboard shows positive revenue and user growth trends.
                    </p>
                  </div>
                  <button
                    onClick={() => setActive("AI Assistant")}
                    className="mt-5 w-full rounded-xl bg-violet-600 py-3 font-semibold hover:bg-violet-500"
                  >
                    Ask AI Assistant
                  </button>
                </div>
              </div>

              <UserTable users={initialUsers.slice(0, 4)} />
            </>
          )}

          {active === "Analytics" && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="mb-2 text-xl font-bold">Analytics Report</h2>
              <p className="mb-6 text-sm text-slate-400">Monthly user growth (sample data)</p>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                    <XAxis dataKey="month" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #334155" }} />
                    <Bar dataKey="users" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {active === "Users" && (
            <>
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div>
                  <h2 className="text-2xl font-bold">User Management</h2>
                  <p className="mt-1 text-sm text-slate-400">View and search dashboard users.</p>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2">
                  <Search size={18} className="text-slate-400" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search users..."
                    className="w-full bg-transparent text-sm outline-none sm:w-48"
                  />
                </div>
              </div>
              <UserTable users={filteredUsers} />
            </>
          )}

          {active === "AI Assistant" && (
            <div className="mx-auto max-w-3xl">
              <div className="mb-5">
                <h2 className="text-2xl font-bold">NexaAI Assistant</h2>
                <p className="mt-1 text-sm text-slate-400">Ask questions and get AI-powered responses.</p>
              </div>

              <div className="flex h-[550px] flex-col rounded-2xl border border-slate-800 bg-slate-900">
                <div className="flex items-center gap-3 border-b border-slate-800 p-4">
                  <div className="rounded-xl bg-violet-600 p-2"><Bot /></div>
                  <div>
                    <p className="font-semibold">NexaAI</p>
                    <p className="text-xs text-emerald-400">Gemini assistant</p>
                  </div>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto p-5">
                  {chat.map((item, index) => (
                    <div key={index} className={`flex ${item.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${item.role === "user" ? "bg-violet-600 text-white" : "bg-slate-800 text-slate-200"}`}>
                        {item.text}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <p className="text-sm text-violet-400">NexaAI is thinking...</p>
                  )}
                </div>

                <div className="flex gap-2 border-t border-slate-800 p-4">
                  <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") sendMessage();
                    }}
                    placeholder="Ask NexaAI anything..."
                    className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                  <button
                    onClick={sendMessage}
                    disabled={loading || !message.trim()}
                    className="rounded-xl bg-violet-600 px-4 disabled:opacity-40"
                  >
                    <Send size={19} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {active === "Settings" && (
            <div className="max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="text-xl font-bold">Settings</h2>
              <p className="mt-2 text-sm text-slate-400">Dashboard preferences demonstration.</p>
              <div className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">Workspace name</label>
                  <input defaultValue="NexaAI Workspace" className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 outline-none" />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-slate-300">Email notifications</label>
                  <select className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3">
                    <option>Enabled</option>
                    <option>Disabled</option>
                  </select>
                </div>
                <p className="text-xs text-slate-500">These settings are for demonstration and are not saved to a backend.</p>
              </div>
            </div>
          )}

          <footer className="border-t border-slate-800 pt-5 text-center text-xs text-slate-500">
            © 2026 NexaAI Dashboard. Built with Next.js and TypeScript.
          </footer>
        </div>
      </main>
    </div>
  );
}

function UserTable({
  users,
}: {
  users: { name: string; email: string; role: string; status: string }[];
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
      <div className="border-b border-slate-800 p-5">
        <h3 className="font-semibold">Recent Users</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-800/60 text-slate-400">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.email} className="border-t border-slate-800">
                <td className="p-4 font-medium">{user.name}</td>
                <td className="p-4 text-slate-400">{user.email}</td>
                <td className="p-4">{user.role}</td>
                <td className="p-4">
                  <span className={`rounded-full px-3 py-1 text-xs ${user.status === "Active" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"}`}>
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={4} className="p-6 text-center text-slate-400">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
