export const envConfigOptions = {
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV
};


export const getEnvConfig = (key: keyof typeof envConfigOptions) => {

    if (!(key in envConfigOptions)) {
        throw new Error(`Config key "${key}" is not defined.`);
    }


    return envConfigOptions[key];
};
