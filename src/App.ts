import "reflect-metadata";
import path from "path";
import * as dotenv from "dotenv";
dotenv.config({ path: path.join(__dirname, "../.env") });

import express, { Express } from "express";
import cluster, { Worker } from "cluster";
import { cpus } from "os";
import InitExpress from "./Express";
import setTZ from "set-tz";
import Logger from "./Utils/Logger";
import { AppDataSource } from "./Database/Connection";

setTZ("Asia/Katmandu");

const StartServer = async (): Promise<void> => {
  try {
    //DB Connection
    const source = await AppDataSource.initialize();
    await source.runMigrations();
    //Initiate Express App
    if (process.env.CLUSTER === "YES") {
      //Checking for Primary Node
      if (cluster.isPrimary) {
        const totalCpus: number = cpus().length;

        for (let i = 0; i < totalCpus; i++) {
          cluster.fork();
        }
        cluster.on("exit", (worker: Worker, code: number, signal: string) => {
          Logger.info(`Process ${worker.process.pid} Died`);
          cluster.fork();
        });
      } else {
        //Worker Cluster
        const app: Express = express();
        InitExpress(app);
      }
    } else {
      const app: Express = express();
      InitExpress(app);
    }
  } catch (error) {
    Logger.info(error);
  }
};

StartServer();
