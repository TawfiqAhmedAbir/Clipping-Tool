import { z } from 'zod';

// Define environment variable schema
const envSchema = z.object({
  // Optional PORT with default of 3001
  PORT: z.string().optional()
    .transform(val => val ? parseInt(val, 10) : 3001),
  
  // Optional FFMPEG_PATH
  FFMPEG_PATH: z.string().optional(),
});

// Parse env vars with fallbacks for optional values
const parseEnv = () => {
  const parsed = envSchema.safeParse(process.env);
  
  // If parsing fails, return defaults (don't throw)
  if (!parsed.success) {
    console.warn('Environment validation warnings:', parsed.error.format());
    // Return default values
    return {
      PORT: 3001,
      FFMPEG_PATH: undefined
    };
  }
  
  return parsed.data;
};

// Export the parsed environment
export const env = parseEnv();
