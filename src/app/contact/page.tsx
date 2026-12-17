import { StorefrontLayout } from "@/components/layout/StorefrontLayout";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata = {
  title: "Contact | BOMELI Skin & Hair Care",
  description: "Contact the BOMELI skincare team through our official WhatsApp and Instagram channels.",
};

export default function ContactPage() {
  return (
    <StorefrontLayout>
      <div className="bg-ivory-100">
        <section className="bg-forest-900 text-ivory-100 px-5 py-14 sm:py-18 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-champagne-400 mb-3">BOMELI CUSTOMER CARE</p>
          <h1 className="font-serif text-4xl sm:text-5xl">How can we help?</h1>
          <p className="max-w-2xl mx-auto mt-4 text-sm sm:text-base text-ivory-200/75">For product questions, order support or general enquiries, reach out through one of our contact channels.</p>
        </section>
        <ContactSection />
      </div>
    </StorefrontLayout>
  );
}
