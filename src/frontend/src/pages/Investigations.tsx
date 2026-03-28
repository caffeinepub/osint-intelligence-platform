import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { FolderOpen, Plus, Target, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Investigation } from "../backend.d";
import {
  useCreateInvestigation,
  useDeleteInvestigation,
  useGetAllInvestigations,
} from "../hooks/useQueries";

export default function Investigations() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", target: "", notes: "" });
  const { data: investigations, isLoading } = useGetAllInvestigations();
  const createMutation = useCreateInvestigation();
  const deleteMutation = useDeleteInvestigation();

  const handleCreate = async () => {
    if (!form.title.trim() || !form.target.trim()) {
      toast.error("Title and target are required");
      return;
    }
    await createMutation.mutateAsync({
      title: form.title,
      notes: form.notes,
      target: form.target,
    });
    setForm({ title: "", target: "", notes: "" });
    setOpen(false);
    toast.success("Investigation created");
  };

  const handleDelete = async (id: bigint) => {
    await deleteMutation.mutateAsync(id);
    toast.success("Investigation deleted");
  };

  const formatDate = (ts: bigint) => {
    return new Date(Number(ts / BigInt(1_000_000))).toLocaleDateString(
      "en-US",
      {
        year: "numeric",
        month: "short",
        day: "numeric",
      },
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 max-w-4xl"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold terminal-font text-primary glow-text tracking-wider">
            Investigations
          </h1>
          <p className="text-xs text-muted-foreground terminal-font mt-1">
            Track and manage intelligence operations
          </p>
        </div>
        <Button
          data-ocid="investigations.open_modal_button"
          onClick={() => setOpen(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/80 glow-primary terminal-font tracking-widest"
        >
          <Plus className="w-4 h-4 mr-2" />
          NEW INVESTIGATION
        </Button>
      </div>

      {isLoading && (
        <div data-ocid="investigations.loading_state" className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full bg-muted/50" />
          ))}
        </div>
      )}

      {!isLoading && investigations?.length === 0 && (
        <div
          data-ocid="investigations.empty_state"
          className="border border-dashed border-border rounded p-12 text-center"
        >
          <FolderOpen className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm terminal-font text-muted-foreground">
            No investigations found.
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            Create your first investigation to begin tracking targets.
          </p>
        </div>
      )}

      <div className="space-y-3">
        <AnimatePresence>
          {investigations?.map((inv: Investigation & { id?: bigint }, idx) => {
            const id = (inv as any).id ?? BigInt(idx);
            return (
              <motion.div
                key={String(id)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                data-ocid={`investigations.item.${idx + 1}`}
                className="border border-border rounded bg-card p-4 hover:border-primary/30 transition-colors group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <FolderOpen className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                      <h3 className="text-sm font-bold terminal-font text-foreground truncate">
                        {inv.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-3 h-3 text-accent flex-shrink-0" />
                      <span className="text-xs terminal-font text-accent">
                        {inv.target}
                      </span>
                    </div>
                    {inv.notes && (
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {inv.notes}
                      </p>
                    )}
                    <p className="text-[10px] terminal-font text-muted-foreground/60 mt-2">
                      Created: {formatDate(inv.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <Badge
                      variant="outline"
                      className="terminal-font text-[10px] border-primary/40 text-primary"
                    >
                      ACTIVE
                    </Badge>
                    <Button
                      data-ocid={`investigations.delete_button.${idx + 1}`}
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(id)}
                      disabled={deleteMutation.isPending}
                      className="w-7 h-7 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          data-ocid="investigations.dialog"
          className="bg-card border-border terminal-font"
        >
          <DialogHeader>
            <DialogTitle className="text-primary terminal-font tracking-wider">
              NEW INVESTIGATION
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground terminal-font">
                TITLE *
              </Label>
              <Input
                data-ocid="investigations.input"
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="Operation Nightfall"
                className="terminal-font bg-input border-border focus:border-primary/60"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground terminal-font">
                TARGET *
              </Label>
              <Input
                value={form.target}
                onChange={(e) =>
                  setForm((f) => ({ ...f, target: e.target.value }))
                }
                placeholder="targetcorp.com or 185.220.101.47"
                className="terminal-font bg-input border-border focus:border-primary/60"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground terminal-font">
                NOTES
              </Label>
              <Textarea
                value={form.notes}
                onChange={(e) =>
                  setForm((f) => ({ ...f, notes: e.target.value }))
                }
                placeholder="Investigation objectives, initial findings..."
                className="terminal-font bg-input border-border focus:border-primary/60 min-h-[80px]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              data-ocid="investigations.cancel_button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="terminal-font border-border text-muted-foreground"
            >
              CANCEL
            </Button>
            <Button
              data-ocid="investigations.submit_button"
              onClick={handleCreate}
              disabled={createMutation.isPending}
              className="bg-primary text-primary-foreground hover:bg-primary/80 terminal-font tracking-widest"
            >
              CREATE
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
