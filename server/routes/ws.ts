import { defineWebSocketHandler } from 'nitro'
import { addPeer, removePeer } from '../utils/realtime'

export default defineWebSocketHandler({
  open(peer) {
    addPeer(peer)
    peer.subscribe('updates')

    peer.send({
      type: 'connected',
      payload: {
        id: peer.id
      }
    })
  },

  close(peer) {
    removePeer(peer)
  },

  error(peer, error) {
    console.error('WebSocket error:', error)
  }
})