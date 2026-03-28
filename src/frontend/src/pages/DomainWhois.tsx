import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { DataRow, TerminalCard } from "../components/TerminalCard";
import { useAddQueryHistory, useCreateReport } from "../hooks/useQueries";

const MOCK_WHOIS = {
  domain: "targetcorp.com",
  registrar: "GoDaddy LLC",
  registrarUrl: "https://www.godaddy.com",
  created: "2009-04-17",
  updated: "2024-01-22",
  expires: "2026-04-17",
  status: "clientTransferProhibited",
  nameservers: ["ns1.targetcorp.com", "ns2.targetcorp.com"],
  registrant: "REDACTED FOR PRIVACY",
  adminEmail: "admin@targetcorp.com",
  dnsMx: "mail.targetcorp.com (Priority: 10)",
  dnsTxt: [
    "v=spf1 include:_spf.google.com ~all",
    "google-site-verification=abc123",
  ],
  dnsA: "45.33.32.156",
  ipInfo: "Linode LLC / AS63949",
  sslIssuer: "Let's Encrypt",
  sslExpiry: "2026-06-15",
};

export default function DomainWhois() {
  const [query, setQuery] = useState("targetcorp.com");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<typeof MOCK_WHOIS | null>(null);
  const createReport = useCreateReport();
  const addHistory = useAddQueryHistory();

  const handleRun = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    addHistory.mutate({ moduleName: "Domain/WHOIS", queryText: query });
    await new Promise((r) => setTimeout(r, 1500));
    setResult({ ...MOCK_WHOIS, domain: query });
    setLoading(false);
  };

  const handleSave = async () => {
    if (!result) return;
    await createReport.mutateAsync({
      moduleName: "Domain/WHOIS",
      queryString: query,
      resultSummary: `Domain: ${result.domain} | Registrar: ${result.registrar} | Expires: ${result.expires}`,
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
          Domain / WHOIS
        </h1>
        <p className="text-xs text-muted-foreground terminal-font mt-1">
          Enumerate domain registration, DNS records, and SSL certificates
        </p>
      </div>

      <div className="flex gap-3 mb-6">
        <Input
          data-ocid="domain_whois.input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleRun()}
          placeholder="Enter domain (e.g. example.com)"
          className="terminal-font bg-input border-border focus:border-primary/60 text-foreground"
        />
        <Button
          data-ocid="domain_whois.primary_button"
          onClick={handleRun}
          disabled={loading}
          className="bg-primary text-primary-foreground hover:bg-primary/80 glow-primary terminal-font tracking-widest px-6"
        >
          <Search className="w-4 h-4 mr-2" />
          RUN
        </Button>
      </div>

      <TerminalCard title={`whois_lookup :: ${query}`} isLoading={loading}>
        {result && (
          <div className="space-y-4">
            <div className="space-y-0.5">
              <DataRow label="Domain" value={result.domain} highlight />
              <DataRow label="Registrar" value={result.registrar} />
              <DataRow label="Registrar URL" value={result.registrarUrl} />
              <DataRow label="Created" value={result.created} />
              <DataRow label="Updated" value={result.updated} />
              <DataRow label="Expires" value={result.expires} />
              <DataRow label="Status" value={result.status} />
              <DataRow label="Registrant" value={result.registrant} />
              <DataRow label="Admin Email" value={result.adminEmail} />
            </div>
            <div className="border-t border-border pt-3 space-y-0.5">
              <p className="text-xs text-muted-foreground mb-1">DNS RECORDS</p>
              <DataRow label="A Record" value={result.dnsA} highlight />
              <DataRow label="MX Record" value={result.dnsMx} />
              <DataRow label="IP / ASN" value={result.ipInfo} />
              <DataRow label="SSL Issuer" value={result.sslIssuer} />
              <DataRow label="SSL Expires" value={result.sslExpiry} />
              {result.nameservers.map((ns, i) => (
                <DataRow
                  key={ns}
                  label={i === 0 ? "Nameservers" : ""}
                  value={ns}
                />
              ))}
              {result.dnsTxt.map((txt) => (
                <DataRow key={txt} label="TXT Record" value={txt} />
              ))}
            </div>
            <Button
              data-ocid="domain_whois.save_button"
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
            <span className="text-primary mr-2">&gt;</span>Enter a domain name
            and press RUN.
          </p>
        )}
      </TerminalCard>
    </motion.div>
  );
}
