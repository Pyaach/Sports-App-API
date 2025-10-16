import express from 'express';
import dotenv from 'dotenv';
import { sequelize } from './model/index.js';
import teamRoutes from './routes/team_router.js';
import playerRoutes from './routes/player_router.js';

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use('/api/teams', teamRoutes);
app.use('/api/players', playerRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('Sports Teams API');
});

const PORT = process.env.PORT || 3000;

// Start server with DB
async function start() {
  try {
    await sequelize.authenticate();
    console.log('Database connected');
    await sequelize.sync({ alter: true });
    console.log('Database synced');

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
