import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <main className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            TERMS AND CONDITIONS FOR ONLINE BOOKING AND PAYMENT
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Spandan Advance and Diagnostic
          </p>

          <p className="mt-1 text-sm font-medium text-gray-700">
            Last Updated: June 2026
          </p>

          <div className="prose prose-gray mt-8 max-w-none">
            <p>
              <strong>1. Acceptance of Terms</strong>
              <br />
              By accessing, browsing, registering, booking doctor appointments,
              diagnostic tests, health packages, or making payments through the
              online platform of Spandan Advance and Diagnostic ("Spandan"),
              you acknowledge that you have read, understood, and agreed to
              these Terms and Conditions.
            </p>

            <p>
              <strong>2. Services Covered</strong>
              <br />
              The online platform enables users to book doctor consultations,
              diagnostic tests, health packages, home sample collection services
              (where available), make payments online, receive booking
              confirmations, and access related healthcare services.
            </p>

            <p>
              <strong>3. User Responsibilities</strong>
              <br />
              Users must provide accurate information, verify booking details
              before payment, maintain confidentiality of account credentials,
              and use the platform only for lawful purposes. Spandan shall not
              be liable for losses arising from incorrect information submitted
              by users.
            </p>

            <p>
              <strong>4. Doctor Appointment Booking</strong>
              <br />
              Appointments are subject to doctor availability. Spandan reserves
              the right to reschedule or cancel appointments due to emergencies,
              doctor unavailability, operational reasons, or circumstances
              beyond its control.
            </p>

            <p>
              <strong>5. Diagnostic Test Booking</strong>
              <br />
              Diagnostic test bookings are subject to slot availability. Users
              are responsible for complying with any fasting requirements,
              prescriptions, or preparation instructions communicated by
              Spandan.
            </p>

            <p>
              <strong>6. Home Collection Services</strong>
              <br />
              Home sample collection services are available only in designated
              service areas and may attract additional charges.
            </p>

            <p>
              <strong>7. Payment Terms</strong>
              <br />
              Payments may be made through Credit Cards, Debit Cards, Net
              Banking, UPI, Digital Wallets, and other payment methods made
              available through authorized payment gateway providers. Users are
              advised to verify any bank or payment service provider charges
              before initiating a transaction.
            </p>

            <p>
              <strong>8. Authorization of Payment</strong>
              <br />
              By initiating a payment transaction, users confirm that they are
              lawfully authorized to use the selected payment method and that
              sufficient funds or credit limits are available.
            </p>

            <p>
              <strong>9. Pricing and Charges</strong>
              <br />
              Prices displayed on the platform are subject to change without
              prior notice. Applicable taxes and statutory levies shall be
              charged as per prevailing laws.
            </p>

            <p>
              <strong>10. Refund and Cancellation Policy</strong>
              <br />
              Cancellation requests for doctor appointments or diagnostic tests
              may be considered subject to Spandan's internal cancellation
              policy. No refund may be provided once services have been
              rendered, samples collected, or consultations completed.
              Duplicate or excess payments verified by Spandan shall be refunded
              through the original payment method. Approved refunds are
              generally processed within 7 to 15 business days.
            </p>

            <p>
              <strong>11. Failed Transactions</strong>
              <br />
              In the event of payment failure, timeout, network interruption, or
              gateway issues, users should verify whether their account has been
              debited before attempting another payment. Spandan shall not be
              liable for delays caused by banks, payment gateways, or
              third-party service providers.
            </p>

            <p>
              <strong>12. Privacy Policy</strong>
              <br />
              Information provided by users shall be treated as confidential and
              used only for healthcare delivery, billing, customer support,
              legal compliance, and related operational purposes. Information
              may be shared with payment processors, laboratories, doctors,
              bankers, or government authorities where legally required.
            </p>

            <p>
              <strong>13. Security</strong>
              <br />
              All payment transactions are processed through secure encrypted
              payment gateways. However, Spandan shall not be responsible for
              unauthorized access, hacking, phishing, malware attacks, or
              security breaches occurring outside its reasonable control.
            </p>

            <p>
              <strong>14. Intellectual Property</strong>
              <br />
              All content, trademarks, logos, graphics, text, software, and
              materials available on the platform are the property of Spandan
              Advance and Diagnostic and may not be reproduced or distributed
              without prior written permission.
            </p>

            <p>
              <strong>15. Disclaimer</strong>
              <br />
              The online platform and services are provided on an "As Is" and
              "As Available" basis. Spandan makes no warranties regarding
              uninterrupted access, availability, accuracy, or compatibility
              with all devices and browsers.
            </p>

            <p>
              <strong>16. Limitation of Liability</strong>
              <br />
              Spandan shall not be liable for indirect, incidental,
              consequential, special, punitive, or exemplary damages arising
              from the use of the platform, payment gateway interruptions,
              technical failures, data transmission issues, or unauthorized
              access by third parties.
            </p>

            <p>
              <strong>17. Governing Law and Jurisdiction</strong>
              <br />
              These Terms and Conditions shall be governed by the laws of India.
              Any disputes arising from these Terms shall be subject to the
              exclusive jurisdiction of the courts at Kolkata, West Bengal.
            </p>

            <p>
              <strong>18. Dispute Resolution</strong>
              <br />
              Any dispute arising in relation to these Terms and Conditions
              shall first be attempted to be resolved amicably. Failing such
              resolution, disputes may be referred to arbitration in accordance
              with the Arbitration and Conciliation Act, 1996. The venue of
              arbitration shall be Kolkata, West Bengal.
            </p>

            <p>
              <strong>19. Modification of Terms</strong>
              <br />
              Spandan reserves the right to modify, update, suspend,
              discontinue, or amend these Terms and Conditions at any time
              without prior notice. Updated terms shall become effective upon
              publication on the website.
            </p>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
              <h2 className="text-lg font-semibold text-gray-900">
                20. Contact Information
              </h2>

              <p className="mt-3">
                <strong>Spandan Advance and Diagnostic</strong>
              </p>

              <p>
                Address: Spandan Hospital, Teghoria, VIP Road, Kolkata – 700059
              </p>

              <p>
                Phone:{" "}
                <Link
                  href="tel:+917001979628"
                  className="font-medium text-sky-600 hover:underline"
                >
                  +91 7001979628
                </Link>
              </p>

              <p>
                Email:{" "}
                <Link
                  href="mailto:accounts.ho@spandanhospital.in"
                  className="font-medium text-sky-600 hover:underline"
                >
                  accounts.ho@spandanhospital.in
                </Link>
              </p>

              <p>
                CC:{" "}
                <Link
                  href="mailto:it@spandanhospital.in"
                  className="font-medium text-sky-600 hover:underline"
                >
                  it@spandanhospital.in
                </Link>
              </p>
            </div>

            <p className="mt-6 font-medium">
              By using the online booking and payment facilities of Spandan
              Advance and Diagnostic, you acknowledge that you have read,
              understood, and agreed to these Terms and Conditions.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

export default page