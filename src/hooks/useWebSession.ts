import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect } from 'react'
import type { WebLogin } from '../models/contracts'
import { sessionExpired, webAuth } from '../services'

export const sessionKey = ['web-session'] as const

export function useWebSession() {
  const client = useQueryClient()
  const session = useQuery({
    queryKey: sessionKey,
    queryFn: () => webAuth.session(),
    staleTime: 0,
    refetchOnWindowFocus: 'always',
  })

  const clear = useCallback(() => {
    client.setQueryData(sessionKey, null)
    client.removeQueries({ predicate: (query) => query.queryKey[0] !== sessionKey[0] })
  }, [client])

  useEffect(() => {
    window.addEventListener(sessionExpired, clear)
    const channel = new BroadcastChannel('access-session')
    channel.onmessage = () => {
      clear()
      void client.invalidateQueries({ queryKey: sessionKey })
    }
    return () => {
      channel.close()
      window.removeEventListener(sessionExpired, clear)
    }
  }, [client, clear])

  function updateTabs() {
    const channel = new BroadcastChannel('access-session')
    channel.postMessage('refresh')
    channel.close()
  }

  async function login(credentials: WebLogin) {
    await webAuth.login(credentials)
    const current = await webAuth.session()
    if (!current)
      throw new Error('No se pudo iniciar la sesión. Habilitá las cookies e intentá otra vez.')
    clear()
    client.setQueryData(sessionKey, current)
    updateTabs()
  }

  async function logout() {
    await webAuth.logout()
    clear()
    updateTabs()
  }

  return { session, login, logout }
}
