import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white p-8 shadow-sm sm:p-12">
            <h1 className="text-4xl font-bold text-gray-900">Privacy Policy</h1>
            <p className="mt-4 text-sm text-gray-500">Last updated: November 8, 2025</p>

            <div className="prose prose-blue mt-8 max-w-none">
              <h2>1. Introduction</h2>
              <p>
                SkillConnect ("we," "our," or "us") respects your privacy and is committed to protecting your 
                personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your 
                information when you use our platform.
              </p>

              <h2>2. Information We Collect</h2>
              <h3>2.1 Information You Provide</h3>
              <ul>
                <li><strong>Account Information:</strong> Name, email address, password, profile photo</li>
                <li><strong>Profile Information:</strong> Bio, skills, education, experience, interests</li>
                <li><strong>Payment Information:</strong> Billing address, payment method details (processed securely by our payment providers)</li>
                <li><strong>Communications:</strong> Messages sent through the Platform, support inquiries</li>
              </ul>

              <h3>2.2 Information Collected Automatically</h3>
              <ul>
                <li><strong>Usage Data:</strong> Pages viewed, features used, time spent on the Platform</li>
                <li><strong>Device Information:</strong> IP address, browser type, operating system</li>
                <li><strong>Cookies:</strong> Session data, preferences, analytics</li>
              </ul>

              <h2>3. How We Use Your Information</h2>
              <p>We use your information to:</p>
              <ul>
                <li>Provide and maintain the Platform</li>
                <li>Process transactions and send confirmations</li>
                <li>Match learners with appropriate teachers</li>
                <li>Facilitate communication between users</li>
                <li>Send important notifications and updates</li>
                <li>Improve our services through analytics</li>
                <li>Prevent fraud and ensure platform security</li>
                <li>Comply with legal obligations</li>
              </ul>

              <h2>4. Information Sharing and Disclosure</h2>
              <h3>4.1 With Other Users</h3>
              <p>
                Your profile information (name, bio, skills, ratings) is visible to other users when you use 
                the Platform as a teacher or learner.
              </p>

              <h3>4.2 With Service Providers</h3>
              <p>
                We share information with third-party service providers who help us operate the Platform:
              </p>
              <ul>
                <li><strong>Firebase:</strong> Authentication and data storage</li>
                <li><strong>Payment Processors:</strong> To handle transactions securely</li>
                <li><strong>Cloud Hosting:</strong> To store and deliver content</li>
                <li><strong>Analytics Services:</strong> To understand platform usage</li>
              </ul>

              <h3>4.3 Legal Requirements</h3>
              <p>
                We may disclose your information if required by law or to protect the rights, property, or 
                safety of SkillConnect, our users, or the public.
              </p>

              <h2>5. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal data:
              </p>
              <ul>
                <li>Encryption of data in transit and at rest</li>
                <li>Regular security audits and updates</li>
                <li>Access controls and authentication</li>
                <li>Secure payment processing (PCI DSS compliant)</li>
              </ul>

              <h2>6. Your Rights and Choices</h2>
              <h3>6.1 Access and Update</h3>
              <p>
                You can access and update your account information at any time through your profile settings.
              </p>

              <h3>6.2 Data Deletion</h3>
              <p>
                You can request deletion of your account and personal data by contacting our support team. 
                Note that we may retain certain information as required by law or for legitimate business purposes.
              </p>

              <h3>6.3 Marketing Communications</h3>
              <p>
                You can opt out of marketing emails by clicking the "unsubscribe" link or adjusting your 
                notification preferences.
              </p>

              <h3>6.4 Cookies</h3>
              <p>
                You can control cookies through your browser settings. Note that disabling cookies may affect 
                Platform functionality.
              </p>

              <h2>7. Data Retention</h2>
              <p>
                We retain your personal data for as long as necessary to provide our services and comply with 
                legal obligations. When you delete your account, we will delete or anonymize your data within 
                30 days, except where retention is required by law.
              </p>

              <h2>8. Children's Privacy</h2>
              <p>
                Our Platform is not intended for users under 13 years of age. We do not knowingly collect 
                information from children under 13. If you believe we have collected such information, please 
                contact us immediately.
              </p>

              <h2>9. International Data Transfers</h2>
              <p>
                Your information may be transferred to and processed in countries other than your own. We ensure 
                appropriate safeguards are in place to protect your data in accordance with this Privacy Policy.
              </p>

              <h2>10. Third-Party Links</h2>
              <p>
                The Platform may contain links to third-party websites. We are not responsible for the privacy 
                practices of these external sites. We encourage you to review their privacy policies.
              </p>

              <h2>11. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of significant changes 
                by posting the new policy on this page and updating the "Last updated" date.
              </p>

              <h2>12. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <ul>
                <li><strong>Email:</strong> privacy@skillconnect.com</li>
                <li><strong>Address:</strong> Shahjalal University of Science and Technology, Sylhet, Bangladesh</li>
              </ul>

              <h2>13. Your California Privacy Rights</h2>
              <p>
                If you are a California resident, you have additional rights under the California Consumer Privacy 
                Act (CCPA), including the right to request information about data collection and the right to 
                opt out of data sales (we do not sell personal data).
              </p>

              <h2>14. GDPR Compliance</h2>
              <p>
                For users in the European Economic Area, we comply with the General Data Protection Regulation (GDPR). 
                You have rights including access, rectification, erasure, restriction, portability, and objection 
                regarding your personal data.
              </p>
            </div>

            <div className="mt-12 flex gap-4">
              <Link
                to="/terms"
                className="text-sm font-semibold text-brand-blue hover:underline"
              >
                Terms of Service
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

export default PrivacyPage;
