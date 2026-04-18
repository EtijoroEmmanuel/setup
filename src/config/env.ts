export enum Environment {
  DEVELOPMENT = "development",
  PRODUCTION = "production",
}

import * as dotenv from "dotenv";
import { IENVIRONMENT } from "../interface";

dotenv.config();

const requiredEnvs = [
  "APP_NAME",
  "PORT",
  "NODE_ENV",
  "MONGO_URL",
];

for (const key of requiredEnvs) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const env: IENVIRONMENT = {
  APP: {
    NAME: process.env.APP_NAME!,
    PORT: parseInt(process.env.PORT!, 10),
    ENV: (process.env.NODE_ENV as Environment) || Environment.DEVELOPMENT,
   
  },

  DB: {
    URL: process.env.MONGO_URL!,
  },
};