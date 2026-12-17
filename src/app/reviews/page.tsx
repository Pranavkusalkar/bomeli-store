import { StorefrontLayout } from "@/components/layout/StorefrontLayout";
import { CustomerReviews } from "@/components/sections/CustomerReviews";
import { ReviewSubmissionForm } from "@/components/sections/ReviewSubmissionForm";

export const metadata = {
  title: "Reviews | BOMELI Skin & Hair Care",
  description: "Read customer experiences and feedback about BOMELI Glass Skin Foaming Face Wash.",
};

export default function ReviewsPage() {
  return (
    <StorefrontLayout>
      <div className="bg-ivory-100">
        <section className="bg-forest-900 text-ivory-100 px-5 py-16 sm:py-20 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-champagne-400 mb-3">CUSTOMER FEEDBACK</p>
          <h1 className="font-serif text-4xl sm:text-5xl">Your experience matters.</h1>
          <p className="max-w-2xl mx-auto mt-4 text-sm sm:text-base text-ivory-200/75">We want to hear about your experience with BOMELI. Share an honest review to help other customers make an informed choice.</p>
        </section>
        <CustomerReviews />
        <ReviewSubmissionForm />
      </div>
    </StorefrontLayout>
  );
}
