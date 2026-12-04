import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="heading-1 text-hero-gradient">404</p>
      <h1 className="heading-4 mt-4">This page moved, like a customer who found someone better.</h1>
      <p className="body-3 mt-4 max-w-[480px] text-stone-600">
        The link you followed does not exist anymore. Head back to the homepage and we will get you found again.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Back to purvixa.in</Link>
      </Button>
    </main>
  );
}
