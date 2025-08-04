import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, FileText, TrendingUp, Users } from "lucide-react"

export default function Dashboard() {
  const stats = [
    {
      title: "Honey Products",
      value: "24",
      description: "Active products",
      icon: Package,
      trend: "+12%"
    },
    {
      title: "Blog Posts",
      value: "18",
      description: "Published articles",
      icon: FileText,
      trend: "+8%"
    },
    {
      title: "Monthly Sales",
      value: "$2,350",
      description: "This month",
      icon: TrendingUp,
      trend: "+15%"
    },
    {
      title: "Customers",
      value: "156",
      description: "Active customers",
      icon: Users,
      trend: "+5%"
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">
          Overview of your honey business and blog performance
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
              <div className="flex items-center pt-1">
                <span className="text-xs text-green-600 font-medium">
                  {stat.trend}
                </span>
                <span className="text-xs text-muted-foreground ml-1">
                  from last month
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest updates in your honey business
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="text-sm">New honey product "Wildflower" added</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <p className="text-sm">Blog post "Benefits of Raw Honey" published</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <p className="text-sm">Inventory updated for "Acacia Honey"</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks for managing your business
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <button className="w-full text-left p-2 hover:bg-muted rounded-md text-sm">
                + Add new honey product
              </button>
              <button className="w-full text-left p-2 hover:bg-muted rounded-md text-sm">
                + Create blog post
              </button>
              <button className="w-full text-left p-2 hover:bg-muted rounded-md text-sm">
                📊 View sales report
              </button>
              <button className="w-full text-left p-2 hover:bg-muted rounded-md text-sm">
                📦 Update inventory
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}