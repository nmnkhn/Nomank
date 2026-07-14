import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Origin } from '@/components/Origin';
import { Metrics } from '@/components/Metrics';
import { Roles } from '@/components/Roles';
import { Flagship } from '@/components/Flagship';
import { Talent } from '@/components/Talent';
import { Events } from '@/components/Events';
import { Philosophy } from '@/components/Philosophy';
import { Contact } from '@/components/Contact';
import { CustomCursor } from '@/components/Cursor';

const queryClient = new QueryClient();

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground bg-grid-pattern relative">
      <CustomCursor />
      <div className="noise-bg" />
      <Navbar />
      <main>
        <Hero />
        <Origin />
        <Metrics />
        <Roles />
        <Flagship />
        <Talent />
        <Events />
        <Philosophy />
        <Contact />
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Portfolio />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
