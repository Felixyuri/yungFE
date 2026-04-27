import { BrainCircuit, LoaderCircle, LockKeyhole, Mail, UserRound } from 'lucide-react'
import type { FormEvent } from 'react'
import { useEffect, useMemo, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/Button'
import { Panel } from '@/components/ui/Panel'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/store/auth-store'

type AuthMode = 'login' | 'register'

interface LocationState {
  from?: {
    pathname?: string
  }
}

export function AuthPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [mode, setMode] = useState<AuthMode>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const authError = useAuthStore((state) => state.authError)
  const clearAuthError = useAuthStore((state) => state.clearAuthError)
  const login = useAuthStore((state) => state.login)
  const register = useAuthStore((state) => state.register)
  const status = useAuthStore((state) => state.status)
  const isSubmitting = status === 'checking'
  const redirectTo = (location.state as LocationState | null)?.from?.pathname ?? '/'

  const title = mode === 'login' ? 'Entrar no painel' : 'Criar acesso'
  const submitLabel = mode === 'login' ? 'Entrar' : 'Criar conta'
  const switchLabel = mode === 'login' ? 'Criar conta' : 'Ja tenho acesso'

  const canSubmit = useMemo(() => {
    if (!email.trim() || password.length < 6) {
      return false
    }

    return mode === 'login' || Boolean(name.trim())
  }, [email, mode, name, password])

  useEffect(() => {
    clearAuthError()
  }, [clearAuthError, mode])

  if (status === 'authenticated') {
    return <Navigate replace to={redirectTo} />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!canSubmit || isSubmitting) {
      return
    }

    try {
      if (mode === 'login') {
        await login({ email: email.trim(), password })
      } else {
        await register({ email: email.trim(), name: name.trim(), password })
      }

      navigate(redirectTo, { replace: true })
    } catch {
      return
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-night-950 px-4 py-10 text-slate-50">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(139,125,255,0.24),_transparent_70%)] blur-3xl" />
        <div className="absolute bottom-6 right-[12%] h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(83,194,255,0.16),_transparent_72%)] blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[length:72px_72px]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center">
        <div className="grid w-full gap-6 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-center">
          <section className="space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
              <BrainCircuit className="h-4 w-4 text-signal-cyan" />
              NovoJung
            </div>
            <div className="max-w-3xl space-y-4">
              <h1 className="font-display text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
                Acesse a plataforma de leitura pessoal.
              </h1>
              <p className="text-[15px] leading-8 text-slate-350">
                O painel usa autenticacao JWT, conversa com o backend NestJS e mantem o provedor de IA protegido fora do front-end.
              </p>
            </div>
          </section>

          <Panel className="border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.035))]" padding="spacious">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Acesso seguro</p>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.05em] text-white">{title}</h2>
              </div>

              <div className="grid grid-cols-2 gap-2 rounded-full border border-white/10 bg-night-950/60 p-1">
                {(['login', 'register'] as const).map((entry) => (
                  <button
                    key={entry}
                    className={cn(
                      'h-10 rounded-full text-sm font-semibold text-slate-400 transition',
                      mode === entry && 'bg-white/[0.08] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]',
                    )}
                    onClick={() => setMode(entry)}
                    type="button"
                  >
                    {entry === 'login' ? 'Login' : 'Cadastro'}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {mode === 'register' ? (
                  <label className="block space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Nome</span>
                    <span className="flex items-center gap-3 rounded-[22px] border border-white/8 bg-night-950/70 px-4 py-3">
                      <UserRound className="h-4 w-4 text-slate-500" />
                      <input
                        autoComplete="name"
                        className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Seu nome"
                        value={name}
                      />
                    </span>
                  </label>
                ) : null}

                <label className="block space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Email</span>
                  <span className="flex items-center gap-3 rounded-[22px] border border-white/8 bg-night-950/70 px-4 py-3">
                    <Mail className="h-4 w-4 text-slate-500" />
                    <input
                      autoComplete="email"
                      className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="teste@example.com"
                      type="email"
                      value={email}
                    />
                  </span>
                </label>

                <label className="block space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Senha</span>
                  <span className="flex items-center gap-3 rounded-[22px] border border-white/8 bg-night-950/70 px-4 py-3">
                    <LockKeyhole className="h-4 w-4 text-slate-500" />
                    <input
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                      className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="MinhaSenhaForte123"
                      type="password"
                      value={password}
                    />
                  </span>
                </label>
              </div>

              {authError ? (
                <div className="rounded-[20px] border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm leading-7 text-red-100">
                  {authError}
                </div>
              ) : null}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  className="text-left text-sm font-semibold text-slate-350 transition hover:text-white"
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                  type="button"
                >
                  {switchLabel}
                </button>
                <Button disabled={!canSubmit || isSubmitting} size="lg" type="submit" variant="primary">
                  {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
                  {isSubmitting ? 'Conectando...' : submitLabel}
                </Button>
              </div>
            </form>
          </Panel>
        </div>
      </div>
    </main>
  )
}
