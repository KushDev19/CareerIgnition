import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Mission Control</h1>
        <p className="text-muted-foreground">
          Your AI-powered career command center
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-quantum-cyan">24</div>
            <p className="text-sm text-muted-foreground">Total Applications</p>
          </CardContent>
        </Card>
        <Card className="glass">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-warning">8</div>
            <p className="text-sm text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
        <Card className="glass">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-nebula-purple">5</div>
            <p className="text-sm text-muted-foreground">Interviews</p>
          </CardContent>
        </Card>
        <Card className="glass">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-success">2</div>
            <p className="text-sm text-muted-foreground">Offers</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="glass">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest job search activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-surface">
              <div className="flex-1">
                <p className="font-medium">Applied to Senior Developer at TechCorp</p>
                <p className="text-sm text-muted-foreground">2 hours ago</p>
              </div>
              <Badge variant="secondary">Applied</Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-surface">
              <div className="flex-1">
                <p className="font-medium">Interview scheduled with StartupXYZ</p>
                <p className="text-sm text-muted-foreground">1 day ago</p>
              </div>
              <Badge variant="purple">Interview</Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-surface">
              <div className="flex-1">
                <p className="font-medium">New job match: Full Stack Engineer (95% match)</p>
                <p className="text-sm text-muted-foreground">2 days ago</p>
              </div>
              <Badge variant="success">Match</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
