import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import DashboardTopbar from "../components/dashboard/DashboardTopbar";
import DeleteAccountDialog from "../components/dashboard/DeleteAccountDialog";
import EncryptionSettings from "../components/dashboard/EncryptionSettings";
import ExportDialog from "../components/dashboard/ExportDialog";
import PageTransition from "../components/ui/PageTransition";
import Reveal from "../components/ui/Reveal";
import { useAuth } from "../hooks/useAuth";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { authApi, chronicleApi, API_BASE } from "../lib/api";
import { getAccountId } from "../lib/cryptoSession.js";
import { clearDrafts, getDraftOwner } from "../lib/drafts";
import { exportNotice } from "../lib/exportFormats";
import { exportEntriesInBrowser } from "../lib/clientExport.js";
import { countWords, dayKey, formatEntryDate } from "../lib/journal";

const EMPTY_PASSWORD_FORM = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const easing = [0.16, 1, 0.3, 1];

function getSessionDetails() {
  if (typeof navigator === "undefined") {
    return { browser: "Browser", platform: "This device" };
  }

  const agent = navigator.userAgent || "";
  const browser = /Edg\//.test(agent)
    ? "Microsoft Edge"
    : /Firefox\//.test(agent)
      ? "Firefox"
      : /Chrome\//.test(agent)
        ? "Chrome"
        : /Safari\//.test(agent)
          ? "Safari"
          : "Browser";
  const platform = /Windows NT/.test(agent)
    ? "Windows"
    : /Mac OS X/.test(agent)
      ? "macOS"
      : /Android/.test(agent)
        ? "Android"
        : /iPhone|iPad/.test(agent)
          ? "iOS"
          : "Desktop";

  return { browser, platform };
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="border-b border-hairline pb-5">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-2 font-serif text-3xl tracking-tight text-charcoal">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-md text-[13px] leading-relaxed text-charcoal-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function DetailRow({ label, value, action }) {
  return (
    <div className="grid gap-2 border-b border-hairline py-4 last:border-b-0 sm:grid-cols-[minmax(120px,0.28fr)_minmax(0,1fr)] sm:gap-8">
      <span className="flex items-center gap-2 text-[10px] uppercase tracking-wide2 text-muted-gray">
        <span className="h-px w-3 bg-sage/60" />
        {label}
      </span>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <span className="break-words text-[14px] font-medium text-charcoal">
          {value}
        </span>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  );
}

