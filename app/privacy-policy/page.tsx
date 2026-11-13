export const metadata = {
  title: "Privacy Policy | Khushi Centre for Rehabilitation & Research",
  description: "Official Privacy Policy and Data Protection guidelines for Khushi Centre for Rehabilitation & Research (KCRR).",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-[#2d5016] sm:text-4xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-gray-500">Last updated: {new Date().toLocaleDateString("en-IN")}</p>

      <div className="prose prose-lg mt-10 max-w-none text-gray-700">
        <h2 className="text-xl font-semibold text-[#2d5016]">1. Introduction</h2>
        <p>
          Khushi Centre for Rehabilitation & Research ("KCRR", "we", "us", or "our") is a charitable trust registered under the Indian Trusts Act (Registration No. 4520, 2008-2009), having its registered office at 65/4/2, Sant Kirandass Ashram, Jaunti, New Delhi – 110081. We are registered under Section 12A and Section 80G of the Income Tax Act, 1961.
        </p>
        <p>
          This Privacy Policy outlines our commitment to protecting the personal data of our donors, volunteers, beneficiaries, and website visitors. By accessing <strong>khushicentre.in</strong>, you consent to the data practices described in this policy.
        </p>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">2. Data Protection Instructions & Collection</h2>
        <p>We strictly adhere to data protection principles and collect only the minimum information necessary to fulfill our charitable objectives and comply with statutory requirements.</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Donor Data:</strong> Name, email, phone number, address, PAN (mandatory for 80G tax exemption receipts), and payment transaction details.</li>
          <li><strong>Volunteer & Contact Data:</strong> Name, contact information, and any message submitted via our contact forms or volunteer applications.</li>
          <li><strong>Technical Data:</strong> IP address, browser type, and cookies for website analytics and security.</li>
        </ul>
        <p className="mt-4">
          <strong>Data Protection Instruction:</strong> All personal data provided to KCRR is stored on secure servers. We implement strict administrative and technical safeguards to prevent unauthorized access, alteration, or disclosure. Access to donor data is strictly restricted to authorized personnel bound by confidentiality agreements. We do not sell, rent, or trade your personal information to external agencies for marketing purposes.
        </p>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">3. How We Use Your Data</h2>
        <p>Your information is used exclusively for the following purposes:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>To process donations and issue mandatory 80G tax exemption receipts.</li>
          <li>To communicate programme updates, impact reports, and organizational news (with an opt-out option).</li>
          <li>To maintain financial records for statutory audits, Income Tax Return filing, and compliance with the Income Tax Act, 1961.</li>
          <li>To improve website security and user experience.</li>
        </ul>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">4. Payment Security</h2>
        <p>
          All online donations are processed through secure, PCI-DSS compliant third-party payment gateways recognized by financial institutions in India (such as Cashfree). KCRR does not store your complete debit/credit card numbers, UPI PINs, or netbanking credentials on its servers. Bank transfer details and UPI IDs are used solely for the reconciliation of your donation.
        </p>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">5. Data Retention & Your Rights</h2>
        <p>
          We retain personal data for the period mandated by Indian tax laws (typically up to 8 years from the end of the relevant financial year) for audit and compliance purposes. You have the right to request access, correction, or deletion of your personal data (subject to legal retention requirements) by writing to us.
        </p>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">6. Third-Party Links & Cookies</h2>
        <p>
          Our website may use session cookies to enhance functionality and analyze traffic. You may disable cookies in your browser settings, though some features may not function optimally. Our website may contain links to external sites (e.g., social media). We are not responsible for the privacy practices of those external websites.
        </p>

        <h2 className="text-xl font-semibold text-[#2d5016] mt-8">7. Grievance Officer</h2>
        <p>In accordance with data protection best practices, for any privacy-related concerns, complaints, or data requests, you may contact our designated Grievance Officer:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Email:</strong> admin@khushicentre.in</li>
          <li><strong>Phone:</strong> +91-9217396124</li>
          <li><strong>Address:</strong> 65/4/2, Sant Kirandass Ashram, Jaunti, New Delhi – 110081</li>
        </ul>
      </div>
    </main>
  );
}