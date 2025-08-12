import { Navbar } from "@/components/Navbar";
import { Seo } from "@/components/Seo";

const GoBackN = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Go-Back-N Simulator – ARQ Visualizer"
        description="Explore sliding window transmissions and retransmissions from the lost packet onward."
        canonicalPath="/simulate/go-back-n"
      />
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-2">Go-Back-N</h1>
        <p className="text-sm text-muted-foreground mb-6">Interactive simulator coming next. Meanwhile, review the protocol in About and try Stop-and-Wait.</p>
        <div className="rounded-xl border p-6">
          <p className="text-sm text-muted-foreground">Placeholder UI – full simulation will include window size controls, multiple packets in flight, and retransmissions from the first lost packet.</p>
        </div>
      </main>
    </div>
  );
};

export default GoBackN;
