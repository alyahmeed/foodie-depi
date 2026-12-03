import { useState } from 'react'
import { Clock3, MapPin, Phone, Plus, Store, ToggleLeft, ToggleRight, Users } from 'lucide-react'
import { PageHeader } from '../../components/DashboardLayout'
import { Modal } from '../../components/Modal'
import { useToast } from '../../context/ToastContext'

interface Branch {
  id: string
  name: string
  address: string
  phone: string
  hours: string
  manager: string
  open: boolean
}

const initialBranches: Branch[] = [
  {
    id: 'b1',
    name: 'فرع المعادي',
    address: '12 شارع 9، المعادي، القاهرة',
    phone: '0223456789',
    hours: '11:00 ص — 12:00 ص',
    manager: 'خالد منصور',
    open: true,
  },
  {
    id: 'b2',
    name: 'فرع الدقي',
    address: '3 شارع التحرير، الدقي، الجيزة',
    phone: '0234567891',
    hours: '11:00 ص — 1:00 ص',
    manager: 'مريم فؤاد',
    open: true,
  },
  {
    id: 'b3',
    name: 'فرع مدينة نصر',
    address: '20 شارع عباس العقاد، مدينة نصر',
    phone: '0245678912',
    hours: '12:00 م — 12:00 ص',
    manager: 'تيمور منصور',
    open: false,
  },
]

export function RestaurantBranchesPage() {
  const { showToast } = useToast()
  const [branches, setBranches] = useState(initialBranches)
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: '', address: '', phone: '', manager: '' })

  const toggle = (id: string) => {
    setBranches((current) =>
      current.map((branch) => (branch.id === id ? { ...branch, open: !branch.open } : branch)),
    )
    showToast('تم تحديث حالة الفرع')
  }

  const addBranch = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.name.trim() || !form.address.trim()) {
      showToast('اكتب اسم الفرع والعنوان', 'error')
      return
    }
    setBranches((current) => [
      ...current,
      {
        id: `b-${Date.now()}`,
        name: form.name.trim(),
        address: form.address.trim(),
        phone: form.phone.trim() || '—',
        hours: '11:00 ص — 12:00 ص',
        manager: form.manager.trim() || 'غير محدد',
        open: true,
      },
    ])
    setForm({ name: '', address: '', phone: '', manager: '' })
    setOpen(false)
    showToast('تمت إضافة الفرع بنجاح')
  }

  return (
    <div>
      <PageHeader
        title="الفروع"
        subtitle={`${branches.length} فروع — ${branches.filter((branch) => branch.open).length} مفتوح الآن`}
        action={
          <button type="button" onClick={() => setOpen(true)} className="btn btn-primary btn-sm">
            <Plus className="h-4 w-4" /> إضافة فرع
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {branches.map((branch) => (
          <article key={branch.id} className="card p-5">
            <div className="flex items-start justify-between gap-2">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                <Store className="h-5 w-5" />
              </span>
              <span className={`pill ${branch.open ? 'bg-positive-soft text-positive' : 'bg-danger-soft text-danger'}`}>
                {branch.open ? 'مفتوح الآن' : 'مغلق'}
              </span>
            </div>
            <h3 className="mt-3 text-base font-black">{branch.name}</h3>
            <div className="mt-3 space-y-2 text-[11px] font-bold text-muted">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {branch.address}
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" /> <span dir="ltr">{branch.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock3 className="h-3.5 w-3.5 shrink-0" /> {branch.hours}
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5 shrink-0" /> مدير الفرع: {branch.manager}
              </div>
            </div>
            <button
              type="button"
              onClick={() => toggle(branch.id)}
              className={`btn btn-sm mt-4 w-full ${branch.open ? 'btn-ghost' : 'btn-primary'}`}
            >
              {branch.open ? <ToggleLeft className="h-4 w-4" /> : <ToggleRight className="h-4 w-4" />}
              {branch.open ? 'إغلاق الفرع مؤقتًا' : 'فتح الفرع'}
            </button>
          </article>
        ))}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="إضافة فرع جديد"
        footer={
          <>
            <button type="button" onClick={() => setOpen(false)} className="btn btn-ghost flex-1">
              إلغاء
            </button>
            <button type="submit" form="branch-form" className="btn btn-primary flex-1">
              إضافة الفرع
            </button>
          </>
        }
      >
        <form id="branch-form" onSubmit={addBranch} className="space-y-4">
          <div>
            <label className="label" htmlFor="branch-name">
              اسم الفرع
            </label>
            <input
              id="branch-name"
              className="input"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="مثال: فرع المهندسين"
            />
          </div>
          <div>
            <label className="label" htmlFor="branch-address">
              العنوان
            </label>
            <input
              id="branch-address"
              className="input"
              value={form.address}
              onChange={(event) => setForm({ ...form, address: event.target.value })}
              placeholder="الشارع، الحي، المدينة"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="branch-phone">
                رقم الهاتف
              </label>
              <input
                id="branch-phone"
                dir="ltr"
                className="input text-left"
                value={form.phone}
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
                placeholder="02xxxxxxxx"
              />
            </div>
            <div>
              <label className="label" htmlFor="branch-manager">
                مدير الفرع
              </label>
              <input
                id="branch-manager"
                className="input"
                value={form.manager}
                onChange={(event) => setForm({ ...form, manager: event.target.value })}
                placeholder="اسم المدير"
              />
            </div>
          </div>
        </form>
      </Modal>
    </div>
  )
}
