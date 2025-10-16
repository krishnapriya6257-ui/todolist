import React, { useState } from "react";

const Array = () => {
  const [emp, setEmp] = useState([
    { eid: 101, ename: "Priya", esal: 20000 },
    { eid: 102, ename: "Sreeya", esal: 30000 },
    { eid: 103, ename: "Pinky", esal: 25000 },
    { eid: 104, ename: "Kavya", esal: 40000 },
    { eid: 105, ename: "Riya", esal: 35000 }
  ]);

  // State for adding employee
  const [newEmp, setNewEmp] = useState({ eid: "", ename: "", esal: "" });

  // State for delete employee
  const [deleteId, setDeleteId] = useState("");

  // Add employee function
  const addEmployee = () => {
    if (newEmp.eid && newEmp.ename && newEmp.esal) {
      setEmp([...emp, { ...newEmp, eid: parseInt(newEmp.eid), esal: parseInt(newEmp.esal) }]);
      setNewEmp({ eid: "", ename: "", esal: "" }); // reset input
    } else {
      alert("Please fill all fields before adding!");
    }
  };

  // Delete employee function
  const deleteEmployee = () => {
    const exists = emp.some((employee) => employee.eid === parseInt(deleteId));
    if (!exists) {
      alert("Employee ID not found!");
    } else {
      setEmp(emp.filter((employee) => employee.eid !== parseInt(deleteId)));
    }
    setDeleteId(""); // reset input
  };

  return (
    <div>
      <h2>Employee Table</h2>
      <table border={1} cellPadding={10} cellSpacing={10}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {emp.map((element) => (
            <tr key={element.eid}>
              <td>{element.eid}</td>
              <td>{element.ename}</td>
              <td>{element.esal}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add Employee Section */}
      <h3>Add Employee</h3>
      <input
        type="text"
        placeholder="ID"
        value={newEmp.eid}
        onChange={(e) => setNewEmp({ ...newEmp, eid: e.target.value })}
      />
      <input
        type="text"
        placeholder="Name"
        value={newEmp.ename}
        onChange={(e) => setNewEmp({ ...newEmp, ename: e.target.value })}
      />
      <input
        type="text"
        placeholder="Salary"
        value={newEmp.esal}
        onChange={(e) => setNewEmp({ ...newEmp, esal: e.target.value })}
      />
      <button onClick={addEmployee}>Add</button>

      {/* Delete Employee Section */}
      <h3>Delete Employee</h3>
      <input
        type="text"
        placeholder="Enter ID"
        value={deleteId}
        onChange={(e) => setDeleteId(e.target.value)}
      />
      <button onClick={deleteEmployee}>Delete</button>
    </div>
  );
};

export default Array;
