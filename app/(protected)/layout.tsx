import { auth, signOut } from "@/auth";
import { ChevronRight, LayoutDashboard, LogOut, Menu, Settings, Users } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-gray-400 font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-[#0d0d0d] flex-col hidden md:flex">
        <div className="p-6">
          <div className="flex items-center gap-3 text-white mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold">
              M
            </div>
            <span className="text-xl font-bold tracking-tight">Morent</span>
          </div>

          <nav className="space-y-1">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-4 py-3 text-blue-400 bg-blue-400/10 rounded-xl transition-all"
            >
              <LayoutDashboard size={20} />
              <span className="font-medium">Dashboard</span>
            </Link>
            <Link
              href="#"
              className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl transition-all"
            >
              <Users size={20} />
              <span className="font-medium">Users</span>
            </Link>
            <Link
              href="#"
              className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl transition-all"
            >
              <Settings size={20} />
              <span className="font-medium">Settings</span>
            </Link>
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-white/5">
          <form
            action={async () => {
              "use server";
              await signOut();
            }}
          >
            <button className="flex items-center gap-3 px-4 py-3 w-full hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-all text-gray-500">
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-white/5 bg-[#0d0d0d] flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-gray-400">
              <Menu size={24} />
            </button>
            <div className="flex items-center text-sm gap-2">
              <span className="text-gray-500">Pages</span>
              <ChevronRight size={14} className="text-gray-600" />
              <span className="text-white">Dashboard</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-xs text-gray-500">Welcome back,</p>
              <p className="text-sm font-medium text-white">{session.user?.email}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 border border-white/10" />
          </div>
        </header>

        {/* Page Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
