import {
  BarChart2,
  FileText,
  FolderOpen,
  Globe,
  Mail,
  MapPin,
  Network,
  Phone,
  Search,
  Shield,
  User,
  Zap,
} from "lucide-react";
import type { Page } from "../App";

const NAV_ITEMS: {
  id: Page;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  category?: string;
}[] = [
  {
    id: "ip-lookup",
    label: "IP Lookup",
    icon: Globe,
    category: "INTEL MODULES",
  },
  { id: "domain-whois", label: "Domain / WHOIS", icon: Search },
  { id: "email-intel", label: "Email Intel", icon: Mail },
  { id: "phone-lookup", label: "Phone Lookup", icon: Phone },
  { id: "username-search", label: "Username Search", icon: User },
  { id: "geolocation", label: "Geolocation", icon: MapPin },
  { id: "network-tools", label: "Network Tools", icon: Network },
  {
    id: "investigations",
    label: "Investigations",
    icon: FolderOpen,
    category: "CASE MANAGEMENT",
  },
  { id: "reports", label: "Reports", icon: FileText },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart2,
    category: "PLATFORM",
  },
];

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <aside className="w-56 flex-shrink-0 bg-sidebar border-r border-sidebar-border flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded flex items-center justify-center bg-primary/10 border border-primary/40 glow-primary">
            <Shield className="w-4 h-4 text-primary" />
          </div>
          <div>
            <div className="text-sm font-bold text-primary glow-text tracking-wider terminal-font">
              OSINT
            </div>
            <div className="text-[10px] text-muted-foreground tracking-widest terminal-font">
              INTELLIGENCE
            </div>
          </div>
        </div>
      </div>

      {/* Status indicator */}
      <div className="px-4 py-2 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <Zap className="w-3 h-3 text-primary animate-pulse" />
          <span className="text-[10px] terminal-font text-muted-foreground tracking-widest">
            SYSTEM ACTIVE
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2 px-2">
        {NAV_ITEMS.map((item) => (
          <div key={item.id}>
            {item.category && (
              <div className="px-2 pt-3 pb-1">
                <span className="text-[9px] terminal-font tracking-widest text-muted-foreground/60">
                  {item.category}
                </span>
              </div>
            )}
            <button
              type="button"
              data-ocid={`nav.${item.id}.link`}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded text-xs transition-all duration-150 group ${
                currentPage === item.id
                  ? "bg-primary/10 text-primary border border-primary/30 glow-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-transparent"
              }`}
            >
              <item.icon
                className={`w-3.5 h-3.5 flex-shrink-0 ${
                  currentPage === item.id
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-foreground"
                }`}
              />
              <span className="terminal-font tracking-wide">{item.label}</span>
              {currentPage === item.id && (
                <span className="ml-auto w-1 h-1 rounded-full bg-primary animate-pulse" />
              )}
            </button>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-sidebar-border">
        <p className="text-[9px] terminal-font text-muted-foreground/50 text-center">
          © {new Date().getFullYear()}{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </aside>
  );
}
