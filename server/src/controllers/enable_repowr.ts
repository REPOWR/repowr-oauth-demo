import { Request, Response } from 'express';
import { Organizations,Repowr } from '../models';

const enableRepowr = async (req: Request, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const org = Organizations.get(req.user.orgId);
  if (!org) {
    res.status(404).json({ error: "Organization not found" });
    return;
  }

  const code = req.body?.code;

  if (!code || typeof code !== 'string') {
    res.status(400).json({ error: "Code is required" });
    return;
  }

  const creds = await Repowr.getToken(code);
  org.repowrCredentials = creds;
  org.isRepowrEnabled = true;

  res.status(200).json({ message: "Repowr enabled" });
};

export { enableRepowr };
