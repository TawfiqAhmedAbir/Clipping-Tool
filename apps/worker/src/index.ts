import Fastify from 'fastify';
import pino from 'pino';
import { env } from './config/env';
import { detectFfmpeg } from './utils/ffmpeg';

// Create logger
const logger = pino({
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true
    }
  }
});

// Create Fastify instance
const fastify = Fastify({
  logger
});

// Register routes
fastify.get('/health', async () => {
  const ffmpegResult = detectFfmpeg(env.FFMPEG_PATH);
  
  return {
    ok: true, 
    app: "worker",
    ffmpeg: ffmpegResult
  };
});

// Start server
const start = async () => {
  try {
    await fastify.listen({ port: env.PORT, host: '0.0.0.0' });
    console.log(`Worker running at http://localhost:${env.PORT}`);
    
    // Log FFmpeg detection status
    const ffmpegStatus = detectFfmpeg(env.FFMPEG_PATH);
    if (ffmpegStatus.available) {
      console.log(`FFmpeg detected: version ${ffmpegStatus.version} at ${ffmpegStatus.pathTried}`);
    } else {
      console.warn(`FFmpeg not found at ${ffmpegStatus.pathTried}`);
    }
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
