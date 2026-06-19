import { useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function PrivacyPolicy() {
  useEffect(() => {
    document.title = "Privacy Policy | Ramshiya";
  }, []);
  return (
    <>
      <Navbar />

      <section className="bg-[#020617] text-white min-h-screen pt-36 pb-20">
        <div className="max-w-5xl mx-auto px-6">

          <h1 className="text-5xl font-black text-center text-orange-500 mb-12">
            Privacy Policy
          </h1>

          <div className="space-y-6 text-slate-300 leading-8">

            <p>
              <strong>Effective Date:</strong> 01 June 2026
            </p>

            <p>
              Ramshiya Technologies Private Limited ("Ramshiya",
              "we", "our", or "us") is committed to protecting
              your privacy and safeguarding any personal
              information shared through our website and services.
            </p>

            <p>
              This Privacy Policy explains how we collect, use,
              store, and protect information submitted through
              our website, including Contact Forms, Consultation
              Requests, Internship Applications, Career
              Applications, and other service inquiries.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10">
              1. Information We Collect
            </h2>

            <p>
              Depending on the service or form used, we may
              collect:
            </p>

            <ul className="list-disc pl-8 space-y-2">
              <li>Full Name</li>
              <li>Email Address</li>
              <li>Phone Number</li>
              <li>Company Name</li>
              <li>Professional Information</li>
              <li>Skills & Technologies</li>
              <li>Resume / CV Uploads</li>
              <li>Internship Application Details</li>
              <li>Messages, Queries & Feedback</li>
            </ul>

            <p>
              We only collect information voluntarily submitted
              by users.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10">
              2. How We Use Your Information
            </h2>

            <p>
              Information submitted through our website may be
              used to:
            </p>

            <ul className="list-disc pl-8 space-y-2">
              <li>Respond to inquiries and support requests</li>
              <li>Schedule consultations</li>
              <li>Process internship applications</li>
              <li>Review resumes and candidate profiles</li>
              <li>Provide requested IT services</li>
              <li>Improve website performance and user experience</li>
              <li>Communicate regarding updates and opportunities</li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-10">
              3. Internship & Career Applications
            </h2>

            <p>
              When applying for internships or career
              opportunities through Ramshiya Technologies,
              applicants may submit resumes and professional
              information.
            </p>

            <p>
              This information is used solely for recruitment,
              candidate evaluation, communication, and future
              employment opportunities.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10">
              4. Data Storage & Security
            </h2>

            <p>
              We implement appropriate security measures to
              protect submitted information from unauthorized
              access, alteration, disclosure, or destruction.
            </p>

            <p>
              Information submitted through our website may be
              securely stored using cloud databases and
              infrastructure managed by trusted technology
              providers.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10">
              5. Sharing of Information
            </h2>

            <p>
              Ramshiya Technologies does not sell, rent, or trade
              personal information to third parties.
            </p>

            <p>
              Information may only be shared when legally
              required by applicable laws or government
              authorities.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10">
              6. Cookies & Analytics
            </h2>

            <p>
              Our website may use cookies and similar
              technologies to improve functionality, analyze
              traffic, and enhance user experience.
            </p>

            <p>
              Users may disable cookies through browser
              settings if preferred.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10">
              7. Your Rights
            </h2>

            <p>
              You have the right to:
            </p>

            <ul className="list-disc pl-8 space-y-2">
              <li>Request access to your personal information</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of submitted data</li>
              <li>Withdraw consent where applicable</li>
            </ul>

            <h2 className="text-2xl font-bold text-white mt-10">
              8. Policy Updates
            </h2>

            <p>
              Ramshiya Technologies reserves the right to update
              this Privacy Policy at any time. Updates will be
              published on this page with the revised effective
              date.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10">
              9. Contact Us
            </h2>

            <p>
              If you have any questions regarding this Privacy
              Policy or how your information is handled, please
              contact:
            </p>

            <div className="bg-slate-900 border border-orange-500/20 rounded-2xl p-6 mt-4">

              <p className="font-bold text-white text-lg">
                Ramshiya Technologies Private Limited
              </p>

              <p>Email: info@ramshiya.com</p>

              <p>
                Address: Plot No. 149, S Block E/1 & F/1,
                Maurya Garden, Uttam Nagar,
                New Delhi - 110059, India
              </p>

              <p>
                Website: www.ramshiya.com
              </p>

            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default PrivacyPolicy;