import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BUSINESS } from '../lib/business';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      <Navbar />
      <section className="py-12" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold mb-4" style={{ color: '#1F2937' }}>Privacy Policy</h1>
          <p className="text-lg" style={{ color: '#6B7280' }}>Last Updated: November 9, 2026</p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <div className="mb-8 p-5 rounded-xl" style={{ backgroundColor: '#F5F7FA', border: '1px solid #E5E7EB' }}>
            <p className="text-sm" style={{ color: '#6B7280' }}>
              {BUSINESS.displayName} ({BUSINESS.legalName}) is an AI-powered legal information platform offered as an employee benefit. {BUSINESS.displayName} is not a law firm, does not provide legal advice or legal representation, and use of {BUSINESS.displayName} does not create an attorney-client relationship. Access is limited to employees of enrolled employers.
            </p>
          </div>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>1. Introduction</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            {BUSINESS.legalName} d/b/a {BUSINESS.displayName} ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our service and website at {BUSINESS.website}. By using our service, you agree to the collection and use of information in accordance with this policy.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>2. Information We Collect</h2>
          <p className="mb-4" style={{ color: '#6B7280' }}>When you sign up for or use our service, we may collect:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            <li>Full name and contact information (email address, phone number)</li>
            <li>Location information (city/state)</li>
            <li>Questions and information you share with our AI agent</li>
            <li>SMS opt-in consent preferences (account notifications and/or customer care)</li>
          </ul>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>3. SMS Messaging</h2>
          <p className="mb-4" style={{ color: '#6B7280' }}>
            If you opt in to receive SMS messages from {BUSINESS.displayName}, the following terms apply (see also our{' '}
            <a href="/sms-terms" style={{ color: '#E8622A' }}>SMS Terms &amp; Conditions</a>):
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            <li>SMS opt-in is a separate, affirmative choice made at enrollment and is never required to use the service.</li>
            <li>You may receive Account Notification messages (e.g., automated reminders, enrollment confirmations) and/or Customer Care messages depending on your opt-in selections.</li>
            <li>Message and data rates may apply. Message frequency varies.</li>
            <li>To opt out, reply STOP to any message. To get help, reply HELP or contact us at {BUSINESS.email}.</li>
            <li><strong>No mobile information will be shared with or sold to third parties for marketing or promotional purposes.</strong></li>
            <li>Opting in to SMS is optional and not required to use our service.</li>
          </ul>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>4. How We Use Your Information</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            <li>To provide and improve our AI-powered legal information service</li>
            <li>To communicate with you about your account or inquiries</li>
            <li>To send automated account notifications and reminders, and SMS messages you have opted into</li>
            <li>To comply with legal obligations</li>
          </ul>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>5. Not Legal Advice</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            {BUSINESS.displayName} provides general legal information and is not a law firm. Nothing you receive from {BUSINESS.displayName}, including through our AI assistant, constitutes legal advice or legal representation, and no attorney-client relationship is formed by using the service.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>6. Contact Us</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            If you have questions about this Privacy Policy, please contact us at:<br />
            {BUSINESS.legalName} d/b/a {BUSINESS.displayName}<br />
            {BUSINESS.address.line1}, {BUSINESS.address.line2}<br />
            Email: <a href={`mailto:${BUSINESS.email}`} style={{ color: '#E8622A' }}>{BUSINESS.email}</a><br />
            Phone: <a href={`tel:${BUSINESS.phoneE164}`} style={{ color: '#E8622A' }}>{BUSINESS.phoneDisplay}</a>
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
