import ContentPage, { ContentSection } from "../components/layout/ContentPage";
import useDocumentTitle from "../hooks/useDocumentTitle";

const bulletClass = "flex gap-3";
const dotClass = "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage";
const strongClass = "font-medium text-charcoal";

export default function PrivacyPolicyPage() {
  useDocumentTitle("Privacy Policy");

  return (
    <ContentPage
      eyebrow="Chronicle · Legal"
      title="Privacy Policy"
      intro="Chronicle is built to keep your journal private. This policy explains what we can see, what stays encrypted on your device, and the choices you have over your information."
      updated="December 2, 2026"
      updatedLabel="Effective date"
    >
      <p className="text-[15px] font-light leading-[1.85] text-charcoal-muted">
        By using Chronicle, you acknowledge the practices described below.
      </p>

      <div className="rounded-2xl border border-sage/20 bg-sage-subtle/40 p-6 shadow-paper sm:p-7">
        <p className="font-serif text-lg leading-snug tracking-tight text-charcoal">
          Privacy at a glance
        </p>
        <ul className="mt-4 space-y-3 text-[14px] font-light leading-relaxed text-charcoal-muted">
          <li className={bulletClass}>
            <span className={dotClass} />
            <span>
              Your entries are encrypted in your browser before they are sent to
              us. We never receive your encryption passphrase, Recovery Key, or
              master key.
            </span>
          </li>
          <li className={bulletClass}>
            <span className={dotClass} />
            <span>
              We cannot read the title, text, mood, tags, word count, or images
              of encrypted entries.
            </span>
          </li>
          <li className={bulletClass}>
            <span className={dotClass} />
            <span>
              Insights are calculated in your browser, and exports are generated
              on your device.
            </span>
          </li>
          <li className={bulletClass}>
            <span className={dotClass} />
            <span>
              We do receive the account and limited technical information needed
              to run Chronicle.
            </span>
          </li>
        </ul>
      </div>

      <ContentSection title="1. What We Collect">
        <p>
          Depending on how you use Chronicle, we handle the following categories
          of information:
        </p>
        <ul className="space-y-3">
          <li className={bulletClass}>
            <span className={dotClass} />
            <span>
              <strong className={strongClass}>Account information:</strong> Your
              name, email address, a hashed form of your account password, your
              email verification status, and account timestamps.
            </span>
          </li>
          <li className={bulletClass}>
            <span className={dotClass} />
            <span>
              <strong className={strongClass}>Encryption settings:</strong>{" "}
              Public salts and wrapped copies of your master key. These values
              are designed so they cannot be used to decrypt your journal without
              your passphrase or Recovery Key.
            </span>
          </li>
          <li className={bulletClass}>
            <span className={dotClass} />
            <span>
              <strong className={strongClass}>Encrypted journal content:</strong>{" "}
              Ciphertext, encryption parameters, the entry date, timestamps, and
              the approximate size of each entry. The date is stored so your
              journal can be ordered and displayed; the diary fields themselves
              remain encrypted.
            </span>
          </li>
          <li className={bulletClass}>
            <span className={dotClass} />
            <span>
              <strong className={strongClass}>Encrypted images:</strong> Images
              added to encrypted entries are encrypted on your device before
              upload. We store only the encrypted file and a record linking it to
              your account.
            </span>
          </li>
          <li className={bulletClass}>
            <span className={dotClass} />
            <span>
              <strong className={strongClass}>Technical information:</strong>{" "}
              Information such as IP address, browser and device details, request
              logs, and error diagnostics, as made available by the service and
              its hosting providers.
            </span>
          </li>
        </ul>
        <p>
          <strong className={strongClass}>Older entries:</strong> Entries created
          before encryption was enabled on an account were not automatically
          migrated. Those entries may be stored without encryption and are
          read-only in the app. New entries and new images are encrypted.
        </p>
      </ContentSection>

      <ContentSection title="2. How We Use Information">
        <p>We use the information described above to:</p>
        <ul className="space-y-3">
          {[
            "Create and manage your account.",
            "Authenticate you and keep your account secure.",
            "Store and return your encrypted entries and images.",
            "Send verification and password-reset emails.",
            "Provide support and respond to your requests.",
            "Maintain, troubleshoot, and improve the reliability of Chronicle.",
            "Meet applicable legal and security obligations.",
          ].map((item) => (
            <li key={item} className={bulletClass}>
              <span className={dotClass} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          We do not use your journal content for advertising or profiling, and we
          do not sell your personal information. Because encrypted content is
          unreadable to us, we cannot use it for those purposes even if we wanted
          to.
        </p>
      </ContentSection>

      <ContentSection title="3. How Encryption Works">
        <p>
          Chronicle uses end-to-end encryption with AES-256-GCM. Entry titles,
          text, moods, tags, word counts, and new images are encrypted in your
          browser before they leave your device.
        </p>
        <p>
          Your encryption passphrase is processed with Argon2id to derive a key
          that unlocks your master key. The master key is stored only in wrapped
          form: once protected by your passphrase and once protected by your
          Recovery Key. The unwrapped keys exist only in your browser.
        </p>
        <p>
          Each encrypted entry is bound to its account, entry ID, and date, so
          tampering with those values causes decryption to fail. Encrypted images
          use a unique data key that is itself wrapped by your master key.
        </p>
        <p>
          <strong className={strongClass}>Your role:</strong> Choose a strong,
          unique passphrase and keep your Recovery Key somewhere safe and offline.
          If you lose both, your encrypted entries cannot be recovered by us or
          anyone else.
        </p>
      </ContentSection>

      <ContentSection title="4. What We Can and Cannot See">
        <p>
          We aim to be precise about the limits of our access:
        </p>
        <ul className="space-y-3">
          <li className={bulletClass}>
            <span className={dotClass} />
            <span>
              <strong className={strongClass}>We can access:</strong> Your account
              name and email, hashed password, email verification status, entry
              dates and timestamps, encryption status, ciphertext size, encrypted
              image records, and limited technical logs.
            </span>
          </li>
          <li className={bulletClass}>
            <span className={dotClass} />
            <span>
              <strong className={strongClass}>We cannot access:</strong> Entry
              titles, entry text, moods, tags, word counts, image contents, your
              encryption passphrase, your Recovery Key, or your unwrapped master
              key.
            </span>
          </li>
          <li className={bulletClass}>
            <span className={dotClass} />
            <span>
              <strong className={strongClass}>Older entries:</strong> Entries
              saved before encryption was enabled may be readable by the service
              because they were stored without encryption. They are read-only and
              are not migrated automatically.
            </span>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="5. Sharing of Information">
        <p>
          We do not sell your personal information or make your private journal
          entries publicly available. Information is shared only where reasonably
          necessary:
        </p>
        <ul className="space-y-3">
          {[
            "With service providers that support hosting, database storage, encrypted image storage, and email delivery.",
            "When required by applicable law, legal process, or a valid government request. We can only disclose information we actually hold; encrypted content remains unreadable to us.",
            "When necessary to investigate security issues, prevent misuse, or protect the rights and safety of users or the service.",
            "With your direction or consent.",
            "As part of a merger, acquisition, or transfer of the service, in which case encrypted data remains encrypted.",
          ].map((item) => (
            <li key={item} className={bulletClass}>
              <span className={dotClass} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          Service providers process information on our behalf under their own
          terms and privacy practices.
        </p>
      </ContentSection>

      <ContentSection title="6. Storage, Security, and Retention">
        <p>
          Account information and encrypted journal data are stored using the
          infrastructure required to operate Chronicle. We use transport
          encryption, provider-level encryption at rest, access controls, and
          hashed passwords, and we limit access to the data we hold.
        </p>
        <p>
          We retain account information and journal data for as long as your
          account is active. If you delete your account, we delete your account
          record and journal entries. Associated encrypted image files and
          residual backup copies may persist for a limited period, but they remain
          encrypted and cannot be read without your keys.
        </p>
        <p>
          Encrypted images that are uploaded but never attached to an entry are
          removed after 30 days.
        </p>
        <p>
          No online service can guarantee absolute security. Our design reduces
          exposure by keeping the plaintext of your journal on your devices.
        </p>
      </ContentSection>

      <ContentSection title="7. Your Choices and Rights">
        <p>
          Depending on applicable law and the features available, you may be able
          to:
        </p>
        <ul className="space-y-3">
          {[
            "Access and update your account information.",
            "View, edit, or delete your journal entries.",
            "Export your journal as PDF, JSON, or Markdown from your browser.",
            "Reset your encryption passphrase using your Recovery Key.",
            "Delete your account and associated journal entries.",
            "Contact us with questions or requests concerning your information.",
          ].map((item) => (
            <li key={item} className={bulletClass}>
              <span className={dotClass} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          Because your journal is encrypted on your device, some requests may be
          limited to the account data we hold. We cannot provide, correct, or
          restore encrypted content that we cannot read. Please export anything
          you wish to keep before deleting your account.
        </p>
      </ContentSection>

      <ContentSection title="8. Cookies and Local Storage">
        <p>
          Chronicle does not use advertising cookies or third-party advertising
          trackers. We use browser storage for essential functionality: your
          session token (in local storage if you choose to stay signed in,
          otherwise in session storage), your theme preference, and the in-memory
          encryption session used to unlock your journal.
        </p>
        <p>
          Clearing your browser storage signs you out and clears the unlocked
          encryption session, but does not delete your entries. You will need
          your passphrase or Recovery Key to unlock your journal again.
        </p>
      </ContentSection>

      <ContentSection title="9. Third-Party Services and Links">
        <p>
          Chronicle relies on third-party services for hosting, database storage,
          encrypted image storage, and email delivery. Their handling of
          information is governed by their own privacy policies and terms.
        </p>
        <p>
          Encrypted image files are stored with our media provider in encrypted
          form, so the provider cannot see the original image.
        </p>
        <p>
          We are not responsible for the privacy practices of external websites
          or services linked from Chronicle.
        </p>
      </ContentSection>

      <ContentSection title="10. Children's Privacy">
        <p>
          Chronicle is not intended for children who are not legally permitted to
          create an account under applicable law. If we become aware that personal
          information has been collected from a child in violation of applicable
          requirements, we will take appropriate steps to delete it.
        </p>
      </ContentSection>

      <ContentSection title="11. Changes to This Policy">
        <p>
          We may update this Privacy Policy as Chronicle evolves or as legal and
          operational requirements change. Updated versions will be published on
          this page with a revised effective date. Where changes are significant,
          we will provide a clearer notice in the app or by email.
        </p>
      </ContentSection>

      <ContentSection title="12. Contact">
        <p>
          For questions, concerns, or requests relating to this Privacy Policy,
          contact:
        </p>
        <p>
          <strong className={strongClass}>Email:</strong>{" "}
          <a
            href="mailto:support.chroniclejournal@gmail.com?subject=Chronicle%20privacy%20question"
            className="link-underline"
          >
            support.chroniclejournal@gmail.com
          </a>
        </p>
      </ContentSection>

      <div className="rounded-2xl border border-sage/20 bg-gradient-to-br from-sage-subtle via-paper to-warm-beige p-6 shadow-paper sm:p-8">
        <p className="font-serif text-lg leading-relaxed tracking-tight text-charcoal">
          Your journal is personal. Chronicle is designed so that your words stay
          yours: encrypted on your device, readable only when you unlock them, and
          never used to build a profile of you.
        </p>
      </div>
    </ContentPage>
  );
}
