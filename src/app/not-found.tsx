import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-28 sm:py-36">
      <Container className="flex flex-col items-center text-center">
        <span className="text-[15px] font-medium text-ink-muted">404</span>
        <h1 className="mt-3 text-[40px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-primary sm:text-[56px]">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-[460px] text-[16px] leading-[1.5] text-ink-secondary">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8">
          <Button variant="primary" href="/">
            Back to Home
          </Button>
        </div>
      </Container>
    </section>
  );
}
