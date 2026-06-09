import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2 } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { buildWhatsAppLink } from '@/lib/whatsapp'
import { inquirySchema, type InquiryFormValues } from '@/utils/validation'
import { useCreateInquiry } from '@/hooks/useInquiries'
import { useToast } from '@/components/ui/Toast'
import { SEO } from '@/components/common/SEO'
import { PageHero } from '@/components/common/PageHero'
import { Field, Input, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export default function Contact() {
  const createInquiry = useCreateInquiry()
  const { toast } = useToast()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<InquiryFormValues>({ resolver: zodResolver(inquirySchema) })

  const onSubmit = (values: InquiryFormValues) => {
    createInquiry.mutate(
      {
        name: values.name,
        phone: values.phone,
        email: values.email || null,
        subject: values.subject || 'General inquiry',
        message: values.message,
        source: 'contact',
      },
      {
        onSuccess: () => {
          toast('Message sent! We will get back to you soon.')
          reset()
        },
        onError: () => toast('Could not send message. Try again.', 'error'),
      },
    )
  }

  const { address } = siteConfig
  const contactItems = [
    {
      icon: MapPin,
      label: 'Visit',
      value: `${address.line1}, ${address.line2}, ${address.city}, ${address.state} ${address.pincode}`,
      href: siteConfig.mapLink,
    },
    {
      icon: Phone,
      label: 'Call',
      value: siteConfig.phoneDisplay,
      href: `tel:${siteConfig.phoneHref}`,
    },
    {
      icon: Mail,
      label: 'Email',
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
  ]

  return (
    <>
      <SEO
        title="Contact"
        description={`Get in touch with ${siteConfig.name}. Visit our showroom, call, email or message us on WhatsApp.`}
        path="/contact"
      />
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out and our team will be delighted to assist."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="container-luxe py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Info + map */}
          <div className="space-y-6">
            <div className="space-y-4">
              {contactItems.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.label === 'Visit' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl border border-charcoal-100 bg-white p-5 transition-colors hover:border-gold/40"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <c.icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-charcoal-400">
                      {c.label}
                    </p>
                    <p className="mt-0.5 text-ink">{c.value}</p>
                  </div>
                </a>
              ))}

              <div className="flex items-start gap-4 rounded-2xl border border-charcoal-100 bg-white p-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <Clock className="size-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-charcoal-400">
                    Showroom Hours
                  </p>
                  {siteConfig.hours.map((h) => (
                    <p key={h.day} className="mt-0.5 text-sm text-ink">
                      {h.day}:{' '}
                      <span className="text-charcoal-500">{h.time}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="gold" fullWidth size="lg">
                <MessageCircle className="size-5" />
                Message Us on WhatsApp
              </Button>
            </a>

            <div className="overflow-hidden rounded-2xl border border-charcoal-100">
              <iframe
                title="Showroom location"
                src={siteConfig.mapEmbedUrl}
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-charcoal-100 bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-ink">Send a Message</h2>
            <p className="mt-1 text-sm text-charcoal-500">
              Fill in the form and we'll respond as soon as possible.
            </p>

            {isSubmitSuccessful && createInquiry.isSuccess ? (
              <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                <CheckCircle2 className="size-10 text-emerald-600" />
                <p className="font-serif text-xl text-ink">Message Sent!</p>
                <p className="text-sm text-charcoal-500">
                  Thank you for reaching out. We'll be in touch shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-6 space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" required error={errors.name?.message}>
                    <Input placeholder="Your name" {...register('name')} />
                  </Field>
                  <Field label="Phone" required error={errors.phone?.message}>
                    <Input placeholder="Phone number" {...register('phone')} />
                  </Field>
                </div>
                <Field label="Email" error={errors.email?.message}>
                  <Input
                    type="email"
                    placeholder="you@example.com (optional)"
                    {...register('email')}
                  />
                </Field>
                <Field label="Subject" error={errors.subject?.message}>
                  <Input
                    placeholder="What is this regarding?"
                    {...register('subject')}
                  />
                </Field>
                <Field label="Message" required error={errors.message?.message}>
                  <Textarea
                    placeholder="How can we help you?"
                    {...register('message')}
                  />
                </Field>
                <Button
                  type="submit"
                  variant="gold"
                  fullWidth
                  size="lg"
                  loading={createInquiry.isPending}
                >
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
