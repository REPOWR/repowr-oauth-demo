import { Request, Response, NextFunction } from 'express';

const helloWorld = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  res.status(200).json({ message: "Hello World!" });
};

export { helloWorld };
