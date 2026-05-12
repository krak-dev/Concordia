import os
import asyncio
from typing import AsyncGenerator
from google import genai
from deepgram import DeepgramClient, LiveTranscriptionEvents, LiveOptions
from elevenlabs.client import ElevenLabs
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DEEPGRAM_API_KEY: str = ""
    ELEVEN_LABS_API_KEY: str = ""
    GEMINI_API_KEY: str = ""
    VOICE_ID: str = "pNInz6obpgDQGcFmaJgB" # Example voice
    ELEVEN_LABS_MODEL_ID: str = "eleven_flash_v2_5"
    
    class Config:
        env_file = ".env"

settings = Settings()

# Configure Gemini Client
gemini_client = genai.Client(api_key=settings.GEMINI_API_KEY)
GEMINI_MODEL_NAME = "gemini-3-flash-preview"

class AIPipeline:
    def __init__(self):
        self.dg_client = DeepgramClient(settings.DEEPGRAM_API_KEY)
        self.el_client = ElevenLabs(api_key=settings.ELEVEN_LABS_API_KEY)

    async def transcribe_stream(self, audio_generator: AsyncGenerator[bytes, None]):
        """Transcribes incoming audio stream from Twilio using Deepgram."""
        options = LiveOptions(
            model="nova-2",
            language="pl", # Assuming Polish dispatcher for the demo
            interim_results=True,
            encoding="mulaw",
            sample_rate=8000
        )
        # Placeholder for live transcription logic
        pass

    async def translate_and_contextualize(self, text: str, source_lang: str, target_lang: str):
        """Translates text and maintains context using Gemini 3.0 Flash."""
        prompt = f"Translate the following emergency communication from {source_lang} to {target_lang}. Keep it concise and professional. Context: Emergency Relay. Text: {text}"
        response = await gemini_client.models.generate_content_async(
            model=GEMINI_MODEL_NAME,
            contents=prompt
        )
        return response.text

    async def generate_speech(self, text: str):
        """Generates speech using ElevenLabs Turbo v2.5."""
        audio_stream = self.el_client.text_to_speech.stream(
            text=text,
            voice_id=settings.VOICE_ID,
            model_id=settings.ELEVEN_LABS_MODEL_ID
        )
        return audio_stream
