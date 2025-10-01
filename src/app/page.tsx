import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-400 to-purple-500">
      <h1 className="text-4xl font-bold text-white mb-6">JEE Exam Practice</h1>
      <p className="text-white mb-8 text-center max-w-md">
        Test yourself with mock JEE questions. Improve your skills and track your progress.
      </p>
      <Link
        href="/dashboard"
        className="px-6 py-3 bg-white text-blue-600 font-bold rounded-lg shadow hover:bg-gray-200"
      >
        Start Practicing
      </Link>
    </main>
  );
}