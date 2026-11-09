import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BUSINESS } from '../lib/business';

export default function SmsCompliancePage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      <Navbar />
      <section className="py-12" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold mb-4" style={{ color: '#1F2937' }}>Carrier &amp; Campaign Compliance Summary</h1>
          <p className="text-lg" style={{ color: '#6B7280' }}>For wireless carrier, CTIA, and campaign registry (10DLC) review.</p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Business Information</h2>
          <table className="w-full text-sm mb-6" style={{ color: '#6B7280' }}>
            <tbody>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Legal Entity Name</td><td>{BUSINESS.legalName}</td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Display / Brand Name</td><td>{BUSINESS.displayName}</td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Address</td><td>{BUSINESS.address.line1}, {BUSINESS.address.line2}</td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Phone</td><td><a href={`tel:${BUSINESS.phoneE164}`} style={{ color: '#E8622A' }}>{BUSINESS.phoneDisplay}</a></td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Email</td><td><a href={`mailto:${BUSINESS.email}`} style={{ color: '#E8622A' }}>{BUSINESS.email}</a></td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Website</td><td>{BUSINESS.website}</td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Industry / Vertical</td><td>Professional &amp; Legal Information Services (Employee Benefits)</td></tr>
            </tbody>
          </table>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Use Case</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            {BUSINESS.displayName} is an AI-powered legal information platform offered as a voluntary employee benefit through enrolled employers. {BUSINESS.displayName} is not a law firm and does not provide legal advice or legal representation. The SMS program sends <strong>Account Notifications</strong> (automated reminders, enrollment confirmations, verification codes, account updates) and <strong>Customer Care</strong> messages (replies to employee-initiated support requests) to employees who have separately and affirmatively opted in.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Opt-In Flow</h2>
          <ol className="list-decimal pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            <li>Employee of an enrolled employer visits {BUSINESS.website}/signup and enters their name, work email, and Employee ID supplied by HR.</li>
            <li>Employee reviews and agrees to the Privacy Policy and Terms of Service (required to enroll).</li>
            <li>On the same confirmation step, the employee is presented with a separate, unchecked SMS consent checkbox describing message categories, frequency, rates, and opt-out/help instructions. SMS consent is optional and not required to enroll.</li>
            <li>If checked, the employee&apos;s mobile number and opt-in timestamp are recorded, and a welcome/confirmation message is sent.</li>
          </ol>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Opt-In Keywords</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>Web form checkbox opt-in (see above). No keyword-based opt-in is currently used.</p>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Opt-Out &amp; Help Keywords</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            <li><strong>Opt-out:</strong> STOP, STOPALL, UNSUBSCRIBE, CANCEL, END, QUIT</li>
            <li><strong>Help:</strong> HELP, INFO</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Sample Messages</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            <li>&quot;GH Trial: Your account is now active. Msg &amp; data rates may apply. Reply HELP for help, STOP to opt out.&quot;</li>
            <li>&quot;GH Trial: Reminder to complete your enrollment. Reply STOP to opt out.&quot;</li>
            <li>&quot;GH Trial: Your verification code is 123456. Reply STOP to opt out.&quot;</li>
            <li>&quot;GH Trial HELP: For support, email {BUSINESS.email} or call {BUSINESS.phoneDisplay}. Reply STOP to opt out.&quot;</li>
            <li>&quot;GH Trial: You have been unsubscribed and will receive no further messages. Reply START to resubscribe.&quot;</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Message Frequency &amp; Rates Disclosure</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            Message frequency varies by account activity. Message and data rates may apply. {BUSINESS.displayName} does not charge for SMS messages beyond the employee&apos;s own carrier rates.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Data Sharing</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            No mobile information is shared with or sold to third parties or affiliates for marketing or promotional purposes. See our <a href="/privacy" style={{ color: '#E8622A' }}>Privacy Policy</a> and <a href="/sms-terms" style={{ color: '#E8622A' }}>SMS Terms &amp; Conditions</a> for full details.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Links</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            <li><a href="/privacy" style={{ color: '#E8622A' }}>Privacy Policy</a></li>
            <li><a href="/terms" style={{ color: '#E8622A' }}>Terms of Service</a></li>
            <li><a href="/sms-terms" style={{ color: '#E8622A' }}>SMS Terms &amp; Conditions</a></li>
            <li><a href="/signup" style={{ color: '#E8622A' }}>Opt-In Form (Signup)</a></li>
          </ul>

        </div>
      </section>
      <Footer />
    </div>
  );
}
