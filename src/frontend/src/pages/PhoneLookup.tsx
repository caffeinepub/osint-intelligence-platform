import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { DataRow, TerminalCard } from "../components/TerminalCard";
import { useAddQueryHistory, useCreateReport } from "../hooks/useQueries";

const MOCK_PHONE = {
  number: "+12025551234",
  carrier: "T-Mobile USA, Inc.",
  country: "United States",
  countryCode: "US",
  lineType: "Mobile",
  location: "Washington DC Metro Area",
  spamScore: 78,
  cnam: "JOHN A SMITH",
  ported: true,
  originalCarrier: "AT&T Mobility",
  validFormat: true,
  recentReports: 14,
};

export default function PhoneLookup() {
  const [query, setQuery] = useState("+12025551234");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<typeof MOCK_PHONE | null>(null);
  const createReport = useCreateReport();
  const addHistory = useAddQueryHistory();

  const handleRun = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    addHistory.mutate({ moduleName: "Phone Lookup", queryText: query });
    await new Promise((r) => setTimeout(r, 1500));
    setResult({ ...MOCK_PHONE, number: query });
    setLoading(false);
  };

  const handleSave = async () => {
    if (!result) return;
    await createReport.mutateAsync({
      moduleName: "Phone Lookup",
      queryString: query,
      resultSummary: `Phone: ${result.number} | Carrier: ${result.carrier} | CNAM: ${result.cnam} | Spam: ${result.spamScore}%`,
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
          Phone Lookup
        </h1>
        <p className="text-xs text-muted-foreground terminal-font mt-1">
          Carrier lookup, CNAM, line type, and spam scoring
        </p>
      </div>

      <div className="flex gap-3 mb-6">
        <Input
          data-ocid="phone_lookup.input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleRun()}
          placeholder="Enter phone number (e.g. +12025551234)"
          className="terminal-font bg-input border-border focus:border-primary/60 text-foreground"
        />
        <Button
          data-ocid="phone_lookup.primary_button"
          onClick={handleRun}
          disabled={loading}
          className="bg-primary text-primary-foreground hover:bg-primary/80 glow-primary terminal-font tracking-widest px-6"
        >
          <Search className="w-4 h-4 mr-2" />
          RUN
        </Button>
      </div>

      <TerminalCard
        title={`phone_intelligence :: ${query}`}
        isLoading={loading}
      >
        {result && (
          <div className="space-y-4">
            <div className="space-y-0.5">
              <DataRow label="Number" value={result.number} highlight />
              <DataRow label="CNAM" value={result.cnam} highlight />
              <DataRow label="Carrier" value={result.carrier} />
              <DataRow
                label="Country"
                value={`${result.country} (${result.countryCode})`}
              />
              <DataRow label="Line Type" value={result.lineType} />
              <DataRow label="Location" value={result.location} />
              <DataRow
                label="Ported"
                value={
                  result.ported ? `Yes (from ${result.originalCarrier})` : "No"
                }
              />
              <DataRow
                label="Valid Format"
                value={result.validFormat ? "Yes" : "No"}
              />
            </div>
            <div className="border-t border-border pt-3">
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">
                  Spam Score
                </span>
                <span
                  className={`text-2xl font-bold terminal-font ${result.spamScore > 60 ? "text-destructive" : "text-yellow-500"}`}
                >
                  {result.spamScore}%
                </span>
                <Badge
                  variant="outline"
                  className="terminal-font text-[10px] border-destructive/50 text-destructive"
                >
                  {result.recentReports} Recent Reports
                </Badge>
              </div>
            </div>
            <Button
              data-ocid="phone_lookup.save_button"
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
            <span className="text-primary mr-2">&gt;</span>Enter a phone number
            and press RUN.
          </p>
        )}
      </TerminalCard>
    </motion.div>
  );
}
