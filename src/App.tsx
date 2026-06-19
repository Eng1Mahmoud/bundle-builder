import { Toaster } from "@/components/ui/sonner";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import { StepAccordion } from "@/components/bundle/StepAccordion";
import { ReviewPanel } from "@/components/bundle/ReviewPanel";
import { useBundle } from "@/lib/use-bundle";

function Home() {
  const bundle = useBundle();

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-6xl px-0 py-0 sm:px-6 sm:py-8 lg:px-8">
        <div className="px-4 pb-3 pt-4 text-center md:hidden">
          <h1 className="text-[28px] font-bold leading-tight text-foreground">
            Let&apos;s get started!
          </h1>
        </div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-6">
          <div className="w-full min-w-0 mx-auto lg:max-w-none">
            <div className="bg-card px-4 py-2 shadow-sm sm:rounded-2xl sm:bg-accent sm:px-6 sm:py-4 sm:shadow-none lg:px-6 lg:py-6">
              <StepAccordion bundle={bundle} />
            </div>
          </div>
          <div className="lg:sticky lg:top-6 lg:self-start">
            <ReviewPanel bundle={bundle} />
          </div>
        </div>
      </main>
    </div>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <div>
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <p className="mt-2 text-sm text-muted-foreground">Page not found.</p>
        <Link to="/" className="mt-6 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          Go home
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster richColors position="top-center" />
    </BrowserRouter>
  );
}
