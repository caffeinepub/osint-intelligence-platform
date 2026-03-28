import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { DataRow, TerminalCard } from "../components/TerminalCard";
import { useAddQueryHistory, useCreateReport } from "../hooks/useQueries";

const MOCK_EMAIL = {
  email: "john.smith@targetcorp.com",
  breachCount: 7,
  sources: [
    "LinkedIn",
    "Adobe",
    "Dropbox",
    "LastFM",
    "MySpace",
    "Chegg",
    "Canva",
  ],
  estimatedAge: "~14 years",
  associatedUsernames: ["jsmith92", "john.smith", "js_targetcorp"],
  mxRecord: "mail.targetcorp.com",
  mxProvider: "Google Workspace",
  deliverable: true,
  disposable: false,
  haveibeenpwned: true,
  lastBreachDate: "2024-09-12",
  socialProfiles: ["LinkedIn /in/johnsmith92", "GitHub /jsmith92"],
};

export default function EmailIntel() {
  const [query, setQuery] = useState("john.smith@targetcorp.com");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<typeof MOCK_EMAIL | null>(null);
  const createReport = useCreateReport();
  const addHistory = useAddQueryHistory();

  const handleRun = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    addHistory.mutate({ moduleName: "Email Intel", queryText: query });
    await new Promise((r) => setTimeout(r, 1500));
    setResult({ ...MOCK_EMAIL, email: query });
    setLoading(false);
  };

  const handleSave = async () => {
    if (!result) return;
    await createReport.mutateAsync({
      moduleName: "Email Intel",
      queryString: query,
      resultSummary: `Email: ${result.email} | Breaches: ${result.breachCount} | MX: ${result.mxProvider}`,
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
          Email Intel
        </h1>
        <p className="text-xs text-muted-foreground terminal-font mt-1">
          Breach detection, account enumeration, MX validation
        </p>
      </div>

      <div className="flex gap-3 mb-6">
        <Input
          data-ocid="email_intel.input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleRun()}
          placeholder="Enter email address"
          className="terminal-font bg-input border-border focus:border-primary/60 text-foreground"
        />
        <Button
          data-ocid="email_intel.primary_button"
          onClick={handleRun}
          disabled={loading}
          className="bg-primary text-primary-foreground hover:bg-primary/80 glow-primary terminal-font tracking-widest px-6"
        >
          <Search className="w-4 h-4 mr-2" />
          RUN
        </Button>
      </div>

      <TerminalCard
        title={`email_intelligence :: ${query}`}
        isLoading={loading}
      >
        {result && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl font-bold terminal-font text-destructive">
                {result.breachCount}
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Known Breaches</p>
                <p className="text-xs text-destructive">COMPROMISED</p>
              </div>
            </div>
            <div className="space-y-0.5">
              <DataRow label="Email" value={result.email} highlight />
              <DataRow label="Account Age Est." value={result.estimatedAge} />
              <DataRow label="MX Record" value={result.mxRecord} />
              <DataRow label="Mail Provider" value={result.mxProvider} />
              <DataRow
                label="Deliverable"
                value={result.deliverable ? "Yes" : "No"}
              />
              <DataRow
                label="Disposable"
                value={result.disposable ? "Yes" : "No"}
              />
              <DataRow label="Last Breach" value={result.lastBreachDate} />
            </div>
            <div className="border-t border-border pt-3">
              <p className="text-xs text-muted-foreground mb-2">
                BREACH SOURCES
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.sources.map((s) => (
                  <Badge
                    key={s}
                    variant="outline"
                    className="terminal-font text-[10px] border-destructive/50 text-destructive"
                  >
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="border-t border-border pt-3">
              <p className="text-xs text-muted-foreground mb-2">
                ASSOCIATED USERNAMES
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.associatedUsernames.map((u) => (
                  <Badge
                    key={u}
                    variant="outline"
                    className="terminal-font text-[10px] border-accent/50 text-accent"
                  >
                    {u}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="border-t border-border pt-3">
              <p className="text-xs text-muted-foreground mb-2">
                SOCIAL PROFILES
              </p>
              {result.socialProfiles.map((sp) => (
                <DataRow key={sp} label="" value={sp} />
              ))}
            </div>
            <Button
              data-ocid="email_intel.save_button"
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
            <span className="text-primary mr-2">&gt;</span>Enter an email
            address and press RUN.
          </p>
        )}
      </TerminalCard>
    </motion.div>
  );
}
