import express from "express";
import dotenv from "dotenv";
dotenv.config({
    quiet: true
});

import agent from "./agents/file-analyzer-agent";

class App {
    private app: express.Application;

    constructor() {
        this.app = express();
    }

    start(port: number) {
        this.app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });




        agent.run("Analyze the contents of the provided file and summarize the key points.").then((response: any) => {
            console.log("Agent Response:", response);
        }).catch((error: any) => {
            console.error("Error running agent:", error);
        });
    }
}


export default App;