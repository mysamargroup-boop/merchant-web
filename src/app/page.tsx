import { RoleSelector } from "@/components/shared/RoleSelector";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#EEF2F6] flex items-center justify-center">
      <div className="w-full max-w-7xl mx-auto px-4">
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2">
            <div className="bg-primary w-10 h-10 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="text-2xl font-bold font-headline tracking-tight text-primary">ConnectRetail <span className="text-accent">India</span></span>
          </div>
        </div>
        <RoleSelector />
      </div>
    </main>
  );
}