import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Save, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { DataRow, TerminalCard } from "../components/TerminalCard";
import { useAddQueryHistory, useCreateReport } from "../hooks/useQueries";

const MOCK_GEO = {
  query: "52.3676,4.9041",
  lat: 52.3676,
  lng: 4.9041,
  accuracy: "~50m radius",
  country: "Netherlands",
  countryCode: "NL",
  region: "North Holland",
  city: "Amsterdam",
  district: "Centrum",
  postalCode: "1012",
  timezone: "Europe/Amsterdam (UTC+1)",
  elevation: "3m above sea level",
  plusCode: "9F469WFX+8W",
  nearbyLandmarks: [
    "Centraal Station (0.4km)",
    "Anne Frank House (0.8km)",
    "Rijksmuseum (1.2km)",
  ],
};

export default function Geolocation() {
  const [query, setQuery] = useState("52.3676,4.9041");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<typeof MOCK_GEO | null>(null);
  const createReport = useCreateReport();
  const addHistory = useAddQueryHistory();

  const handleRun = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    addHistory.mutate({ moduleName: "Geolocation", queryText: query });
    await new Promise((r) => setTimeout(r, 1500));
    setResult({ ...MOCK_GEO, query });
    setLoading(false);
  };

  const handleSave = async () => {
    if (!result) return;
    await createReport.mutateAsync({
      moduleName: "Geolocation",
      queryString: query,
      resultSummary: `Coords: ${result.lat},${result.lng} | ${result.city}, ${result.country} | Accuracy: ${result.accuracy}`,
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
          Geolocation
        </h1>
        <p className="text-xs text-muted-foreground terminal-font mt-1">
          Coordinate resolution, reverse geocoding, landmark proximity
        </p>
      </div>

      <div className="flex gap-3 mb-6">
        <Input
          data-ocid="geolocation.input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleRun()}
          placeholder="Enter coordinates (lat,lng) or IP"
          className="terminal-font bg-input border-border focus:border-primary/60 text-foreground"
        />
        <Button
          data-ocid="geolocation.primary_button"
          onClick={handleRun}
          disabled={loading}
          className="bg-primary text-primary-foreground hover:bg-primary/80 glow-primary terminal-font tracking-widest px-6"
        >
          <Search className="w-4 h-4 mr-2" />
          RUN
        </Button>
      </div>

      <TerminalCard title={`geo_resolve :: ${query}`} isLoading={loading}>
        {result && (
          <div className="space-y-4">
            {/* Map placeholder */}
            <div className="border border-primary/30 rounded bg-muted/20 h-36 flex items-center justify-center relative overflow-hidden cyber-grid">
              <div className="absolute inset-0 scanlines opacity-50" />
              <div className="text-center z-10">
                <MapPin className="w-6 h-6 text-primary mx-auto mb-1 glow-text" />
                <p className="terminal-font text-sm text-primary">
                  {result.lat}, {result.lng}
                </p>
                <p className="terminal-font text-xs text-muted-foreground">
                  {result.city}, {result.country}
                </p>
              </div>
              {/* Crosshair */}
              <div className="absolute top-1/2 left-0 right-0 h-px bg-primary/20" />
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-primary/20" />
            </div>

            <div className="space-y-0.5">
              <DataRow
                label="Coordinates"
                value={`${result.lat}, ${result.lng}`}
                highlight
              />
              <DataRow label="Accuracy" value={result.accuracy} />
              <DataRow
                label="Country"
                value={`${result.country} (${result.countryCode})`}
              />
              <DataRow label="Region" value={result.region} />
              <DataRow label="City" value={result.city} />
              <DataRow label="District" value={result.district} />
              <DataRow label="Postal Code" value={result.postalCode} />
              <DataRow label="Timezone" value={result.timezone} />
              <DataRow label="Elevation" value={result.elevation} />
              <DataRow label="Plus Code" value={result.plusCode} />
            </div>

            <div className="border-t border-border pt-3">
              <p className="text-xs text-muted-foreground mb-1">
                NEARBY LANDMARKS
              </p>
              {result.nearbyLandmarks.map((lm) => (
                <DataRow key={lm} label="" value={lm} />
              ))}
            </div>

            <Button
              data-ocid="geolocation.save_button"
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
            <span className="text-primary mr-2">&gt;</span>Enter coordinates or
            an IP address and press RUN.
          </p>
        )}
      </TerminalCard>
    </motion.div>
  );
}
