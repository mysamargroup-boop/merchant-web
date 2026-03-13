"use client"

import { useState } from "react";
import { INITIAL_PRODUCTS } from "@/lib/data-mock";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  EyeOff,
  Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

export default function AdminProductsPage() {
  const [products] = useState(INITIAL_PRODUCTS);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-headline text-slate-900">Inventory Management</h1>
          <p className="text-slate-500 text-sm">Manage your catalog, stock, and wholesale prices.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
            <Download className="h-4 w-4" /> Bulk Export
          </Button>
          <Button size="sm" className="bg-primary hover:bg-primary/90 gap-2">
            <Plus className="h-4 w-4" /> Add Product
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="p-4 border-b flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50/50">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9 h-9 bg-white border-slate-200" placeholder="Search by name, SKU..." />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button variant="outline" size="sm" className="w-full sm:w-auto gap-2 bg-white">
              <Filter className="h-4 w-4" /> Filter
            </Button>
          </div>
        </div>

        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="font-bold">Product</TableHead>
              <TableHead className="font-bold">Category</TableHead>
              <TableHead className="font-bold">Wholesale (₹)</TableHead>
              <TableHead className="font-bold">Stock</TableHead>
              <TableHead className="font-bold">Status</TableHead>
              <TableHead className="text-right font-bold w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} className="hover:bg-slate-50/50">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded border bg-slate-50 flex items-center justify-center relative overflow-hidden">
                      <img src={product.imageUrl} alt="" className="object-contain h-8 w-8" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm line-clamp-1">{product.name}</span>
                      <span className="text-[10px] text-slate-400 font-medium">SKU: {product.id.toUpperCase()}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="text-[10px] font-bold uppercase">{product.category}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-bold text-primary">₹{product.wholesalePrice}</span>
                    <span className="text-[10px] text-slate-400">MRP ₹{product.mrp}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "font-bold",
                      product.stock < 10 ? "text-destructive" : "text-slate-700"
                    )}>{product.stock}</span>
                    <span className="text-[10px] text-slate-400">pcs</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className={cn("h-2 w-2 rounded-full", product.inStock ? "bg-accent" : "bg-destructive")} />
                    <span className="text-xs font-medium">{product.inStock ? "Active" : "Out of Stock"}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="gap-2 cursor-pointer">
                        <Edit2 className="h-3.5 w-3.5" /> Edit Details
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 cursor-pointer text-yellow-600">
                        <EyeOff className="h-3.5 w-3.5" /> Hide from Catalog
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 cursor-pointer text-destructive">
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}