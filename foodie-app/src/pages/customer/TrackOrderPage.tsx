import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowRight,
  Bike,
  Clock3,
  KeyRound,
  MapPin,
  PackageSearch,
  Phone,
  Receipt,
  RefreshCw,
  Search,
  XCircle,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { DeliveryMap } from '../../components/delivery/DeliveryMap'
import { OrderTimeline } from '../../components/delivery/OrderTimeline'
import { StarRating } from '../../components/delivery/StarRating'
import { EmptyState } from '../../components/EmptyState'
import { StatusBadge } from '../../components/StatusBadge'
import { useToast } from '../../context/ToastContext'
import { ApiError, api } from '../../lib/api'
import { initial, money } from '../../lib/format'
import type { TrackInfo } from '../../types'

const POLL_MS = 4000

export function TrackOrderPage() {
  const { id } = useParams()
  return id ? <TrackDetails id={id.toUpperCase()} /> : <TrackSearch />
}

function TrackSearch() {
  const navigate = useNavigate()
  const [value, setValue] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const clean = value.trim().replace(/^#/, '').toUpperCase()
    if (!clean) return
    navigate(`/track/${clean.startsWith('FD-') ? clean : `FD-${clean}`}`)
  }

  return (
    <div className="container-page py-14">
      <div className="mx-auto max-w-lg text-center">
        <span className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-primary-soft text-primary-container">
          <PackageSearch className="h-8 w-8" />
        </span>
        <h1 className="text-2xl font-black">تتبع طلبك</h1>
        <p className="mt-1.5 text-sm font-semibold text-muted">اكتب رقم الطلب اللي وصلك بعد التأكيد (مثلًا FD-1051).</p>
        <form onSubmit={submit} className="mt-6 flex gap-2">
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="FD-1051"
            dir="ltr"
            className="input text-center font-black tracking-wider"
            aria-label="رقم الطلب"
          />
          <button type="submit" className="btn btn-primary shrink-0">
            <Search className="h-4 w-4" /> تتبع
          </button>
        </form>
        <Link to="/orders" className="mt-4 inline-block text-xs font-extrabold text-muted hover:text-primary">
          أو افتح كل طلباتي
        </Link>
      </div>
    </div>
  )
}

