import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b bg-white flex items-center justify-between px-8 sticky top-0 z-10">
          <h2 className="text-sm font-semibold text-slate-500">Merchant Name: <span className="text-slate-900">Shree Krishna Distributors</span></h2>
          <div className="flex items-center gap-4">
            <div className="h-8 w-8 rounded-full bg-slate-200 border flex items-center justify-center">
              <span className="text-xs font-bold">AD</span>
            </div>
          </div>
        </header>
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}