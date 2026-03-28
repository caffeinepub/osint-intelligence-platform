import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  FolderOpen,
  Search,
  Settings,
} from "lucide-react";
import { motion } from "motion/react";

const INTEGRATIONS = [
  { name: "Google Analytics 4", status: "connected", category: "Analytics" },
  { name: "Google Tag Manager", status: "connected", category: "Analytics" },
  { name: "Microsoft Clarity", status: "configure", category: "Analytics" },
  { name: "Hotjar", status: "configure", category: "Analytics" },
  { name: "PostHog", status: "connected", category: "Analytics" },
  { name: "Mixpanel", status: "configure", category: "Analytics" },
  { name: "Facebook Pixel", status: "connected", category: "Marketing" },
  { name: "Twitter/X Pixel", status: "configure", category: "Marketing" },
  { name: "LinkedIn Insight Tag", status: "configure", category: "Marketing" },
  { name: "TikTok Pixel", status: "configure", category: "Marketing" },
];

const METRICS = [
  {
    label: "Total Queries",
    value: "1,247",
    icon: Search,
    color: "text-primary",
  },
  {
    label: "Active Investigations",
    value: "8",
    icon: FolderOpen,
    color: "text-accent",
  },
  {
    label: "Reports Generated",
    value: "34",
    icon: FileText,
    color: "text-yellow-500",
  },
  {
    label: "Threat Matches",
    value: "156",
    icon: AlertTriangle,
    color: "text-destructive",
  },
];

const CHART_DATA = [
  { module: "IP Lookup", queries: 312 },
  { module: "Domain", queries: 198 },
  { module: "Email", queries: 245 },
  { module: "Phone", queries: 167 },
  { module: "Username", queries: 143 },
  { module: "Geo", queries: 89 },
  { module: "Network", queries: 93 },
];

const maxQueries = Math.max(...CHART_DATA.map((d) => d.queries));

export default function Analytics() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 max-w-5xl"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold terminal-font text-primary glow-text tracking-wider">
          Analytics & Integrations
        </h1>
        <p className="text-xs text-muted-foreground terminal-font mt-1">
          Platform telemetry, integration status, and query metrics
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {METRICS.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            data-ocid={`analytics.card.${i + 1}`}
            className="border border-border rounded bg-card p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] terminal-font text-muted-foreground tracking-widest">
                {m.label.toUpperCase()}
              </span>
              <m.icon className={`w-4 h-4 ${m.color}`} />
            </div>
            <p className={`text-3xl font-bold terminal-font ${m.color}`}>
              {m.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bar chart */}
      <div className="border border-border rounded bg-card p-5 mb-8">
        <p className="text-xs terminal-font text-muted-foreground tracking-widest mb-4">
          QUERIES BY MODULE
        </p>
        <div className="space-y-2">
          {CHART_DATA.map((d, i) => (
            <div key={d.module} className="flex items-center gap-3">
              <span className="text-[10px] terminal-font text-muted-foreground w-16 flex-shrink-0 text-right">
                {d.module}
              </span>
              <div className="flex-1 bg-muted/30 rounded-sm h-5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(d.queries / maxQueries) * 100}%` }}
                  transition={{
                    delay: i * 0.1,
                    duration: 0.6,
                    ease: "easeOut",
                  }}
                  className="h-full bg-primary/70 rounded-sm relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-primary/30" />
                </motion.div>
              </div>
              <span className="text-xs terminal-font text-primary w-10 flex-shrink-0">
                {d.queries}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Integration cards */}
      <div className="border border-border rounded bg-card p-5">
        <p className="text-xs terminal-font text-muted-foreground tracking-widest mb-4">
          INTEGRATION STATUS
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {INTEGRATIONS.map((intg, i) => (
            <motion.div
              key={intg.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              data-ocid={`analytics.item.${i + 1}`}
              className="flex items-center justify-between p-3 rounded border border-border hover:border-primary/20 transition-colors"
            >
              <div>
                <p className="text-xs terminal-font text-foreground">
                  {intg.name}
                </p>
                <p className="text-[10px] terminal-font text-muted-foreground">
                  {intg.category}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {intg.status === "connected" ? (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    <Badge
                      variant="outline"
                      className="terminal-font text-[10px] border-primary/40 text-primary"
                    >
                      Connected
                    </Badge>
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                  </>
                ) : (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                    <Badge
                      variant="outline"
                      className="terminal-font text-[10px] border-yellow-500/40 text-yellow-500"
                    >
                      Configure
                    </Badge>
                    <Settings className="w-3.5 h-3.5 text-yellow-500" />
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
