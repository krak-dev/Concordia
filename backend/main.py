import os
import json
import base64
import asyncio
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.responses import HTMLResponse
from twilio.twiml.voice_response import VoiceResponse, Connect, Stream
from services.ai_pipeline import AIPipeline

app = FastAPI()
pipeline = AIPipeline()

@app.get("/twiml")
async def get_twiml():
    """Returns TwiML to start the stream."""
    response = VoiceResponse()
    connect = Connect()
    # Replace with your actual domain when deploying
    stream = Stream(url=f'wss://{os.getenv("DOMAIN")}/media-stream')
    connect.append(stream)
    response.append(connect)
    return HTMLResponse(content=str(response), media_type="application/xml")

@app.websocket("/media-stream")
async def handle_media_stream(websocket: WebSocket):
    """Handles the WebSocket stream from Twilio."""
    await websocket.accept()
    print("Twilio WebSocket connected")
    
    stream_sid = None
    
    try:
        while True:
            message = await websocket.receive_text()
            data = json.loads(message)
            
            if data['event'] == 'start':
                stream_sid = data['start']['streamSid']
                print(f"Stream started: {stream_sid}")
                
            elif data['event'] == 'media':
                # Handle incoming audio chunk (mulaw)
                payload = data['media']['payload']
                audio_bytes = base64.b64decode(payload)
                
                # In a real implementation, we would feed this to the Deepgram generator
                # For now, we log and discard (Zero-Retention)
                pass
                
            elif data['event'] == 'stop':
                print(f"Stream stopped: {stream_sid}")
                break
                
    except WebSocketDisconnect:
        print("Twilio WebSocket disconnected")

@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "Concordia Relay Engine"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
