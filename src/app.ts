import express from "express";
import dotenv from "dotenv";
dotenv.config({
  quiet: true,
});

import routes from "./routes/index";

class App {
  private app: express.Application;

  constructor() {
    this.app = express();
    this.middlewares();
    this.routes();
  }

  start(port: number) {
    this.app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  }

  // middleware setup
  middlewares() {
    this.app.use(express.json({ limit: "10mb" })); // Increase limit for larger payloads
    this.app.use(express.urlencoded({ extended: true })); // For form data
  }

  routes() {
    this.app.use("/api", routes); // API routes with /api prefix
  }
}

export default App;
