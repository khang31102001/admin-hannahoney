import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  status: "published" | "draft" | "archived"
  author: string
  publishDate: string
  readTime: string
}

const samplePosts: BlogPost[] = [
  {
    id: "1",
    title: "The Health Benefits of Raw Honey",
    excerpt: "Discover the amazing health benefits of consuming raw, unprocessed honey...",
    status: "published",
    author: "Admin",
    publishDate: "2024-01-15",
    readTime: "5 min"
  },
  {
    id: "2",
    title: "How Bees Make Honey: A Complete Guide",
    excerpt: "Learn about the fascinating process of how bees transform nectar into honey...",
    status: "published",
    author: "Admin",
    publishDate: "2024-01-10",
    readTime: "8 min"
  },
  {
    id: "3",
    title: "Honey Recipes for Winter",
    excerpt: "Warm up your winter with these delicious honey-based recipes...",
    status: "draft",
    author: "Admin",
    publishDate: "2024-01-20",
    readTime: "6 min"
  }
]

export default function BlogManagement() {
  const [posts] = useState<BlogPost[]>(samplePosts)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusBadge = (status: BlogPost["status"]) => {
    switch (status) {
      case "published":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Published</Badge>
      case "draft":
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Draft</Badge>
      case "archived":
        return <Badge variant="secondary" className="bg-gray-100 text-gray-800">Archived</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Blog Management</h2>
          <p className="text-muted-foreground">
            Create and manage your blog content
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Post
        </Button>
      </div>

      <div className="flex items-center space-x-2">
        <Search className="w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search blog posts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>

      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg">{post.title}</CardTitle>
                  <CardDescription className="mt-2">
                    {post.excerpt}
                  </CardDescription>
                </div>
                {getStatusBadge(post.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>By {post.author}</span>
                  <span>•</span>
                  <span>{post.publishDate}</span>
                  <span>•</span>
                  <span>{post.readTime} read</span>
                </div>

                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="destructive" size="sm">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No blog posts found</p>
        </div>
      )}
    </div>
  )
}