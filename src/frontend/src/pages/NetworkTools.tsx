import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { TerminalCard } from "../components/TerminalCard";
import { useAddQueryHistory, useCreateReport } from "../hooks/useQueries";

const MOCK_PING = [
  { seq: 1, ttl: 54, time: "12.4ms" },
  { seq: 2, ttl: 54, time: "11.8ms" },
  { seq: 3, ttl: 54, time: "13.1ms" },
  { seq: 4, ttl: 54, time: "12.7ms" },
];

const MOCK_TRACEROUTE = [
  { hop: 1, ip: "192.168.1.1", hostname: "router.local", latency: "1.2ms" },
  { hop: 2, ip: "10.0.0.1", hostname: "isp-gateway.net", latency: "4.5ms" },
  { hop: 3, ip: "72.14.204.1", hostname: "google-edge.net", latency: "8.2ms" },
  {
    hop: 4,
    ip: "142.251.49.24",
    hostname: "lga25s81.google.com",
    latency: "11.3ms",
  },
  { hop: 5, ip: "8.8.8.8", hostname: "dns.google", latency: "12.4ms" },
];

const MOCK_PORTS = [
  { port: 22, service: "SSH", state: "open" },
  { port: 80, service: "HTTP", state: "open" },
  { port: 443, service: "HTTPS", state: "open" },
  { port: 3306, service: "MySQL", state: "filtered" },
  { port: 8080, service: "HTTP-Alt", state: "closed" },
  { port: 27017, service: "MongoDB", state: "filtered" },
];

export default function NetworkTools() {
  const [query, setQuery] = useState("8.8.8.8");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(false);
  const createReport = useCreateReport();
  const addHistory = useAddQueryHistory();

  const handleRun = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(false);
    addHistory.mutate({ moduleName: "Network Tools", queryText: query });
    await new Promise((r) => setTimeout(r, 1500));
    setResult(true);
    setLoading(false);
  };

  const handleSave = async () => {
    if (!result) return;
    await createReport.mutateAsync({
      moduleName: "Network Tools",
      queryString: query,
      resultSummary: `Target: ${query} | Open ports: 22,80,443 | Traceroute hops: 5 | Avg ping: 12.5ms`,
    });
    toast.success("Report saved successfully");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 max-w-4xl"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold terminal-font text-primary glow-text tracking-wider">
          Network Tools
        </h1>
        <p className="text-xs text-muted-foreground terminal-font mt-1">
          Ping, traceroute, and port scanning utilities
        </p>
      </div>

      <div className="flex gap-3 mb-6">
        <Input
          data-ocid="network_tools.input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleRun()}
          placeholder="Enter IP or hostname"
          className="terminal-font bg-input border-border focus:border-primary/60 text-foreground"
        />
        <Button
          data-ocid="network_tools.primary_button"
          onClick={handleRun}
          disabled={loading}
          className="bg-primary text-primary-foreground hover:bg-primary/80 glow-primary terminal-font tracking-widest px-6"
        >
          <Search className="w-4 h-4 mr-2" />
          RUN
        </Button>
      </div>

      <TerminalCard title={`network_scan :: ${query}`} isLoading={loading}>
        {result && (
          <div className="space-y-5">
            {/* Ping */}
            <div>
              <p className="text-xs text-muted-foreground mb-2">
                PING RESULTS — 4 packets
              </p>
              <div className="space-y-0.5">
                {MOCK_PING.map((p) => (
                  <p key={p.seq} className="text-xs">
                    <span className="text-muted-foreground mr-2">
                      seq={p.seq}
                    </span>
                    <span className="text-foreground mr-2">ttl={p.ttl}</span>
                    <span className="text-primary">time={p.time}</span>
                  </p>
                ))}
              </div>
            </div>

            {/* Traceroute */}
            <div className="border-t border-border pt-3">
              <p className="text-xs text-muted-foreground mb-2">TRACEROUTE</p>
              <div className="space-y-0.5">
                {MOCK_TRACEROUTE.map((h) => (
                  <div key={h.hop} className="flex gap-3 text-xs">
                    <span className="text-accent w-4 flex-shrink-0">
                      {h.hop}
                    </span>
                    <span className="text-primary w-32 flex-shrink-0">
                      {h.ip}
                    </span>
                    <span className="text-muted-foreground flex-1">
                      {h.hostname}
                    </span>
                    <span className="text-foreground">{h.latency}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Port Scan */}
            <div className="border-t border-border pt-3">
              <p className="text-xs text-muted-foreground mb-2">PORT SCAN</p>
              <div className="space-y-0.5">
                {MOCK_PORTS.map((p) => (
                  <div key={p.port} className="flex gap-3 text-xs items-center">
                    <span className="text-primary w-12 flex-shrink-0">
                      {p.port}
                    </span>
                    <span className="text-foreground w-24 flex-shrink-0">
                      {p.service}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-[10px] terminal-font ${
                        p.state === "open"
                          ? "border-primary/50 text-primary"
                          : p.state === "filtered"
                            ? "border-yellow-500/50 text-yellow-500"
                            : "border-muted-foreground/30 text-muted-foreground"
                      }`}
                    >
                      {p.state.toUpperCase()}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <Button
              data-ocid="network_tools.save_button"
              onClick={handleSave}
              disabled={createReport.isPending}
              size="sm"
              variant="outline"
              className="border-primary/40 text-primary hover:bg-primary/10 terminal-font"
            >
              <Save className="w-3.5 h-3.5 mr-2" />
              SAVE TO REPORT
            </Button>
          </div>
        )}
        {!result && !loading && (
          <p className="text-muted-foreground text-xs">
            <span className="text-primary mr-2">&gt;</span>Enter a target host
            and press RUN.
          </p>
        )}
      </TerminalCard>
    </motion.div>
  );
}
