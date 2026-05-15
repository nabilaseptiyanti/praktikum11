import { useState } from "react";
import ActivityItem from "./ActivityItem";

function App() {
  const [activities, setActivities] = useState([
    "Belajar React",
    "Mengerjakan Tugas",
    "Membaca Modul"
  ]);

  const [newActivity, setNewActivity] = useState("");

  function addActivity() {
    if (newActivity !== "") {
      setActivities([...activities, newActivity]);
      setNewActivity("");
    }
  }

  function deleteActivity(index) {
    const updatedActivities = activities.filter(
      (_, i) => i !== index
    );

    setActivities(updatedActivities);
  }

  return (
    <div>
      <h1>Daftar Aktivitas Mahasiswa</h1>

      <input
        type="text"
        placeholder="Masukkan aktivitas"
        value={newActivity}
        onChange={(e) => setNewActivity(e.target.value)}
      />

      <button onClick={addActivity}>
        Tambah
      </button>

      {activities.length === 0 ? (
        <p>Belum ada aktivitas</p>
      ) : (
        <ul>
          {activities.map((activity, index) => (
            <ActivityItem
              key={index}
              index={index}
              activity={activity}
              deleteActivity={deleteActivity}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;

