import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CalendarCheck, Clock, MapPin, CheckCircle2 } from 'lucide-react'
import { siteConfig } from '@/config/site'
import {
  appointmentSchema,
  type AppointmentFormValues,
} from '@/utils/validation'
import { useCreateAppointment } from '@/hooks/useAppointments'
import { useToast } from '@/components/ui/Toast'
import { SEO } from '@/components/common/SEO'
import { PageHero } from '@/components/common/PageHero'
import { Field, Input, Textarea, Select } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export default function Appointment() {
  const createAppointment = useCreateAppointment()
  const { toast } = useToast()
  const today = new Date().toISOString().split('T')[0]

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
  })

  const onSubmit = (values: AppointmentFormValues) => {
    createAppointment.mutate(
      {
        name: values.name,
        phone: values.phone,
        email: values.email || null,
        preferred_date: values.preferred_date,
        preferred_time: values.preferred_time,
        message: values.message || null,
      },
      {
        onSuccess: () => {
          toast('Appointment requested! We will confirm shortly.')
          reset()
        },
        onError: () =>
          toast('Could not book appointment. Please try again.', 'error'),
      },
    )
  }

  return (
    <>
      <SEO
        title="Book an Appointment"
        description={`Schedule a private showroom visit at ${siteConfig.name}.`}
        path="/appointment"
      />
      <PageHero
        eyebrow="Personal Experience"
        title="Book an Appointment"
        subtitle="Reserve a private consultation with our jewellery experts at a time that suits you."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Appointment' }]}
      />

      <section className="container-luxe section-py">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Aside */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl bg-ink p-8 text-ivory">
              <CalendarCheck className="size-8 text-gold" />
              <h2 className="mt-4 font-serif text-2xl">
                Why Book a Visit?
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-ivory/70">
                <li className="flex gap-3">
                  <CheckCircle2 className="size-5 shrink-0 text-gold" />
                  Personalised attention from our consultants
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="size-5 shrink-0 text-gold" />
                  Private viewing of curated collections
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="size-5 shrink-0 text-gold" />
                  Expert guidance for bridal &amp; custom pieces
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="size-5 shrink-0 text-gold" />
                  No obligation — simply explore at your pace
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-charcoal-100 bg-white p-6 text-sm">
              <p className="flex items-start gap-3 text-charcoal-600">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                {siteConfig.address.line1}, {siteConfig.address.city}
              </p>
              {siteConfig.hours.map((h) => (
                <p
                  key={h.day}
                  className="mt-3 flex items-start gap-3 text-charcoal-600"
                >
                  <Clock className="mt-0.5 size-4 shrink-0 text-gold" />
                  {h.day}: {h.time}
                </p>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-charcoal-100 bg-white p-6 sm:p-8">
              {isSubmitSuccessful && createAppointment.isSuccess ? (
                <div className="flex flex-col items-center gap-3 py-10 text-center">
                  <CheckCircle2 className="size-12 text-emerald-600" />
                  <h2 className="font-serif text-2xl text-ink">
                    Appointment Requested!
                  </h2>
                  <p className="max-w-sm text-sm text-charcoal-500">
                    Thank you. Our team will call you shortly to confirm your
                    showroom visit.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Name" required error={errors.name?.message}>
                      <Input placeholder="Your name" {...register('name')} />
                    </Field>
                    <Field
                      label="Phone"
                      required
                      error={errors.phone?.message}
                    >
                      <Input
                        placeholder="Phone number"
                        {...register('phone')}
                      />
                    </Field>
                  </div>
                  <Field label="Email" error={errors.email?.message}>
                    <Input
                      type="email"
                      placeholder="you@example.com (optional)"
                      {...register('email')}
                    />
                  </Field>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Preferred Date"
                      required
                      error={errors.preferred_date?.message}
                    >
                      <Input
                        type="date"
                        min={today}
                        {...register('preferred_date')}
                      />
                    </Field>
                    <Field
                      label="Preferred Time"
                      required
                      error={errors.preferred_time?.message}
                    >
                      <Select {...register('preferred_time')}>
                        <option value="">Select a time</option>
                        {siteConfig.appointmentSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </Select>
                    </Field>
                  </div>
                  <Field
                    label="Notes"
                    error={errors.message?.message}
                  >
                    <Textarea
                      placeholder="Anything specific you'd like to see? (optional)"
                      {...register('message')}
                    />
                  </Field>
                  <Button
                    type="submit"
                    variant="gold"
                    fullWidth
                    size="lg"
                    loading={createAppointment.isPending}
                  >
                    Request Appointment
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
