import { CheckCircle2, AlertCircle } from "lucide-react";

interface StatusBadgeProps {
  success: boolean;
  successMsg?: string;
  failMsg?: string;
}

/**
 * Fixed bottom-center toast for operation feedback.
 * Shown after create / update operations.
 */
const StatusBadge = ({
  success,
  successMsg = "Success",
  failMsg = "Failed",
}: StatusBadgeProps) => (
  <div
    className={`fixed bottom-4 left-1/2 -translate-x-1/2 w-auto p-3 rounded-lg flex items-center justify-center gap-2 text-sm font-medium shadow-md z-50 ${
      success
        ? "bg-green-50 text-green-700 border border-green-100"
        : "bg-red-50 text-red-700 border border-red-100"
    }`}
  >
    {success ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
    <span>{success ? successMsg : failMsg}</span>
  </div>
);

export default StatusBadge;
