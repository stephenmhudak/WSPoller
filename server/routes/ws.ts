import { defineWebSocketHandler } from 'nitro'
import { addPeer, removePeer } from '../utils/realtime'

export default defineWebSocketHandler({
  open(peer) {
    console.log('Connected:', peer.id)

    addPeer(peer)
    peer.subscribe('updates')

    peer.send({
      type: 'connected',
      payload: {
        id: peer.id
      }
    })
  },

  message(peer, message) {
    const event = {
      type: 'message',
      payload: message.text()
    }

    peer.publish('updates', event)
    peer.send(event)
  },

  close(peer) {
    console.log('Disconnected:', peer.id)

    removePeer(peer)
  },

  error(peer, error) {
    console.error('WebSocket error:', error)
  }
})