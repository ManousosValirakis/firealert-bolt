import { ShieldAlert, X } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
}

const INSTRUCTIONS: { title: string; items: string[] }[] = [
  {
    title: 'Γενικές οδηγίες ασφαλείας',
    items: [
      'Παραμείνετε ήρεμοι και ακολουθήστε τις επίσημες οδηγίες των αρμόδιων αρχών.',
      'Ενημερωθείτε αποκλειστικά μέσω των επίσημων καναλιών ενημέρωσης.',
      'Σε περίπτωση εντολής εκκένωσης, εφαρμόστε την αμέσως.',
    ],
  },
  {
    title: 'Επίσημη ενημέρωση — 112',
    items: [
      'Ακολουθείτε πάντα τις επίσημες οδηγίες των αρμόδιων αρχών και του ελληνικού συστήματος ειδοποίησης 112.',
      'Το παρόν πρωτότυπο δεν επικοινωνεί με τις υπηρεσίες έκτακτης ανάγκης και δεν αντικαθιστά το 112.',
      'Για πραγματικά περιστατικά, καλέστε αμέσως το 112.',
    ],
  },
];

export default function SafetyPanel({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Οδηγίες προστασίας"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <ShieldAlert className="h-5 w-5" />
            </span>
            <h2 className="text-lg font-bold text-slate-900">
              Οδηγίες προστασίας
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Κλείσιμο"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="space-y-6 px-6 py-5">
          {INSTRUCTIONS.map((section) => (
            <section key={section.title}>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <p className="rounded-xl bg-amber-50 p-4 text-xs font-medium leading-relaxed text-amber-900 ring-1 ring-amber-200">
            Το FireAlert είναι ακαδημαϊκό πρωτότυπο για τη μελέτη τεχνολογικής
            σκοπιμότητας. Δεν επικοινωνεί με τις υπηρεσίες έκτακτης ανάγκης, με
            πραγματικούς αισθητήρες ή με το ελληνικό σύστημα ειδοποίησης 112.
            Όλα τα δεδομένα και οι ειδοποιήσεις είναι προσομοιωμένα.
          </p>
        </div>
      </div>
    </div>
  );
}
