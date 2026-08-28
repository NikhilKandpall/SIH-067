import { Router, Request, Response } from 'express';
import { defaultDataService } from '../services/dataService.js';
import { defaultComparisonService } from '../services/comparisonService.js';

export const apiRouter = Router();

// Helper for async route error handling
function asyncHandler(fn: (req: Request, res: Response) => Promise<unknown>) {
  return (req: Request, res: Response) => {
    fn(req, res).catch((err) => {
      const status = err.status || 500;
      const message = err.message || 'Internal Server Error';
      res.status(status).json({ error: message, status });
    });
  };
}

// 1. GET /datasets
apiRouter.get('/datasets', asyncHandler(async (_req, res) => {
  const datasets = await defaultDataService.listDatasets();
  res.json({ data: datasets, count: datasets.length });
}));

// 2. GET /datasets/:id
apiRouter.get('/datasets/:id', asyncHandler(async (req, res) => {
  const dataset = await defaultDataService.getDataset(req.params.id);
  res.json({ data: dataset });
}));

// 3. GET /variables
apiRouter.get('/variables', asyncHandler(async (_req, res) => {
  const variables = await defaultDataService.listVariables();
  res.json({ data: variables, count: variables.length });
}));

// 4. GET /variables/:id
apiRouter.get('/variables/:id', asyncHandler(async (req, res) => {
  const variable = await defaultDataService.getVariable(req.params.id);
  res.json({ data: variable });
}));

// 5. GET /times
apiRouter.get('/times', asyncHandler(async (_req, res) => {
  const times = await defaultDataService.listTimes();
  res.json({ data: times, count: times.length });
}));

// 6. GET /depths
apiRouter.get('/depths', asyncHandler(async (_req, res) => {
  const depths = await defaultDataService.listDepths();
  res.json({ data: depths, count: depths.length });
}));

// 7. GET /grid (Bathymetric floor elevations)
apiRouter.get('/grid', asyncHandler(async (req, res) => {
  const bounds = req.query.minLat !== undefined ? {
    minLat: Number(req.query.minLat),
    maxLat: Number(req.query.maxLat),
    minLon: Number(req.query.minLon),
    maxLon: Number(req.query.maxLon)
  } : undefined;

  const grid = await defaultDataService.getBathymetryGrid(bounds);
  res.json({ data: grid });
}));

// 8. GET /slice (2D Horizontal Ocean Field Slice)
apiRouter.get('/slice', asyncHandler(async (req, res) => {
  const slice = await defaultDataService.getSlice({
    datasetId: req.query.datasetId as string,
    variable: req.query.variable as string,
    depth: req.query.depth as string,
    time: req.query.time as string,
    minLat: req.query.minLat as string,
    maxLat: req.query.maxLat as string,
    minLon: req.query.minLon as string,
    maxLon: req.query.maxLon as string
  });
  res.json({ data: slice });
}));

// 9. GET /observations
apiRouter.get('/observations', asyncHandler(async (req, res) => {
  const platform = req.query.platform as string | undefined;
  const obs = await defaultDataService.listObservations(platform);
  res.json({ data: obs, count: obs.length });
}));

// 10. GET /observations/:id
apiRouter.get('/observations/:id', asyncHandler(async (req, res) => {
  const obs = await defaultDataService.getObservation(req.params.id);
  res.json({ data: obs });
}));

// 11. GET /profiles/:id
apiRouter.get('/profiles/:id', asyncHandler(async (req, res) => {
  const profile = await defaultDataService.getProfile(req.params.id);
  res.json({ data: profile });
}));

// 12. GET /tracks/:id
apiRouter.get('/tracks/:id', asyncHandler(async (req, res) => {
  const track = await defaultDataService.getTrack(req.params.id);
  res.json({ data: track });
}));

// 13. GET /comparison (Model vs Observation scientific comparison)
apiRouter.get('/comparison', asyncHandler(async (req, res) => {
  const profileId = (req.query.profileId as string) || (req.query.id as string);
  if (!profileId) {
    res.status(400).json({ error: "Query parameter 'profileId' is required", status: 400 });
    return;
  }
  const variable = (req.query.variable as any) || 'temperature';
  const datasetId = (req.query.datasetId as string) || 'incois-demo-hindcast-01';

  const comparison = await defaultComparisonService.compareProfileWithModel(profileId, variable, datasetId);
  res.json({ data: comparison });
}));

// 14. GET /metadata
apiRouter.get('/metadata', asyncHandler(async (_req, res) => {
  const metadata = await defaultDataService.getMetadata();
  res.json({ data: metadata });
}));
