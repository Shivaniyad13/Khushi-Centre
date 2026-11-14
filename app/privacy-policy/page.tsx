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

        <h3 className="text-lg font-semibold text-[#2d5016] mt-8">1. PRIVACY NOTICE FOR DONORS</h3>

        <p>Khushi Centre for Rehabilitation and Research respects the privacy and confidentiality of all donors.</p>

        <p>When you make a donation through our website, we collect and process relevant personal information to facilitate payment, issue donation receipts, maintain financial records and fulfil statutory obligations.</p>

        <p>Your information may include:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Full name.</li>
          <li>Email address.</li>
          <li>Mobile number.</li>
          <li>Donation amount.</li>
          <li>Transaction reference number.</li>
          <li>Payment status and payment method.</li>
          <li>PAN and address, where required for statutory compliance.</li>
        </ul>

        <p>Online payments are facilitated through our authorised payment gateway and participating banking institutions.</p>

        <p>The Centre does not ask donors to disclose their UPI PIN, OTP, internet banking password or other confidential banking credentials.</p>

        <p>Your personal information will be used only for authorised organisational, financial, administrative and legal purposes, subject to applicable law.</p>

        <p>For complete details, please read our Privacy Policy at www.khushicentre.in.</p>

        <h3 className="text-lg font-semibold text-[#2d5016] mt-8">2. DONOR INFORMATION COLLECTION NOTICE</h3>

        <p>Information collected: Name, contact details, donation amount, transaction reference and legally required donor information.</p>

        <p>Purpose: Payment processing, donation acknowledgement, receipts, financial accounting, statutory reporting and donor communication.</p>

        <p>Recipients: Authorised payment gateway providers, banks, auditors, professional advisers and government authorities where legally required.</p>

        <p>Retention: Information will be retained for the necessary period under applicable legal and accounting requirements.</p>

        <p>Rights: Donors may exercise applicable rights concerning access, correction, erasure, withdrawal of consent and grievance redressal.</p>

        <p>Contact: admin@khushicentre.in</p>

        <h3 className="text-lg font-semibold text-[#2d5016] mt-8">3. DONOR CONSENT AND DECLARATION</h3>

        <p>By proceeding with the donation, I acknowledge and agree that:</p>
        <ol className="list-decimal pl-6 space-y-2">
          <li>I am making a voluntary charitable contribution.</li>
          <li>The information supplied by me is accurate.</li>
          <li>I authorise the processing of information necessary to complete and record my donation.</li>
          <li>I understand that my transaction information may be processed by the authorised payment gateway and participating banks.</li>
          <li>I have read the Terms and Conditions, Privacy Policy and Refund and Cancellation Policy.</li>
          <li>I understand that tax benefits are subject to applicable statutory approvals and eligibility.</li>
          <li>I understand that my information may be retained where required by law.</li>
        </ol>

        <h3 className="text-lg font-semibold text-[#2d5016] mt-8">4. OPTIONAL CONSENT FOR COMMUNICATION</h3>

        <p>I would like to receive information about Khushi Centre's charitable programmes, rehabilitation initiatives, healthcare activities, research, community development and future campaigns.</p>

        <p>This consent is optional and may be withdrawn at any time.</p>

        <h3 className="text-lg font-semibold text-[#2d5016] mt-8">5. PAYMENT SECURITY DECLARATION</h3>

        <p>I understand that online donations are processed through authorised payment service providers using their applicable security mechanisms.</p>

        <p>I will not disclose my UPI PIN, OTP, passwords or banking credentials to any person claiming to represent Khushi Centre.</p>

        <h3 className="text-lg font-semibold text-[#2d5016] mt-8">6. GRIEVANCE REDRESSAL</h3>

        <p>For privacy, data protection and donation-related enquiries:</p>

        <p>Khushi Centre for Rehabilitation and Research</p>
        <p>Website: www.khushicentre.in</p>
        <p>Email: admin@khushicentre.in</p>

        <p>Grievance Officer: Mandvi Kumari (Secretary General)</p>
        <p>Registered Office: T2 &amp; S2/886, sector 5, Kalinga Road, Vaishali, Gaziabad, Uttar Pradesh -- 201010</p>

        <h3 className="text-lg font-semibold text-[#2d5016] mt-8">DISCLAIMER</h3>

        <p>This policy is applicable to all programmes, projects, campaigns, initiatives, and activities organised, managed, or supported by <strong>Khushi Centre for Rehabilitation and Research</strong>. All donors, participants, beneficiaries, partners, and other stakeholders are expected to comply with the applicable terms, conditions, and guidelines outlined in this policy.</p>

        <p className="mt-6"><strong>KHUSHI CENTRE FOR REHABILITATION AND RESEARCH</strong></p>
        <p><em>Rehabilitation • Research • Healthcare • Social Inclusion</em></p>
      </div>
    </main>
  );
}