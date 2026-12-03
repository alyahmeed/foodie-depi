import { useMemo, useState } from 'react'
import { Pencil, Plus, Search, Trash2, UtensilsCrossed } from 'lucide-react'
import { PageHeader } from '../../components/DashboardLayout'
import { EmptyState } from '../../components/EmptyState'
import { Modal } from '../../components/Modal'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { money } from '../../lib/format'
import type { MenuItem } from '../../types'

const EMOJIS = ['🍔', '🍕', '🍣', '🍛', '🍗', '🥗', '🍰', '🥤', '🍟', '🍜']

interface FormState {
  name: string
  price: string
  category: string
  description: string
  emoji: string
}

const emptyForm: FormState = { name: '', price: '', category: '', description: '', emoji: '🍔' }

export function RestaurantMenuPage() {
  const { user } = useAuth()
  const { menuItems, addMenuItem, updateMenuItem, toggleMenuItem } = useData()
  const { showToast } = useToast()
  const restaurantId = user?.restaurantId ?? 'r1'

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('الكل')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<MenuItem | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [error, setError] = useState('')

  const menu = useMemo(
    () => menuItems.filter((item) => item.restaurantId === restaurantId),
    [menuItems, restaurantId],
  )
  const categories = useMemo(() => ['الكل', ...Array.from(new Set(menu.map((item) => item.category)))], [menu])

  const visible = menu.filter((item) => {
    const matchesCategory = category === 'الكل' || item.category === category
    const matchesQuery = !query.trim() || item.name.includes(query.trim())
    return matchesCategory && matchesQuery
  })

  const openAdd = () => {
    setEditing(null)
    setForm(emptyForm)
    setError('')
    setModalOpen(true)
  }

  const openEdit = (item: MenuItem) => {
    setEditing(item)
    setForm({
      name: item.name,
      price: String(item.price),
      category: item.category,
      description: item.description,
      emoji: item.emoji,
    })
    setError('')
    setModalOpen(true)
  }

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault()
    const price = Number(form.price)
    if (!form.name.trim()) {
      setError('اكتب اسم الصنف.')
      return
    }
    if (!price || price <= 0) {
      setError('اكتب سعرًا صحيحًا أكبر من صفر.')
      return
    }
    if (editing) {
      updateMenuItem(editing.id, {
        name: form.name.trim(),
        price,
        category: form.category.trim() || 'الوجبات',
        description: form.description.trim(),
        emoji: form.emoji,
      })
      showToast('تم تحديث الصنف بنجاح')
    } else {
      addMenuItem({
        restaurantId,
        name: form.name.trim(),
        price,
        category: form.category.trim() || 'الوجبات',
        description: form.description.trim(),
        emoji: form.emoji,
      })
      showToast('تمت إضافة الصنف للمنيو')
    }
    setModalOpen(false)
  }

  const handleDelete = (item: MenuItem) => {
    updateMenuItem(item.id, { available: false })
    showToast(`تم إخفاء «${item.name}» من المنيو`, 'info')
  }

  return (
    <div>
      <PageHeader
        title="المنيو"
        subtitle={`${menu.length} صنف — ${menu.filter((item) => item.available).length} متاح للطلب`}
        action={
          <button type="button" onClick={openAdd} className="btn btn-primary btn-sm">
            <Plus className="h-4 w-4" /> إضافة صنف
          </button>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث في المنيو..."
            className="input pe-10"
          />
        </div>
        <div className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-xl border border-line bg-surface-white p-1">
          {categories.map((entry) => (
            <button
              key={entry}
              type="button"
              onClick={() => setCategory(entry)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-extrabold transition ${
                category === entry ? 'bg-primary-soft text-primary' : 'text-muted hover:text-ink'
              }`}
            >
              {entry}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={<UtensilsCrossed className="h-7 w-7" />}
          title="لا توجد أصناف"
          text="ابدأ بإضافة أول صنف لمنيو مطعمك."
          action={
            <button type="button" onClick={openAdd} className="btn btn-primary btn-sm">
              <Plus className="h-4 w-4" /> إضافة صنف
            </button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((item) => (
            <article key={item.id} className={`card overflow-hidden ${item.available ? '' : 'opacity-70'}`}>
              <div className="relative h-32 bg-surface-container">
                <span className="absolute inset-0 grid place-items-center text-4xl">{item.emoji}</span>
                {item.image && <img src={item.image} alt="" className="relative h-full w-full object-cover" loading="lazy" />}
                <span
                  className={`absolute start-3 top-3 pill ${
                    item.available ? 'bg-positive-soft text-positive' : 'bg-danger-soft text-danger'
                  }`}
                >
                  {item.available ? 'متاح' : 'غير متاح'}
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-black">{item.name}</h3>
                  <span className="text-sm font-black text-primary">{money(item.price)}</span>
                </div>
                <p className="mt-1 line-clamp-2 min-h-[32px] text-[11px] font-semibold leading-4 text-muted">
                  {item.description || 'بدون وصف'}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="pill bg-surface-low text-muted">{item.category}</span>
                  <button
                    type="button"
                    onClick={() => toggleMenuItem(item.id)}
                    className={`pill ms-auto transition ${
                      item.available ? 'bg-positive-soft text-positive' : 'bg-surface-low text-muted'
                    }`}
                  >
                    {item.available ? 'إيقاف' : 'تفعيل'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    aria-label="تعديل"
                    className="grid h-8 w-8 place-items-center rounded-lg border border-line text-muted transition hover:border-primary-container hover:text-primary"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    aria-label="حذف"
                    className="grid h-8 w-8 place-items-center rounded-lg border border-line text-muted transition hover:border-danger hover:text-danger"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'تعديل الصنف' : 'إضافة صنف جديد'}
        footer={
          <>
            <button type="button" onClick={() => setModalOpen(false)} className="btn btn-ghost flex-1">
              إلغاء
            </button>
            <button type="submit" form="menu-form" className="btn btn-primary flex-1">
              {editing ? 'حفظ التعديلات' : 'إضافة الصنف'}
            </button>
          </>
        }
      >
        <form id="menu-form" onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="label" htmlFor="menu-name">
              اسم الصنف
            </label>
            <input
              id="menu-name"
              className="input"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="مثال: برجر دبل جبنة"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="menu-price">
                السعر (ج.م)
              </label>
              <input
                id="menu-price"
                type="number"
                min="1"
                className="input"
                value={form.price}
                onChange={(event) => setForm({ ...form, price: event.target.value })}
                placeholder="95"
              />
            </div>
            <div>
              <label className="label" htmlFor="menu-category">
                التصنيف
              </label>
              <input
                id="menu-category"
                className="input"
                value={form.category}
                onChange={(event) => setForm({ ...form, category: event.target.value })}
                placeholder="البرجر"
              />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="menu-desc">
              الوصف
            </label>
            <textarea
              id="menu-desc"
              rows={3}
              className="input resize-none"
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              placeholder="مكونات الصنف..."
            />
          </div>
          <div>
            <span className="label">الأيقونة</span>
            <div className="flex flex-wrap gap-2">
              {EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setForm({ ...form, emoji })}
                  className={`grid h-10 w-10 place-items-center rounded-lg border text-lg transition ${
                    form.emoji === emoji ? 'border-primary-container bg-primary-soft' : 'border-line bg-surface-white'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
          {error && <p className="rounded-lg bg-danger-soft px-3 py-2 text-[11px] font-bold text-danger">{error}</p>}
        </form>
      </Modal>
    </div>
  )
}
