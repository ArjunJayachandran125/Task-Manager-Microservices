import express from 'express';
import taskRoute from './routes/taskRoute.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();

app.use(express.json());

app.use('/api/tasks', taskRoute);

app.use(notFound);
app.use(errorHandler);

export default app;