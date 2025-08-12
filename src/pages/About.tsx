import { Navbar } from "@/components/Navbar";
import { Seo } from "@/components/Seo";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="About ARQ – Reliable Data Transfer Protocols"
        description="Learn how Stop-and-Wait, Go-Back-N, and Selective Repeat ensure reliable data transfer with timeouts and acknowledgments."
        canonicalPath="/about"
      />
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">About ARQ</h1>
        <section className="grid lg:grid-cols-3 gap-6">
          <article className="rounded-xl border p-6">
            <h2 className="text-xl font-semibold mb-2">Stop-and-Wait</h2>
            <p className="text-sm text-muted-foreground">Send one packet at a time and wait for an ACK. Simple but can be inefficient on high-latency links.</p>
          </article>
          <article className="rounded-xl border p-6">
            <h2 className="text-xl font-semibold mb-2">Go-Back-N</h2>
            <p className="text-sm text-muted-foreground">Use a sliding window to send multiple packets. On loss, retransmit from the lost packet onward.</p>
          </article>
          <article className="rounded-xl border p-6">
            <h2 className="text-xl font-semibold mb-2">Selective Repeat</h2>
            <p className="text-sm text-muted-foreground">Retransmit only lost packets using per-packet ACKs and buffers, improving efficiency.</p>
          </article>
        </section>
        <section className="mt-10 rounded-xl border p-6">
          <h2 className="text-lg font-semibold mb-2">Educational Notes</h2>
          <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
            <li>ACKs confirm successful delivery; timeouts trigger retransmission.</li>
            <li>Loss probability models unreliable channels.</li>
            <li>Window size controls how many packets can be in-flight.</li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default About;
