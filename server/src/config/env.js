import "dotenv/config";

const config = {
    PORT: process.env.PORT || "3000",
    DB_URL: process.env.DB_URL || "",
    NODE_ENV: process.env.NODE_ENV || "development"
}

if (config.NODE_ENV !== "production") {
    Object.entries(config).forEach(([key, value]) => {
        if (!value) {
            console.warn(`⚠️  Missing environment variable: ${key}`);
        }
    });
}

Object.freeze(config);

export default config;