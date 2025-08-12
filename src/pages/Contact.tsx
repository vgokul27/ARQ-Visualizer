import { Navbar } from "@/components/Navbar";
import { Seo } from "@/components/Seo";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Contact & Credits – ARQ Visualizer"
        description="Get in touch and view credits for the ARQ Visualizer project."
        canonicalPath="/contact"
      />
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Contact / Credits</h1>
        <div className="grid md:grid-cols-2 gap-6">
          <section className="rounded-xl border p-6">
            <h2 className="text-lg font-semibold mb-2">Contact</h2>
            <p className="text-sm text-muted-foreground">For questions or suggestions, open an issue or reach out to the project maintainers.</p>
          </section>
          <section className="rounded-xl border p-6">
            <h2 className="text-lg font-semibold mb-2">Credits</h2>
            <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
              <li>Built with React, Tailwind CSS, and Framer Motion.</li>
              <li>UI components inspired by shadcn/ui.</li>
              <li>Educational guidance from classic networking texts.</li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Contact;
