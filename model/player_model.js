import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Team from "./team_model.js";

const Player = sequelize.define('Player', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  position: {
    type: DataTypes.STRING
  },
  jerseyNumber: {
    type: DataTypes.INTEGER
  },
  teamId: {
    type: DataTypes.INTEGER,
    references: {
      model: Team,
      key: 'id'
    },
    onDelete: 'CASCADE'
  }
}, {
  tableName: 'Players',
  timestamps: false
});

export default Player;
