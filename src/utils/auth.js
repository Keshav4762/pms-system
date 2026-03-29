const users = [
  { username: "admin", password: "123", role: "admin" },
  { username: "emp1", password: "123", role: "employee" },
  { username: "manager", password: "123", role: "approver" },
  { username: "vendor1", password: "123", role: "vendor" },
  { username: "vendor2", password: "123", role: "vendor" },
];

export const login = (username, password) => {
  return users.find(
    (u) => u.username === username && u.password === password
  );
};