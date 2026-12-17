import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <h1 className="text-7xl font-bold text-primary">404</h1>

        <h2 className="mt-4 text-3xl font-semibold">
          Page Not Found
        </h2>

        <p className="mt-3 text-gray-600">
          The page you are looking for doesn't exist or has been moved.
        </p>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center rounded-lg bg-primary px-6 py-3 text-white hover:opacity-90 transition"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </main>
  );
}