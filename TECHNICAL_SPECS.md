# Project Concordia: Technical Specifications

## 1. Latency Architecture
Project Concordia targets a total round-trip latency of $L_{total} < 1.8s$.

The total latency is defined as:
$$L_{total} = L_{ASR} + L_{LLM} + L_{TTS} + L_{Network}$$

Where:
- $L_{ASR} \approx 300ms$ (Deepgram Nova-2)
- $L_{LLM} \approx 600ms$ (Gemini 3.0 Flash/Pro)
- $L_{TTS} \approx 400ms$ (ElevenLabs Turbo v2.5)
- $L_{Network} \approx 200ms$ (Twilio WebSockets + Global CDN)

## 2. AI Pipeline Component Matrix

| Phase | Technology | Function |
|-------|------------|----------|
| Ingress | Gemini 3.0 Flash | Intent Extraction |
| Synthesis | ElevenLabs v2.5 | Localized synthetic voice |
| Recognition | Deepgram Nova-2 | Real-time ASR (Interim Results) |
| Translation | Gemini 3.0 Pro | Contextual cross-lingual relay |

## 3. Data Privacy & Sovereignty
- **Zero-Retention:** All binary audio chunks and transcriptions are processed in-memory and discarded post-session.
- **EUDI Wallet:** Selective disclosure of disability status via OIDC4VC ensures that only necessary metadata is shared with emergency dispatchers.

## 4. Accessibility (WCAG 2.2 AAA)
- **Contrast Ratio:** > 7:1 for all text elements.
- **Pictograms:** Standardized AAC symbol set for non-verbal interaction.
- **Haptics:** Pulse-coded vibration for incoming audio signals (on supported devices).
