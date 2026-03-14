import { Router } from "express";
import { ExampleController } from "../controllers/example-controller";

const examplesRoutes = Router();
const examplesController = new ExampleController();

examplesRoutes.get("/", examplesController.index);
examplesRoutes.post("/", examplesController.create);

export { examplesRoutes };
