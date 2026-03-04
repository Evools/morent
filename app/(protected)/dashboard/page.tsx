import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Activity, ArrowUpRight, CreditCard, TrendingUp, Users } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();
  const userCount = await prisma.user.count();

  const stats = [
    { label: "Total Users", value: userCount.toString(), icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Revenue", value: "$12,450", icon: CreditCard, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Active Now", value: "842", icon: Activity, color: "text-green-500", bg: "bg-green-500/10" },
    { label: "Growth", value: "+12.5%", icon: TrendingUp, color: "text-orange-500", bg: "bg-orange-500/10" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Analytics Overview</h1>
        <p className="text-gray-500">Track and manage your platform performance in real-time.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-[#0d0d0d] border border-white/5 p-6 rounded-2xl hover:border-white/10 transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <button className="p-1 hover:bg-white/5 rounded-lg text-gray-500 transition-colors">
                <ArrowUpRight size={20} />
              </button>
            </div>
            <p className="text-sm text-gray-500 font-medium mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Large Card Example */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#0d0d0d] border border-white/5 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/5 flex justify-between items-center">
            <h3 className="font-semibold text-white">Project Performance</h3>
            <div className="flex gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-lg text-xs text-gray-400">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                Completed
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-lg text-xs text-gray-400">
                <div className="w-2 h-2 rounded-full bg-purple-500" />
                In Progress
              </div>
            </div>
          </div>
          <div className="p-12 flex items-center justify-center">
            <div className="w-full h-48 bg-gradient-to-t from-blue-500/5 to-transparent rounded-xl border border-dashed border-white/10 flex items-center justify-center text-sm text-gray-600">
              Chart visualization would go here
            </div>
          </div>
        </div>

        <div className="bg-[#0d0d0d] border border-white/5 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xs font-medium text-gray-400 shrink-0">
                  JD
                </div>
                <div>
                  <p className="text-sm text-white font-medium">New user joined</p>
                  <p className="text-xs text-gray-500">2 minutes ago</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-colors">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
}
