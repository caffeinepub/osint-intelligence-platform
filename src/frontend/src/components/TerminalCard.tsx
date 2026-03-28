import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

interface TerminalCardProps {
  title: string;
  isLoading?: boolean;
  children?: ReactNode;
  className?: string;
}

export function TerminalCard({
  title,
  isLoading,
  children,
  className = "",
}: TerminalCardProps) {
  return (
    <div
      className={`border rounded bg-card overflow-hidden ${
        isLoading ? "border-primary/40 glow-primary" : "border-border"
      } ${className}`}
    >
      {/* Terminal header bar */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-muted/30">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-destructive/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-primary/70" />
        </div>
        <span className="text-xs terminal-font text-muted-foreground ml-2">
          {title}
        </span>
        {isLoading && (
          <span className="ml-auto text-xs terminal-font text-primary animate-pulse">
            PROCESSING...
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 terminal-font text-sm">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-1"
            >
              {[
                "Initializing query engine...",
                "Routing through proxy chain...",
                "Fetching intelligence data...",
              ].map((line, i) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.3 }}
                  className="text-muted-foreground text-xs"
                >
                  <span className="text-primary mr-2">&gt;</span>
                  {line}
                </motion.p>
              ))}
              <p className="text-primary text-xs cursor-blink"> </p>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function DataRow({
  label,
  value,
  highlight,
}: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex gap-4 py-0.5">
      <span className="text-muted-foreground w-40 flex-shrink-0 text-xs">
        {label}
      </span>
      <span
        className={`text-xs ${highlight ? "text-primary" : "text-foreground"}`}
      >
        {value}
      </span>
    </div>
  );
}
