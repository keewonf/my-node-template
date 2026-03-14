import { Router } from "express";

import { examplesRoutes } from "./example.routes";

const routes = Router();
routes.use("/examples", examplesRoutes);

export { routes };
