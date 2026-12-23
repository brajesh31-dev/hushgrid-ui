# Dispatch Queue

Dispatch Chute depicts an original manga apprentice and uses physical waiting tickets and a sealed envelope moving along the actual worker progress track. Pause freezes the letter; cancel and requeue change real job state.

An inked manga messenger station visualizes a local sequential worker. Add up to 20 total jobs, move waiting jobs up or down, start processing, pause/resume the active job's elapsed progress, cancel waiting or active work, or requeue cancellations. Completion and cancellation are distinct outcomes. The next job starts only while the worker runs, and processing pauses when the tab is hidden. Each simulated job takes three seconds.

## Install (reserved npm name, not published)

`npm install @brajesh31-dev/hushgrid-dispatch-queue`

Use `npm pack ./dispatch-queue` and install the archive, or serve this folder. All state and timing are local; no real worker or network requests.

Keyboard: native form input, move, cancel, requeue, pause and resume buttons. Status messages announce changes; current job progress is represented by a native progress element. The example reset cancels the local model and restores the defaults.

The `hushgrid-queue-change` bubbling event provides waiting, current, history, running and paused state snapshots.

Artwork: original generated manga dispatch apprentice and functional envelope track.
