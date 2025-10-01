import { Request, Response, NextFunction } from 'express';
import { Organizations, Trailers } from '../models';

const myTrailers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const org = Organizations.get(req.user.orgId);
  if (!org) {
    res.status(404).json({ error: "Organization not found" });
    return;
  }

  const trailers = Trailers.findAll(req.user.orgId);
  res.status(200).json(trailers);
};

export { myTrailers };
