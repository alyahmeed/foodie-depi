import { useState } from 'react'
import { ArrowLeft, Building2, CheckCircle2, ChefHat, Clock3, Send, ShieldCheck, Store, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useToast } from '../../context/ToastContext'
import { api } from '../../lib/api'

const types = ['برجر • ساندويتشات', 'بيتزا • باستا', 'مشويات • شاورما', 'أكل مصري • كشري', 'صحي • سلطات', 'حلويات • مقهى']

const benefits = [
  { Icon: Truck, title: 'توصيل أسرع', text: 'اربط طلباتك بعملاء جدد في منطقتك.' },
  { Icon: Clock3, title: 'إدارة لحظية', text: 'استقبل الطلبات وحدّث حالتها من لوحة واحدة.' },
  { Icon: ShieldCheck, title: 'مراجعة سريعة', text: 'فريق Foodie يراجع طلبك ويفعّل مطعمك.' },
]

export function JoinPage() {
  const { showToast } = useToast()
  const [name, setName] = useState('')
  const [owner, setOwner] = useState('')
  const [type, setType] = useState(types[0])
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const [done, setDone] = useState(false)

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    if (!name.trim() || !owner.trim() || !type.trim()) {
      setError('من فضلك أكمل اسم المطعم واسم المالك ونوع المأكولات.')
      return
    }
    setPending(true)
    try {
      await api.createJoinRequest({ name: name.trim(), owner: owner.trim(), type, emoji: '🏪', phone: phone.trim() || undefined })
      setDone(true)
      showToast('تم إرسال طلب الانضمام بنجاح، سيتم مراجعته قريبًا ✅')
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'تعذّر إرسال الطلب، حاول مرة أخرى.')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="container-page py-10">
      <Link to="/" className="mb-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-muted transition hover:text-primary">
        <ArrowLeft className="h-4 w-4 rotate-180" /> العودة للرئيسية
      </Link>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <section className="card overflow-hidden">
          <div className="border-b border-line bg-gradient-to-l from-primary-soft to-surface-white px-6 py-6">
            <span className="pill bg-primary-soft text-primary">
              <Store className="h-3.5 w-3.5" /> انضم كمطعم
            </span>
            <h1 className="mt-3 text-2xl font-black">خلي مطعمك على Foodie</h1>
            <p className="mt-1 max-w-lg text-xs font-bold leading-6 text-muted">
              ابعت بيانات مطعمك وفريق المنصة هيراجع الطلب ويضيف مطعمك للعملاء على المنصة.
            </p>
          </div>

          {done ? (
            <div className="px-6 py-12 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-positive-soft text-positive">
                <CheckCircle2 className="h-8 w-8" />
              </span>
              <h2 className="mt-4 text-xl font-black">تم استلام طلبك</h2>
              <p className="mx-auto mt-2 max-w-sm text-xs font-bold leading-6 text-muted">
                طلب انضمام «{name}» وصل لفريق Foodie. تقدر تتابع من لوحة صاحب السلسلة، وهيظهر للمراجعة فورًا.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <Link to="/" className="btn btn-primary btn-sm">
                  تصفّح المطاعم
                </Link>
                <button type="button" onClick={() => setDone(false)} className="btn btn-ghost btn-sm">
                  إرسال طلب آخر
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4 px-6 py-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="join-name">
                    اسم المطعم
                  </label>
                  <div className="relative">
                    <Store className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      id="join-name"
                      className="input ps-10"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="مثال: كافيه النخلة"
                    />
                  </div>
                </div>
                <div>
                  <label className="label" htmlFor="join-owner">
                    اسم المالك
                  </label>
                  <input
                    id="join-owner"
                    className="input"
                    value={owner}
                    onChange={(event) => setOwner(event.target.value)}
                    placeholder="مثال: محمد رشاد"
                  />
                </div>
              </div>

              <div>
                <label className="label" htmlFor="join-type">
                  نوع المأكولات
                </label>
                <select id="join-type" className="input" value={type} onChange={(event) => setType(event.target.value)}>
                  {types.map((entry) => (
                    <option key={entry} value={entry}>
                      {entry}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label" htmlFor="join-phone">
                  رقم التواصل <span className="font-bold text-muted">(اختياري)</span>
                </label>
                <input
                  id="join-phone"
                  className="input"
                  dir="ltr"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="01xxxxxxxxx"
                />
              </div>

              {error && <p className="rounded-lg bg-danger-soft px-3 py-2 text-[11px] font-bold text-danger">{error}</p>}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-line pt-4">
                <p className="text-[10px] font-bold text-muted">
                  بإرسال الطلب أنت توافق على شروط استخدام منصة Foodie.
                </p>
                <button type="submit" disabled={pending} className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60">
                  {pending ? 'جارٍ الإرسال...' : 'إرسال طلب الانضمام'}
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </section>

        <aside className="space-y-4">
          <div className="rounded-card bg-gradient-to-br from-ink to-stone-700 p-5 text-white">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-primary-container">
              <ChefHat className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-lg font-black">لوحة إدارة كاملة</h2>
            <p className="mt-1 text-[11px] font-bold leading-6 text-white/65">
              طلبات، منيو، فروع، وإعدادات الهوية البصرية لمطعمك — كل حاجة من مكان واحد.
            </p>
          </div>

          {benefits.map(({ Icon, title, text }) => (
            <div key={title} className="card flex items-start gap-3 p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-xs font-black">{title}</h3>
                <p className="mt-0.5 text-[10px] font-bold leading-5 text-muted">{text}</p>
              </div>
            </div>
          ))}

          <div className="rounded-card border border-dashed border-line bg-surface-low p-4 text-[10px] font-bold leading-6 text-muted">
            <Building2 className="mb-1 h-4 w-4 text-indigo" />
            عندك سلسلة فروع؟ اكتب اسم السلسلة في اسم المطعم، وفريق المنصة هيتواصل معاك لتجهيز باقي الفروع.
          </div>
        </aside>
      </div>
    </div>
  )
}
