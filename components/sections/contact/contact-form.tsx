"use client"

import type React from "react"
import { useState } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Captcha, useCaptcha } from "@/components/common/captcha"

const emptyForm = { name: "", email: "", phone: "", company: "", message: "" }

type FieldName = keyof typeof emptyForm

const fields: { name: Exclude<FieldName, "message">; label: string; type?: string; required?: boolean; placeholder: string }[] = [
  { name: "name", label: "Full Name", required: true, placeholder: "Enter your full name" },
  { name: "email", label: "Email Address", type: "email", required: true, placeholder: "Enter your email address" },
  { name: "phone", label: "Phone Number", type: "tel", required: true, placeholder: "Enter your phone number" },
  { name: "company", label: "Company Name", placeholder: "Enter your company name" },
]

/** "Request a Quote" form on the Contact page. */
export function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [showCaptchaError, setShowCaptchaError] = useState(false)
  const captcha = useCaptcha()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!captcha.validate()) {
      setShowCaptchaError(true)
      return
    }
    setShowCaptchaError(false)
    setIsSubmitting(true)

    // Simulated submission — replace with an API call when the backend is ready
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setSubmitted(true)
    setForm(emptyForm)
    captcha.reset()
    setIsSubmitting(false)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-10 shadow-xl">
      <div className="mb-8">
        <h2 className="mb-2 text-3xl font-bold text-foreground">Request a Quote</h2>
        <p className="text-muted-foreground">
          Get in touch with our sales team for competitive pricing, bulk orders, and custom solutions tailored to your
          needs.
        </p>
      </div>

      {submitted && (
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-vibha-green/30 bg-vibha-green/10 p-4 animate-in fade-in slide-in-from-top-2 duration-300">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-vibha-green" />
          <div>
            <p className="font-semibold text-foreground">Request Submitted!</p>
            <p className="text-sm text-muted-foreground">Our team will contact you within one business day.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {fields.map((field) => (
            <div key={field.name}>
              <Label htmlFor={field.name} className="mb-2 block text-sm font-semibold">
                {field.label}
                {field.required && " *"}
              </Label>
              <Input
                id={field.name}
                name={field.name}
                type={field.type ?? "text"}
                required={field.required}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="h-12"
              />
            </div>
          ))}
        </div>

        <div>
          <Label htmlFor="message" className="mb-2 block text-sm font-semibold">
            Message *
          </Label>
          <Textarea
            id="message"
            name="message"
            required
            rows={6}
            value={form.message}
            onChange={handleChange}
            placeholder="Enter your requirements, product inquiry, or message"
            className="resize-none"
          />
        </div>

        <Captcha state={captcha} showError={showCaptchaError} />

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="h-12 w-full bg-vibha-teal font-semibold text-white transition-all hover:bg-vibha-teal/90 hover:shadow-lg"
        >
          {isSubmitting ? (
            <>
              <span className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Sending...
            </>
          ) : (
            <>
              <Send className="mr-2 h-5 w-5" />
              Send Quote Request
            </>
          )}
        </Button>
      </form>
    </div>
  )
}
