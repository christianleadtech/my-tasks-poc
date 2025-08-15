import express from 'express';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('MyTasks API is running!');
});

app.listen(PORT, () => {
  console.log(`API server listening on port ${PORT}`);
});
