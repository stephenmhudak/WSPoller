import { useWebSocket } from '@vueuse/core'

export default defineNuxtPlugin(() => {
  const protocol = window.location.protocol === 'https:'
    ? 'wss:'
    : 'ws:'

  const url = `${protocol}//${window.location.host}/ws`

  const websocket = useWebSocket(url, {
    autoReconnect: {
      retries: -1,
      delay: 1000
    },

    onConnected() {},

    onDisconnected() {}
  })

  return {
    provide: {
      websocket
    }
  }
})