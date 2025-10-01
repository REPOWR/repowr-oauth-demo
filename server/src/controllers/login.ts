import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Auth, Users } from '../models';

const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
      res.status(400).json({ error: "email and password required" });
      return;
    }

    const user = Users.get(email);
    if (!user) {
      res.status(401).json({ error: "invalid credentials" });
      return;
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      res.status(401).json({ error: "invalid credentials" });
      return;
    }

    const token = Auth.sign(user.email);
    res.status(200).json({ token });
  } catch (e) {
    next(e);
  }
};

export { login };
