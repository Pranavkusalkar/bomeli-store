import { StorefrontLayout } from "@/components/layout/StorefrontLayout";
import { ReviewSubmissionForm } from "@/components/sections/ReviewSubmissionForm";

export const metadata = {
  title: "Reviews | BOMELI Skin & Hair Care",
  description: "Share your genuine experience with BOMELI Glass Skin Foaming Face Wash.",
};

export default function ReviewsPage() {
  return (
    <StorefrontLayout>
      <div className="bg-ivory-100">
        <section className="bg-forest-900 px-5 py-16 text-center text-ivory-100 sm:py-20">
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-champagne-400">CUSTOMER FEEDBACK</p>
          <h1 className="font-serif text-4xl sm:text-5xl">Your experience matters.</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-ivory-200/75 sm:text-base">
            Tried BOMELI? Share an honest review to help other customers make an informed choice.
          </p>
          <a
            href="#share-review"
            className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-[#D7C49A] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#173A2B] transition hover:bg-[#E5D6B5]"
          >
            Share your experience
          </a>
        </section>
        <ReviewSubmissionForm />
      </div>
    </StorefrontLayout>
  );
}
