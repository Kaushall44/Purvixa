import { TextAnimate } from "@/components/magicui/text-animate";

export function TaglineReveal() {
  return (
    <section aria-label="Our promise" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <TextAnimate
          as="h2"
          by="word"
          stagger={0.05}
          className="heading-3 mx-auto max-w-[680px] text-stone-900"
        >
          When someone nearby searches for what you sell, your business should be the first
          name they see.
        </TextAnimate>
      </div>
    </section>
  );
}
