import App from "./app"
import { getEnvConfig } from "./configs/main-config";

const appInstance = new App();

appInstance.start(Number(getEnvConfig("PORT")) || 3000);
