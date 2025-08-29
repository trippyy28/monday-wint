import "./InspectionZone.css";

function InspectionZone({ title, value, onChange }) {
  const { status = "", action = "", notes = "" } = value || {};

  return (
    <div className="zone">
      <h4>{title}-{""}</h4>

      <label>סטטוס:</label>
      <select
        value={status}
        onChange={(e) => onChange({ ...value, status: e.target.value })}
      >
        <option value="" disabled>בחר סטטוס</option>
        <option value="תקין">תקין</option>
        <option value="לא תקין">לא תקין</option>
      </select>

      <label>פעולה:</label>
      <select
        value={action}
        onChange={(e) => onChange({ ...value, action: e.target.value })}
      >
        <option value="" disabled>בחר פעולה</option>
        <option value="בוצעה פעולה">בוצעה פעולה</option>
        <option value="לא בוצעה פעולה">לא בוצעה פעולה</option>
      </select>

      <label>הערות:</label>
      <input
        type="text"
        value={notes}
        onChange={(e) => onChange({ ...value, notes: e.target.value })}
        placeholder="הוסף הערות (אופציונלי)"
      />
    </div>
  );
}

export default InspectionZone;
