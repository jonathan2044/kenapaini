import { AdminLayout } from "@/components/AdminLayout";
import { MOCK_ARTICLES } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Plus, Search, MoreHorizontal, Eye, Edit, Trash } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold tracking-tight">Articles</h1>
          <p className="text-muted-foreground mt-1">Manage your content and explanations.</p>
        </div>
        <Link href="/admin/articles/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> New Article
          </Button>
        </Link>
      </div>

      <div className="bg-card rounded-xl border shadow-sm">
        <div className="p-4 border-b flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search articles..." className="pl-9" />
          </div>
          <div className="flex gap-2">
             <Button variant="outline" size="sm">Filter</Button>
             <Button variant="outline" size="sm">Sort</Button>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[400px]">Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Views</TableHead>
              <TableHead>Published</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_ARTICLES.map((article) => (
              <TableRow key={article.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-muted overflow-hidden flex-shrink-0">
                      <img src={article.coverImage} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="line-clamp-1">{article.title}</div>
                      <div className="text-xs text-muted-foreground">{article.slug}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={article.status === 'published' ? 'default' : 'secondary'} className="capitalize">
                    {article.status}
                  </Badge>
                </TableCell>
                <TableCell>{article.author}</TableCell>
                <TableCell>
                   <div className="flex items-center gap-1">
                     <Eye className="h-3 w-3 text-muted-foreground" />
                     {article.views.toLocaleString()}
                   </div>
                </TableCell>
                <TableCell>{new Date(article.publishedAt).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" /> View Live
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash className="mr-2 h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
}
