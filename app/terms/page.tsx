import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BUSINESS } from '../lib/business';

export default function TermsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      <Navbar />
      <section className="py-12" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold mb-4" style={{ color: '#1F2937' }}>Terms of Service</h1>
          <p className="text-lg" style={{ color: '#6B7280' }}>Last Updated: November 9, 2026</p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>1. Acceptance of Terms</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            By accessing or using {BUSINESS.displayName}'s service ("Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not access or use the Service.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>2. Description of Service</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            {BUSINESS.displayName} is an AI-powered legal information platform offered as an employee benefit through enrolled employers, accessible through {BUSINESS.website}. Only employees of enrolled employers, verified by a valid Employee ID, may enroll — there is no public or consumer signup.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>3. Not Legal Advice; No Attorney-Client Relationship</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            {BUSINESS.displayName} is NOT a law firm. {BUSINESS.displayName} does not provide legal advice, legal representation, or attorney consultations, and does not perform attorney review of documents. The Service is intended to provide general, plain-language legal information, document and timeline organization assistance, checklists and templates, and referrals to licensed attorneys, state bar referral services, and legal aid organizations. Use of the Service does not create an attorney-client relationship between you and {BUSINESS.displayName} or any attorney referenced by the Service.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>4. SMS Communications</h2>
          <p className="mb-4" style={{ color: '#6B7280' }}>
            By separately opting in to SMS communications, you agree to receive text messages from {BUSINESS.displayName}, including automated account notifications and reminders. Standard message and data rates may apply. Message frequency varies. You may opt out at any time by replying STOP. For help, reply HELP or contact {BUSINESS.email}. See our <a href="/sms-terms" style={{ color: '#E8622A' }}>SMS Terms &amp; Conditions</a> for full details.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>5. Limitation of Liability</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            {BUSINESS.displayName} shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the Service.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>6. Contact</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            For questions about these Terms, contact us at <a href={`mailto:${BUSINESS.email}`} style={{ color: '#E8622A' }}>{BUSINESS.email}</a>, <a href={`tel:${BUSINESS.phoneE164}`} style={{ color: '#E8622A' }}>{BUSINESS.phoneDisplay}</a>, or {BUSINESS.address.line1}, {BUSINESS.address.line2}.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
