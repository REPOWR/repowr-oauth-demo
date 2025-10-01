import dotenv from 'dotenv';

const { parsed: config } = dotenv.config();

function getConfig(): dotenv.DotenvParseOutput {
  if (config === undefined) {
    throw new Error('Config not found');
  }

  return config;
}

export default getConfig;
