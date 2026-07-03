import { Sequelize } from "sequelize";

const sequelize = new Sequelize("teori15_db", "root", "", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

export default sequelize;
