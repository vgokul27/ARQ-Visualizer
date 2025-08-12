import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Seo } from "@/components/Seo";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="ARQ Visualizer – Learn Stop-and-Wait, Go-Back-N, Selective Repeat"
        description="Interactive ARQ protocol simulator with animations and controls."
        canonicalPath="/"
      />
      <Navbar />
      <main className="container mx-auto px-4 py-16">
        <section className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-4xl md:text-5xl font-bold leading-tight mb-4"
            >
              Visualize ARQ Protocols with Smooth, Educational Animations
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="text-lg text-muted-foreground mb-8"
            >
              Explore Stop-and-Wait, Go-Back-N, and Selective Repeat. Tweak parameters, watch packets fly, and learn how reliable data transfer works.
            </motion.p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="hero">
                <Link to="/protocols">Choose a Protocol</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/about">About ARQ</Link>
              </Button>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="relative rounded-xl border p-6 bg-gradient-to-br from-secondary to-white"
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">Sender</div>
              <div className="text-sm font-medium">Receiver</div>
            </div>
            <div className="relative h-40 mt-6">
              <motion.div
                className="absolute left-0 top-1/2 -translate-y-1/2 size-4 rounded-full bg-primary shadow-[var(--shadow-glow)]"
                animate={{ x: [0, 320] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 0.6, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute right-0 top-1/2 -translate-y-1/2 size-3 rounded-full bg-[hsl(var(--success))]"
                animate={{ x: [0, -320] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 0.6, ease: "easeInOut", delay: 0.6 }}
              />
              <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 h-px bg-border" />
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">Animated preview – real simulations inside each protocol</p>
          </motion.div>
        </section>

        <section className="mt-16">
          <h2 className="text-xl font-semibold mb-4">Quick Start</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link to="/simulate/stop-and-wait" className="group rounded-lg border p-5 hover-scale">
              <h3 className="font-semibold mb-1">Stop-and-Wait</h3>
              <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">Single packet with ACK before next.</p>
            </Link>
            <Link to="/simulate/go-back-n" className="group rounded-lg border p-5 hover-scale">
              <h3 className="font-semibold mb-1">Go-Back-N</h3>
              <p className="text-sm text-muted-foreground">Sliding window; retransmit from loss onward.</p>
            </Link>
            <Link to="/simulate/selective-repeat" className="group rounded-lg border p-5 hover-scale">
              <h3 className="font-semibold mb-1">Selective Repeat</h3>
              <p className="text-sm text-muted-foreground">Selective retransmission of lost packets.</p>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
