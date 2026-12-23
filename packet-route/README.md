# Packet Route

Courier Cut reimagines the weighted routing control as an interactive manga spread. Choose endpoints and open or shut the illustrated relay-gate buttons. The ink route follows the actual cheapest path. The original courier appears in three distinct action panels: running on a clear route, turning sharply on a real detour, or bracing at a closed gate when no route remains. Restore or reverse to change the actual route and corresponding manga panel.

## Install (planned registry name; not published)

`npm install @brajesh31-dev/hushgrid-packet-route`

For now, install the locally produced archive using `npm pack ./packet-route` from the root and `npm install ./brajesh31-dev-hushgrid-packet-route-0.1.0.tgz`. Or serve the directory over HTTP. Open index.html. All assets are local. No dependency, network connection or real network access is required.

Keyboard: Tab to the endpoints, reverse button and individual relay buttons; Space/Enter toggles a relay offline; Restore resets all relays. The route and fictional model latency announce changes. Preview sound is opt-in and synthesized locally; reduced-motion preference disables packet movement.

Events: listen for bubbling `hushgrid-route-change` on the root. Its detail includes origin, destination, blocked node IDs, computed path IDs and latency (null for no route). The graph is a fictional model; it does not scan, probe, or represent an actual network.

Artwork: three original generated, consistent human character manga action illustrations, with ink crosshatching, screentone paper, ochre and indigo spot colors. The relay gates and map geometry are actual interactive HTML/CSS/SVG controls. The underlying graph and text readouts remain accessible with reduced motion enabled. No existing anime character or soundtrack is copied.
