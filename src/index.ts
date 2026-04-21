import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Greetings, Programs! End of Line.');
});

app.get('/grid', (req, res) => {
  res.send('Welcome to the Grid. Watch out for MCP.');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}. The game has begun.`);
});