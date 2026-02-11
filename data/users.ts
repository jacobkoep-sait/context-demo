export type User = {
  id: string;
  name: string;
  role: string;
};

export const USERS: User[] = [
  { id: "u1", name: "John", role: "Student" },
  { id: "u2", name: "Jordan", role: "Student" },
  { id: "u3", name: "Jacob", role: "Instructor" },
];
