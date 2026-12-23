# Replay Buffer

Rewind Folio uses an original manga reel keeper and physical data-film reel. Rotation follows the actual replay position, and the active film frame and speech bubble reflect reconstructed events.

Reconstruct a fictional event stream from 00:00 to 00:24. Eight recorded events update queued and processed packet counts and relay state. Moving backward recalculates from the beginning, rather than reversing only the illustration. Playback at 1×, 2×, or 4× uses elapsed time and stops at the end. Scrubbing, selecting an event, stepping and resetting pause playback. Hidden tabs pause as well.

## Install (reserved registry name; not published)

`npm install @brajesh31-dev/hushgrid-replay-buffer`

For local use, pack the component with `npm pack ./replay-buffer` and install the resulting archive, or serve the directory directly. No dependency or real network activity.

Keyboard: the native range supports arrow keys and Home/End. Play/Pause, event steps, speed and recorded event buttons are keyboard accessible. Current event is identified and announced. Reduced motion disables meter transitions.

The bubbling `hushgrid-replay-change` event includes time, duration, queued, processed, online and playing. The local sample timeline is fictional.

Artwork: original generated manga reel keeper and functional rotating film reel.
