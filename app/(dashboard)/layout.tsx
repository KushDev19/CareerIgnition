import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 border-r border-border glass">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <div className="h-8 w-8 rounded-lg bg-gradient-accent" />
            <span className="text-xl font-bold">Career Agent</span>
          </div>
          <nav className="space-y-2">
            <Link
              href="/dashboard"
              className="block px-4 py-2 rounded-lg hover:bg-surface transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/jobs"
              className="block px-4 py-2 rounded-lg hover:bg-surface transition-colors"
            >
              Jobs
            </Link>
            <Link
              href="/applications"
              className="block px-4 py-2 rounded-lg hover:bg-surface transition-colors"
            >
              Applications
            </Link>
            <Link
              href="/analytics"
              className="block px-4 py-2 rounded-lg hover:bg-surface transition-colors"
            >
              Analytics
            </Link>
            <Link
              href="/settings"
              className="block px-4 py-2 rounded-lg hover:bg-surface transition-colors"
            >
              Settings
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64">{children}</main>
    </div>
  );
}
