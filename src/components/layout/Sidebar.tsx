import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Users, 
  Package, 
  CreditCard,
  FileText,
  Settings,
  Activity
} from "lucide-react";
import { useLocation, Link } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Encomendas', href: '/orders', icon: ShoppingCart },
  { name: 'Clientes', href: '/clients', icon: Users },
  { name: 'Stock', href: '/inventory', icon: Package },
  { name: 'Pick Lists', href: '/picklists', icon: FileText },
  { name: 'Créditos', href: '/credits', icon: CreditCard },
  { name: 'Atividade', href: '/activity', icon: Activity },
  { name: 'Configurações', href: '/settings', icon: Settings },
];

export const Sidebar = ({ isOpen }: SidebarProps) => {
  const location = useLocation();

  return (
    <div className={cn(
      "bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out",
      isOpen ? "w-64" : "w-16"
    )}>
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center justify-center border-b border-sidebar-border">
          <div className={cn(
            "font-bold text-sidebar-primary transition-all duration-300",
            isOpen ? "text-xl" : "text-sm"
          )}>
            {isOpen ? "Order Manager" : "OM"}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link key={item.name} to={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    !isOpen && "px-2",
                    isActive && "bg-sidebar-accent text-sidebar-accent-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {isOpen && <span>{item.name}</span>}
                </Button>
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="border-t border-sidebar-border p-4">
          <div className={cn(
            "flex items-center gap-3 text-sm text-sidebar-foreground",
            !isOpen && "justify-center"
          )}>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground">
              A
            </div>
            {isOpen && (
              <div>
                <div className="font-medium">Admin</div>
                <div className="text-xs text-sidebar-foreground/70">Administrador</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};