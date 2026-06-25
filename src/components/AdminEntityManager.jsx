import { useCallback, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { GlassCard, SearchInput } from './UI.jsx'

const buildFormData = (formState, fileKey) => {
  const formData = new FormData()

  Object.entries(formState).forEach(([key, value]) => {
    if (value === undefined || value === null) return
    if (Array.isArray(value)) {
      formData.append(key, value.join(','))
      return
    }
    if (key === fileKey && value instanceof File) {
      formData.append(key, value)
      return
    }
    formData.append(key, value)
  })

  return formData
}

const AdminEntityManager = ({
  title,
  description,
  fields,
  fileKey = 'image',
  initialValues,
  loadItems,
  onCreate,
  onUpdate,
  onDelete,
  renderPreview,
}) => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [editingItem, setEditingItem] = useState(null)
  const [formState, setFormState] = useState(initialValues)

  const fetchItems = useCallback(async () => {
    setLoading(true)
    try {
      const data = await loadItems()
      setItems(Array.isArray(data) ? data : data?.items || data?.blogs || data?.projects || data?.certificates || [])
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
      setItems([])
    } finally {
      setLoading(false)
    }
  }, [loadItems])

  useEffect(() => {
    // Data fetching is intentionally effect-driven here because this component owns CRUD state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchItems()
  }, [fetchItems])

  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        if (!search) return true
        const searchable = JSON.stringify(item).toLowerCase()
        return searchable.includes(search.toLowerCase())
      }),
    [items, search]
  )

  const handleChange = (event) => {
    const { name, value, type, checked, files } = event.target

    if (type === 'checkbox') {
      setFormState((current) => ({ ...current, [name]: checked }))
      return
    }

    if (type === 'file') {
      setFormState((current) => ({ ...current, [name]: files?.[0] || null }))
      return
    }

    setFormState((current) => ({ ...current, [name]: value }))
  }

  const resetForm = () => {
    setEditingItem(null)
    setFormState(initialValues)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      const payload = buildFormData(formState, fileKey)
      if (editingItem) {
        await onUpdate(editingItem._id, payload)
        toast.success(`${title} updated`)
      } else {
        await onCreate(payload)
        toast.success(`${title} created`)
      }
      await fetchItems()
      resetForm()
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setFormState(
      fields.reduce(
        (accumulator, field) => ({
          ...accumulator,
          [field.name]: field.type === 'checkbox' ? Boolean(item[field.name]) : item[field.name] || '',
        }),
        { ...initialValues }
      )
    )
  }

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete this ${title.toLowerCase()}?`)) return
    try {
      await onDelete(item._id)
      toast.success(`${title} deleted`)
      await fetchItems()
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  return (
    <div className="section-shell">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Management</p>
          <h1 className="mt-2 text-3xl font-bold text-white">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">{description}</p>
        </div>
        <div className="w-full lg:max-w-sm">
          <SearchInput value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${title.toLowerCase()}`} />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <GlassCard>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-white">{editingItem ? `Edit ${title}` : `Add ${title}`}</h2>
              {editingItem ? (
                <button type="button" onClick={resetForm} className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
                  Cancel
                </button>
              ) : null}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {fields.map((field) => (
                <label key={field.name} className="space-y-2 md:col-span-1" style={field.span ? { gridColumn: `span ${field.span}` } : undefined}>
                  <span className="text-sm font-medium text-slate-300">{field.label}</span>
                  {field.type === 'textarea' ? (
                    <textarea
                      name={field.name}
                      value={formState[field.name]}
                      onChange={handleChange}
                      rows={field.rows || 5}
                      className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-sky-400"
                    />
                  ) : field.type === 'file' ? (
                    <input
                      type="file"
                      name={field.name}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-slate-300 outline-none file:mr-4 file:rounded-full file:border-0 file:bg-sky-500 file:px-4 file:py-2 file:text-white"
                    />
                  ) : field.type === 'checkbox' ? (
                    <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3">
                      <input type="checkbox" name={field.name} checked={Boolean(formState[field.name])} onChange={handleChange} />
                      <span className="text-sm text-slate-300">{field.helper || 'Toggle value'}</span>
                    </div>
                  ) : (
                    <input
                      type={field.type || 'text'}
                      name={field.name}
                      value={formState[field.name]}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-sky-400"
                    />
                  )}
                </label>
              ))}
            </div>

            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
              <Plus className="h-4 w-4" />
              {editingItem ? `Update ${title}` : `Create ${title}`}
            </button>
          </form>
        </GlassCard>

        <div className="space-y-4">
          {loading ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-300">Loading {title.toLowerCase()}...</div>
          ) : filteredItems.length ? (
            filteredItems.map((item) => (
              <GlassCard key={item._id} className="space-y-4">
                {renderPreview ? renderPreview(item) : null}
                <div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{item.description || item.content || item.issuer || item.subject}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={() => handleEdit(item)} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
                    <Pencil className="h-4 w-4" />
                    Edit
                  </button>
                  <button type="button" onClick={() => handleDelete(item)} className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 px-4 py-2 text-sm text-rose-200 transition hover:bg-rose-500/10">
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </GlassCard>
            ))
          ) : (
            <div className="rounded-3xl border border-dashed border-white/15 bg-white/5 p-8 text-center text-slate-300">No {title.toLowerCase()} found.</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminEntityManager