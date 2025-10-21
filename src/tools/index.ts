import { tool } from "@openai/agents";
import fs from "fs/promises";
import { z } from "zod";
import path from "path";

export const loadFile = tool({
  name: "load-file",
  description: "Returns the contents of a predefined file.",
  // take the file from user
  parameters: z.object({
    // no parameters needed as the file path is predefined
  }),
  execute: async () => {
    const filePath = path.join(__dirname, "sales_data.csv");
    try {
      const content = await fs.readFile(filePath, "utf-8");
      return content;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      return `Error reading file at ${filePath}: ${errorMessage}`;
    }
  },
});
