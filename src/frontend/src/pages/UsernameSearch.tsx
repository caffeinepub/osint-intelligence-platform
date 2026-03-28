import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CheckCircle2,
  ExternalLink,
  Save,
  Search,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { TerminalCard } from "../components/TerminalCard";
import { useAddQueryHistory, useCreateReport } from "../hooks/useQueries";

const PLATFORMS = [
  { name: "GitHub", url: "https://github.com/", found: true },
  { name: "Twitter/X", url: "https://twitter.com/", found: true },
  { name: "Instagram", url: "https://instagram.com/", found: true },
  { name: "Reddit", url: "https://reddit.com/u/", found: true },
  { name: "LinkedIn", url: "https://linkedin.com/in/", found: false },
  { name: "TikTok", url: "https://tiktok.com/@", found: true },
  { name: "YouTube", url: "https://youtube.com/@", found: false },
  { name: "Twitch", url: "https://twitch.tv/", found: true },
  {
    name: "HackerNews",
    url: "https://news.ycombinator.com/user?id=",
    found: true,
  },
  { name: "Keybase", url: "https://keybase.io/", found: false },
];

export default function UsernameSearch() {
  const [query, setQuery] = useState("jsmith92");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<typeof PLATFORMS | null>(null);
  const createReport = useCreateReport();
  const addHistory = useAddQueryHistory();

  const handleRun = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResults(null);
    addHistory.mutate({ moduleName: "Username Search", queryText: query });
    await new Promise((r) => setTimeout(r, 1500));
    setResults(PLATFORMS);
    setLoading(false);
  };

  const foundCount = results?.filter((p) => p.found).length ?? 0;

  const handleSave = async () => {
    if (!results) return;
    await createReport.mutateAsync({
      moduleName: "Username Search",
      queryString: query,
      resultSummary: `Username: ${query} | Found on ${foundCount}/${results.length} platforms`,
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
          Username Search
        </h1>
        <p className="text-xs text-muted-foreground terminal-font mt-1">
          Cross-platform username enumeration across social networks
        </p>
      </div>

      <div className="flex gap-3 mb-6">
        <Input
          data-ocid="username_search.input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleRun()}
          placeholder="Enter username to search"
          className="terminal-font bg-input border-border focus:border-primary/60 text-foreground"
        />
        <Button
          data-ocid="username_search.primary_button"
          onClick={handleRun}
          disabled={loading}
          className="bg-primary text-primary-foreground hover:bg-primary/80 glow-primary terminal-font tracking-widest px-6"
        >
          <Search className="w-4 h-4 mr-2" />
          RUN
        </Button>
      </div>

      <TerminalCard title={`username_enum :: ${query}`} isLoading={loading}>
        {results && (
          <div className="space-y-4">
            <div className="flex gap-4 mb-3">
              <div>
                <span className="text-3xl font-bold terminal-font text-primary">
                  {foundCount}
                </span>
                <span className="text-xs text-muted-foreground ml-1">
                  profiles found
                </span>
              </div>
              <div>
                <span className="text-3xl font-bold terminal-font text-muted-foreground">
                  {results.length - foundCount}
                </span>
                <span className="text-xs text-muted-foreground ml-1">
                  not found
                </span>
              </div>
            </div>
            <div className="space-y-1">
              {results.map((platform, i) => (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  data-ocid={`username_search.item.${i + 1}`}
                  className="flex items-center gap-3 py-1.5 px-2 rounded hover:bg-muted/30 transition-colors"
                >
                  {platform.found ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                  )}
                  <span className="text-xs terminal-font w-28 flex-shrink-0">
                    {platform.name}
                  </span>
                  <Badge
                    variant="outline"
                    className={`text-[10px] terminal-font ${
                      platform.found
                        ? "border-primary/50 text-primary"
                        : "border-muted-foreground/30 text-muted-foreground"
                    }`}
                  >
                    {platform.found ? "FOUND" : "NOT FOUND"}
                  </Badge>
                  {platform.found && (
                    <a
                      href={`${platform.url}${query}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto text-accent hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
            <Button
              data-ocid="username_search.save_button"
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
        {!results && !loading && (
          <p className="text-muted-foreground text-xs">
            <span className="text-primary mr-2">&gt;</span>Enter a username and
            press RUN.
          </p>
        )}
      </TerminalCard>
    </motion.div>
  );
}
