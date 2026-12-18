import type { CaretakerStatus, UserProfile } from "../types/apnagate";
import "./style.css";

interface CaretakerDashboardProps {
  currentUser: UserProfile;
  status: CaretakerStatus;
  onToggleDuty: () => void;
  onToggleChecklist: (field: "mealsDone" | "medsDone") => void;
  onMarkAbsent: () => void;
}

export function CaretakerDashboard({
  currentUser,
  status,
  onToggleDuty,
  onToggleChecklist,
  onMarkAbsent,
}: CaretakerDashboardProps) {
  return (
    <section className="card">
      <h2>Caretaker Shift — {currentUser.fullName}</h2>
      <p>
        Linked Flat: {currentUser.flatNo} · Approved Viewers:{" "}
        {status.approvedViewerIds.length}
      </p>

      <div className="action-row">
        <button type="button" onClick={onToggleDuty}>
          {status.isOnDuty ? "Clock Out (Stop GPS)" : "Clock In (Share GPS)"}
        </button>
        <button type="button" onClick={onMarkAbsent}>
          Cannot Come Today
        </button>
      </div>

      <label>
        <input
          type="checkbox"
          checked={status.mealsDone}
          onChange={() => onToggleChecklist("mealsDone")}
        />
        Meals Completed
      </label>

      <label>
        <input
          type="checkbox"
          checked={status.medsDone}
          onChange={() => onToggleChecklist("medsDone")}
        />
        Medicines Given
      </label>

      {status.isOnDuty && status.location && (
        <p className="muted">
          Sharing GPS only with approved viewers: {status.location.lat},{" "}
          {status.location.lng}
        </p>
      )}
    </section>
  );
}
