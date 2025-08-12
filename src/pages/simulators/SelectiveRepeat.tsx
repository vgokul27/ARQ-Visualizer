import { Navbar } from "@/components/Navbar";
import { Seo } from "@/components/Seo";

const SelectiveRepeat = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Selective Repeat Simulator – ARQ Visualizer"
        description="Visualize selective retransmissions within a sliding window for efficient recovery."
        canonicalPath="/simulate/selective-repeat"
      />
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-2">Selective Repeat</h1>
        <p className="text-sm text-muted-foreground mb-6">Interactive simulator coming next. Meanwhile, review the protocol in About and try Stop-and-Wait.</p>
        <div className="rounded-xl border p-6">
          <p className="text-sm text-muted-foreground">Placeholder UI – full simulation will include per-packet ACKs, buffering, and selective retransmissions.</p>
        </div>
      </main>
    </div>
  );
};

export default SelectiveRepeat;
