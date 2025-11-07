import express from 'express';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cors(
    {
        origin: [
            'http://localhost:5173',
            'http://localhost:5174',
            'http://localhost:3000',
            // add production origins as needed
        ],
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    }
));

// API route

app.get('/api/message', (req, res)=>{
    res.json({message: 'Hello from the server! Enjoy your full-stack app development!'});
});

const PORT = 5000;

app.listen(PORT, "0.0.0.0", ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});