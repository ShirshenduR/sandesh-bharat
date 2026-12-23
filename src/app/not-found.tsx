import { LogoMark } from "@/components/brand/LogoMark";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="container-x flex min-h-[85vh] flex-col items-center justify-center pt-24 text-center">
          <LogoMark className="w-24" />
          <p className="display mt-8 text-[clamp(6rem,20vw,13rem)] font-bold leading-none">404</p>
          <p className="mt-3 text-lg text-ink-soft">That page has moved or never existed.</p>
          <Button href="/" className="mt-8">
            Back to home
          </Button>
        </section>
      </main>
      <Footer />
    </>
  );
}
