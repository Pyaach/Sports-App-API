import sequelize from "../config/database.js";
import Team from "./team_model.js";
import Player from "./player_model.js";


// Associations
Team.hasMany(Player, { foreignKey: 'teamId', as: 'players' });
Player.belongsTo(Team, { foreignKey: 'teamId', as: 'team' });


export {sequelize, Team, Player};