import { useEffect, useState } from 'react';
import "./AllReports.css";
function AllReports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/reports')
      .then(res => res.json())
      .then(setReports)
      .catch(err => console.error('שגיאה בטעינת דוחות:', err));
  }, []);

  const isNewFormat = (r) => Array.isArray(r?.zones);

  return (
    <div className="allReports">
      <h2>כל הדוחות שנשלחו</h2>

      {reports.length === 0 ? (
        <p>אין דוחות עדיין.</p>
      ) : (
        <div className="reportsList" dir="rtl" style={{ width: '100%', maxWidth: 900 }}>
          {reports.map((r, idx) => (
            isNewFormat(r) ? (
              <div key={idx} className="reportCard">
                <div className="reportHeader">
                  <div><b>תאריך:</b> {r.date}</div>
                  <div><b>שעה:</b> {r.time}</div>
                  <div><b>קומה:</b> {r.floor}</div>
                  <div><b>שם הבודק:</b> {r.inspector}</div>
                </div>
                {r.generalNotes && (
                  <div className="generalNotes"><b>הערה כללית:</b> {r.generalNotes}</div>
                )}
                <table className="zonesTable" cellPadding="6">
                  <thead>
                    <tr>
                      <th>אזור</th>
                      <th>סטטוס</th>
                      <th>פעולה</th>
                      <th>הערות</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.zones.map((z, i) => (
                      <tr key={i}>
                        <td>{z.name}</td>
                        <td>{z.status}</td>
                        <td>{z.action}</td>
                        <td>{z.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              // Fallback for legacy flat entries
              <table key={idx} border="1" cellPadding="8" dir="rtl" style={{ marginBottom: 16 }}>
                <thead>
                  <tr>
                    <th>תאריך</th>
                    <th>שעה</th>
                    <th>קומה</th>
                    <th>אזור</th>
                    <th>סטטוס</th>
                    <th>פעולה</th>
                    <th>הערות</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{r.date}</td>
                    <td>{r.time}</td>
                    <td>{r.floor}</td>
                    <td>{r.zone}</td>
                    <td>{r.status}</td>
                    <td>{r.action}</td>
                    <td>{r.notes}</td>
                  </tr>
                </tbody>
              </table>
            )
          ))}
        </div>
      )}
    </div>
  );
}

export default AllReports;
