"use client";

import { Bell, Heart, Settings } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Button from "./ui/Button";
import SearchInput from "./ui/SearchInput";

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-slate-100 px-6 py-4 md:px-8">
      <div className="contaner mx-auto flex items-center justify-between gap-8">
        <div className="flex items-center gap-8 w-full max-w-2xl">
          <Link
            href="/"
            className="text-blue-600 text-3xl font-bold tracking-tight shrink-0"
          >
            MORENT
          </Link>

          <div className="flex-1 w-full hidden md:block">
            <SearchInput placeholder="Search something here" />
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-5">
          <Button
            variant="secondary"
            size="icon"
            className="hidden sm:flex border border-slate-200 rounded-full text-slate-500"
          >
            <Heart size={20} />
          </Button>

          <div className="relative">
            <Button
              variant="secondary"
              size="icon"
              className="border border-slate-200 rounded-full text-slate-500"
            >
              <Bell size={20} />
            </Button>
            <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
          </div>

          <Button
            variant="secondary"
            size="icon"
            className="hidden sm:flex border border-slate-200 rounded-full text-slate-500"
          >
            <Settings size={20} />
          </Button>

          <div className="ml-2 cursor-pointer transition-transform hover:scale-105">
            <Image
              src="/avatar.webp"
              alt="User Avatar"
              width={34}
              height={34}
              className="rounded-full border border-slate-200"
            />
          </div>
        </div>
      </div>

      <div className="mt-4 md:hidden">
        <SearchInput placeholder="Search something here" />
      </div>
    </header>
  );
}
