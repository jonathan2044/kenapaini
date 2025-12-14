import { AdminLayout } from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Save, Upload } from "lucide-react";
import { Link } from "wouter";

export default function AdminEditor() {
  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-3xl font-serif font-bold tracking-tight">New Article</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">Save Draft</Button>
            <Button className="gap-2">
              <Save className="h-4 w-4" /> Publish
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" placeholder="Article Title" className="text-lg font-bold" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slug">Slug</Label>
                  <Input id="slug" placeholder="article-slug-url" className="font-mono text-sm" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="excerpt">Excerpt</Label>
                  <Textarea id="excerpt" placeholder="Short description for SEO and cards..." className="h-20" />
                </div>
              </CardContent>
            </Card>

            <Card className="min-h-[500px]">
              <CardContent className="p-0 flex flex-col h-full">
                <div className="border-b p-2 flex gap-2 bg-muted/20">
                   <Button variant="ghost" size="sm" className="h-8">Bold</Button>
                   <Button variant="ghost" size="sm" className="h-8">Italic</Button>
                   <Button variant="ghost" size="sm" className="h-8">H1</Button>
                   <Button variant="ghost" size="sm" className="h-8">H2</Button>
                   <div className="w-px h-6 bg-border mx-2 self-center" />
                   <Button variant="ghost" size="sm" className="h-8">Link</Button>
                   <Button variant="ghost" size="sm" className="h-8">Quote</Button>
                </div>
                <Textarea 
                  className="flex-1 border-0 rounded-none resize-none p-6 font-mono text-sm focus-visible:ring-0" 
                  placeholder="# Write your masterpiece in Markdown..." 
                />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <Label>Cover Image</Label>
                <div className="aspect-video bg-muted rounded-md border-2 border-dashed flex items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors">
                  <div className="text-center text-muted-foreground">
                    <Upload className="h-8 w-8 mx-auto mb-2" />
                    <span className="text-sm">Click to upload</span>
                  </div>
                </div>
                <Input placeholder="Or enter image URL..." />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <Label>Tags</Label>
                  <Input placeholder="Add tags separated by comma..." />
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Badge variant="secondary">Sains <button className="ml-1 hover:text-destructive">×</button></Badge>
                    <Badge variant="secondary">Viral <button className="ml-1 hover:text-destructive">×</button></Badge>
                  </div>
                </div>
                
                <div className="space-y-2 pt-4 border-t">
                  <Label>Author</Label>
                  <Input placeholder="Author Name" defaultValue="Admin" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
