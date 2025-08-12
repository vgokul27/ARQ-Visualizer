import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";

interface PacketEvent {
  t: string;
  msg: string;
}

const now = () => {
  const d = new Date();
  return d.toLocaleTimeString([], { hour12: false });
};

const PacketDot = ({ color }: { color: "primary" | "success" | "error" | "retrans" }) => {
  const colorClass =
    color === "primary"
      ? "bg-primary"
      : color === "success"
      ? "bg-[hsl(var(--success))]"
      : color === "retrans"
      ? "bg-[hsl(var(--retrans))]"
      : "bg-destructive";
  return <div className={`size-4 rounded-full ${colorClass} shadow-[var(--shadow-glow)]`} />;
};

const StopAndWait = () => {
  const [numPackets, setNumPackets] = useState(6);
  const [lossProbPercent, setLossProbPercent] = useState(10); // 0..50
  const [delayMs, setDelayMs] = useState(1200);
  const [stepMode, setStepMode] = useState(false);

  const [current, setCurrent] = useState<number | null>(null);
  const [inFlightKey, setInFlightKey] = useState(0);
  const [showAckKey, setShowAckKey] = useState(0);
  const [paused, setPaused] = useState(false);
  const [logs, setLogs] = useState<PacketEvent[]>([]);

  const runningRef = useRef(false);
  const idxRef = useRef(1);

  const log = (msg: string) => setLogs((l) => [{ t: now(), msg }, ...l].slice(0, 200));

  const reset = () => {
    runningRef.current = false;
    setPaused(false);
    idxRef.current = 1;
    setCurrent(null);
    setInFlightKey((k) => k + 1);
    setShowAckKey((k) => k + 1);
    setLogs([]);
  };

  const sendNext = () => {
    if (idxRef.current > numPackets) {
      runningRef.current = false;
      log("Simulation complete");
      return;
    }
    const i = idxRef.current;
    setCurrent(i);
    log(`Sending Packet ${i}`);
    setInFlightKey((k) => k + 1);

    const travelTime = Math.max(400, delayMs);

    // Decide loss
    const lost = Math.random() < lossProbPercent / 100;

    // Animate packet sender -> receiver
    setTimeout(() => {
      if (lost) {
        log(`Packet ${i} lost`);
        // show a loss event (no ACK)
        // Retransmit after timeout
        const rto = travelTime + 400;
        setTimeout(() => {
          log(`Retransmitting Packet ${i}`);
          setInFlightKey((k) => k + 1);
          // Retransmitted assumed successful for simplicity (or re-roll)
          setTimeout(() => {
            log(`ACK ${i} received`);
            setShowAckKey((k) => k + 1);
            idxRef.current = i + 1;
            if (!stepMode && runningRef.current && !paused) {
              sendNext();
            }
          }, travelTime);
        }, rto);
      } else {
        // Success path
        log(`ACK ${i} received`);
        setShowAckKey((k) => k + 1);
        idxRef.current = i + 1;
        if (!stepMode && runningRef.current && !paused) {
          sendNext();
        }
      }
    }, travelTime);
  };

  const onStart = () => {
    if (runningRef.current && paused) {
      setPaused(false);
      // resume auto
      sendNext();
      return;
    }
    runningRef.current = true;
    setPaused(false);
    if (stepMode) {
      // Wait for user to Step
      setLogs((l) => [{ t: now(), msg: "Step mode: click Step to send" }, ...l]);
    } else {
      sendNext();
    }
  };

  const onPause = () => setPaused(true);

  const onStep = () => {
    if (!runningRef.current) runningRef.current = true;
    if (!paused) setPaused(false);
    sendNext();
  };

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Stop-and-Wait Simulator – ARQ Visualizer"
        description="Interactively simulate Stop-and-Wait ARQ: packet loss, ACKs, retransmissions, and timing."
        canonicalPath="/simulate/stop-and-wait"
      />
      <Navbar />

      <main className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-4">Stop-and-Wait</h1>

        <div className="grid lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 rounded-xl border p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">Sender</div>
              <div className="text-sm font-medium">Receiver</div>
            </div>
            <div className="relative h-56 mt-4">
              {/* Link line */}
              <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 h-px bg-border" />

              {/* Packet in flight */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={inFlightKey}
                  initial={{ x: 0, y: -8, opacity: 1 }}
                  animate={{ x: [0, 0.92 * (window.innerWidth > 1024 ? 720 : 280)], opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: Math.max(0.4, delayMs / 1000), ease: "easeInOut" }}
                  className="absolute left-6 top-1/2 -translate-y-1/2"
                >
                  <PacketDot color="primary" />
                </motion.div>
              </AnimatePresence>

              {/* ACK back */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={showAckKey}
                  initial={{ x: 0, opacity: 0 }}
                  animate={{ x: [-0.92 * (window.innerWidth > 1024 ? 720 : 280), 0], opacity: [0, 1, 0.4] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: Math.max(0.4, delayMs / 1000), ease: "easeInOut" }}
                  className="absolute right-6 top-1/2 -translate-y-1/2"
                >
                  <PacketDot color="success" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute left-6 top-4 text-xs text-muted-foreground">{current ? `Packet ${current}` : "Idle"}</div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Button onClick={onStart} variant="hero">Start Simulation</Button>
              <Button onClick={onPause} variant="outline">Pause</Button>
              <Button onClick={reset} variant="ghost">Reset</Button>
              <Button onClick={onStep} variant="secondary">Step</Button>
              <label className="ml-auto inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={stepMode}
                  onChange={(e) => setStepMode(e.target.checked)}
                />
                Step-by-step
              </label>
            </div>
          </section>

          <aside className="rounded-xl border p-4 space-y-4">
            <div>
              <label className="text-sm font-medium">Number of packets</label>
              <input
                type="number"
                min={1}
                max={50}
                value={numPackets}
                onChange={(e) => setNumPackets(parseInt(e.target.value || '1'))}
                className="mt-1 w-full rounded-md border bg-background px-3 py-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Loss probability: {lossProbPercent}%</label>
              <input
                type="range"
                min={0}
                max={50}
                value={lossProbPercent}
                onChange={(e) => setLossProbPercent(parseInt(e.target.value))}
                className="mt-2 w-full"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Transmission delay: {delayMs} ms</label>
              <input
                type="range"
                min={400}
                max={3000}
                step={100}
                value={delayMs}
                onChange={(e) => setDelayMs(parseInt(e.target.value))}
                className="mt-2 w-full"
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-2">Live Log</h3>
              <div className="h-48 overflow-auto rounded-md border p-2 bg-secondary/50">
                {logs.length === 0 ? (
                  <p className="text-xs text-muted-foreground">Logs will appear here…</p>
                ) : (
                  <ul className="space-y-1 text-xs">
                    {logs.map((e, i) => (
                      <li key={i} className="font-mono">
                        [{e.t}] {e.msg}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default StopAndWait;
