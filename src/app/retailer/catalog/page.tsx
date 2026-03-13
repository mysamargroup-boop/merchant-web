import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from "@/lib/data-mock";
import { ProductCard } from "@/components/retailer/ProductCard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export default function CatalogPage() {
  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold font-headline text-primary">Bulk Catalog</h1>
          <Badge className="bg-accent hover:bg-accent/90">₹ Wholesale Prices</Badge>
        </div>
        
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-white border w-full justify-start overflow-x-auto h-auto p-1 scrollbar-hide">
            <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-full px-6 py-2">All</TabsTrigger>
            {INITIAL_CATEGORIES.map(cat => (
              <TabsTrigger key={cat.id} value={cat.slug} className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-full px-6 py-2">
                {cat.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {INITIAL_PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}