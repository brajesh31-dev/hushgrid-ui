# Packet Route

An original Hushgrid control: a cyberpunk anime relay city behind a real weighted graph. Choose origin and destination, toggle offline nodes, reverse the endpoints, or bring all relays back online. The highlighted line and animated packets follow the computed cheapest path; if the graph is disconnected, the animation stops and status explicitly reports no available route.

## Install (planned registry name; not published)

`npm install @brajesh31-dev/hushgrid-packet-route`

For now, install the locally produced archive using `npm pack ./packet-route` from the root and `npm install ./brajesh31-dev-hushgrid-packet-route-0.1.0.tgz`. Or serve the directory over HTTP. Open index.html. All assets are local. No dependency, network connection or real network access is required.

Keyboard: Tab to the endpoints, reverse button and individual relay buttons; Space/Enter toggles a relay offline; Restore resets all relays. The route and fictional model latency announce changes. Preview sound is opt-in and synthesized locally; reduced-motion preference disables packet movement.

Events: listen for bubbling `hushgrid-route-change` on the root. Its detail includes origin, destination, blocked node IDs, computed path IDs and latency (null for no route). The graph is a fictional model; it does not scan, probe, or represent an actual network.

Artwork: original generated environmental illustration, not borrowed from an anime franchise.
