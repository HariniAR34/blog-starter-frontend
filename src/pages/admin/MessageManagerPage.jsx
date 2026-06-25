import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Check, Trash2 } from 'lucide-react'
import { fetchMessages, deleteMessage, updateMessage } from '../../services/api.js'
import { GlassCard, SectionHeading } from '../../components/UI.jsx'

const MessageManagerPage = () => {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)

  const loadMessages = async () => {
    try {
      setLoading(true)
      const data = await fetchMessages()
      setMessages(data)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Messages are loaded on mount so the admin dashboard reflects live inbox state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadMessages()
  }, [])

  const markRead = async (message) => {
    try {
      await updateMessage(message._id, { readStatus: true })
      toast.success('Marked as read')
      await loadMessages()
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  const remove = async (message) => {
    if (!window.confirm('Delete this message?')) return
    try {
      await deleteMessage(message._id)
      toast.success('Message deleted')
      await loadMessages()
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  return (
    <div className="section-shell space-y-8">
      <SectionHeading
        eyebrow="Messages"
        title="Contact submissions from visitors"
        description="Messages can be marked as read or removed after follow-up."
      />

      {loading ? (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-300">Loading messages...</div>
      ) : messages.length ? (
        <div className="grid gap-4">
          {messages.map((message) => (
            <GlassCard key={message._id} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-white">{message.subject}</h3>
                  <p className="text-sm text-slate-300">{message.name} · {message.email}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${message.readStatus ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'}`}>
                  {message.readStatus ? 'Read' : 'Unread'}
                </span>
              </div>
              <p className="text-sm leading-7 text-slate-300">{message.message}</p>
              <div className="flex flex-wrap gap-3">
                {!message.readStatus ? (
                  <button type="button" onClick={() => markRead(message)} className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 px-4 py-2 text-sm text-emerald-200 transition hover:bg-emerald-500/10">
                    <Check className="h-4 w-4" />
                    Mark as read
                  </button>
                ) : null}
                <button type="button" onClick={() => remove(message)} className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 px-4 py-2 text-sm text-rose-200 transition hover:bg-rose-500/10">
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      ) : (
        <GlassCard>
          <p className="text-slate-300">No messages yet.</p>
        </GlassCard>
      )}
    </div>
  )
}

export default MessageManagerPage