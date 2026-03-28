import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Analytics from "./pages/Analytics";
import DomainWhois from "./pages/DomainWhois";
import EmailIntel from "./pages/EmailIntel";
import Geolocation from "./pages/Geolocation";
import IPLookup from "./pages/IPLookup";
import Investigations from "./pages/Investigations";
import NetworkTools from "./pages/NetworkTools";
import PhoneLookup from "./pages/PhoneLookup";
import Reports from "./pages/Reports";
import UsernameSearch from "./pages/UsernameSearch";

export type Page =
  | "ip-lookup"
  | "domain-whois"
  | "email-intel"
  | "phone-lookup"
  | "username-search"
  | "geolocation"
  | "network-tools"
  | "investigations"
  | "reports"
  | "analytics";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30000 } },
});

function PageRenderer({ page }: { page: Page }) {
  switch (page) {
    case "ip-lookup":
      return <IPLookup />;
    case "domain-whois":
      return <DomainWhois />;
    case "email-intel":
      return <EmailIntel />;
    case "phone-lookup":
      return <PhoneLookup />;
    case "username-search":
      return <UsernameSearch />;
    case "geolocation":
      return <Geolocation />;
    case "network-tools":
      return <NetworkTools />;
    case "investigations":
      return <Investigations />;
    case "reports":
      return <Reports />;
    case "analytics":
      return <Analytics />;
    default:
      return <IPLookup />;
  }
}

export default function App() {
  const [page, setPage] = useState<Page>("ip-lookup");

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex h-screen bg-background overflow-hidden">
        <Sidebar currentPage={page} onNavigate={setPage} />
        <main className="flex-1 overflow-auto">
          <PageRenderer page={page} />
        </main>
      </div>
      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            background: "oklch(0.12 0.016 245)",
            border: "1px solid oklch(0.84 0.22 162 / 0.4)",
            color: "oklch(0.92 0.02 175)",
          },
        }}
      />
    </QueryClientProvider>
  );
}
