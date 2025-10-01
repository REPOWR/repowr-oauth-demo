import { Request, Response, NextFunction } from 'express';
import { Users } from '../models';

const me = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const copy: Omit<Users.User, "passwordHash"> & { passwordHash: undefined } = { ...req.user, passwordHash: undefined };
  res.status(200).json(copy);
};

export { me };
