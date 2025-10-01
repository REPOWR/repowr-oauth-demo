import express, { Request, Response, NextFunction } from 'express';
import http from 'http';
import logger from 'morgan';
import cors from 'cors';
import ngrok from '@ngrok/ngrok';
import asyncHandler from 'express-async-handler'
import { Auth, Users } from './models';
import * as Controllers from './controllers';
import getConfig from './config';

declare global {
  namespace Express {
    interface Request {
      user?: Users.User;
    }
  }
}

const app = express();

app.use(logger('dev'));
app.use(express.json());

// Enable CORS for all origins
app.use(cors());

// Unauthenticated routes
app.get('/hello-world', asyncHandler(Controllers.helloWorld));
app.post('/login', asyncHandler(Controllers.login));

// Token validation middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing or invalid Authorization header" });
    return;
  }

  const token = authHeader.split(" ")[1];
  try {
    const payload = Auth.verify(token);
    req.user = payload;
  } catch (err) {
    res.status(401).json({ error: "Invalid or expired token" });
    return;
  }

  // At this point, token exists and is in correct format
  // You can add additional token validation here if needed
  return next();
});

app.get('/me', asyncHandler(Controllers.me));
app.get('/my-org', asyncHandler(Controllers.myOrg));
app.get('/my-trailers', asyncHandler(Controllers.myTrailers));
app.post('/enable-repowr', asyncHandler(Controllers.enableRepowr));

// Catch 404 and forward to error handler
app.use(function (req: Request, res: Response, next: NextFunction) {
  // Check if response has already been sent (e.g., 304 Not Modified)
  if (res.headersSent) {
    return next();
  }
  
  const err = new Error('Route Not Found');
  (err as any).status = 404;
  return next(err);
});

// Error handlers
app.use(function (err: Error, req: Request, res: Response, next: NextFunction) {
  // Check if response has already been sent
  if (res.headersSent) {
    return next();
  }
  
  const status = (err as any).status || 500;
  console.error(err);
  res.status(status);
  res.send(err.message);
  return next();
});

async function main() {
  const config = getConfig();

  http.createServer(app)
  .listen(config.PORT, () => {
    console.log(`Listening on port: ${config.PORT}`);
  });

  console.log(`Ngrok auth token: ${config.NGROK_DOMAIN}`);

  const listener = await ngrok.connect({
    addr: config.PORT,
    authtoken: config.NGROK_AUTH_TOKEN,
    domain: config.NGROK_DOMAIN,
    onStatusChange: (status) => {
      console.log(`Ngrok status: ${status}`);
    }
  });

  console.log(`Ngrok URL: ${listener.url()}`);
}

main();
