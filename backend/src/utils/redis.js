const redis = require('redis');

let client;

const connectRedis = async () => {
  try {
    client = redis.createClient({
      host: process.env.REDIS_HOST || 'localhost',
      port: process.env.REDIS_PORT || 6379,
    });

    client.on('error', (err) => console.error('Redis Client Error', err));

    await client.connect();
    console.log('Redis connected');
  } catch (error) {
    console.error('Redis connection error:', error);
    throw error;
  }
};

const getRedisClient = () => client;

module.exports = { connectRedis, getRedisClient };