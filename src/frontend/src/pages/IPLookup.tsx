import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertTriangle, Save, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { DataRow, TerminalCard } from "../components/TerminalCard";
import { useAddQueryHistory, useCreateReport } from "../hooks/useQueries";

const MOCK_RESULT = {
  ip: "185.220.101.47",
  asn: "AS4134 CHINANET-BACKBONE",
  isp: "ChinaNet Jiangsu Province Network",
  org: "China Telecom",
  country: "China",
  region: "Jiangsu",
  city: "Nanjing",
  timezone: "Asia/Shanghai (UTC+8)",
  lat: "32.0617",
  lng: "118.7778",
  threatScore: 94,
  tags: ["TOR Exit Node", "VPN", "Known Threat Actor"],
  reverseDns: "tor-exit.example.onion",
  ports: "80, 443, 9001, 9030",
  lastSeen: "2026-03-28 04:12:33 UTC",
};

export default function IPLookup() {
  const [query, setQuery] = useState("185.220.101.47");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<typeof MOCK_RESULT | null>(null);
  const createReport = useCreateReport();
  const addHistory = useAddQueryHistory();

  const handleRun = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    addHistory.mutate({ moduleName: "IP Lookup", queryText: query });
    await new Promise((r) => setTimeout(r, 1500));
    setResult({ ...MOCK_RESULT, ip: query });
    setLoading(false);
  };

  const handleSave = async () => {
    if (!result) return;
    await createReport.mutateAsync({
      moduleName: "IP Lookup",
      queryString: query,
      resultSummary: `IP: ${result.ip} | ASN: ${result.asn} | Threat Score: ${result.threatScore}/100`,
    });
    toast.success("Report saved successfully");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 max-w-4xl"
    >
      <PageHeader
        title="IP Lookup"
        subtitle="Resolve IP intelligence: ASN, geolocation, threat scoring"
      />

      <div className="flex gap-3 mb-6">
        <Input
          data-ocid="ip_lookup.input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleRun()}
          placeholder="Enter IP address (e.g. 1.2.3.4)"
          className="terminal-font bg-input border-border focus:border-primary/60 text-foreground"
        />
        <Button
          data-ocid="ip_lookup.primary_button"
          onClick={handleRun}
          disabled={loading}
          className="bg-primary text-primary-foreground hover:bg-primary/80 glow-primary terminal-font tracking-widest px-6"
        >
          <Search className="w-4 h-4 mr-2" />
          RUN
        </Button>
      </div>

      <TerminalCard title={`ip_intelligence :: ${query}`} isLoading={loading}>
        {result && (
          <div className="space-y-4">
            <div className="space-y-0.5">
              <DataRow label="IP Address" value={result.ip} highlight />
              <DataRow label="ASN" value={result.asn} />
              <DataRow label="ISP" value={result.isp} />
              <DataRow label="Organization" value={result.org} />
              <DataRow label="Country" value={result.country} />
              <DataRow
                label="Region / City"
                value={`${result.region}, ${result.city}`}
              />
              <DataRow label="Timezone" value={result.timezone} />
              <DataRow
                label="Coordinates"
                value={`${result.lat}, ${result.lng}`}
              />
              <DataRow label="Reverse DNS" value={result.reverseDns} />
              <DataRow label="Open Ports" value={result.ports} />
              <DataRow label="Last Seen" value={result.lastSeen} />
            </div>

            <div className="border-t border-border pt-3">
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle
                  className={`w-4 h-4 ${result.threatScore > 70 ? "text-destructive" : "text-yellow-500"}`}
                />
                <span className="text-xs text-muted-foreground">
                  Threat Score
                </span>
                <span
                  className={`text-lg font-bold terminal-font ${
                    result.threatScore > 70
                      ? "text-destructive"
                      : result.threatScore > 40
                        ? "text-yellow-500"
                        : "text-primary"
                  }`}
                >
                  {result.threatScore}/100
                </span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {result.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="terminal-font text-[10px] border-destructive/50 text-destructive"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <Button
              data-ocid="ip_lookup.save_button"
              onClick={handleSave}
              disabled={createReport.isPending}
              size="sm"
              variant="outline"
              className="border-primary/40 text-primary hover:bg-primary/10 terminal-font mt-2"
            >
              <Save className="w-3.5 h-3.5 mr-2" />
              SAVE TO REPORT
            </Button>
          </div>
        )}
        {!result && !loading && (
          <p className="text-muted-foreground text-xs">
            <span className="text-primary mr-2">&gt;</span>Enter an IP address
            and press RUN to begin analysis.
          </p>
        )}
      </TerminalCard>
    </motion.div>
  );
}

function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold terminal-font text-primary glow-text tracking-wider">
        {title}
      </h1>
      <p className="text-xs text-muted-foreground terminal-font mt-1">
        {subtitle}
      </p>
    </div>
  );
}
