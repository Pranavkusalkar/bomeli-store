import type { Metadata } from "next";
import Link from "next/link";
import { StorefrontLayout } from "@/components/layout/StorefrontLayout";

export const metadata: Metadata = {
  title: "Store Policies | BOMELI Skin & Hair Care",
  description: "Read BOMELI's shipping, returns, privacy and online-store terms before placing an order.",
  alternates: { canonical: "/policies" },
  openGraph: {
    title: "BOMELI Store Policies",
    description: "Shipping, returns, privacy and terms for orders placed with BOMELI.",
    url: "/policies",
    siteName: "BOMELI Skin & Hair Care",
    type: "website",
  },
};

const policyClass = "scroll-mt-28 rounded-2xl border border-sage-200 bg-white p-6 sm:p-8";
const paragraphClass = "mt-3 text-sm leading-7 text-forest-700";

export default function PoliciesPage() {
  return (
    <StorefrontLayout>
      <div className="bg-ivory-100">
        <section className="bg-forest-900 px-5 py-14 text-center text-ivory-100 sm:py-20">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-champagne-400">The details, made clear</p>
          <h1 className="font-serif text-4xl sm:text-5xl">Store policies</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-ivory-200/75 sm:text-base">
            Important information about ordering, delivery, returns and the way we handle your information.
          </p>
        </section>

        <div className="mx-auto max-w-4xl space-y-8 px-5 py-12 sm:py-16">
          <section id="shipping" className={policyClass}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-700">01 · Delivery</p>
            <h2 className="mt-2 font-serif text-2xl text-forest-900">Shipping & delivery</h2>
            <p className={paragraphClass}>BOMELI currently accepts orders through its online store. Available delivery locations, shipping charges and the estimated delivery window are shown during checkout and may vary by destination and courier service.</p>
            <p className={paragraphClass}>After dispatch, tracking details will be shared through the contact information provided with your order, where tracking is supported by the delivery partner. Delivery estimates are indicative and may be affected by service availability, weather or other events outside our control.</p>
            <p className={paragraphClass}>Please check that your delivery address, PIN code and phone number are accurate before placing an order. If a parcel appears delayed, marked delivered but not received, or arrives damaged, contact us with your order number so we can review it with the delivery partner.</p>
            <p className={paragraphClass}>Shipping charges, if applicable, are displayed before payment. Any free-shipping offer will be subject to the conditions shown at the time of purchase.</p>
          </section>

          <section id="returns" className={policyClass}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-700">02 · After your order</p>
            <h2 className="mt-2 font-serif text-2xl text-forest-900">Returns, damaged or incorrect orders</h2>
            <p className={paragraphClass}>For hygiene and product-safety reasons, opened or used skincare products are generally not eligible for a change-of-mind return. This does not limit any rights you may have under applicable consumer-protection law.</p>
            <p className={paragraphClass}>If you receive a damaged, defective or incorrect item, please contact us as soon as reasonably possible. Include your order number and clear photographs of the item and its outer packaging so our team can assess the issue.</p>
            <p className={paragraphClass}>Once a concern is reviewed, we will explain the available resolution in accordance with applicable law and the circumstances of the order. Refunds, where approved, will be processed to the original payment method or through another lawful method agreed with the customer.</p>
            <p className={paragraphClass}>To request help with an order, contact <a className="font-semibold text-forest-900 underline underline-offset-4" href="https://wa.me/917028276964">BOMELI customer care on WhatsApp</a> or email <a className="font-semibold text-forest-900 underline underline-offset-4" href="mailto:hello@bomeli.in">hello@bomeli.in</a>.</p>
          </section>

          <section id="privacy" className={policyClass}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-700">03 · Your information</p>
            <h2 className="mt-2 font-serif text-2xl text-forest-900">Privacy notice</h2>
            <p className={paragraphClass}>When you browse the store, contact us or place an order, information may be collected such as your name, delivery address, phone number, email address, order details and information needed to support payment and delivery. Payment credentials are handled by the payment provider; BOMELI does not ask you to share card passwords, UPI PINs or one-time passwords with our team.</p>
            <p className={paragraphClass}>We use relevant information to process and deliver orders, provide customer support, respond to enquiries, prevent misuse, maintain business records and meet legal obligations. Information may be shared only as needed with service providers involved in operating the store, processing payments, delivering orders, hosting the website or providing customer support, and with authorities where legally required.</p>
            <p className={paragraphClass}>We take reasonable steps to protect personal information and retain it only for as long as needed for the purposes described above or as required by law. Online services may use cookies or similar technologies for essential site functions, analytics or performance, depending on the services enabled.</p>
            <p className={paragraphClass}>For a privacy question or request relating to your information, email <a className="font-semibold text-forest-900 underline underline-offset-4" href="mailto:hello@bomeli.in">hello@bomeli.in</a>. Please do not send payment passwords, UPI PINs or OTPs.</p>
          </section>

          <section id="terms" className={policyClass}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-700">04 · Using our store</p>
            <h2 className="mt-2 font-serif text-2xl text-forest-900">Terms & conditions</h2>
            <p className={paragraphClass}>By using the BOMELI online store, you agree to use it lawfully and provide accurate information when placing an order. Product descriptions, photographs and availability are provided to help you make an informed choice; minor variations in colour or appearance may occur across screens and batches.</p>
            <p className={paragraphClass}>Prices and applicable taxes are displayed on the product or checkout page and may change prospectively. An order is subject to product availability, successful payment or the selected payment arrangement, and confirmation by BOMELI. If an order cannot be fulfilled, we will contact you regarding the next steps and any payment made.</p>
            <p className={paragraphClass}>Please read the product label and directions before use. Product information on this website is general information and is not a substitute for medical advice. Discontinue use if irritation occurs and seek advice from a qualified healthcare professional where appropriate.</p>
            <p className={paragraphClass}>Nothing in these terms is intended to exclude rights or remedies that cannot lawfully be excluded under applicable Indian law. If you have a question about an order or these terms, please <Link className="font-semibold text-forest-900 underline underline-offset-4" href="/contact">contact BOMELI</Link> before proceeding.</p>
          </section>

          <p className="text-xs leading-6 text-forest-600">
            These policies are a customer-information draft and should be checked against BOMELI's actual fulfilment, payment, data-processing and refund procedures, and reviewed by an Indian legal professional before final publication.
          </p>
        </div>
      </div>
    </StorefrontLayout>
  );
}
