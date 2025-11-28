import React, { useReducer } from 'react';
import './AttendanceApp.css';

// Initial state with sample students
const initialState = {
  students: [
    { id: 1, name: 'John Doe', status: 'unknown' },
    { id: 2, name: 'Jane Smith', status: 'unknown' },
    { id: 3, name: 'Bob Johnson', status: 'unknown' },
    { id: 4, name: 'Alice Williams', status: 'unknown' },
    { id: 5, name: 'Charlie Brown', status: 'unknown' },
  ],
};

// Reducer function to handle state changes
const attendanceReducer = (state, action) => {
  switch (action.type) {
    case 'MARK_PRESENT':
      return {
        ...state,
        students: state.students.map(student =>
          student.id === action.payload
            ? { ...student, status: 'present' }
            : student
        ),
      };
    case 'MARK_ABSENT':
      return {
        ...state,
        students: state.students.map(student =>
          student.id === action.payload
            ? { ...student, status: 'absent' }
            : student
        ),
      };
    case 'RESET_LIST':
      return {
        ...state,
        students: state.students.map(student => ({
          ...student,
          status: 'unknown',
        })),
      };
    default:
      return state;
  }
};

const AttendanceApp = () => {
  const [state, dispatch] = useReducer(attendanceReducer, initialState);
  
  const handleMarkPresent = (studentId) => {
    dispatch({ type: 'MARK_PRESENT', payload: studentId });
  };
  
  const handleMarkAbsent = (studentId) => {
    dispatch({ type: 'MARK_ABSENT', payload: studentId });
  };
  
  const handleResetList = () => {
    dispatch({ type: 'RESET_LIST' });
  };
  
  // Calculate attendance statistics
  const presentCount = state.students.filter(student => student.status === 'present').length;
  const absentCount = state.students.filter(student => student.status === 'absent').length;
  const unknownCount = state.students.filter(student => student.status === 'unknown').length;
  
  return (
    <div className="attendance-app">
      <h1>Student Attendance</h1>
      
      <div className="attendance-summary">
        <div className="summary-item present">
          <span className="count">{presentCount}</span>
          <span>Present</span>
        </div>
        <div className="summary-item absent">
          <span className="count">{absentCount}</span>
          <span>Absent</span>
        </div>
        <div className="summary-item unknown">
          <span className="count">{unknownCount}</span>
          <span>Not Marked</span>
        </div>
      </div>
      
      <div className="student-list">
        <h2>Students</h2>
        <ul>
          {state.students.map(student => (
            <li key={student.id} className={`student-item ${student.status}`}>
              <span className="student-name">{student.name}</span>
              <div className="button-group">
                <button 
                  className="present-button"
                  onClick={() => handleMarkPresent(student.id)}
                  disabled={student.status === 'present'}
                >
                  ✓ Present
                </button>
                <button 
                  className="absent-button"
                  onClick={() => handleMarkAbsent(student.id)}
                  disabled={student.status === 'absent'}
                >
                  ✗ Absent
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      
      <button className="reset-button" onClick={handleResetList}>
        Reset List
      </button>
    </div>
  );
};

export default AttendanceApp;