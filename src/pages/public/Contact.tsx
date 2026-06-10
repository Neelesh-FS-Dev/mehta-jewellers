import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  Navigation,
  Send,
} from 'lucide-react'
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

  // A real Google Maps embed URL is long; the placeholder is short. Only render
  // the iframe when a genuine embed is configured, otherwise show a clean
  // "Get Directions" card (no broken map tile).
  const hasMapEmbed = siteConfig.mapEmbedUrl.length > 120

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

      <section className="container-luxe section-py">
        <div className="grid items-start gap-8 lg:grid-cols-5">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-2"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {contactItems.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.label === 'Visit' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-charcoal-100 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-sm"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                    <c.icon className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-charcoal-400">
                      {c.label}
                    </p>
                    <p className="mt-0.5 break-words text-ink">{c.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Hours */}
            <div className="rounded-2xl border border-charcoal-100 bg-white p-5">
              <div className="flex items-center gap-2 text-charcoal-400">
                <Clock className="size-4 text-gold" />
                <p className="text-xs font-medium uppercase tracking-wider">
                  Showroom Hours
                </p>
              </div>
              <ul className="mt-3 space-y-2">
                {siteConfig.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-ink">{h.day}</span>
                    <span className="text-charcoal-500">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* WhatsApp */}
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button variant="gold" fullWidth size="lg">
                <MessageCircle className="size-5" />
                Message Us on WhatsApp
              </Button>
            </a>
          </motion.div>

          {/* Form card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="overflow-hidden rounded-3xl border border-charcoal-100 bg-white shadow-[var(--shadow-luxe)]">
              <div className="border-b border-charcoal-100 bg-cream/60 px-6 py-5 sm:px-8">
                <h2 className="font-serif text-2xl text-ink">Send a Message</h2>
                <p className="mt-1 text-sm text-charcoal-500">
                  We typically respond within a few hours during showroom timings.
                </p>
              </div>

              <div className="p-6 sm:p-8">
                {isSubmitSuccessful && createInquiry.isSuccess ? (
                  <div className="flex flex-col items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-10 text-center">
                    <CheckCircle2 className="size-12 text-emerald-600" />
                    <p className="font-serif text-2xl text-ink">Message Sent!</p>
                    <p className="max-w-sm text-sm text-charcoal-500">
                      Thank you for reaching out. Our team will be in touch with
                      you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                    <Field label="Subject" error={errors.subject?.message}>
                      <Input
                        placeholder="What is this regarding?"
                        {...register('subject')}
                      />
                    </Field>
                    <Field
                      label="Message"
                      required
                      error={errors.message?.message}
                    >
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
                      <Send className="size-4" />
                      Send Message
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Map / Directions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 overflow-hidden rounded-3xl border border-charcoal-100"
        >
          {hasMapEmbed ? (
            <iframe
              title="Showroom location"
              src={siteConfig.mapEmbedUrl}
              className="h-[360px] w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="relative isolate flex min-h-[300px] flex-col items-center justify-center gap-4 overflow-hidden bg-ink px-6 py-14 text-center text-ivory">
              <div className="absolute -left-20 top-0 -z-10 size-72 rounded-full bg-gold/15 blur-3xl" />
              <div className="absolute -right-20 bottom-0 -z-10 size-72 rounded-full bg-rose/10 blur-3xl" />
              <div className="flex size-14 items-center justify-center rounded-full bg-gold/15 text-gold">
                <MapPin className="size-7" />
              </div>
              <h3 className="font-serif text-2xl text-ivory">
                Visit Our Showroom
              </h3>
              <p className="max-w-md text-ivory/60">
                {address.line1}, {address.line2}, {address.city},{' '}
                {address.state} {address.pincode}
              </p>
              <a
                href={siteConfig.mapLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="gold">
                  <Navigation className="size-4" />
                  Get Directions
                </Button>
              </a>
            </div>
          )}
        </motion.div>
      </section>
    </>
  )
}
