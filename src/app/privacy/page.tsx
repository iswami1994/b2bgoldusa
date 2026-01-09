import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | BlingIce - Premium B2B Gold Trading",
  description: "Read our privacy policy to understand how BlingIce collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-black py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">
              Privacy <span className="text-gold">Policy</span>
            </h1>
            <p className="mt-6 text-gray-400">
              Last updated: January 2026
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose prose-lg">
            <div className="space-y-8 text-gray-600">
              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">1. Introduction</h2>
                <p className="leading-relaxed">
                  BlingIce (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy
                  Policy explains how we collect, use, disclose, and safeguard your information when you visit
                  our website blingice.shop or engage with our B2B gold trading services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">2. Information We Collect</h2>
                <h3 className="text-lg font-semibold text-black mt-4 mb-2">Personal Information</h3>
                <p className="leading-relaxed">When you submit an inquiry or engage with our services, we may collect:</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Company name and business information</li>
                  <li>Contact person name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Business type and industry</li>
                  <li>Estimated trading volume</li>
                  <li>Any additional information you provide in your message</li>
                </ul>

                <h3 className="text-lg font-semibold text-black mt-4 mb-2">Automatically Collected Information</h3>
                <p className="leading-relaxed">When you visit our website, we may automatically collect:</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>IP address</li>
                  <li>Browser type and version</li>
                  <li>Operating system</li>
                  <li>Pages visited and time spent</li>
                  <li>Referring website</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">3. How We Use Your Information</h2>
                <p className="leading-relaxed">We use the information we collect to:</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Respond to your inquiries and provide quotes</li>
                  <li>Process and fulfill orders</li>
                  <li>Communicate with you about our services</li>
                  <li>Comply with legal and regulatory requirements (KYC/AML)</li>
                  <li>Improve our website and services</li>
                  <li>Send relevant business communications (with your consent)</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">4. Information Sharing</h2>
                <p className="leading-relaxed">
                  We do not sell, trade, or rent your personal information to third parties. We may share
                  your information with:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Service providers who assist in our operations (subject to confidentiality agreements)</li>
                  <li>Legal authorities when required by law or to protect our rights</li>
                  <li>Professional advisors (lawyers, accountants) as necessary</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">5. Data Security</h2>
                <p className="leading-relaxed">
                  We implement appropriate technical and organizational measures to protect your personal
                  information against unauthorized access, alteration, disclosure, or destruction. However,
                  no method of transmission over the Internet is 100% secure.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">6. Data Retention</h2>
                <p className="leading-relaxed">
                  We retain your personal information for as long as necessary to fulfill the purposes
                  outlined in this Privacy Policy, unless a longer retention period is required by law
                  (including KYC/AML regulations).
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">7. Your Rights</h2>
                <p className="leading-relaxed">Depending on your location, you may have the right to:</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your information (subject to legal requirements)</li>
                  <li>Object to or restrict certain processing</li>
                  <li>Data portability</li>
                </ul>
                <p className="leading-relaxed mt-2">
                  To exercise these rights, please contact us at info@blingice.shop.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">8. Cookies</h2>
                <p className="leading-relaxed">
                  Our website may use cookies and similar tracking technologies to enhance your browsing
                  experience and analyze website traffic. You can control cookie settings through your
                  browser preferences.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">9. California Privacy Rights (CCPA)</h2>
                <p className="leading-relaxed">
                  California residents have additional rights under the California Consumer Privacy Act,
                  including the right to know what personal information we collect and how it&apos;s used,
                  the right to delete personal information, and the right to opt-out of sale of personal
                  information (we do not sell personal information).
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">10. International Transfers</h2>
                <p className="leading-relaxed">
                  As we operate globally (Dubai, Hong Kong, USA), your information may be transferred to
                  and processed in countries other than your country of residence. We ensure appropriate
                  safeguards are in place for such transfers.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">11. Changes to This Policy</h2>
                <p className="leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes
                  by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-black mb-4">12. Contact Us</h2>
                <p className="leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us at:
                </p>
                <p className="mt-2">
                  <strong>Email:</strong> info@blingice.shop<br />
                  <strong>Website:</strong> blingice.shop
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
