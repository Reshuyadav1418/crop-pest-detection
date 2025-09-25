// import { useEffect, useState } from "react";

// function Dashboard() {
//   const [records, setRecords] = useState([]);

//   useEffect(() => {
//     // Fetch past detections from backend
//     fetch("http://localhost:5000/api/records")
//       .then((res) => res.json())
//       .then((data) => setRecords(data))
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <div>
//       <h2>📊 Dashboard</h2>
//       <p>Here farmers will see their past uploaded records & pest alerts.</p>

//       {records.length === 0 ? (
//         <p>No records yet!</p>
//       ) : (
//         <table border="1" cellPadding="10">
//           <thead>
//             <tr>
//               <th>Pest</th>
//               <th>Confidence</th>
//               <th>Severity</th>
//               <th>Date</th>
//             </tr>
//           </thead>
//           <tbody>
//             {records.map((rec) => (
//               <tr key={rec._id}>
//                 <td>{rec.pest}</td>
//                 <td>{rec.confidence}</td>
//                 <td>{rec.severity}</td>
//                 <td>{new Date(rec.createdAt).toLocaleString()}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

// export default Dashboard;




import { useEffect, useState } from "react";

function Dashboard() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/records")
      .then((res) => res.json())
      .then((data) => setRecords(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>📊 Dashboard</h2>
      <p>Here farmers will see their past uploaded records & pest alerts.</p>

      {records.length === 0 ? (
        <p>No records yet!</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Pest</th>
              <th>Confidence</th>
              <th>Severity</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec) => (
              <tr
                key={rec._id}
                style={{
                  backgroundColor:
                    rec.severity === "High"
                      ? "#ffcccc"
                      : rec.severity === "Medium"
                      ? "#fff0b3"
                      : "#ccffcc",
                }}
              >
                <td>{rec.pest}</td>
                <td>{rec.confidence}</td>
                <td>{rec.severity}</td>
                <td>{new Date(rec.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Dashboard;

