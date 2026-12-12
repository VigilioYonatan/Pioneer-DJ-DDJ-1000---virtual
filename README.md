<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/logo-dark.png">
    <img src="assets/brand/logo-light.png" width="96" height="70" alt="Vigilio">
  </picture>
</p>

<h1 align="center">Vigilio DJ</h1>

<p align="center">A four-channel DJ console you can play from your keyboard. Practice transitions with two built-in drum and bass tracks, mix your own files, or send MIDI to rekordbox.</p>

<p align="center">
  <strong><a href="https://vigilioyonatan.github.io/Pioneer-DJ-DDJ-1000---virtual/">Open Vigilio DJ</a></strong>
  · <a href="#first-mix">First mix</a>
  · <a href="#demos">Demos</a>
  · <a href="#keyboard-guide">Shortcuts</a>
  · <a href="#rekordbox">rekordbox</a>
  · <a href="docs/rekordbox-es.md">Guía en español</a>
</p>

![Vigilio DJ running Orbital Run and Neon Drift at 174 BPM with the four-channel mixer between the decks](media/console.png)

## First mix

1. [Open the console](https://vigilioyonatan.github.io/Pioneer-DJ-DDJ-1000---virtual/) and keep the tab focused. The interface and built-in manual are in Spanish. Start with a comfortable listening level.
2. Press **Shift + ←** to start on side A. Press **Q** and **P** to start the two demo tracks. **O** syncs the right deck to the left.
3. Press **F3**, choose **2 s** and press **Esc**. Hold **→** for a full transition to B. Press **Space** to center the crossfader.
4. Press **J** to select the right channel. Hold **T** and press **5** to select its filter. Release both keys, then hold **↓** to soften the high end. Press **Enter** to bring it back.

For your own music, press **F9** in local mode and choose **Archivos** or **Carpeta**. The transport, waveform, mixer and recording run in the browser. You can also open [index.html](index.html) locally without installing a build tool.

## Demos

Both clips use the built-in tracks. The previews show the mixer. Click either one to watch the full console with stereo audio and English captions.

<table>
  <tr>
    <td width="50%" align="center">
      <a href="https://vigilioyonatan.github.io/Pioneer-DJ-DDJ-1000---virtual/media/crossfader.webm"><img src="media/crossfader.gif" alt="A two-second sweep, hard cuts and a return to center" width="408"></a><br>
      <strong><a href="https://vigilioyonatan.github.io/Pioneer-DJ-DDJ-1000---virtual/media/crossfader.webm">Sweep, cut and center</a></strong><br>
      Set the travel time, blend both tracks, then switch sides on the beat.
    </td>
    <td width="50%" align="center">
      <a href="https://vigilioyonatan.github.io/Pioneer-DJ-DDJ-1000---virtual/media/channel.webm"><img src="media/channel.gif" alt="Selecting the filter and bass controls with the keyboard" width="408"></a><br>
      <strong><a href="https://vigilioyonatan.github.io/Pioneer-DJ-DDJ-1000---virtual/media/channel.webm">Shape the filter and bass</a></strong><br>
      Select one control, hear the change and reset it without touching the rest of the mix.
    </td>
  </tr>
</table>

## Inside the console

<table>
  <tr>
    <td width="50%" align="center">
      <img src="media/deck.png" alt="Left deck, jog wheel, tempo slider, loop controls and eight performance pads"><br>
      <strong>Two deck surfaces, four decks</strong><br>
      Use the waveform and jog wheel to find a cue. Trigger hot cues, pad effects, beat jumps and samples from eight pads per side.
    </td>
    <td width="50%" align="center">
      <img src="media/mixer.png" alt="Four channels in 3, 1, 2, 4 order with keyboard labels on channel 1"><br>
      <strong>Four independent channel strips</strong><br>
      Adjust trim, three-band EQ, Color FX and channel volume. Assign each strip to A, B or THRU and choose a crossfader curve in local mode.
    </td>
  </tr>
</table>

## Keyboard guide

### Decks

| Action | Left · 1 / 3 | Right · 2 / 4 |
| --- | :---: | :---: |
| Play or pause | Q | P |
| Cue | A | Ñ or semicolon |
| Sync | W | O |
| Four-beat loop | E | I |
| Headphone cue | R | U |
| Select channel volume | F | J |
| Select the same control on the other side | Shift + F | Shift + J |
| Switch deck layer | 5 | 6 |
| Nudge down / up | Z / X | N / M |
| Cut or restore bass | C | Comma |
| First four pads | 1–4 | 7–0 |

Hold **Shift** for the second row of pads. **F1** opens the manual, **F2** shows key labels, and **F3** lets you remap paired deck keys. **F4** starts or saves a recording of the local master. Use **F6** to configure audio outputs and **F7** for MIDI.

### Mixer

| Keys | Action |
| --- | --- |
| ← / → | Tap for a small step or hold for a timed sweep. |
| Shift + ← / → | Jump to A or B. |
| Space | Center the crossfader. |
| Page Up / Page Down | Increase or decrease speed. The A↔B display shows the time for a full sweep. |
| T / Shift + T | Select the next or previous channel control. |
| Hold T + 1–6 | Jump to **1** Trim, **2** High, **3** Mid, **4** Low, **5** Filter, **6** Volume. |
| ↑ / ↓ | Adjust the selected value. Hold for continuous movement. Add Shift for five times the step. |
| Enter / Home | Restore the selected control. Double-clicking the control works too. |
| − / + | Adjust the master level. |

**Crossfader timing.** Choose 4, 2, 1, 0.5 or 0.25 seconds, or **Corte** for immediate cuts with a single arrow. Use the A↔B button or **F3** on compact keyboards. The default is 0.5 seconds. The browser remembers the speed for each site. Display refresh and MIDI delivery can affect the exact timing.

**Reset values.** Trim and EQ return to 0 dB, the filter to center and channel volume to 80%. Double-click the master slider to return it to 75%. The colored readout above the mixer identifies the channel and control. Clicking it resets that control.

## rekordbox

Vigilio DJ is an independent, DDJ-1000-inspired controller. Local playback and external MIDI are separate workflows. In **Solo MIDI**, rekordbox provides the audio, track positions, routing and effects. The mixer readouts show the commands sent by the console. Check actual levels in rekordbox.

1. Create a virtual MIDI port. For the included Windows bridge, name it **loopMIDI Port**.
2. In a rekordbox setup with MIDI mapping available, back up your mapping first. Select the port and import [Vigilio-DJ.csv](Vigilio-DJ.csv). Turn off LEARN and close the MIDI settings.
3. Choose a connection. In a browser with Web MIDI, open **F7** and select your virtual port. For the Windows bridge, [download the ZIP](https://github.com/VigilioYonatan/Pioneer-DJ-DDJ-1000---virtual/archive/refs/heads/main.zip), extract it and run **Vigilio DJ MIDI.cmd** with Python 3.10+ installed as `python`. Use the local tab opened by the launcher. GitHub Pages serves the web console only.
4. Load a track in rekordbox. Focus the console and press **Q** for deck 1. Verify playback on the rekordbox clock. To browse from the console, use **F** or **J**, **Alt + arrows**, then **Alt + Enter** to load.

The profile has 471 distinct input mappings and 32 feedback mappings. A brief flash acknowledges a key press. Persistent MIDI indicators require feedback from rekordbox. For port checks, recovery and limitations, see the [Spanish connection guide](docs/rekordbox-es.md).

## Development

The console is a single HTML file with embedded CSS, JavaScript and Web Audio processing. Documentation images and videos load separately from the application.

For the browser tests, use Node.js and install the test dependency locally.

```sh
npm install --no-save --package-lock=false playwright-core@1.65.1
npx playwright-core install chromium
node test-mixer.cjs
node test-midi.cjs
```

The tests exercise keyboard timing, focus loss, reset values, the local audio graph, the CSV mapping, simulated MIDI feedback and responsive layout. They do not open physical MIDI ports. Check your actual port and rekordbox setup separately.

With FFmpeg and FFprobe on your path, run `node tools/record-demos.cjs` to regenerate the screenshots and videos from the included tracks.
