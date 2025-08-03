// Update this page (the content is just a fallback if you fail to update the page)

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Package, FileText, Settings } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">🍯 Honey Business Management</h1>
          <p className="text-xl text-muted-foreground">Manage your honey products and blog content</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Settings className="h-6 w-6 text-primary" />
                <CardTitle>Admin Dashboard</CardTitle>
              </div>
              <CardDescription>
                Overview and analytics of your business
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/admin">
                <Button className="w-full">
                  Go to Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Package className="h-6 w-6 text-primary" />
                <CardTitle>Honey Products</CardTitle>
              </div>
              <CardDescription>
                Manage your honey inventory and products
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/admin/honey">
                <Button className="w-full" variant="secondary">
                  Manage Products
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <FileText className="h-6 w-6 text-primary" />
                <CardTitle>Blog Management</CardTitle>
              </div>
              <CardDescription>
                Create and manage blog content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/admin/blog">
                <Button className="w-full" variant="secondary">
                  Manage Blog
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
