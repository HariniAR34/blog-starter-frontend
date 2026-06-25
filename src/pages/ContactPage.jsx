import { useState } from 'react'
import toast from 'react-hot-toast'
import { sendMessage } from '../services/api.js'
import { GlassCard, SectionHeading } from '../components/UI.jsx'

const initialState = { name: '', email: '', subject: '', message: '' }

const ContactPage = () => {
  const [form, setForm] = useState(initialState)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      setSubmitting(true)
      await sendMessage(form)
      toast.success('Your message has been sent')
      setForm(initialState)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="section-shell space-y-8">
      <SectionHeading
        eyebrow="Contact"
        title="Let recruiters and visitors reach you easily"
        description="Submitted messages are stored in MongoDB and later visible in the admin dashboard."
      />

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <GlassCard>
          <form onSubmit={handleSubmit} className="grid gap-4">
            {['name', 'email', 'subject'].map((field) => (
              <input
                key={field}
                name={field}
                type={field === 'email' ? 'email' : 'text'}
                value={form[field]}
                onChange={handleChange}
                placeholder={field[0].toUpperCase() + field.slice(1)}
                className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400"
              />
            ))}
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={7}
              placeholder="Message"
              className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400"
            />
            <button type="submit" disabled={submitting} className="rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-70">
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </GlassCard>

        <GlassCard>
          <h3 className="text-2xl font-semibold text-white">What happens next?</h3>
          <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
            <li>• The message is saved in the MongoDB Messages collection.</li>
            <li>• Admin can mark it as read or delete it from the dashboard.</li>
          </ul>
        </GlassCard>
      </div>
    </div>
  )
}

export default ContactPage