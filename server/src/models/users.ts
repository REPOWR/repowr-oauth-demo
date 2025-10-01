import * as Organizations from './organizations';

export type Role = "admin" | "user";

export type User = {
  id: string;
  email: string;
  passwordHash: string;
  role: Role;
  orgId: string;
}

// This is a hash for the password "Demo1234" that we will just use
// for every users for this demonstration.
const passwordHash = '$2b$10$kWs7OBL6VT1D2TFKclXF9ukaemE0KsGsH2k01oOziKzVaD6lkrIfe';

const Alice: User = {
  id: "1",
  email: "tech+alice@repowr.com",
  passwordHash,
  role: "admin",
  orgId: Organizations.BazFreight.id,
};

const Bob: User = {
  id: "2",
  email: "tech+bob@repowr.com",
  passwordHash,
  role: "admin",
  orgId: Organizations.BazFreight.id,
};

const Charlie: User = {
  id: "3",
  email: "tech+charlie@repowr.com",
  passwordHash,
  role: "user",
  orgId: Organizations.BazFreight.id,
};

const Ed: User = {
  id: "4",
  email: "tech+ed@repowr.com",
  passwordHash,
  role: "admin",
  orgId: Organizations.BuqLogistics.id,
};

const Frida: User = {
  id: "5",
  email: "tech+frida@repowr.com",
  passwordHash,
  role: "admin",
  orgId: Organizations.BuqLogistics.id,
};

const users: User[] = [Alice, Bob, Charlie, Ed, Frida];

export function get(email: string): User | undefined {
  return users.find((user) => user.email === email);
}
