import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Seo } from "@/components/Seo";

const Protocols = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Protocols – Stop-and-Wait, Go-Back-N, Selective Repeat"
        description="Choose a protocol to simulate and learn: Stop-and-Wait, Go-Back-N, or Selective Repeat."
        canonicalPath="/protocols"
      />
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Choose a Protocol</h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <Link to="/simulate/stop-and-wait" className="group rounded-xl border p-6 hover-scale">
            <h2 className="text-xl font-semibold mb-2">Stop-and-Wait</h2>
            <p className="text-sm text-muted-foreground">Simple and great for understanding the basics of ARQ.</p>
          </Link>
          <Link to="/simulate/go-back-n" className="group rounded-xl border p-6 hover-scale">
            <h2 className="text-xl font-semibold mb-2">Go-Back-N</h2>
            <p className="text-sm text-muted-foreground">Sliding window with cumulative ACKs and retransmissions.</p>
          </Link>
          <Link to="/simulate/selective-repeat" className="group rounded-xl border p-6 hover-scale">
            <h2 className="text-xl font-semibold mb-2">Selective Repeat</h2>
            <p className="text-sm text-muted-foreground">Selective retransmission for efficiency in lossy links.</p>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Protocols;
