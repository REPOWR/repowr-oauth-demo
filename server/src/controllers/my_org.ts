import { Request, Response, NextFunction } from 'express';
import { Organizations } from '../models';

const myOrg = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const org = Organizations.get(req.user.orgId);
  if (!org) {
    res.status(404).json({ error: "Organization not found" });
    return;
  }

  const copy:
    Omit<Organizations.Organization, "repowrCredentials">
    & { repowrCredentials: undefined } = {
    ...org,
    repowrCredentials: undefined
  };

  res.status(200).json(copy);
};

export { myOrg };
