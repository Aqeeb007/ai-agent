import { Router } from "express";

import FileAnalyzerAgent from "../agents/file-analyzer-agent";

const router = Router();

router.post("/analyze", (req, res) => {
  FileAnalyzerAgent.run("Analyze the dataset and provide insights.")
    .then((output) => {
      res.send(output);
    })
    .catch((error) => {
      res.status(500).json({ error: error.message });
    });
});

export default router;
