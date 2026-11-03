export const metadata = {
  title: "Delete your Rent Management Nepal account",
  description:
    "Learn how to request deletion of your Rent Management Nepal account and linked data.",
};

export default function DeleteAccountPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-800 sm:px-6 sm:py-16">
      <article className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Delete your Rent Management Nepal account
        </h1>

        <p className="mt-5 leading-7 text-slate-600">
          This page explains how to ask us to delete your{" "}
          <strong>Rent Management Nepal</strong> account and the data linked to
          it.
        </p>

        <section className="mt-10 space-y-4">
          <h2 className="text-xl font-semibold text-slate-950">
            How to request deletion
          </h2>

          <ol className="list-decimal space-y-3 pl-6 leading-7 text-slate-600">
            <li>
              Send an email to{" "}
              <a
                href="mailto:gharmanagementsystem@gmail.com?subject=Delete%20my%20account"
                className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900"
              >
                gharmanagementsystem@gmail.com
              </a>{" "}
              with the subject <strong>Delete my account</strong>.
            </li>
            <li>
              Write from the email address you use to sign in, so we can
              confirm the account is yours. If you sign in with a different
              address, tell us which one.
            </li>
            <li>
              We will confirm by email and delete your account within 30 days
              of confirming it is yours.
            </li>
          </ol>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-xl font-semibold text-slate-950">
            What is deleted
          </h2>

          <ul className="list-disc space-y-3 pl-6 leading-7 text-slate-600">
            <li>
              Your sign-in account and profile (name, email, phone number,
              location, profile photo).
            </li>
            <li>Your preferences, notification history and registered devices.</li>
            <li>
              Properties, units and rental records that you created as an
              owner, including their rent periods and payment records.
            </li>
          </ul>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-xl font-semibold text-slate-950">
            What may be kept
          </h2>

          <ul className="list-disc space-y-3 pl-6 leading-7 text-slate-600">
            <li>
              Rental and payment records that belong to another person&apos;s
              account, for example your landlord&apos;s or tenant&apos;s own
              books, remain in their account. Your personal details in those
              records are anonymised where the app allows.
            </li>
            <li>
              Security and server logs are kept for up to 90 days and then
              removed.
            </li>
            <li>Anything we are legally required to retain.</li>
          </ul>
        </section>

        <p className="mt-10 leading-7 text-slate-600">
          Deletion is permanent and cannot be undone. Export or note down any
          rent records you need before you ask.
        </p>
      </article>
    </main>
  );
}