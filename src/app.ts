import express from "express";

class App {
    private app: express.Application;

    constructor() {
        this.app = express();
    }

    start(port: number) {
        this.app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    }
}


export default App;