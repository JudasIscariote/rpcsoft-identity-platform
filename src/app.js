import express from 'express';
import { errorHandlerMiddleware } from './middlewares/error-handler.middleware.js';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
    return res.status(200).json({
        status: 'ok',
    });
});

app.use(errorHandlerMiddleware);

export default app;