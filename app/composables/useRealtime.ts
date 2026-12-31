export function useRealtime<T>(
  type: string,
  callback: (payload: T) => void
) {
  const { $websocket } = useNuxtApp()

  if (import.meta.server) return

  watch(
    $websocket.data,
    (data) => {
      if (!data) return

      const event = JSON.parse(data)

      if (event.type === type) {
        callback(event.payload as T)
      }
    },
    { flush: 'sync' }
  )
}