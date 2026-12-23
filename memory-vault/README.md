# Memory Vault

Cartridge Press depicts an original manga engineer and uses physical illustrated cartridge slots that insert, release and count actual allocations. The speech panel reflects exact remaining capacity.

A tactile 20-unit capacity allocator for a fictional courier workshop. Three independently controlled services share exactly 20 units. Each slider is bounded by the capacity remaining after the other allocations; raising it cannot silently steal units. As a service frees its units, the others' limits expand. Every cell represents exactly one allocated or free unit. Letter codes distinguish services in addition to color.

## Install (reserved package name, not yet on npm)

`npm install @brajesh31-dev/hushgrid-memory-vault`

Until registry publication is requested, pack locally with `npm pack ./memory-vault` and install the resulting archive. Serve this component's folder and open index.html. No external dependencies, no telemetry.

Use Tab and arrow keys to allocate; Home/End choose the current slider limits. Release clears one service; Restore defaults restores the starting allocations. The status announces the number of used/free units. Reduced-motion preference disables shading transitions.

Listen for bubbling `hushgrid-allocation-change`. Its detail has capacity, used, free, and a copy of the allocation object. The component models a budget; it does not modify device memory.

Artwork: original generated manga cartridge engineer and functional inked rack.
