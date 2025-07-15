import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingCart, 
  Users, 
  Package,
  Receipt,
  BarChart3,
  Calendar
} from "lucide-react";

const stats = [
  {
    title: "Today's Sales",
    value: "$2,847.50",
    change: "+12.5%",
    icon: DollarSign,
    color: "text-success"
  },
  {
    title: "Transactions",
    value: "89",
    change: "+8.2%",
    icon: Receipt,
    color: "text-primary"
  },
  {
    title: "Products Sold",
    value: "247",
    change: "+15.3%",
    icon: Package,
    color: "text-warning"
  },
  {
    title: "Customers",
    value: "76",
    change: "+4.7%",
    icon: Users,
    color: "text-success"
  }
];

const recentSales = [
  { id: "INV-001", customer: "John Doe", amount: "$45.99", time: "2 min ago" },
  { id: "INV-002", customer: "Jane Smith", amount: "$123.45", time: "5 min ago" },
  { id: "INV-003", customer: "Mike Johnson", amount: "$67.89", time: "12 min ago" },
  { id: "INV-004", customer: "Sarah Wilson", amount: "$89.99", time: "18 min ago" },
];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your store overview.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" />
            Today
          </Button>
          <Button className="gap-2 bg-gradient-primary">
            <ShoppingCart className="h-4 w-4" />
            Open POS
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-gradient-card border shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="flex items-center gap-1 text-sm">
                <TrendingUp className="h-3 w-3 text-success" />
                <span className="text-success font-medium">{stat.change}</span>
                <span className="text-muted-foreground">from yesterday</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Sales */}
        <Card className="lg:col-span-2 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5" />
              Recent Sales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSales.map((sale) => (
                <div key={sale.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div className="space-y-1">
                    <p className="font-medium text-foreground">{sale.id}</p>
                    <p className="text-sm text-muted-foreground">{sale.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">{sale.amount}</p>
                    <p className="text-sm text-muted-foreground">{sale.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start gap-3 h-12 bg-gradient-primary">
              <ShoppingCart className="h-5 w-5" />
              Start New Sale
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3 h-12">
              <Package className="h-5 w-5" />
              Add Product
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3 h-12">
              <Users className="h-5 w-5" />
              Add Customer
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3 h-12">
              <BarChart3 className="h-5 w-5" />
              View Reports
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}