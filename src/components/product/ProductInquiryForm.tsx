import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2 } from 'lucide-react'
import { inquirySchema, type InquiryFormValues } from '@/utils/validation'
import { useCreateInquiry } from '@/hooks/useInquiries'
import { useToast } from '@/components/ui/Toast'
import { Field, Input, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

interface ProductInquiryFormProps {
  productId: string
  productName: string
}

export function ProductInquiryForm({
  productId,
  productName,
}: ProductInquiryFormProps) {
  const createInquiry = useCreateInquiry()
  const { toast } = useToast()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { subject: `Inquiry about ${productName}` },
  })

  const onSubmit = (values: InquiryFormValues) => {
    createInquiry.mutate(
      {
        name: values.name,
        phone: values.phone,
        email: values.email || null,
        subject: values.subject || `Inquiry about ${productName}`,
        message: values.message,
        product_id: productId,
        source: 'product',
      },
      {
        onSuccess: () => {
          toast('Inquiry sent! We will contact you shortly.')
          reset({ subject: `Inquiry about ${productName}` })
        },
        onError: () =>
          toast('Could not send inquiry. Please try again.', 'error'),
      },
    )
  }

  if (isSubmitSuccessful && createInquiry.isSuccess) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="size-10 text-emerald-600" />
        <p className="font-serif text-xl text-ink">Thank you!</p>
        <p className="text-sm text-charcoal-500">
          Your inquiry has been received. Our team will reach out soon.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
      <Field label="Message" required error={errors.message?.message}>
        <Textarea
          placeholder={`I'm interested in ${productName}…`}
          {...register('message')}
        />
      </Field>
      <Button
        type="submit"
        variant="gold"
        fullWidth
        loading={createInquiry.isPending}
      >
        Send Inquiry
      </Button>
    </form>
  )
}