function TextAction({
  children,
  onClick,
  disabled = false,
  danger = false,
  subtle = false,
  type = "button",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors disabled:cursor-wait disabled:opacity-50 ${
        danger
          ? "border-danger/30 bg-danger/[0.06] text-danger hover:border-danger/60 hover:bg-danger/10"
          : subtle
            ? "border-hairline bg-ivory/60 text-muted-gray hover:border-sage/40 hover:text-charcoal"
            : "border-sage/30 bg-sage-subtle/50 text-sage-dark hover:border-sage/60 hover:bg-sage-subtle"
      }`}
    >
      {children}
    </button>
  );
}

function PasswordForm({
  form,
  error,
  notice,
  busy,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.28, ease: easing }}
      className="overflow-hidden"
    >
      <div className="space-y-5 border-b border-hairline py-6">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h3 className="font-serif text-xl tracking-tight text-charcoal">
              Update your password
            </h3>
            <p className="mt-1 text-[12px] leading-relaxed text-charcoal-muted">
              At least 8 characters.
            </p>
          </div>
          <TextAction onClick={onCancel} subtle>
            Cancel
          </TextAction>
        </div>

        <label className="block">
          <span className="field-label">Current password</span>
          <input
            type="password"
            name="currentPassword"
            value={form.currentPassword}
            onChange={onChange}
            autoComplete="current-password"
            placeholder="Enter your current password"
            className="field-input !rounded-lg"
          />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="field-label">New password</span>
            <input
              type="password"
              name="newPassword"
              value={form.newPassword}
              onChange={onChange}
              autoComplete="new-password"
              placeholder="Choose a new password"
              className="field-input !rounded-lg"
            />
          </label>
          <label className="block">
            <span className="field-label">Confirm new password</span>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={onChange}
              autoComplete="new-password"
              placeholder="Repeat your new password"
              className="field-input !rounded-lg"
            />
          </label>
        </div>

        {error ? (
          <p className="text-[13px] leading-relaxed text-danger" role="alert">
            {error}
          </p>
        ) : null}
        {notice ? (
          <p className="text-[13px] leading-relaxed text-sage-dark" role="status">
            {notice}
          </p>
        ) : null}

        <div className="flex justify-end">
          <TextAction type="submit" disabled={busy}>
            {busy ? "Updating…" : "Update password"}
          </TextAction>
        </div>
      </div>
    </motion.form>
  );
}

export default function ProfilePage() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const [tags, setTags] = useState([]);
  const [stats, setStats] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState("pdf");
  const [exportScope, setExportScope] = useState("all");
  const [exporting, setExporting] = useState("");
  const [exportError, setExportError] = useState("");
  const [notice, setNotice] = useState("");
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState(EMPTY_PASSWORD_FORM);
  const [passwordError, setPasswordError] = useState("");
  const [passwordNotice, setPasswordNotice] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);
  const [resendingVerification, setResendingVerification] = useState(false);
  const [verificationError, setVerificationError] = useState("");
  const [verificationNotice, setVerificationNotice] = useState("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [session] = useState(getSessionDetails);

  useDocumentTitle("Profile");

  useEffect(() => {
    if (!token) return undefined;

    let active = true;

    const loadAccountSummary = async () => {
      const firstPage = await chronicleApi.getChronicles(
        token,
        { page: 1, limit: 20, sort: "oldest" },
        getAccountId(user),
      );
      const entries = [...(firstPage?.chronicles || [])];
      const totalPages = Math.max(Number(firstPage?.totalPages) || 1, 1);

      for (let startPage = 2; startPage <= totalPages; startPage += 4) {
        const pages = Array.from(
          { length: Math.min(4, totalPages - startPage + 1) },
          (_, index) => startPage + index,
        );
        const results = await Promise.all(
          pages.map((page) =>
            chronicleApi.getChronicles(
              token,
              { page, limit: 20, sort: "oldest" },
              getAccountId(user),
            ),
          ),
        );
        results.forEach((result) => entries.push(...(result?.chronicles || [])));
      }

      const tagCounts = new Map();
      const dateKeys = new Set();
      let totalWords = 0;
      for (const entry of entries) {
        totalWords += countWords(entry.content || "");
        dateKeys.add(dayKey(entry.date));
        for (const rawTag of Array.isArray(entry.tags) ? entry.tags : []) {
          const tag = typeof rawTag === "string" ? rawTag.trim() : "";
          if (tag) tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
        }
      }

      const cursor = new Date();
      if (!dateKeys.has(dayKey(cursor))) {
        cursor.setDate(cursor.getDate() - 1);
      }
      let currentStreak = 0;
      while (dateKeys.has(dayKey(cursor))) {
        currentStreak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }

      if (active) {
        setTags(
          [...tagCounts]
            .map(([tag, count]) => ({ tag, count }))
            .sort((a, b) => b.count - a.count),
        );
        setStats({
          totalChronicles: entries.length,
          totalWords,
          currentStreak,
        });
      }
    };

    loadAccountSummary().catch(() => {});

    return () => {
      active = false;
    };
  }, [token, user]);

  useEffect(() => {
    if (!notice) return undefined;

    const timer = window.setTimeout(() => setNotice(""), 4000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const initial = (user?.name || user?.email || "C").charAt(0).toUpperCase();
  const displayName =
    user?.name?.trim() || user?.email?.split("@")[0] || "Chronicle writer";
  const email = user?.email || "Not available";
  const memberSince = user?.createdAt
    ? formatEntryDate(user.createdAt)
    : "Not available";
  const verified = Boolean(user?.isEmailVerified);

  const statItems = [
    {
      label: "Entries",
      value: stats ? Number(stats.totalChronicles || 0).toLocaleString() : "—",
    },
    {
      label: "Words",
      value: stats ? Number(stats.totalWords || 0).toLocaleString() : "—",
    },
    {
      label: "Streak",
      value: stats ? Number(stats.currentStreak || 0).toLocaleString() : "—",
    },
  ];

  const handleNewEntry = () => navigate("/journal/new");

  const handleSelectTag = (tag) => {
    navigate(tag ? `/journal?tag=${encodeURIComponent(tag)}` : "/journal");
  };

  const handleLogout = () => {
    navigate("/", { replace: true });
    logout();
  };

  const closeDeleteDialog = () => {
    if (deletingAccount) return;
    setDeleteDialogOpen(false);
    setDeleteError("");
  };

  const handleDeleteAccount = async () => {
    if (!token || deletingAccount) return;

    setDeletingAccount(true);
    setDeleteError("");

    try {
      await authApi.deleteAccount(token);
      clearDrafts(getDraftOwner(user));
      navigate("/", { replace: true });
      logout();
    } catch (error) {
      setDeleteError(
        error?.message || "Could not delete your account. Please try again.",
      );
    } finally {
      setDeletingAccount(false);
    }
  };

  const handleOpenExport = (format = "pdf", scope = "all") => {
    setExportFormat(format);
    setExportScope(scope);
    setExportError("");
    setExportDialogOpen(true);
  };

  const runExport = async (format, entries) => {
    if (!token || exporting) return false;

    setExportError("");
    setExporting(format);

    try {
      exportEntriesInBrowser(entries, format);
      setNotice(exportNotice(format));
      return true;
    } catch (error) {
      setExportError(error?.message || "Could not export your journal.");
      return false;
    } finally {
      setExporting("");
    }
  };

  const handleDialogExport = async (filters, entries) => {
    const success = await runExport(filters.format || exportFormat, entries);

    if (success) {
      setExportDialogOpen(false);
    }
  };

  const closePasswordForm = () => {
    setPasswordOpen(false);
    setPasswordForm(EMPTY_PASSWORD_FORM);
    setPasswordError("");
    setPasswordNotice("");
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPasswordForm((current) => ({ ...current, [name]: value }));
    setPasswordError("");
    setPasswordNotice("");
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();

    if (changingPassword) return;

    const { currentPassword, newPassword, confirmPassword } = passwordForm;

    if (!currentPassword) {
      setPasswordError("Enter your current password.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("Your new password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("Your new passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError(
        "Your new password must be different from your current password.",
      );
      return;
    }

    setChangingPassword(true);
    setPasswordError("");
    setPasswordNotice("");

    try {
      await authApi.changePassword({ currentPassword, newPassword }, token);
      setPasswordForm(EMPTY_PASSWORD_FORM);
      setPasswordNotice("Your password has been updated.");
    } catch (error) {
      setPasswordError(
        error?.message || "Could not update your password. Please try again.",
      );
    } finally {
      setChangingPassword(false);
    }
  };

  const handleResendVerification = async () => {
    if (!user?.email || resendingVerification) return;

    setResendingVerification(true);
    setVerificationError("");
    setVerificationNotice("");

    try {
      await authApi.resendVerification(user.email);
      setVerificationNotice(`Verification email sent to ${user.email}.`);
    } catch (error) {
      setVerificationError(
        error?.message || "Could not send the verification email.",
      );
    } finally {
      setResendingVerification(false);
    }
  };

  return (
    <PageTransition variant="fade">
      <div className="profile-shell min-h-screen bg-ivory text-charcoal">
        <DashboardSidebar
          user={user}
          tags={tags}
          activeTag=""
          onSelectTag={handleSelectTag}
          onClearTag={() => handleSelectTag("")}
          onNewEntry={handleNewEntry}
          onExport={() => handleOpenExport("pdf", "all")}
          onLogout={handleLogout}
          exporting={Boolean(exporting)}
          mobileOpen={mobileNavOpen}
          onClose={() => setMobileNavOpen(false)}
        />

        <DashboardTopbar
          user={user}
          title="Profile"
          onOpenMenu={() => setMobileNavOpen(true)}
          onLogout={handleLogout}
        />

        <div className="lg:pl-72">
          <main className="relative min-h-screen overflow-x-clip pt-16">
            <div className="relative mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 xl:px-14">
              <Reveal
                as="header"
                variant="right"
                y={16}
                blur={false}
                className="max-w-3xl"
              >
                <span className="eyebrow">Account</span>
                <h1 className="mt-3 font-serif text-4xl leading-[1.08] tracking-tight text-charcoal sm:text-5xl">
                  Your account, at a glance.
                </h1>
                <p className="mt-4 text-[14px] leading-relaxed text-charcoal-muted">
                  Profile, privacy and journal access — all in one quiet place.
                </p>
              </Reveal>

              <Reveal
                as="section"
                variant="up"
                y={14}
                delay={0.04}
                blur={false}
                className="mt-12 border-b border-hairline pb-10"
              >
                <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex min-w-0 items-center gap-5">
                    <span className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-sage-subtle/70">
                      <img
                        src={`${API_BASE}/api/avatar?seed=${encodeURIComponent(displayName || email || "C")}&size=128`}
                        alt=""
                        className="h-full w-full object-cover"
                        onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextSibling.style.display = "grid"; }}
                      />
                      <span className="hidden h-full w-full place-items-center font-serif text-3xl text-sage-dark">{initial}</span>
                    </span>
                    <div className="min-w-0">
                      <h2 className="truncate font-serif text-3xl tracking-tight text-charcoal sm:text-4xl">
                        {displayName}
                      </h2>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-charcoal-muted">
                        <span className="truncate">{email}</span>
                        <span
                          className={`text-[11px] ${
                            verified ? "text-sage-dark" : "text-muted-gray"
                          }`}
                        >
                          {verified ? "Verified" : "Not verified"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-gray">
                        Joined {memberSince}
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-3 gap-6 sm:min-w-[360px]">
                    {statItems.map((item) => (
                      <div key={item.label}>
                        <dt className="text-[10px] uppercase tracking-wide2 text-muted-gray">
                          {item.label}
                        </dt>
                        <dd className="stat-number mt-1 font-serif text-2xl text-charcoal">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>

              <div className="mt-14 grid items-start gap-x-16 gap-y-14 xl:grid-cols-2">
                <Reveal variant="up" y={16} delay={0.08} blur={false}>
                  <section>
                    <SectionHeading
                      eyebrow="Access"
                      title="Sign-in & privacy"
                      description="The essentials for keeping your account yours."
                    />

                    <div className="mt-2">
                      <DetailRow label="Email" value={email} />
                      <DetailRow
                        label="Verification"
                        value={verified ? "Complete" : "Action needed"}
                        action={
                          verified ? null : (
                            <TextAction
                              onClick={handleResendVerification}
                              disabled={resendingVerification}
                            >
                              {resendingVerification
                                ? "Sending…"
                                : "Resend email"}
                            </TextAction>
                          )
                        }
                      />
                      <DetailRow label="Sign-in" value="Email and password" />
                      <DetailRow
                        label="Password"
                        value={
                          passwordOpen ? "Update in progress" : "Configured"
                        }
                        action={
                          passwordOpen ? null : (
                            <TextAction onClick={() => setPasswordOpen(true)}>
                              Change
                            </TextAction>
                          )
                        }
                      />

                      {verificationError ? (
                        <p
                          className="pt-3 text-[13px] leading-relaxed text-danger"
                          role="alert"
                        >
                          {verificationError}
                        </p>
                      ) : null}
                      {verificationNotice ? (
                        <p
                          className="pt-3 text-[13px] leading-relaxed text-sage-dark"
                          role="status"
                        >
                          {verificationNotice}
                        </p>
                      ) : null}

                      <AnimatePresence initial={false}>
                        {passwordOpen ? (
                          <PasswordForm
                            form={passwordForm}
                            error={passwordError}
                            notice={passwordNotice}
                            busy={changingPassword}
                            onChange={handlePasswordChange}
                            onSubmit={handlePasswordSubmit}
                            onCancel={closePasswordForm}
                          />
                        ) : null}
                      </AnimatePresence>
                    </div>

                    <div className="mt-10 border-t border-hairline pt-6">
                      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
                        <h3 className="font-serif text-xl tracking-tight text-charcoal">
                          Encryption & recovery
                        </h3>
                      </div>
                      <EncryptionSettings
                        compact
                        token={token}
                        ownerId={getAccountId(user)}
                        onNotice={setNotice}
                      />
                    </div>
                  </section>
                </Reveal>

                <Reveal variant="up" y={16} delay={0.14} blur={false}>
                  <section>
                    <SectionHeading
                      eyebrow="Journal"
                      title="Your writing"
                      description="Keep a copy of your work, or return to familiar themes."
                    />

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => handleOpenExport("pdf", "all")}
                        className="group inline-flex items-center gap-2.5 rounded-full bg-sage-deep px-5 py-2.5 text-[13px] font-medium text-ivory transition-colors hover:bg-sage-dark"
                      >
                        Export your journal
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                      <p className="mt-4 max-w-md text-[13px] leading-relaxed text-charcoal-muted">
                        JSON, Markdown or styled PDF. Exports are decrypted in
                        this browser.
                      </p>
                      {exportError ? (
                        <p
                          className="mt-3 text-[13px] leading-relaxed text-danger"
                          role="alert"
                        >
                          {exportError}
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-10 border-t border-hairline pt-6">
                      <h3 className="font-serif text-xl tracking-tight text-charcoal">
                        Collections
                      </h3>
                      {tags.length === 0 ? (
                        <p className="mt-4 text-[13px] leading-relaxed text-charcoal-muted">
                          No collections yet. Add tags to an entry to start
                          grouping your writing.
                        </p>
                      ) : (
                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                          {tags.slice(0, 8).map((item) => (
                            <button
                              key={item.tag}
                              type="button"
                              onClick={() => handleSelectTag(item.tag)}
                              className="border-b border-hairline pb-0.5 text-[13px] text-sage-dark transition-colors hover:border-sage/60"
                            >
                              #{item.tag}
                              <span className="ml-1.5 text-[11px] text-muted-gray">
                                {item.count}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                      <div className="mt-5">
                        <TextAction onClick={() => handleSelectTag("")}>
                          Browse all entries
                        </TextAction>
                      </div>
                    </div>

                    <div className="mt-10 border-t border-hairline pt-6">
                      <h3 className="font-serif text-xl tracking-tight text-charcoal">
                        This device
                      </h3>
                      <div className="mt-4">
                        <DetailRow
                          label="Browser"
                          value={`${session.browser} · ${session.platform}`}
                        />
                        <DetailRow label="Signed in" value={email} />
                      </div>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <TextAction onClick={handleLogout}>Sign out</TextAction>
                        <TextAction
                          danger
                          onClick={() => {
                            setDeleteError("");
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete account
                        </TextAction>
                      </div>
                      <p className="mt-5 text-[12px] text-muted-gray">
                        <Link
                          to="/privacy"
                          className="border-b border-hairline pb-0.5 transition-colors hover:border-sage/60 hover:text-sage-dark"
                        >
                          How your data is handled
                        </Link>
                      </p>
                    </div>
                  </section>
                </Reveal>
              </div>

            </div>
          </main>
        </div>

        <ExportDialog
          key={
            exportDialogOpen
              ? `export-open-${exportFormat}-${exportScope}`
              : "export-closed"
          }
          open={exportDialogOpen}
          token={token}
          ownerId={getAccountId(user)}
          exporting={Boolean(exporting)}
          exportError={exportError}
          initialFormat={exportFormat}
          initialScope={exportScope}
          onClose={() => setExportDialogOpen(false)}
          onExport={handleDialogExport}
        />

        <DeleteAccountDialog
          open={deleteDialogOpen}
          onClose={closeDeleteDialog}
          onConfirm={handleDeleteAccount}
          deleting={deletingAccount}
          error={deleteError}
        />

        <AnimatePresence>
          {notice ? (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.28, ease: easing }}
              className="fixed bottom-6 right-6 z-[70] flex items-center gap-3 border border-hairline border-l-sage bg-paper px-5 py-3 text-[13px] text-charcoal shadow-paper-lg"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-sage-dark" />
              {notice}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
