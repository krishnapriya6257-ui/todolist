export const initialStudents = [
  { id: 1, name: "Student 1", status: null },
  { id: 2, name: "Student 2", status: null },
  { id: 3, name: "Student 3", status: null }
];

export default function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((s) =>
        s.id === action.id ? { ...s, status: "Present" } : s
      );

    case "MARK_ABSENT":
      return state.map((s) =>
        s.id === action.id ? { ...s, status: "Absent" } : s
      );

    case "RESET":
      return state.map((s) => ({ ...s, status: null }));

    default:
      return state;
  }
}
