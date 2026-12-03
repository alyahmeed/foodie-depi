import { useState } from 'react'
import { Bike, Check, Clock3, Palette, Save, ShieldCheck, Store } from 'lucide-react'
import { PageHeader } from '../../components/DashboardLayout'
import { useToast } from '../../context/ToastContext'

const themes = [
  { id: 'ember', name: 'Ember', caption: 'برتقالي دافئ', from: 'from-orange-500', to: 'to-rose-500' },
  { id: 'forest', name: 'Forest', caption: 'أخضر طبيعي', from: 'from-emerald-500', to: 'to-teal-600' },
  { id: 'royal', name: 'Royal', caption: 'بنفسجي فاخر', from: 'from-indigo-500', to: 'to-purple-600' },
  { id: 'ocean', name: 'Ocean', caption: 'أزرق هادئ', from: 'from-sky-500', to: 'to-blue-600' },
  { id: 'sunset', name: 'Sunset', caption: 'وردي حيوي', from: 'from-pink-500', to: 'to-orange-400' },
  { id: 'carbon', name: 'Carbon', caption: 'أسود أنيق', from: 'from-stone-700', to: 'to-stone-900' },
]

export function RestaurantSettingsPage() {
  const { showToast } = useToast()
  const [theme, setTheme] = useState('ember')
  const [form, setForm] = useState({
    name: 'برجر ستيشن',
    cuisine: 'برجر أمريكي • بطاطس مقرمشة • مشروبات',
    phone: '0223456789',
    address: '12 شارع 9، المعادي، القاهرة',
    deliveryTime: '25',
    deliveryFee: '15',
    minOrder: '50',
    openHour: '11:00',
    closeHour: '00:00',
  })

  const save = (event: React.FormEvent) => {
    event.preventDefault()
    showToast('تم حفظ إعدادات المطعم بنجاح')
  }

  return (
    <div>
      <PageHeader title="الإعدادات" subtitle="بيانات المطعم، التوصيل، والهوية البصرية" />

      <form onSubmit={save} className="grid items-start gap-5 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5">
          <section className="card p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-black">
              <Store className="h-4 w-4 text-primary-container" /> بيانات المطعم
            </h2>
            <div className="space-y-4">
              <div>
                <label className="label" htmlFor="settings-name">
                  اسم المطعم
                </label>
                <input
                  id="settings-name"
                  className="input"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                />
              </div>
              <div>
                <label className="label" htmlFor="settings-cuisine">
                  الوصف / نوع المطبخ
                </label>
                <input
                  id="settings-cuisine"
                  className="input"
                  value={form.cuisine}
                  onChange={(event) => setForm({ ...form, cuisine: event.target.value })}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="settings-phone">
                    رقم الهاتف
                  </label>
                  <input
                    id="settings-phone"
                    dir="ltr"
                    className="input text-left"
                    value={form.phone}
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  />
                </div>
                <div>
                  <label className="label" htmlFor="settings-address">
                    العنوان
                  </label>
                  <input
                    id="settings-address"
                    className="input"
                    value={form.address}
                    onChange={(event) => setForm({ ...form, address: event.target.value })}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="card p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-black">
              <Bike className="h-4 w-4 text-primary-container" /> إعدادات التوصيل
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="label" htmlFor="settings-time">
                  وقت التوصيل (دقيقة)
                </label>
                <input
                  id="settings-time"
                  type="number"
                  className="input"
                  value={form.deliveryTime}
                  onChange={(event) => setForm({ ...form, deliveryTime: event.target.value })}
                />
              </div>
              <div>
                <label className="label" htmlFor="settings-fee">
                  رسوم التوصيل (ج.م)
                </label>
                <input
                  id="settings-fee"
                  type="number"
                  className="input"
                  value={form.deliveryFee}
                  onChange={(event) => setForm({ ...form, deliveryFee: event.target.value })}
                />
              </div>
              <div>
                <label className="label" htmlFor="settings-min">
                  الحد الأدنى للطلب
                </label>
                <input
                  id="settings-min"
                  type="number"
                  className="input"
                  value={form.minOrder}
                  onChange={(event) => setForm({ ...form, minOrder: event.target.value })}
                />
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="settings-open">
                  وقت الفتح
                </label>
                <div className="relative">
                  <Clock3 className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    id="settings-open"
                    type="time"
                    className="input pe-10"
                    value={form.openHour}
                    onChange={(event) => setForm({ ...form, openHour: event.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="label" htmlFor="settings-close">
                  وقت الإغلاق
                </label>
                <div className="relative">
                  <Clock3 className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    id="settings-close"
                    type="time"
                    className="input pe-10"
                    value={form.closeHour}
                    onChange={(event) => setForm({ ...form, closeHour: event.target.value })}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-5">
          <section className="card p-5">
            <h2 className="mb-1 flex items-center gap-2 text-sm font-black">
              <Palette className="h-4 w-4 text-primary-container" /> هوية المطعم (White-label)
            </h2>
            <p className="mb-4 text-[11px] font-bold text-muted">اختر لون الهوية الذي يظهر لعملائك في صفحة المطعم.</p>
            <div className="grid grid-cols-2 gap-2.5">
              {themes.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setTheme(entry.id)}
                  className={`relative overflow-hidden rounded-xl border-2 p-3 text-start transition ${
                    theme === entry.id ? 'border-primary-container' : 'border-line hover:border-primary-container/40'
                  }`}
                >
                  <span className={`mb-2 block h-8 rounded-lg bg-gradient-to-br ${entry.from} ${entry.to}`} />
                  <span className="block text-[11px] font-black">{entry.name}</span>
                  <span className="block text-[9px] font-bold text-muted">{entry.caption}</span>
                  {theme === entry.id && (
                    <span className="absolute end-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-primary-container text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>

          <section className="card p-5">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-black">
              <ShieldCheck className="h-4 w-4 text-positive" /> إعدادات الحساب
            </h2>
            <ul className="space-y-2 text-[11px] font-bold text-muted">
              <li className="flex justify-between">
                <span>البريد الإلكتروني</span>
                <b className="text-ink" dir="ltr">
                  admin@foodie.eg
                </b>
              </li>
              <li className="flex justify-between">
                <span>نوع الحساب</span>
                <b className="text-ink">مدير مطعم</b>
              </li>
              <li className="flex justify-between">
                <span>حالة التوثيق</span>
                <b className="text-positive">موثّق</b>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => showToast('رابط تغيير كلمة المرور أُرسل للبريد', 'info')}
              className="btn btn-ghost btn-sm mt-4 w-full"
            >
              تغيير كلمة المرور
            </button>
          </section>

          <button type="submit" className="btn btn-primary w-full">
            <Save className="h-4 w-4" /> حفظ الإعدادات
          </button>
        </div>
      </form>
    </div>
  )
}
