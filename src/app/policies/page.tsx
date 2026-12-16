import { StorefrontLayout } from "@/components/layout/StorefrontLayout";

export const metadata = {
  title: "Store Policies | BOMELI Skin & Hair Care",
  description: "Find information about BOMELI store policies and how to contact customer support.",
};

export default function PoliciesPage() {
  return (
    <StorefrontLayout>
      <div className="bg-ivory-100">
        <section className="bg-forest-900 text-ivory-100 px-5 py-14 sm:py-20 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-champagne-400 mb-3">Customer information</p>
          <h1 className="font-serif text-4xl sm:text-5xl">Store policies</h1>
          <p className="max-w-2xl mx-auto mt-4 text-sm text-ivory-200/75">For assistance with an order or a policy question, our customer-care team can help.</p>
        </section>
        <div className="max-w-4xl mx-auto px-5 py-12 sm:py-16 space-y-8">
          <section id="shipping" className="scroll-mt-28 bg-white rounded-2xl border border-sage-200 p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-forest-900">Shipping & returns</h2>
            <p className="mt-3 text-sm leading-7 text-forest-700">For current delivery, shipment and return assistance relating to an order, please contact BOMELI customer care with your order details.</p>
            <a className="inline-flex mt-4 text-sm font-semibold text-forest-800 underline underline-offset-4" href="https://wa.me/917028276964">Contact customer care on WhatsApp</a>
          </section>
          <section id="privacy" className="scroll-mt-28 bg-white rounded-2xl border border-sage-200 p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-forest-900">Privacy</h2>
            <p className="mt-3 text-sm leading-7 text-forest-700">For questions about information submitted while browsing or placing an order on BOMELI, please contact our team.</p>
            <a className="inline-flex mt-4 text-sm font-semibold text-forest-800 underline underline-offset-4" href="mailto:hello@bomeli.in">Email hello@bomeli.in</a>
          </section>
          <section id="terms" className="scroll-mt-28 bg-white rounded-2xl border border-sage-200 p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-forest-900">Terms & conditions</h2>
            <p className="mt-3 text-sm leading-7 text-forest-700">For clarification about purchases, payments or use of the BOMELI online store, please contact customer care before proceeding with an order.</p>
            <a className="inline-flex mt-4 text-sm font-semibold text-forest-800 underline underline-offset-4" href="/contact">Visit contact page</a>
          </section>
        </div>
      </div>
    </StorefrontLayout>
  );
}
