import { Environment } from "./config/env";

export interface IENVIRONMENT {
  APP: {
    NAME: string;
    PORT: number;
    ENV: Environment;
  };
  DB: {
    URL: string;
  };
}

export interface ExtendedError extends Error {
  statusCode?: number;
  errors?: unknown;
}
