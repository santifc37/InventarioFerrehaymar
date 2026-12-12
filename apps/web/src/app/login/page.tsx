
'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const [contrasena, setContrasena] = useState('');
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (cargando) return;

    setCargando(true);
    setError(null);

    try {
      const respuesta = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ contrasena }),
      });

      if (!respuesta.ok) {
        setError('Contraseña incorrecta. Verifica e intenta nuevamente.');
        return;
      }

      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('No se pudo conectar con el servidor. Intenta nuevamente.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        background: '#e8edf3',
        fontFamily: 'Arial, Helvetica, sans-serif',
      }}
    >
      <section
        style={{
          width: '100%',
          maxWidth: '430px',
          padding: '38px 34px',
          border: '1px solid #dce3ec',
          borderRadius: '18px',
          background: '#ffffff',
          boxShadow: '0 18px 45px rgba(15, 23, 42, 0.09)',
        }}
      >
        <header
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '32px',
          }}
        >
          <div
            style={{
              display: 'grid',
              placeItems: 'center',
              width: '76px',
              height: '76px',
              marginBottom: '19px',
              borderRadius: '20px',
              background: '#1e3a5f',
              color: '#ffffff',
            }}
          >
            <svg
              width="43"
              height="43"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m3 10 9-7 9 7" />
              <path d="M5 9.5V21h14V9.5" />
              <path d="M9 21v-7h6v7" />
              <path d="M3 10h18" />
            </svg>
          </div>

          <h1
            style={{
              margin: 0,
              color: '#172b45',
              fontSize: '25px',
              fontWeight: 800,
              letterSpacing: '1.2px',
            }}
          >
            FERREHAYMAR
          </h1>

          <p
            style={{
              margin: '9px 0 0',
              color: '#64748b',
              fontSize: '14px',
              lineHeight: 1.6,
            }}
          >
            Sistema de inventario y ventas
          </p>
        </header>

        <div style={{ marginBottom: '25px' }}>
          <h2
            style={{
              margin: '0 0 7px',
              color: '#1e293b',
              fontSize: '19px',
              fontWeight: 700,
            }}
          >
            Bienvenido
          </h2>

          <p
            style={{
              margin: 0,
              color: '#64748b',
              fontSize: '13px',
              lineHeight: 1.6,
            }}
          >
            Ingresa tu contraseña para acceder al sistema.
          </p>
        </div>

        <form
          onSubmit={enviar}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '17px',
          }}
        >
          <div>
            <label
              htmlFor="contrasena"
              style={{
                display: 'block',
                marginBottom: '8px',
                color: '#334155',
                fontSize: '13px',
                fontWeight: 700,
              }}
            >
              Contraseña de acceso
            </label>

            <div style={{ position: 'relative' }}>
              <input
                id="contrasena"
                type={mostrarContrasena ? 'text' : 'password'}
                value={contrasena}
                onChange={(evento) => setContrasena(evento.target.value)}
                placeholder="Ingresa tu contraseña"
                autoComplete="current-password"
                required
                autoFocus
                disabled={cargando}
                style={{
                  boxSizing: 'border-box',
                  width: '100%',
                  minHeight: '49px',
                  padding: '12px 48px 12px 14px',
                  border: '1px solid #cbd5e1',
                  borderRadius: '9px',
                  outline: 'none',
                  background: '#ffffff',
                  color: '#172033',
                  fontSize: '14px',
                }}
                onFocus={(evento) => {
                  evento.currentTarget.style.borderColor = '#2563eb';
                  evento.currentTarget.style.boxShadow =
                    '0 0 0 3px rgba(37, 99, 235, 0.12)';
                }}
                onBlur={(evento) => {
                  evento.currentTarget.style.borderColor = '#cbd5e1';
                  evento.currentTarget.style.boxShadow = 'none';
                }}
              />

              <button
                type="button"
                onClick={() => setMostrarContrasena(!mostrarContrasena)}
                aria-label={
                  mostrarContrasena
                    ? 'Ocultar contraseña'
                    : 'Mostrar contraseña'
                }
                style={{
                  position: 'absolute',
                  top: '50%',
                  right: '13px',
                  transform: 'translateY(-50%)',
                  display: 'grid',
                  placeItems: 'center',
                  padding: '5px',
                  border: 'none',
                  background: 'transparent',
                  color: '#64748b',
                  cursor: 'pointer',
                }}
              >
                {mostrarContrasena ? (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 3l18 18" />
                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 5.2A11 11 0 0 1 12 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.2-2.4 3.3" />
                    <path d="M6.2 6.2C3.9 7.7 2.7 10 2.5 12c1 2.5 4.5 7 9.5 7 1 0 2-.2 2.9-.5" />
                  </svg>
                ) : (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              style={{
                padding: '11px 13px',
                border: '1px solid #fecaca',
                borderRadius: '9px',
                background: '#fef2f2',
                color: '#b91c1c',
                fontSize: '13px',
                lineHeight: 1.5,
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={cargando}
            style={{
              width: '100%',
              minHeight: '49px',
              marginTop: '3px',
              border: 'none',
              borderRadius: '9px',
              background: cargando ? '#64748b' : '#1e3a5f',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: 700,
              cursor: cargando ? 'not-allowed' : 'pointer',
              transition: 'background 150ms ease',
            }}
          >
            {cargando ? 'Ingresando...' : 'Ingresar al sistema'}
          </button>
        </form>

        <footer
          style={{
            marginTop: '29px',
            paddingTop: '19px',
            borderTop: '1px solid #e8edf3',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              margin: 0,
              color: '#94a3b8',
              fontSize: '11px',
            }}
          >
            FERREHAYMAR · Sistema privado de gestión
          </p>
        </footer>
      </section>
    </main>
  );
}
