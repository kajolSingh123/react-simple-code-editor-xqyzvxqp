import React, { useState, useEffect } from 'react';

const API_URL = 'https://jsonplaceholder.typicode.com/todos/';

export default function App() {
  const [user, setUser] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch(API_URL);
    const result = await res.json();
    setUser(result.slice(0, 20)); // Taking 20 to see the difference better
  };

  // 1. Separate the data into two distinct lists
  const inProgressList = user.filter((item) => !item.completed);
  const completedList = user.filter((item) => item.completed);

  // 2. Find which list is longer to know how many rows to create
  const rowCount = Math.max(inProgressList.length, completedList.length);

  return (
    <div>
      <h2>User Table (Compact)</h2>
      <table
        style={{
          border: '1px solid black',
          width: '100%',
          textAlign: 'left',
          borderCollapse: 'collapse',
        }}
      >
        <thead>
          <tr style={{ backgroundColor: '#eee' }}>
            <th style={{ border: '1px solid black', padding: '8px' }}>
              InProgress
            </th>
            <th style={{ border: '1px solid black', padding: '8px' }}>
              Completed
            </th>
          </tr>
        </thead>
        <tbody>
          {/* 3. Create an array based on the longest list length and map it */}
          {[...Array(rowCount)].map((_, index) => {
            const progressItem = inProgressList[index];
            const completedItem = completedList[index];

            // Create a unique key by combining the IDs of both items in this row
            // We use a fallback like 'empty' if the item doesn't exist at this index
            const rowKey = `${progressItem?.id || 'empty'}-${
              completedItem?.id || 'none'
            }`;

            return (
              <tr key={rowKey}>
                {/* Column 1: Get the title from the progress list at this index */}
                <td style={{ border: '1px solid black', padding: '8px' }}>
                  {inProgressList[index]?.title || ''}
                </td>

                {/* Column 2: Get the title from the completed list at this index */}
                <td style={{ border: '1px solid black', padding: '8px' }}>
                  {completedList[index]?.title || ''}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
