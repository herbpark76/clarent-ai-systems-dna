/**
 * Fictional practice files offered on lessons. Every file is labeled as made
 * up inside the file itself, so it stays clear if downloaded and shared.
 */
export interface LessonResource {
  href: string;
  label: string;
  /** What it is and how to use it, one line. */
  note: string;
  /** "file" downloads; "page" opens a page on this site. */
  kind: 'file' | 'page';
}

const EMAIL_THREAD: LessonResource = {
  href: '/guides/samples/sample-email-thread.txt',
  label: 'Sample email thread (.txt)',
  note: 'Three made-up school emails, including a last-minute change. Paste them in and ask for a summary, then check it.',
  kind: 'file',
};

const INSURANCE_PDF: LessonResource = {
  href: '/guides/samples/sample-insurance-renewal.pdf',
  label: 'Sample insurance renewal (PDF)',
  note: 'A one-page renewal notice from a made-up insurer. Attach it and ask what changed and what it costs.',
  kind: 'file',
};

const TRANSACTIONS_CSV: LessonResource = {
  href: '/guides/samples/sample-transactions.csv',
  label: 'Sample month of transactions (.csv)',
  note: 'A made-up month of bank transactions, with no account numbers. Open it in a spreadsheet or attach it to your assistant.',
  kind: 'file',
};

const SAFETY_CARD: LessonResource = {
  href: '/guides/family-safety-card',
  label: 'Printable family safety card',
  note: 'A one-page card with the call-back rule and space to write trusted numbers. It never asks for your safe word.',
  kind: 'page',
};

export const LESSON_RESOURCES: Record<string, LessonResource[]> = {
  'organize-your-life/tame-your-inbox': [EMAIL_THREAD],
  'organize-your-life/documents-in-order': [INSURANCE_PDF],
  'organize-your-life/household-admin': [INSURANCE_PDF],
  'email-and-work/read-long-documents': [INSURANCE_PDF],
  'email-and-work/spreadsheets-without-formulas': [TRANSACTIONS_CSV],
  'money-and-shopping/simple-budget': [TRANSACTIONS_CSV],
  'money-and-shopping/find-subscriptions': [TRANSACTIONS_CSV],
  'money-and-shopping/understand-financial-paperwork': [INSURANCE_PDF],
  'stay-safe/family-safe-word': [SAFETY_CARD],
  'stay-safe/screen-calls-and-texts': [SAFETY_CARD],
};
