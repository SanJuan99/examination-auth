import express from 'express';

const app = express();
const PORT = 8080;

app.use(express.json());

// Här behöver ni importera era 2 routes
// app.use(...);


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});