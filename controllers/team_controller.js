import { Team, Player } from '../model/index.js';

// Create new team
export const createTeam = async (req, res) => {
  try {
    const { name, city, coach } = req.body;
    const team = await Team.create({ name, city, coach });
    return res.status(201).json(team);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Get all teams
export const getAllTeams = async (req, res) => {
  try {
    const teams = await Team.findAll({ include: [{ model: Player, as: 'players' }] });
    return res.json(teams);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Get team by ID
export const getTeamById = async (req, res) => {
  try {
    const { id } = req.params;
    const team = await Team.findByPk(id, { include: [{ model: Player, as: 'players' }] });
    if (!team) return res.status(404).json({ message: 'Team not found' });
    return res.json(team);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Update team
export const updateTeam = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, city, coach } = req.body;
    const team = await Team.findByPk(id);
    if (!team) return res.status(404).json({ message: 'Team not found' });
    await team.update({ name, city, coach });
    return res.json(team);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Delete team
export const deleteTeam = async (req, res) => {
  try {
    const { id } = req.params;
    const team = await Team.findByPk(id);
    if (!team) return res.status(404).json({ message: 'Team not found' });
    await team.destroy();
    return res.json({ message: 'Team deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
