import { Link } from "react-router-dom";
import ContentPage, { ContentSection } from "../components/layout/ContentPage";
import useDocumentTitle from "../hooks/useDocumentTitle";

const bulletClass = "flex gap-3";
const dotClass = "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage";

export default function TermsPage() {
  useDocumentTitle("Terms of Service");

  return (
    <ContentPage
      eyebrow="Terms of Service"
      title="The terms that govern your use of Chronicle."
      intro="These terms are the agreement between you and Chronicle. By creating an account or using the service, you agree to them. If you do not agree, please do not use Chronicle."
      updated="December 2, 2026"
    >
      <ContentSection title="1. The service">
        <p>
          Chronicle is a personal journaling application for writing, organising,
          revisiting, and exporting journal entries. The service includes the
          website, the journal tools, and any related features made available
          through it.
        </p>
        <p>
          Journal entries and new images are encrypted in your browser before they
          are sent to us. You must set up encryption before you can access the
          journal, and you are responsible for keeping your encryption passphrase
          and Recovery Key safe.
        </p>
      </ContentSection>

      <ContentSection title="2. Eligibility">
        <p>
          You must be old enough to form a binding contract in your jurisdiction
          to use Chronicle. If you are using Chronicle on behalf of an
          organisation, you confirm that you have authority to accept these terms
          for that organisation.
        </p>
      </ContentSection>

      <ContentSection title="3. Your account">
        <p>
          You are responsible for providing accurate account information, keeping
          your account password confidential, and for activity that happens
          through your account. If you believe someone else has accessed your
          account, change your password and contact us promptly.
        </p>
        <p>
          Your account password and your encryption passphrase are separate. Your
          account password protects access to the service; your encryption
          passphrase unlocks your journal on your device. Resetting your account
          password does not reset, recover, or decrypt your encrypted entries.
        </p>
      </ContentSection>

      <ContentSection title="4. Your content">
        <p>
          You retain ownership of the journal entries and other content you
          create. By using Chronicle, you give us permission to store, transmit,
          and return your encrypted content and related metadata as needed to
          provide the service to you. We cannot read encrypted content.
        </p>
        <p>
          You are responsible for the content you write and for making sure you
          have the right to keep or share any material you include in your
          journal. Do not use Chronicle to store content that you are not
          permitted to keep or process.
        </p>
        <p>
          Entries created before encryption was enabled on an account were not
          migrated and may be stored without encryption. Those entries are
          read-only in the app.
        </p>
      </ContentSection>

      <ContentSection title="5. Encryption, keys, and data loss">
        <p>
          Chronicle does not hold your encryption passphrase, Recovery Key, or
          unwrapped master key. This is what keeps your journal private, and it
          also means we cannot reset or recover your encrypted entries for you.
        </p>
        <p>
          Your Recovery Key is the only way to set a new encryption passphrase if
          you forget the current one. If you lose both your passphrase and your
          Recovery Key, your encrypted entries cannot be recovered by us or anyone
          else.
        </p>
        <p>
          Export anything you want to preserve on a regular basis. You can export
          a print-ready PDF, JSON, or Markdown file from your browser, and deleting
          entries or your account is permanent.
        </p>
      </ContentSection>

      <ContentSection title="6. Acceptable use">
        <p>You agree not to:</p>
        <ul className="space-y-3">
          {[
            "Use Chronicle for unlawful, infringing, harmful, or abusive purposes.",
            "Attempt to access another person's account, data, or private information.",
            "Attempt to decrypt, bypass, or interfere with another user's encryption or the service's security measures.",
            "Interfere with the service or introduce malicious code.",
            "Scrape, overload, or automate access to the service in a way that disrupts it for others.",
          ].map((item) => (
            <li key={item} className={bulletClass}>
              <span className={dotClass} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          We may suspend or stop access to Chronicle if we reasonably believe
          these rules have been broken or if needed to protect the service and
          its users.
        </p>
      </ContentSection>

      <ContentSection title="7. Intellectual property">
        <p>
          Chronicle's name, design, interface, and underlying code are owned by
          Chronicle or its licensors and are protected by applicable
          intellectual-property laws. These terms do not give you the right to
          copy, modify, or redistribute the service except as allowed by law or
          with permission. Your own journal content remains yours.
        </p>
      </ContentSection>

      <ContentSection title="8. Availability and changes">
        <p>
          We aim to keep Chronicle available and working, but we cannot promise
          uninterrupted or error-free access. Features may be changed, suspended,
          or discontinued, and the service may occasionally be unavailable for
          maintenance or other reasons.
        </p>
        <p>
          Encryption, export, and account features may evolve. When we make
          material changes, we will update these terms or provide notice in the
          app.
        </p>
      </ContentSection>

      <ContentSection title="9. Third-party services">
        <p>
          Chronicle relies on third-party providers for services such as hosting,
          database storage, encrypted image storage, and email delivery. Those
          providers may have their own terms and policies. We are not responsible
          for the practices of third parties beyond our control.
        </p>
      </ContentSection>

      <ContentSection title="10. Disclaimers">
        <p>
          Chronicle is provided on an "as is" and "as available" basis. To the
          extent permitted by law, we make no warranties of any kind, whether
          express or implied, including warranties of merchantability, fitness
          for a particular purpose, or non-infringement.
        </p>
        <p>
          We do not guarantee that your data will never be lost. You are
          responsible for keeping backups, including a Recovery Key and periodic
          exports, of anything you cannot afford to lose.
        </p>
      </ContentSection>

      <ContentSection title="11. Limitation of liability">
        <p>
          To the extent permitted by law, Chronicle will not be liable for
          indirect, incidental, special, consequential, or punitive damages, or
          for loss of data, profits, or goodwill arising from your use of or
          inability to use the service. Nothing in these terms excludes liability
          that cannot lawfully be excluded.
        </p>
      </ContentSection>

      <ContentSection title="12. Ending your use">
        <p>
          You may stop using Chronicle at any time and delete your account from
          your profile. We may suspend or terminate access if these terms are
          broken or if the service is discontinued.
        </p>
        <p>
          When you delete your account, we delete your account record and journal
          entries. Encrypted image files and residual backup copies may persist for
          a limited period, but they remain encrypted and unreadable without your
          keys. Export anything you wish to keep first. Information is handled
          after termination in accordance with our{" "}
          <Link to="/privacy" className="link-underline">
            Privacy Policy
          </Link>
          .
        </p>
      </ContentSection>

      <ContentSection title="13. Changes to these terms">
        <p>
          These terms may be updated as Chronicle changes. When they are updated,
          the revised version will be posted on this page with a new date.
          Continued use of the service after an update means the revised terms
          apply.
        </p>
      </ContentSection>

      <ContentSection title="14. Contact">
        <p>
          Questions about these terms can be sent to{" "}
          <a
            href="mailto:support.chroniclejournal@gmail.com?subject=Chronicle%20terms%20question"
            className="link-underline"
          >
            support.chroniclejournal@gmail.com
          </a>
          . You can also read more{" "}
          <Link to="/about" className="link-underline">
            about Chronicle
          </Link>
          .
        </p>
      </ContentSection>
    </ContentPage>
  );
}
