import express from "express";
import "express-async-errors";
import "dotenv/config";

import { routes } from "./routes";
import { errorHandling } from "./middlewares/error-handling";
const PORT = Number(process.env.PORT) || 3333;
const app = express();

app.use(express.json());
app.use(routes);
app.use(errorHandling);

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
