import { Router, Request, Response } from 'express';

export const healthRouter = Router();

healthRouter.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'HEALTHY',
    service: 'oceanxplorer-backend',
    version: '0.1.0',
    mode: 'DEMONSTRATION_ENGINE',
    timestamp: new Date().toISOString(),
    uptimeSeconds: process.uptime(),
    capabilities: {
      deterministicDemoData: true,
      bathymetryGrid: true,
      argoObservations: true,
      incoisLiveProxy: false // Explicitly honest about live service state
    }
  });
});
