import { spawnSync } from 'child_process';

interface FfmpegDetectionResult {
  available: boolean;
  pathTried: string;
  version?: string;
}

/**
 * Detects if FFmpeg is available and returns version information
 * @param ffmpegPath Optional path to FFmpeg binary
 * @returns Detection result with availability and version
 */
export function detectFfmpeg(ffmpegPath?: string): FfmpegDetectionResult {
  const candidatePath = ffmpegPath || 'ffmpeg';
  
  try {
    const result = spawnSync(candidatePath, ['-version'], { encoding: 'utf8' });
    
    if (result.status === 0 && result.stdout) {
      // Extract version from the first line if available
      const firstLine = result.stdout.split('\n')[0] || '';
      const versionMatch = firstLine.match(/ffmpeg version (\S+)/i);
      const version = versionMatch ? versionMatch[1] : undefined;
      
      return {
        available: true,
        pathTried: candidatePath,
        version
      };
    }
    
    return {
      available: false,
      pathTried: candidatePath
    };
  } catch (error) {
    // Handle any errors without throwing
    return {
      available: false,
      pathTried: candidatePath
    };
  }
}
