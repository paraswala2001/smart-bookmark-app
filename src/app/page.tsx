import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">
        Smart Bookmark App 🚀
      </h1>

      <Link
        href="/login"
        className="px-6 py-3 rounded-md bg-black text-white hover:bg-gray-800 transition"
      >
        Login
      </Link>
    </main>
  );
}