function TrackDetails({ id }: { id: string }) {
  const [info, setInfo] = useState<TrackInfo | null>(null)
  const [error, setError] = useState('')
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null)

  const load = useCallback(async () => {
    try {
      const next = await api.trackOrder(id)
      setInfo(next)
      setError('')
      setUpdatedAt(new Date())
    } catch (loadError) {
      if (loadError instanceof ApiError && loadError.status === 404) setInfo(null)
      setError(loadError instanceof Error ? loadError.message : 'تعذّر تحميل حالة الطلب.')
    }
  }, [id])

  const finished = info?.status === 'delivered' || info?.status === 'rejected'

  useEffect(() => {
    void load()
  }, [load])

  // تحديث تلقائي طالما الطلب لسه شغال.
  useEffect(() => {
    if (finished) return
    const timer = window.setInterval(() => void load(), POLL_MS)
    return () => window.clearInterval(timer)
  }, [load, finished])

  if (!info) {
    return (
      <div className="container-page py-14">
        {error ? (
          <EmptyState
            icon={<PackageSearch className="h-7 w-7" />}
            title={`لم نجد الطلب #${id}`}
            text={error}
            action={
              <Link to="/track" className="btn btn-primary btn-sm">
                جرّب رقمًا آخر
              </Link>
            }
          />
        ) : (
          <div className="card h-[420px] animate-pulse bg-surface-low" />
        )}
      </div>
    )
  }

  return (
    <div className="container-page py-8">
      <Link
        to="/orders"
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-muted transition hover:text-primary"
      >
        <ArrowRight className="h-4 w-4" /> كل طلباتي
      </Link>

      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-black">تتبع الطلب #{info.id}</h1>
            <StatusBadge status={info.status} />
          </div>
          <p className="mt-1 text-xs font-bold text-muted">
            من {info.restaurantName}
            {info.address ? ` · إلى ${info.address}` : ''}
          </p>
        </div>
        <button type="button" onClick={() => void load()} className="btn btn-ghost btn-sm">
          <RefreshCw className="h-3.5 w-3.5" />
          {updatedAt ? `آخر تحديث ${updatedAt.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit', second: '2-digit' })}` : 'تحديث'}
        </button>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          {info.status === 'rejected' ? (
            <div className="card flex items-start gap-3 p-5">
              <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-danger" />
              <div>
                <h2 className="text-base font-black">اعتذر المطعم عن تنفيذ الطلب</h2>
                <p className="mt-1 text-sm font-semibold text-muted">
                  لن يتم خصم أي مبلغ. تقدر تطلب من مطعم تاني في نفس اللحظة.
                </p>
                <Link to="/" className="btn btn-primary btn-sm mt-3">
                  تصفّح المطاعم
                </Link>
              </div>
            </div>
          ) : (
            <div className="card overflow-hidden">
              <div className="relative">
                <DeliveryMap status={info.status} progress={info.courierProgress} className="aspect-[16/9]" />
                <div className="absolute end-4 top-4 rounded-2xl bg-surface-white/95 px-4 py-3 shadow-card backdrop-blur">
                  {info.status === 'delivered' ? (
                    <div className="text-sm font-black text-positive">تم التوصيل ✓</div>
                  ) : (
                    <>
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-muted">
                        <Clock3 className="h-3.5 w-3.5" /> الوصول المتوقع خلال
                      </div>
                      <div className="text-2xl font-black text-ink">
                        {info.etaMinutes} <span className="text-sm">دقيقة</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
              {info.status === 'onway' && (
                <div className="border-t border-line px-5 py-3">
                  <div className="mb-1.5 flex justify-between text-[11px] font-extrabold text-muted">
                    <span>المطعم</span>
                    <span>{info.courierProgress}% من المسافة</span>
                    <span>أنت</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-surface-low">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-primary-container to-amber-400 transition-all duration-1000"
                      style={{ width: `${info.courierProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {info.courierName && info.status !== 'rejected' && (
            <div className="card flex flex-wrap items-center gap-4 p-5">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-indigo text-lg font-black text-white">
                {initial(info.courierName)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-extrabold text-muted">مندوب التوصيل</div>
                <div className="text-base font-black">{info.courierName}</div>
                <div className="flex items-center gap-1 text-[11px] font-bold text-muted">
                  <Bike className="h-3.5 w-3.5" />
                  {info.status === 'delivered' ? 'سلّم طلبك بنجاح' : 'في الطريق إليك الآن'}
                </div>
              </div>
              {info.courierPhone && (
                <a href={`tel:${info.courierPhone}`} className="btn btn-dark btn-sm">
                  <Phone className="h-3.5 w-3.5" /> اتصل بالمندوب
                </a>
              )}
            </div>
          )}

          {info.deliveryCode && !finished && (
            <div className="card flex flex-wrap items-center gap-4 border-primary-container/40 bg-primary-soft p-5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-container text-white">
                <KeyRound className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-black">كود تسليم الطلب</div>
                <p className="text-[11px] font-bold text-muted">
                  قول الكود ده للمندوب لما يوصل، ومن غيره مش هيقدر يقفل الطلب. ما تشاركوش قبل ما تستلم.
                </p>
              </div>
              <div dir="ltr" className="flex gap-1.5">
                {info.deliveryCode.split('').map((digit, index) => (
                  <span
                    key={index}
                    className="grid h-12 w-10 place-items-center rounded-xl border-2 border-primary-container bg-surface-white text-2xl font-black text-primary"
                  >
                    {digit}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(info.canRate || info.rating) && <RatingCard info={info} onRated={load} />}
        </div>

        <aside className="space-y-5">
          <div className="card p-5">
            <h2 className="mb-4 text-sm font-black">مراحل الطلب</h2>
            {info.status === 'rejected' ? (
              <p className="text-xs font-bold text-danger">تم رفض الطلب من المطعم.</p>
            ) : (
              <OrderTimeline
                status={info.status}
                times={{
                  createdAt: info.createdAt,
                  readyAt: info.readyAt,
                  pickedUpAt: info.pickedUpAt,
                  deliveredAt: info.deliveredAt,
                }}
              />
            )}
          </div>

          <div className="card p-5">
            <h2 className="mb-3 flex items-center gap-1.5 text-sm font-black">
              <Receipt className="h-4 w-4 text-primary-container" /> ملخص الطلب
            </h2>
            <ul className="space-y-1.5 text-xs font-bold">
              {info.items.map((item, index) => (
                <li key={`${item.name}-${index}`} className="flex justify-between gap-3">
                  <span>
                    <b className="text-primary">{item.qty}×</b> {item.name}
                  </span>
                  <span className="text-muted">{money(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 space-y-1 border-t border-line pt-3 text-xs font-bold">
              <div className="flex justify-between text-muted">
                <span>رسوم التوصيل</span>
                <span>{money(info.deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-sm font-black">
                <span>الإجمالي (كاش عند الاستلام)</span>
                <span>{money(info.total)}</span>
              </div>
            </div>
            {info.address && (
              <div className="mt-3 flex items-start gap-1.5 rounded-xl bg-surface-low px-3 py-2 text-[11px] font-bold text-muted">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {info.address}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

function RatingCard({ info, onRated }: { info: TrackInfo; onRated: () => Promise<void> }) {
  const { showToast } = useToast()
  const [stars, setStars] = useState(5)
  const [comment, setComment] = useState('')
  const [sending, setSending] = useState(false)

  if (info.rating) {
    return (
      <div className="card flex flex-wrap items-center gap-3 p-5">
        <div className="flex-1">
          <div className="text-sm font-black">تقييمك للتوصيل</div>
          {info.rating.comment && <p className="mt-0.5 text-xs font-bold text-muted">"{info.rating.comment}"</p>}
        </div>
        <StarRating value={info.rating.stars} />
      </div>
    )
  }

  const submit = async () => {
    setSending(true)
    try {
      await api.rateOrder(info.id, stars, comment.trim() || undefined)
      showToast('شكرًا لتقييمك! 🌟')
      await onRated()
    } catch (rateError) {
      showToast(rateError instanceof Error ? rateError.message : 'تعذّر إرسال التقييم', 'error')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="card p-5">
      <h2 className="text-base font-black">إزاي كانت تجربة التوصيل؟</h2>
      <p className="mt-0.5 text-xs font-bold text-muted">تقييمك بيساعد {info.courierName ?? 'المندوب'} ويحسّن الخدمة.</p>
      <div className="mt-3">
        <StarRating value={stars} onChange={setStars} size="lg" />
      </div>
      <textarea
        value={comment}
        onChange={(event) => setComment(event.target.value)}
        maxLength={300}
        rows={2}
        placeholder="تعليق اختياري..."
        className="input mt-3 resize-none"
      />
      <button type="button" disabled={sending} onClick={() => void submit()} className="btn btn-primary btn-sm mt-3">
        {sending ? 'جارٍ الإرسال...' : 'إرسال التقييم'}
      </button>
    </div>
  )
}
