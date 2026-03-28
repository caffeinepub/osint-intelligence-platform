import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FileText, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import type { Report } from "../backend.d";
import { useDeleteReport, useGetAllReports } from "../hooks/useQueries";

const MODULE_COLORS: Record<string, string> = {
  "IP Lookup": "border-accent/50 text-accent",
  "Domain/WHOIS": "border-primary/50 text-primary",
  "Email Intel": "border-destructive/50 text-destructive",
  "Phone Lookup": "border-yellow-500/50 text-yellow-500",
  "Username Search": "border-purple-500/50 text-purple-400",
  Geolocation: "border-green-500/50 text-green-400",
  "Network Tools": "border-orange-500/50 text-orange-400",
};

export default function Reports() {
  const { data: reports, isLoading } = useGetAllReports();
  const deleteMutation = useDeleteReport();

  const handleDelete = async (id: bigint) => {
    await deleteMutation.mutateAsync(id);
    toast.success("Report deleted");
  };

  const formatDate = (ts: bigint) => {
    return new Date(Number(ts / BigInt(1_000_000))).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 max-w-4xl"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold terminal-font text-primary glow-text tracking-wider">
          Reports
        </h1>
        <p className="text-xs text-muted-foreground terminal-font mt-1">
          Saved intelligence reports — {reports?.length ?? 0} entries
        </p>
      </div>

      {isLoading && (
        <div data-ocid="reports.loading_state" className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full bg-muted/50" />
          ))}
        </div>
      )}

      {!isLoading && reports?.length === 0 && (
        <div
          data-ocid="reports.empty_state"
          className="border border-dashed border-border rounded p-12 text-center"
        >
          <FileText className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm terminal-font text-muted-foreground">
            No reports saved.
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            Run an OSINT module and click "Save to Report".
          </p>
        </div>
      )}

      <div className="space-y-3">
        <AnimatePresence>
          {reports?.map((report: Report & { id?: bigint }, idx) => {
            const id = (report as any).id ?? BigInt(idx);
            const colorClass =
              MODULE_COLORS[report.moduleName] ??
              "border-muted-foreground/50 text-muted-foreground";
            return (
              <motion.div
                key={String(id)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                data-ocid={`reports.item.${idx + 1}`}
                className="border border-border rounded bg-card p-4 hover:border-primary/30 transition-colors group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        variant="outline"
                        className={`terminal-font text-[10px] ${colorClass}`}
                      >
                        {report.moduleName}
                      </Badge>
                      <span className="text-xs terminal-font text-muted-foreground truncate">
                        {report.queryString}
                      </span>
                    </div>
                    <p className="text-xs text-foreground terminal-font line-clamp-2">
                      {report.resultSummary}
                    </p>
                    <p className="text-[10px] terminal-font text-muted-foreground/60 mt-2">
                      {formatDate(report.createdAt)}
                    </p>
                  </div>
                  <Button
                    data-ocid={`reports.delete_button.${idx + 1}`}
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(id)}
                    disabled={deleteMutation.isPending}
                    className="w-7 h-7 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-all ml-4 flex-shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
