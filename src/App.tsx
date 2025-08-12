import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Protocols from "./pages/Protocols";
import About from "./pages/About";
import Contact from "./pages/Contact";
import StopAndWait from "./pages/simulators/StopAndWait";
import GoBackN from "./pages/simulators/GoBackN";
import SelectiveRepeat from "./pages/simulators/SelectiveRepeat";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/protocols" element={<Protocols />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/simulate/stop-and-wait" element={<StopAndWait />} />
          <Route path="/simulate/go-back-n" element={<GoBackN />} />
          <Route path="/simulate/selective-repeat" element={<SelectiveRepeat />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
