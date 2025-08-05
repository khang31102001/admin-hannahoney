"use client"

import { useState, useMemo } from "react"
import { UserTable } from "@/components/Users/user-table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Filter } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "user" | "moderator"
  status: "active" | "inactive" | "suspended"
  createdAt: string
  lastLogin: string
  avatar?: string
}

// Mock data
const mockUsers: User[] = [
  {
    id: "1",
    name: "Nguyễn Văn An",
    email: "nguyen.van.an@example.com",
    role: "admin",
    status: "active",
    createdAt: "2024-01-15",
    lastLogin: "2024-01-20",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "2",
    name: "Trần Thị Bình",
    email: "tran.thi.binh@example.com",
    role: "user",
    status: "active",
    createdAt: "2024-01-10",
    lastLogin: "2024-01-19",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "3",
    name: "Lê Minh Cường",
    email: "le.minh.cuong@example.com",
    role: "moderator",
    status: "inactive",
    createdAt: "2024-01-05",
    lastLogin: "2024-01-18",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "4",
    name: "Phạm Thị Dung",
    email: "pham.thi.dung@example.com",
    role: "user",
    status: "suspended",
    createdAt: "2024-01-01",
    lastLogin: "2024-01-17",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "5",
    name: "Hoàng Văn Em",
    email: "hoang.van.em@example.com",
    role: "user",
    status: "active",
    createdAt: "2023-12-20",
    lastLogin: "2024-01-16",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

export function UserManagement() {
  const [users] = useState<User[]>(mockUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesRole = roleFilter === "all" || user.role === roleFilter
      const matchesStatus = statusFilter === "all" || user.status === statusFilter

      return matchesSearch && matchesRole && matchesStatus
    })
  }, [users, searchTerm, roleFilter, statusFilter])

  const handleUserAction = (action: string, userId: string) => {
    console.log(`Action: ${action} for user: ${userId}`)
    // Implement actual actions here
  }

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-2 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Tìm kiếm theo tên hoặc email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="w-[140px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Vai trò" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả vai trò</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="moderator">Moderator</SelectItem>
              <SelectItem value="user">User</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="active">Hoạt động</SelectItem>
              <SelectItem value="inactive">Không hoạt động</SelectItem>
              <SelectItem value="suspended">Bị khóa</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Thêm người dùng
        </Button>
      </div>

      {/* Stats */}
      <div className="flex gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{filteredUsers.length}</Badge>
          <span>người dùng được tìm thấy</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">{users.filter((u) => u.status === "active").length}</Badge>
          <span>đang hoạt động</span>
        </div>
      </div>

      {/* User Table */}
      <UserTable users={filteredUsers} onAction={handleUserAction} />
    </div>
  )
}
