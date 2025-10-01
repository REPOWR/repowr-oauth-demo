import jwt from "jsonwebtoken";
import getConfig from "../config";
import * as Users from "./users";

const { JWT_SECRET } = getConfig();

function sign(email: string) {
  return jwt.sign({ email }, JWT_SECRET);
}

function verify(token: string): Users.User {
  const payload = jwt.verify(token, JWT_SECRET);

  if (typeof payload === "string") {
    throw new Error("Invalid token");
  }

  if (!payload.email) {
    throw new Error("Invalid token");
  }

  if (typeof payload.email !== "string") {
    throw new Error("Invalid token");
  }

  const user = Users.get(payload.email);
  if (!user) {
    throw new Error("Invalid token");
  }

  return user;
}

export { sign, verify };
