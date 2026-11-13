export const metadata = {
  title: "Terms & Conditions | Khushi Centre for Rehabilitation & Research",
  description: "Official Terms and Conditions, Donation Payment Policy, and No Refund Policy for KCRR.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-[#2d5016] sm:text-4xl">Terms &amp; Conditions</h1>
      <p className="mt-4 text-sm text-gray-500">Last updated: {new Date().toLocaleDateString("en-IN")}</p>

      <div className="prose prose-lg mt-10 max-w-none text-gray-700">
        <h2 className="text-xl font-semibold text-[#2d5016]">1. Acceptance of Terms</h2>
        <p>
          By accessing <strong>khushicentre.in</strong> or making a donation, you agree to abide by these Terms & Conditions. KCRR reserves the right to update or modify these terms at any time without prior notice. Your continued use of the website constitutes acceptance of the revised terms.
        </p>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">2. Organizational Identity</h2>
        <p>
          KCRR is a registered charitable trust (Registration No. 4520, 2008-2009) with PAN: AABTK4551F. We are registered under Section 12A and 80G of the Income Tax Act, 1961. All donations made to KCRR are used solely for charitable, developmental, and rehabilitation purposes as outlined in our Trust Deed.
        </p>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">3. Payment Information & Donation Modes</h2>
        <p>Donations can be made through the following official channels:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Online Payment:</strong> Processed securely via Cashfree (Credit/Debit Card, UPI, Netbanking, Wallets).</li>
          <li><strong>Bank Transfer:</strong> Account Name: Khushi Centre for Rehabilitation & Research | Bank: State Bank of India | A/c No: 37124417001 | IFSC: SBIN0001416.</li>
          <li><strong>UPI:</strong> 49122452@sbi</li>
        </ul>
        <p className="mt-4">
          <strong>80G Tax Exemption:</strong> Donors must provide accurate PAN details to receive an 80G tax exemption receipt. KCRR is not liable for any tax complications arising due to incorrect PAN or personal information provided by the donor. Foreign donations are not accepted unless explicitly specified (subject to FCRA compliance).
        </p>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">4. Strict No Refund Policy</h2>
        <div className="bg-red-50 border-l-4 border-red-500 p-4 my-4">
          <p className="font-bold text-red-700">All donations made to KCRR are voluntary, final, and non-refundable.</p>
        </div>
        <p>
          Once a donation is successfully processed and the amount is realized in our official bank account, it <strong>cannot be refunded, cancelled, or reversed</strong> under any circumstances. This policy applies to all modes of payment (online gateway, bank transfer, UPI).
        </p>
        <p className="mt-2">
          <strong>Sole Exception:</strong> In the rare event of a technical glitch resulting in a duplicate transaction (i.e., the same donor is charged twice for the same transaction due to a server error), the donor must notify us at <strong>admin@khushicentre.in</strong> within <strong>7 working days</strong> with valid transaction proof. Verified duplicate payments will be refunded to the original payment method within 15 working days. This is the sole exception to our No Refund Policy.
        </p>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">5. Intellectual Property Rights</h2>
        <p>
          All content on this website (including text, images, logos, campaign materials, and design) is the exclusive property of KCRR and is protected by Indian copyright laws. Unauthorized reproduction, distribution, or commercial use is strictly prohibited without prior written consent.
        </p>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">6. Limitation of Liability</h2>
        <p>
          KCRR shall not be held liable for any indirect, incidental, or consequential loss arising from the use of this website or third-party payment gateway failures. While we strive to keep all information accurate and updated, we do not warrant that the website will be error-free or uninterrupted.
        </p>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">7. Governing Law & Jurisdiction</h2>
        <p>
          These Terms & Conditions are governed by the laws of India. Any disputes arising out of or in connection with the website or donations shall be subject to the exclusive jurisdiction of the competent courts in <strong>Delhi</strong>, as per our Trust Deed.
        </p>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">8. Contact Information</h2>
        <p>For any queries regarding donations, payment issues, or these terms, please contact:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Email:</strong> admin@khushicentre.in / khushicentre@gmail.com</li>
          <li><strong>Phone:</strong> +91-9217396124</li>
          <li><strong>Registered Address:</strong> 65/4/2, Sant Kirandass Ashram, Jaunti, New Delhi – 110081</li>
        </ul>
      </div>
    </main>
  );
}
