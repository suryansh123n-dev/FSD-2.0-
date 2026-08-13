import React, { useState } from "react";

const Calendar = () => {
  const [selectedDate, setSelectedDate] = useState("");

  return (
    <div style={{ margin: "20px" }}>
      <h2>Select Date</h2>
      <input
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
      />
      <p>Selected: {selectedDate}</p>
    </div>
  );
};

export default Calendar;