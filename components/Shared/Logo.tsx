import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 font-bold tracking-tight"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-lg text-white shadow-lg">
        AI
      </div>

      <div className="flex flex-col leading-none">
        <span className="text-lg font-bold text-white">
          SupportAI
        </span>

        <span className="text-xs text-zinc-400">
          Customer Support
        </span>
      </div>
    </Link>
  );
}