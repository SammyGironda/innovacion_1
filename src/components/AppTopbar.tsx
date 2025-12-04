import { Search, Bell } from "lucide-react";

interface TopbarProps {
  title: string;
}

export function AppTopbar({ title }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-background border-b border-border px-4 lg:px-8 py-4">
      <div className="flex items-center justify-between gap-4">
        {/* Title - Hidden on mobile when search is visible */}
        <h1 className="hidden sm:block">{title}</h1>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar..."
              className="w-full pl-10 pr-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3">
          <button className="relative p-2 hover:bg-muted rounded-lg transition-colors">
            <Bell className="size-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </button>

          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
            <span>U</span>
          </div>
        </div>
      </div>
    </header>
  );
}
