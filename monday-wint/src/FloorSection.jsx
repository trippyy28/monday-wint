import { useMemo, useState, useEffect } from 'react';
import InspectionZone from './InspectionZone';
import { Link } from 'react-router-dom';
import "./FloorSection.css"

function FloorSection({ floorNumber }) {
  const zoneNames = useMemo(
    () => ["קפיטריה", "מטבחון", "מקלחת A", "מקלחת B", "שירותים"],
    []
  );

  const [zones, setZones] = useState(() => {
    const initial = {};
    zoneNames.forEach((z) => {
      initial[z] = { status: '', action: '', notes: '' };
    });
    return initial;
  });

  const [inspector, setInspector] = useState('');
  const [generalNotes, setGeneralNotes] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    // Initialize date/time once when component mounts
    const now = new Date();
    setDate(now.toLocaleDateString('he-IL'));
    setTime(now.toLocaleTimeString('he-IL'));
  }, []);

  const updateZone = (zone, value) => {
    setZones((prev) => ({ ...prev, [zone]: value }));
  };

  const allZonesFilled = zoneNames.every((z) => zones[z]?.status && zones[z]?.action);
  const headerFilled = inspector.trim().length > 0 && date && time && floorNumber;
  const canSubmit = allZonesFilled && headerFilled;

  const handleSubmitAll = async () => {
    const report = {
      date,
      time,
      floor: floorNumber,
      inspector,
      generalNotes,
      zones: zoneNames.map((name) => ({
        name,
        status: zones[name].status,
        action: zones[name].action,
        notes: zones[name].notes,
      })),
    };

    try {
      const res = await fetch('http://localhost:3001/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(report),
      });
      if (!res.ok) throw new Error('שמירה נכשלה');
      await res.json();
      alert('הדוח נשמר בהצלחה!');
    } catch (e) {
      console.error(e);
      alert('אירעה שגיאה בשמירת הדוח');
    }
  };

  return (
    <div className="floor-section">
      <h2>קומה {floorNumber}</h2>

      {/* Header fields for the report */}
      <div className="report-header" dir="rtl" >
        <div>
          <label>תאריך:</label>
          <input type="text" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <label>שעה:</label>
          <input type="text" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>
        <div>
          <label>קומה:</label>
          <input type="text" value={floorNumber} disabled />
        </div>
        <div>
          <label>שם הבודק:</label>
          <input type="text" value={inspector} onChange={(e) => setInspector(e.target.value)} placeholder="הכנס שם מלא" />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label>הערה כללית:</label>
          <input type="text" value={generalNotes} onChange={(e) => setGeneralNotes(e.target.value)} placeholder="הערות כלליות לדוח" />
        </div>
      </div>

      {zoneNames.map((name) => (
        <InspectionZone
          key={name}
          title={name}
          value={zones[name]}
          onChange={(val) => updateZone(name, val)}
        />
      ))}

      <button className="btn" onClick={handleSubmitAll} disabled={!canSubmit}>
        שמור דוח קומה
      </button>
      {!canSubmit && (
        <div style={{ color: 'crimson', marginTop: 8 }}>
          מלא/י שם בודק + סטטוס ופעולה לכל האזורים
        </div>
      )}
      <Link to="/reports">חזור לכל הדוחות</Link>
    </div>
  );
}

export default FloorSection;
