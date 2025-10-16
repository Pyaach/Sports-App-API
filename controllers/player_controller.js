import { Team, Player } from '../model/index.js';

// Create player
export const createPlayer = async (req, res) => {
  try {
    const { name, position, jerseyNumber, teamId } = req.body;

    if (teamId) {
      const team = await Team.findByPk(teamId);
      if (!team) return res.status(400).json({ message: 'Invalid teamId' });
    }

    const player = await Player.create({ name, position, jerseyNumber, teamId });
    return res.status(201).json(player);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Get all players
export const getAllPlayers = async (req, res) => {
  try {
    const players = await Player.findAll({ include: [{ model: Team, as: 'team' }] });
    return res.json(players);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Get player by ID
export const getPlayerById = async (req, res) => {
  try {
    const { id } = req.params;
    const player = await Player.findByPk(id, { include: [{ model: Team, as: 'team' }] });
    if (!player) return res.status(404).json({ message: 'Player not found' });
    return res.json(player);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Update player
export const updatePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, position, jerseyNumber, teamId } = req.body;
    const player = await Player.findByPk(id);
    if (!player) return res.status(404).json({ message: 'Player not found' });

    if (teamId) {
      const team = await Team.findByPk(teamId);
      if (!team) return res.status(400).json({ message: 'Invalid teamId' });
    }

    await player.update({ name, position, jerseyNumber, teamId });
    return res.json(player);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Delete player
export const deletePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const player = await Player.findByPk(id);
    if (!player) return res.status(404).json({ message: 'Player not found' });
    await player.destroy();
    return res.json({ message: 'Player removed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
