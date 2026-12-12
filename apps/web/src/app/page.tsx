
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

type EstadoSesion = {
  autenticado: boolean
}

async function consultarSesion(): Promise<EstadoSesion> {
  const cookieStore = await cookies()
  const cookieSesion = cookieStore.get('sesion')?.value

  if (!cookieSesion) {
    return { autenticado: false }
  }

  try {
    const url = process.env.NEXT_PUBLIC_API_URL

    if (!url) {
      return { autenticado: false }
    }

    const res = await fetch(`${url}/auth/me`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
      headers: {
        cookie: `sesion=${cookieSesion}`,
      },
    })

    if (!res.ok) {
      return { autenticado: false }
    }

    const datos = await res.json()

    return {
      autenticado: datos?.autenticado === true,
    }
  } catch {
    return { autenticado: false }
  }
}

export default async function Inicio() {
  const sesion = await consultarSesion()

  if (sesion.autenticado) {
    redirect('/dashboard')
  }

  redirect('/login')
}
