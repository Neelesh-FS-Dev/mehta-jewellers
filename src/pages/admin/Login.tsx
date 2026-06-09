import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Lock } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { loginSchema, type LoginFormValues } from '@/utils/validation'
import { isSupabaseConfigured } from '@/lib/supabase'
import { SEO } from '@/components/common/SEO'
import { Field, Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export default function Login() {
  const { user, signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const from =
    (location.state as { from?: { pathname: string } })?.from?.pathname ??
    '/admin'

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) })

  if (user) return <Navigate to={from} replace />

  const onSubmit = async (values: LoginFormValues) => {
    setError(null)
    setLoading(true)
    try {
      await signIn(values.email, values.password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Invalid email or password.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SEO title="Admin Login" noIndex />
      <div className="flex min-h-screen items-center justify-center bg-ink px-4">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-gold/15 text-gold">
              <Lock className="size-6" />
            </div>
            <div className="flex flex-col items-center leading-none">
              <span className="font-serif text-3xl font-semibold text-ivory">
                Mehta Jewellers
              </span>
              <span className="mt-1 text-[0.6rem] uppercase tracking-[0.4em] text-gold">
                Admin Portal
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-[var(--shadow-luxe)]">
            <h1 className="font-serif text-2xl text-ink">Sign In</h1>
            <p className="mt-1 text-sm text-charcoal-400">
              Enter your admin credentials to continue.
            </p>

            {!isSupabaseConfigured && (
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                Supabase isn't connected yet. Add credentials to{' '}
                <code>.env</code> and create an admin user in your Supabase
                project to log in.
              </div>
            )}

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-6 space-y-4"
            >
              <Field label="Email" required error={errors.email?.message}>
                <Input
                  type="email"
                  placeholder="admin@mehtajewellers.com"
                  autoComplete="email"
                  {...register('email')}
                />
              </Field>
              <Field
                label="Password"
                required
                error={errors.password?.message}
              >
                <Input
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  {...register('password')}
                />
              </Field>

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                variant="gold"
                fullWidth
                size="lg"
                loading={loading}
              >
                Sign In
              </Button>
            </form>
          </div>

          <p className="mt-6 text-center text-xs text-ivory/40">
            Protected area · Authorised personnel only
          </p>
        </div>
      </div>
    </>
  )
}
