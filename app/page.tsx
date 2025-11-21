import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border glass">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-accent" />
              <span className="text-xl font-bold text-foreground">
                Career Agent
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/signup">
                <Button variant="secondary">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-20">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-quantum-cyan via-nebula-purple to-quantum-cyan bg-clip-text text-transparent">
              Your AI-Powered Career Mission Control
            </h1>
            <p className="text-xl text-muted-foreground">
              Discover perfect job matches, generate tailored applications, and
              track your career journey with intelligent automation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/signup">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Launch Your Search
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="text-lg px-8">
                View Demo
              </Button>
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full max-w-6xl">
            <Card className="p-6 glass glass-hover">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-lg bg-quantum-cyan/20 flex items-center justify-center text-quantum-cyan text-2xl">
                  🎯
                </div>
                <h3 className="text-xl font-semibold">Smart Job Matching</h3>
                <p className="text-muted-foreground">
                  AI analyzes your skills and experience to find the perfect job
                  opportunities with match scores and reasoning.
                </p>
              </div>
            </Card>

            <Card className="p-6 glass glass-hover">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-lg bg-nebula-purple/20 flex items-center justify-center text-nebula-purple text-2xl">
                  ✨
                </div>
                <h3 className="text-xl font-semibold">Auto-Generate Applications</h3>
                <p className="text-muted-foreground">
                  Create tailored resumes and compelling cover letters for each
                  job in seconds using advanced LLMs.
                </p>
              </div>
            </Card>

            <Card className="p-6 glass glass-hover">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-lg bg-success/20 flex items-center justify-center text-success text-2xl">
                  📊
                </div>
                <h3 className="text-xl font-semibold">Track Everything</h3>
                <p className="text-muted-foreground">
                  Monitor applications, interviews, and offers in one unified
                  dashboard with actionable insights.
                </p>
              </div>
            </Card>
          </div>

          {/* Tech Stack Badge */}
          <div className="mt-16 p-6 glass rounded-lg">
            <p className="text-sm text-muted-foreground mb-3">Powered by</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <span className="px-3 py-1 text-xs rounded-full bg-deep-space/50 border border-quantum-cyan/30 text-quantum-cyan">
                Next.js 15
              </span>
              <span className="px-3 py-1 text-xs rounded-full bg-deep-space/50 border border-nebula-purple/30 text-nebula-purple">
                Ollama
              </span>
              <span className="px-3 py-1 text-xs rounded-full bg-deep-space/50 border border-quantum-cyan/30 text-quantum-cyan">
                Groq
              </span>
              <span className="px-3 py-1 text-xs rounded-full bg-deep-space/50 border border-nebula-purple/30 text-nebula-purple">
                Prisma
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>Career Agent &copy; 2025. Your AI career companion.</p>
        </div>
      </footer>
    </div>
  );
}
