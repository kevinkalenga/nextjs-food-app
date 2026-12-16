import config from "./config.js";

const nextConfig = {
  /* config options here */
   env: {
    DB_URI: config.DB_URI,
    API: config.API,
  }
};

export default nextConfig;
