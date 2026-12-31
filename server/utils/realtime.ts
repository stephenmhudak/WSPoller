interface RealtimePeer {
  send(data: unknown): unknown;
}

const peers = new Set<RealtimePeer>();

export function addPeer(peer: RealtimePeer) {
  peers.add(peer);
}

export function removePeer(peer: RealtimePeer) {
  peers.delete(peer);
}

// Sends an event to every client connected to /ws on this server
export function broadcast(type: string, payload: unknown) {
  const message = JSON.stringify({ type, payload });
  for (const peer of peers) {
    peer.send(message);
  }
}
