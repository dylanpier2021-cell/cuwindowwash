import Script from 'next/script';

/**
 * LeadForm
 * ----------------------------------------------------------------------------
 * THE one and only lead form for the entire site. Reuse this component anywhere
 * a phone number is collected (homepage CTA, Contact page, location CTAs, etc.)
 * so every form is guaranteed identical.
 *
 * This embeds the GoHighLevel hosted form. The GHL form provides ALL of the
 * following itself, so the site must NOT render any duplicate version of them:
 *   - the input fields (First Name, Last Name, Phone, Email)
 *   - the two optional, unchecked SMS consent checkboxes (transactional + marketing)
 *   - the Privacy Policy and Terms of Service links
 *   - the post-submit thank-you redirect
 *
 * Do not place a second form, extra consent checkboxes, or duplicate consent
 * text on the same page. There must be exactly one form and one set of consent
 * language: the GHL form's.
 *
 * The form_embed.js script is loaded once with next/script (afterInteractive) so
 * the iframe can auto-resize. next/script de-duplicates by src, so it is safe
 * for this component to appear on multiple routes.
 */

const GHL_FORM_ID = 'xHo6QYKQ8HDInvT6uWzR';

export default function LeadForm({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full ${className}`}>
      <iframe
        src={`https://api.leadconnectorhq.com/widget/form/${GHL_FORM_ID}`}
        // Responsive: full width of the container, no horizontal scroll, rounded
        // corners. The min-height keeps the form from collapsing before the embed
        // script measures it; on mobile the script grows the height as needed.
        style={{
          width: '100%',
          minHeight: '1208px',
          border: 'none',
          borderRadius: '8px',
          display: 'block',
        }}
        id={`inline-${GHL_FORM_ID}`}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="MAIN FORM FOR WEB"
        data-height="1208"
        data-layout-iframe-id={`inline-${GHL_FORM_ID}`}
        data-form-id={GHL_FORM_ID}
        title="MAIN FORM FOR WEB"
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </div>
  );
}
