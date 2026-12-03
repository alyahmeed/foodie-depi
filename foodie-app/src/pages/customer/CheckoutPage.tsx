import { useState } from 'react'
import { ArrowRight, Banknote, CreditCard, MapPin, ShieldCheck, ShoppingBag } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { EmptyState } from '../../components/EmptyState'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'
import { money } from '../../lib/format'

type Payment = 'cash' | 'card'

export function CheckoutPage() {
  const { items, meta, subtotal, deliveryFee, total, clear } = useCart()
  const { user } = useAuth()
  const { placeOrder } = useData()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [name, setName] = useState(user?.name ?? '')
  const [phone, setPhone] = useState(user?.phone ?? '')
  const [address, setAddress] = useState('')
  const [note, setNote] = useState('')
  const [payment, setPayment] = useState<Payment>('cash')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (items.length === 0) {
    return (
      <div className="container-page py-14">
        <EmptyState
          icon={<ShoppingBag className="h-7 w-7" />}
          title="سلتك فارغة"
          text="أضف بعض الوجبات من المطاعم أولًا ثم أكمل الطلب."
          action={
            <Link to="/" className="btn btn-primary btn-sm">
              تصفّح المطاعم
            </Link>
          }
        />
      </div>
    )
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('من فضلك أكمل الاسم ورقم الهاتف والعنوان.')
      return
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('رقم الهاتف غير صحيح.')
      return
    }
    if (!meta) {
      setError('حدث خطأ في بيانات السلة، أعد المحاولة.')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      const order = await placeOrder({
        items,
        meta,
        customerName: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        note: note.trim() || undefined,
        total,
      })
      clear()
      showToast(`تم تأكيد طلبك رقم ${order.id} بنجاح 🎉`)
      navigate(`/track/${order.id}`)
    } catch (orderError) {
      setError(orderError instanceof Error ? orderError.message : 'تعذّر إرسال الطلب، حاول مرة أخرى.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container-page py-8">
      <Link to="/" className="mb-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-muted transition hover:text-primary">
        <ArrowRight className="h-4 w-4" /> متابعة التسوق
      </Link>
      <h1 className="text-2xl font-black">إتمام الطلب</h1>
      <p className="mt-1 text-xs font-bold text-muted">راجع بياناتك واختر طريقة الدفع المناسبة.</p>

      <form onSubmit={handleSubmit} className="mt-6 grid items-start gap-5 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <section className="card p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-black">
              <MapPin className="h-4 w-4 text-primary-container" /> بيانات التوصيل
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="checkout-name">
                  الاسم بالكامل
                </label>
                <input
                  id="checkout-name"
                  className="input"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="مثال: أحمد محمود"
                />
              </div>
              <div>
                <label className="label" htmlFor="checkout-phone">
                  رقم الهاتف
                </label>
                <input
                  id="checkout-phone"
                  className="input"
                  dir="ltr"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="01xxxxxxxxx"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="label" htmlFor="checkout-address">
                العنوان بالتفصيل
              </label>
              <input
                id="checkout-address"
                className="input"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                placeholder="الشارع، المبنى، الدور، المدينة"
              />
            </div>
            <div className="mt-4">
              <label className="label" htmlFor="checkout-note">
                ملاحظات (اختياري)
              </label>
              <textarea
                id="checkout-note"
                className="input resize-none"
                rows={2}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="مثال: بدون بصل، اتصل عند الوصول"
              />
            </div>
          </section>

          <section className="card p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-black">
              <CreditCard className="h-4 w-4 text-primary-container" /> طريقة الدفع
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPayment('cash')}
                className={`flex items-center gap-3 rounded-xl border p-4 text-start transition ${
                  payment === 'cash'
                    ? 'border-primary-container bg-primary-soft'
                    : 'border-line bg-surface-white hover:border-primary-container/50'
                }`}
              >
                <Banknote className="h-5 w-5 text-primary" />
                <span>
                  <span className="block text-sm font-black">نقدًا عند الاستلام</span>
                  <span className="block text-[10px] font-bold text-muted">ادفع للمندوب عند التسليم</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPayment('card')}
                className={`flex items-center gap-3 rounded-xl border p-4 text-start transition ${
                  payment === 'card'
                    ? 'border-primary-container bg-primary-soft'
                    : 'border-line bg-surface-white hover:border-primary-container/50'
                }`}
              >
                <CreditCard className="h-5 w-5 text-indigo" />
                <span>
                  <span className="block text-sm font-black">بطاقة (تجريبي)</span>
                  <span className="block text-[10px] font-bold text-muted">دفع محاكاة بدون خصم حقيقي</span>
                </span>
              </button>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] font-bold text-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-positive" /> بياناتك محفوظة ولن تُستخدم إلا لإتمام الطلب.
            </p>
          </section>
        </div>

        <aside className="card overflow-hidden lg:sticky lg:top-24">
          <div className="border-b border-line px-5 py-4">
            <h2 className="text-sm font-black">ملخص الطلب</h2>
            {meta && <p className="mt-1 text-[11px] font-bold text-muted">من {meta.restaurantName}</p>}
          </div>
          <div className="max-h-64 overflow-y-auto px-5">
            {items.map((line) => (
              <div key={line.id} className="flex items-center gap-3 border-b border-line py-3 last:border-0">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-surface-container">
                  <span className="absolute inset-0 grid place-items-center text-lg">{line.emoji}</span>
                  {line.image && <img src={line.image} alt="" className="relative h-full w-full object-cover" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-extrabold">{line.name}</div>
                  <div className="text-[10px] font-bold text-muted">الكمية: {line.qty}</div>
                </div>
                <span className="text-xs font-black">{money(line.price * line.qty)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-line px-5 py-4">
            <div className="mb-2 flex justify-between text-xs font-bold text-muted">
              <span>المجموع الفرعي</span>
              <span>{money(subtotal)}</span>
            </div>
            <div className="mb-3 flex justify-between text-xs font-bold text-muted">
              <span>رسوم التوصيل</span>
              <span>{deliveryFee === 0 ? <b className="text-positive">مجاني</b> : money(deliveryFee)}</span>
            </div>
            <div className="mb-4 flex justify-between border-t border-dashed border-line pt-3 text-base font-black">
              <span>الإجمالي</span>
              <span>{money(total)}</span>
            </div>
            {error && <p className="mb-3 rounded-lg bg-danger-soft px-3 py-2 text-[11px] font-bold text-danger">{error}</p>}
            <button type="submit" disabled={submitting} className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? 'جارٍ إرسال الطلب...' : 'تأكيد الطلب'}
            </button>
          </div>
        </aside>
      </form>
    </div>
  )
}
