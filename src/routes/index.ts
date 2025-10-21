import { Request, Router } from "express";

import FileAnalyzerAgent from "../agents/file-analyzer-agent";

const router = Router();

router.post("/analyze", (req: Request, res) => {
  FileAnalyzerAgent.run(req.body.prompt)
    .then((output) => {
      res.json({ result: output });
    })
    .catch((error) => {
      console.error("Agent error:", error);
      res.status(500).json({ error: error.message });
    });
});

export default router;
