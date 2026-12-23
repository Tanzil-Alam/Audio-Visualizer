# Audio Visualizer

A browser-based audio visualizer built by Tanzil for Hack Club Advent Day 8 using vanilla HTML, CSS, JavaScript, and the Web Audio API. Upload any local audio file or exported Bosca Ceoil Blue track to inspect live frequency spectrums, mirrored bars, and waveforms on an HTML5 canvas.

## Features

- Local audio file picker supporting MP3, WAV, and other browser-playable formats
- Built-in HTML5 audio controls with object URL playback
- Single-initialization `AudioContext` and `AnalyserNode` pipeline wired to speakers
- `fftSize = 128` frequency bin extraction (`Uint8Array` spectrum data)
- Standard bottom-aligned frequency bars mode
- Mirrored center-axis frequency bars mode
- Time-domain waveform rendering via `getByteTimeDomainData`
- One-click mode toggle button cycling across Bars, Mirror, and Wave
- Live smoothing slider controlling `smoothingTimeConstant` from `0` to `0.9`
- Automatic `requestAnimationFrame` loop with per-frame canvas clearing
- Clean white, slate, and blue layout with zero external frameworks

## Setup

Download or clone the repository:

    git clone https://github.com/tanzil-alam/audio-visualizer.git
    cd audio-visualizer

Open `index.html` directly in a browser or run it through VS Code Live Server.

To update the project after editing `index.html` or `README.md`:

    git add .
    git commit -m "Update visualizer"
    git push origin main

## My Idea

I wanted a clean, lightweight visualizer that follows the workshop structure without bloated frameworks, while still letting me switch views on the fly and test loops I make in Bosca Ceoil Blue.

## AI Usage
Followed Guide, not AI.

## Struggles

Getting `AudioContext` to initialize only once on play without throwing state issues, keeping `canvas.clearRect` in sync with `requestAnimationFrame`, and tuning the waveform scaling so peaks stay inside the frame were the trickiest parts.

## Demo

https://tanzil-alam.github.io/Audio-Visualizer/

## Image

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/880d3abf-94f8-4adc-8d31-9c9bf6396cd7" />


## Thank You

Thanks for reviewing my submission and checking out the project—bye and have a good one.
