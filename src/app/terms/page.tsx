import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';
import { buildMetadata } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = buildMetadata({
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions for window cleaning services from CU Window Wash, a sole proprietorship owned by Noah Green serving the Champaign-Urbana area, including SMS messaging terms.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms' },
        ]}
      />
      <PageHero eyebrow="Legal" title="Terms & Conditions" subtitle={`Last updated ${siteConfig.legalEffectiveDate}.`} />

      <section className="py-14">
        <div className="container-page prose-page max-w-3xl">
          <p>
            These Terms and Conditions (&ldquo;Terms&rdquo;) govern your use of {siteConfig.domainLabel} and the window
            cleaning services provided by {siteConfig.legalEntity} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
            &ldquo;us&rdquo;), serving {siteConfig.serviceAreaRegion}. By using our website, requesting a quote, or
            booking service, you agree to these Terms.
          </p>

          <h2>About us</h2>
          <p>
            {siteConfig.businessName} is a sole proprietorship owned and operated by {siteConfig.ownerName}. We provide
            residential and commercial window cleaning by appointment in Champaign, Urbana, Savoy, Mahomet, St. Joseph,
            Monticello, and the surrounding area. You can reach us by phone or text at {siteConfig.phone} or by email at{' '}
            {siteConfig.email}.
          </p>

          <h2>Our services</h2>
          <p>
            We provide window cleaning services that may include interior and exterior glass cleaning, screen cleaning,
            track and sill cleaning, and hard water stain treatment, as described and agreed upon for your specific job.
            The exact scope of work is the scope we confirm with you before service.
          </p>

          <h2>Quotes and estimates</h2>
          <p>
            Quotes are provided free of charge and are based on the information you give us and, where applicable, what we
            observe at your property. A quote is an estimate. If conditions differ significantly from what was described,
            we will discuss any change with you before proceeding. Quotes may expire after a reasonable period.
          </p>

          <h2>Scheduling, cancellations, and access</h2>
          <ul>
            <li>Service is by appointment. We will confirm a date and time that works for you.</li>
            <li>
              If you need to reschedule or cancel, please let us know as early as you reasonably can so we can adjust the
              schedule.
            </li>
            <li>
              You agree to provide safe and reasonable access to the windows to be cleaned. If we cannot safely access
              the work, we may need to reschedule or adjust the scope.
            </li>
          </ul>

          <h2>Payment</h2>
          <p>
            Payment is due as agreed at the time of service unless we arrange otherwise in writing. We will tell you
            accepted payment methods when we confirm your service.
          </p>

          <h2>Satisfaction</h2>
          <p>
            We take pride in detail-oriented work. If something about the finished cleaning is not right, let us know
            promptly and we will work with you to make it right.
          </p>

          <h2>Property and reasonable care</h2>
          <p>
            We take reasonable care while working in and around your property. You agree to inform us of any fragile,
            damaged, or unusual windows, fixtures, or conditions before we begin so we can work safely. We are not
            responsible for pre-existing damage, defects, or conditions, such as cracked or compromised glass, failed
            seals, deteriorated frames, or scratches that existed before our visit.
          </p>

          <h2>SMS text messaging terms</h2>
          <p>
            If you choose to opt in to text messages from {siteConfig.ownerName}, the following terms apply to our text
            messaging program:
          </p>
          <ul>
            <li>
              <strong>How you opt in.</strong> You opt in by visiting {siteConfig.domainLabel}/contact, filling out the
              form fields, and optionally checking one or both consent boxes. One box opts you in to transactional
              messages (such as appointment confirmations, scheduling reminders, and service notifications). A separate
              box opts you in to marketing and promotional messages (such as special offers, discounts, and seasonal
              service reminders). Each consent is optional and separate.
            </li>
            <li>
              <strong>Age requirement.</strong> You must be at least 18 years old to consent to receive text messages
              from us.
            </li>
            <li>
              <strong>Message frequency.</strong> Message frequency varies.
            </li>
            <li>
              <strong>How to opt out.</strong> Reply STOP to any message to opt out. After you reply STOP, we will send a
              single confirmation message, and then you will receive no further text messages from us unless you opt in
              again.
            </li>
            <li>
              <strong>How to get help.</strong> Reply HELP for help, or contact us directly at {siteConfig.phone}.
            </li>
            <li>
              <strong>Costs.</strong> Message and data rates may apply.
            </li>
            <li>
              <strong>Carrier liability.</strong> Supported carriers are not liable for delayed or undelivered messages.
            </li>
            <li>
              <strong>No lead sharing or affiliate marketing.</strong> We do not share your mobile opt-in information with
              third parties or affiliates for their marketing or promotional purposes, and we do not share it with
              third-party lead generators.
            </li>
            <li>
              <strong>Consent is not a condition of purchase.</strong> You are not required to agree to receive text
              messages in order to request a quote or purchase any service from us.
            </li>
          </ul>
          <p>
            For more detail on how we handle your information, please review our{' '}
            <Link href={siteConfig.privacyPath}>Privacy Policy</Link>.
          </p>

          <h2>Website use</h2>
          <p>
            You agree to use our website lawfully and not to interfere with its operation or security. The content on this
            website, including text and images, is provided for informational purposes and may not be copied or used
            without permission, except as allowed by law.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, our total liability arising out of or related to our services is
            limited to the amount you paid for the specific service in question. We are not liable for indirect,
            incidental, or consequential damages. Nothing in these Terms limits any liability that cannot be limited under
            applicable law.
          </p>

          <h2>Changes to these Terms</h2>
          <p>
            We may update these Terms from time to time. When we do, we will revise the &ldquo;last updated&rdquo; date at
            the top of this page. Your continued use of our website or services after changes take effect means you accept
            the updated Terms.
          </p>

          <h2>Governing law</h2>
          <p>
            These Terms are governed by the laws of the State of {siteConfig.governingState}, without regard to its
            conflict of law rules. Any dispute relating to these Terms or our services will be handled in accordance with
            {' '}
            {siteConfig.governingState} law.
          </p>

          <h2>Contact us</h2>
          <p>
            Questions about these Terms? Contact {siteConfig.ownerName} by phone or text at {siteConfig.phone} or by email
            at {siteConfig.email}.
          </p>
        </div>
      </section>
    </>
  );
}
