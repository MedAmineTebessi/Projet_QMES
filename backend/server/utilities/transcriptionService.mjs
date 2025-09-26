import { execSync } from "node:child_process";
import { existsSync, rmSync, mkdirSync } from "node:fs";
import path from "path";
import {
  WHISPER_LANG,
  WHISPER_MODEL,
  WHISPER_PATH,
  WHISPER_VERSION,
} from "../../whisper-config.mjs"; // Adjust the path as needed
import {
  downloadWhisperModel,
  installWhisperCpp,
  transcribe,
  toCaptions,
} from "@remotion/install-whisper-cpp";

// Initialize Whisper (call this once at application startup)
export const initializeWhisper = async () => {
  await installWhisperCpp({ to: WHISPER_PATH, version: WHISPER_VERSION });
  await downloadWhisperModel({ folder: WHISPER_PATH, model: WHISPER_MODEL });
};

// Function to extract audio from video
const extractToTempAudioFile = (fileToTranscribe, tempOutFile) => {
  console.log("Extracting audio from video:", fileToTranscribe);
  execSync(
    `npx remotion ffmpeg -i "${fileToTranscribe}" -ar 16000 "${tempOutFile}" -y`,
    { stdio: ["ignore", "inherit"] }
  );
};

// Function to transcribe audio to text
const transcribeAudio = async (filePath) => {
  const whisperCppOutput = await transcribe({
    inputPath: filePath,
    model: WHISPER_MODEL,
    tokenLevelTimestamps: true,
    whisperPath: WHISPER_PATH,
    printOutput: false,
    translateToEnglish: false,
    language: WHISPER_LANG,
    splitOnWord: true,
  });

  const { captions } = toCaptions({
    whisperCppOutput,
  });
  return captions;
};

// Main function to convert video to text
export const transcribeVideo = async (videoFilePath) => {
  try {
    console.log("Transcribing video:", videoFilePath);
    // Create a temporary directory for processing
    const tempDir = path.join(process.cwd(), "temp");
    if (!existsSync(tempDir)) {
      mkdirSync(tempDir);
    }

    // Extract audio from the video
    const tempWavFileName = `temp_${Date.now()}.wav`;
    const tempOutFilePath = path.join(tempDir, tempWavFileName);
    extractToTempAudioFile(videoFilePath, tempOutFilePath);

    // Transcribe the audio
    const transcription = await transcribeAudio(tempOutFilePath);

    // Clean up temporary files
    rmSync(tempDir, { recursive: true });

    return transcription;
  } catch (error) {
    console.error("Error in transcribeVideo:", error);
    throw error;
  }
};
