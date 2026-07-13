import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';
import { buildMetadata } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy Policy for CU Window Wash, a sole proprietorship owned by Noah Green providing window cleaning in the Champaign-Urbana area, including how SMS opt-in information is handled.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ]}
      />
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle={`Last updated ${siteConfig.legalEffectiveDate}.`} />

      <section className="py-14">
        <div className="container-page prose-page max-w-3xl">
          <p>
            This Privacy Policy explains how {siteConfig.legalEntity} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
            &ldquo;us&rdquo;), serving {siteConfig.serviceAreaRegion}, collects, uses, and protects your information when
            you visit {siteConfig.domainLabel} or contact us about window cleaning services. By using our website or
            providing your information, you agree to the practices described here.
          </p>

          <h2>Who we are</h2>
          <p>
            {siteConfig.businessName} is a sole proprietorship owned and operated by {siteConfig.ownerName}. We provide
            residential and commercial window cleaning by appointment in Champaign, Urbana, Savoy, Mahomet, St. Joseph,
            Monticello, and the surrounding area. You can reach us by phone or text at {siteConfig.phone} or by email at{' '}
            {siteConfig.email}.
          </p>

          <h2>Information we collect</h2>
          <p>We only collect what we need to give you a quote and provide service. This may include:</p>
          <ul>
            <li>Your name (first and last)</li>
            <li>Your phone number</li>
            <li>Your email address</li>
            <li>Service details you choose to share, such as your address and what you would like cleaned</li>
            <li>
              Any consent choices you make, including whether you opted in to transactional or marketing text messages
            </li>
          </ul>
          <p>
            We do not collect sensitive personal information, and we do not knowingly collect information from anyone
            under the age of 18.
          </p>

          <h2>How we use your information</h2>
          <p>We use the information you provide to:</p>
          <ul>
            <li>Prepare and send you a free quote</li>
            <li>Schedule, confirm, and perform your window cleaning service</li>
            <li>Send appointment confirmations, scheduling reminders, and service notifications</li>
            <li>Respond to your questions and provide customer support</li>
            <li>
              Send marketing or promotional messages, such as special offers, discounts, and seasonal reminders, only if
              you separately opt in to receive them
            </li>
          </ul>

          <h2>SMS text messaging and your consent</h2>
          <p>
            We offer the option to receive text (SMS) messages from {siteConfig.ownerName}. The following terms apply to
            our text messaging program:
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
              <strong>Message frequency.</strong> Message frequency varies depending on your requests and your service.
            </li>
            <li>
              <strong>How to opt out.</strong> You can opt out at any time by replying STOP to any of our text messages.
              After you reply STOP, we will send a single confirmation message, and then you will receive no further text
              messages from us unless you opt in again.
            </li>
            <li>
              <strong>How to get help.</strong> Reply HELP to any of our text messages for help, or contact us directly
              at {siteConfig.phone}.
            </li>
            <li>
              <strong>Costs.</strong> Message and data rates may apply, depending on your mobile carrier and plan.
            </li>
            <li>
              <strong>Carrier liability.</strong> Supported carriers are not liable for delayed or undelivered messages.
            </li>
            <li>
              <strong>Consent is not a condition of purchase.</strong> You are not required to agree to receive text
              messages in order to request a quote or to purchase any service from us.
            </li>
          </ul>

          <h2>How we share your information</h2>
          <p>
            We respect the privacy of your mobile and contact information and do not sell it. We do not engage in
            affiliate marketing with your information, and we do not share your information with third-party lead
            generators.
          </p>
          <p>
            No mobile information will be shared with third parties/affiliates for marketing/promotional purposes.
            Information sharing to subcontractors in support services, such as customer service is permitted. All other
            use case categories exclude text messaging originator opt-in data and consent; this information will not be
            shared with any third parties.
          </p>

          <h2>Data retention</h2>
          <p>
            We keep your information only as long as needed to provide our services, maintain our business records, and
            comply with our legal obligations. You may ask us to delete your information by contacting us using the
            details above, and we will honor that request where we are not required to retain it.
          </p>

          <h2>How we protect your information</h2>
          <p>
            We take reasonable steps to protect the information you share with us and to limit access to it. No method of
            transmission or storage is perfectly secure, but we work to safeguard your information using sensible
            practices.
          </p>

          <h2>Cookies and Tracking</h2>
          <p>
            Our website uses cookies and similar technologies to help the site function and to understand how visitors
            use it so we can improve it. These may include essential cookies that keep the site working and basic
            analytics that show general, non-identifying usage patterns such as which pages are visited.
          </p>
          <p>
            Some features we use may set their own cookies. For example, our contact form is provided through a
            third-party platform that may use cookies to operate the form and help prevent spam. We do not use cookies to
            sell your personal information.
          </p>
          <p>
            You can control or disable cookies through your browser settings. Turning off some cookies may affect how
            parts of the site work. By continuing to use our site, you agree to our use of cookies as described here.
          </p>

          <h2>Your choices</h2>
          <ul>
            <li>You can decline to provide information, though it may limit our ability to give you a quote or service.</li>
            <li>You can opt out of text messages at any time by replying STOP.</li>
            <li>You can ask us to update or delete your information by contacting us.</li>
          </ul>

          <h2>Children&apos;s privacy</h2>
          <p>
            Our website and services are intended for adults. We do not knowingly collect personal information from
            children under 18. If you believe a child has provided us information, please contact us so we can remove it.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this Privacy Policy from time to time. When we do, we will revise the &ldquo;last updated&rdquo;
            date at the top of this page. Your continued use of our website or services after changes take effect means
            you accept the updated policy.
          </p>

          <h2>Governing law</h2>
          <p>This Privacy Policy is governed by the laws of the State of {siteConfig.governingState}.</p>

          <h2>Contact us</h2>
          <p>
            If you have any questions about this Privacy Policy or your information, contact {siteConfig.ownerName} by
            phone or text at {siteConfig.phone} or by email at {siteConfig.email}. You can also review our{' '}
            <Link href={siteConfig.termsPath}>Terms &amp; Conditions</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
