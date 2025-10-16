import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Team = sequelize.define('Team', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  city: {
    type: DataTypes.STRING
  },
  coach: {
    type: DataTypes.STRING
  }
}, {
  tableName: 'Teams',
  timestamps: false
});

export default Team;
