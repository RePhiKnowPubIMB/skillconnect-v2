import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white p-8 shadow-sm sm:p-12">
            <h1 className="text-4xl font-bold text-gray-900">Terms of Service</h1>
            <p className="mt-4 text-sm text-gray-500">Last updated: November 8, 2025</p>

            <div className="prose prose-blue mt-8 max-w-none">
              <h2>1. Agreement to Terms</h2>
              <p>
                By accessing and using SkillConnect ("the Platform"), you agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use our services.
              </p>

              <h2>2. Description of Service</h2>
              <p>
                SkillConnect is an online platform that connects learners with mentors and teachers for educational 
                purposes. We facilitate 1-on-1 sessions, group courses, and cohort-based learning experiences.
              </p>

              <h2>3. User Accounts</h2>
              <h3>3.1 Registration</h3>
              <p>
                To use certain features of the Platform, you must register for an account. You agree to provide 
                accurate, current, and complete information during registration.
              </p>
              <h3>3.2 Account Security</h3>
              <p>
                You are responsible for maintaining the confidentiality of your account credentials and for all 
                activities that occur under your account.
              </p>

              <h2>4. User Roles</h2>
              <h3>4.1 Learners</h3>
              <p>
                Learners can browse courses, book sessions with mentors, participate in live classes, and access 
                learning materials provided by teachers.
              </p>
              <h3>4.2 Teachers</h3>
              <p>
                Teachers can create and offer courses, conduct 1-on-1 sessions, manage their availability, and 
                earn income through the Platform. Teachers must provide accurate information about their qualifications.
              </p>

              <h2>5. Payment Terms</h2>
              <h3>5.1 Pricing</h3>
              <p>
                Teachers set their own pricing for courses and sessions. All prices are displayed in USD unless 
                otherwise specified.
              </p>
              <h3>5.2 Platform Fee</h3>
              <p>
                SkillConnect charges a 15% platform fee on all transactions. Teachers receive 85% of the listed price.
              </p>
              <h3>5.3 Refunds</h3>
              <p>
                Refund policies vary by course and session. Generally, cancellations made 24+ hours in advance are 
                eligible for full refunds. Contact support for specific refund requests.
              </p>

              <h2>6. Content and Intellectual Property</h2>
              <h3>6.1 User Content</h3>
              <p>
                You retain ownership of content you create and share on the Platform. By posting content, you grant 
                SkillConnect a license to use, display, and distribute that content.
              </p>
              <h3>6.2 Platform Content</h3>
              <p>
                All Platform features, design, and functionality are owned by SkillConnect and protected by 
                copyright and trademark laws.
              </p>

              <h2>7. Prohibited Conduct</h2>
              <p>You agree not to:</p>
              <ul>
                <li>Violate any laws or regulations</li>
                <li>Impersonate another person or entity</li>
                <li>Harass, abuse, or harm other users</li>
                <li>Share inappropriate or offensive content</li>
                <li>Attempt to circumvent payment systems</li>
                <li>Share account credentials</li>
                <li>Use the Platform for commercial purposes outside of teaching/learning</li>
              </ul>

              <h2>8. Termination</h2>
              <p>
                We reserve the right to suspend or terminate your account if you violate these Terms or engage in 
                conduct that we deem harmful to the Platform or other users.
              </p>

              <h2>9. Disclaimers</h2>
              <p>
                SkillConnect provides the Platform "as is" without warranties of any kind. We do not guarantee the 
                quality, accuracy, or reliability of content provided by teachers or learners.
              </p>

              <h2>10. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, SkillConnect shall not be liable for any indirect, incidental, 
                special, or consequential damages arising from your use of the Platform.
              </p>

              <h2>11. Dispute Resolution</h2>
              <p>
                Any disputes arising from these Terms will be resolved through binding arbitration in accordance with 
                the rules of the American Arbitration Association.
              </p>

              <h2>12. Changes to Terms</h2>
              <p>
                We may update these Terms from time to time. Continued use of the Platform after changes constitutes 
                acceptance of the updated Terms.
              </p>

              <h2>13. Contact Information</h2>
              <p>
                For questions about these Terms, please contact us at:
                <br />
                Email: legal@skillconnect.com
                <br />
                Address: Shahjalal University of Science and Technology, Sylhet, Bangladesh
              </p>
            </div>

            <div className="mt-12 flex gap-4">
              <Link
                to="/privacy"
                className="text-sm font-semibold text-brand-blue hover:underline"
              >
                Privacy Policy
              </Link>
              <Link
                to="/help"
                className="text-sm font-semibold text-brand-blue hover:underline"
              >
                Help Center
              </Link>
              <Link
                to="/"
                className="text-sm font-semibold text-brand-blue hover:underline"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default TermsPage;
