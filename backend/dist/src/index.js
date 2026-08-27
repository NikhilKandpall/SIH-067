import express from 'express';
import cors from 'cors';
import { healthRouter } from './api/health.js';
import { apiRouter } from './api/routes.js';
export const app = express();
const PORT = process.env.PORT || 3001;
app.use(cors());
app.use(express.json());
// Mount API routes
app.use('/api', healthRouter);
app.use('/api', apiRouter);
// Root informative endpoint
app.get('/', (_req, res) => {
    res.json({
        message: 'OceanXplorer / INCOIS Ocean Digital Twin API Engine',
        status: 'ONLINE',
        documentation: '/api/health',
        endpoints: [
            '/api/datasets',
            '/api/variables',
            '/api/times',
            '/api/depths',
            '/api/grid',
            '/api/slice',
            '/api/observations',
            '/api/profiles/:id',
            '/api/tracks/:id',
            '/api/metadata',
            '/api/health'
        ]
    });
});
export function startServer(port = PORT) {
    return app.listen(port, () => {
        console.log(`[OceanXplorer API] Backend server listening on port ${port}`);
    });
}
if (process.env.NODE_ENV !== 'test' && !process.env.NODE_TEST_CONTEXT) {
    startServer();
}
export default app;
