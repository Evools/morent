import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center space-y-8 p-8">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-white tracking-tight">Morent Portal</h1>
        <p className="text-gray-400 text-lg">Premium Vehicle Management System</p>
      </div>
      
      <div className="flex gap-4">
        <Link href="/login" className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all active:scale-95 shadow-lg shadow-blue-600/20">
          Sign In
        </Link>
        <Link href="/register" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/10 transition-all active:scale-95">
          Create Account
        </Link>
      </div>

      <div className="mt-12 text-center text-gray-600 text-sm">
        <p>Built with Next.js 15, Prisma 7 & Auth.js 5</p>
      </div>
    </div>
  );
}
