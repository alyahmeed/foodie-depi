import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Banknote,
  Bike,
  CheckCircle2,
  History,
  KeyRound,
  LogOut,
  MapPin,
  Navigation,
  PackageCheck,
  Pause,
  Phone,
  Play,
  Power,
  RefreshCw,
  Star,
  Store,
  Undo2,
  Wallet,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { DeliveryMap } from '../../components/delivery/DeliveryMap'
import { StarRating } from '../../components/delivery/StarRating'
import { EmptyState } from '../../components/EmptyState'
import { Modal } from '../../components/Modal'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { api } from '../../lib/api'
import { initial, isToday, money, timeLabel } from '../../lib/format'
import type { Order } from '../../types'

type Tab = 'active' | 'available' | 'history'

const POLL_MS = 6000
const SIM_STEP_MS = 3000
const SIM_STEP = 8
const DEFAULT_FEE = 15
const ONLINE_KEY = 'foodie.courier.online'

const feeOf = (order: Order) => order.deliveryFee ?? DEFAULT_FEE

export function CourierPage() {
  const { user, logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [online, setOnline] = useState(() => localStorage.getItem(ONLINE_KEY) !== 'false')
  const [tab, setTab] = useState<Tab>('active')
  const [available, setAvailable] = useState<Order[]>([])
  const [mine, setMine] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [deliverTarget, setDeliverTarget] = useState<Order | null>(null)
  const tabChosen = useRef(false)

  const load = useCallback(async () => {
    try {
      const [pool, own] = await Promise.all([api.getAvailableOrders(), api.getMyDeliveries()])
      setAvailable(pool)
      setMine(own)
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'تعذّر تحميل الطلبات', 'error')
    } finally {
      setLoading(false)
    }
  }, [showToast])

  useEffect(() => {
    void load()
    const timer = window.setInterval(() => void load(), POLL_MS)
    return () => window.clearInterval(timer)
  }, [load])

  useEffect(() => {
    localStorage.setItem(ONLINE_KEY, String(online))
  }, [online])

  const active = useMemo(() => mine.filter((order) => order.status === 'onway'), [mine])
  const delivered = useMemo(
    () =>
      mine
        .filter((order) => order.status === 'delivered')
        .sort((a, b) => (Date.parse(b.deliveredAt ?? '') || 0) - (Date.parse(a.deliveredAt ?? '') || 0)),
    [mine],
  )

  // أول تحميل: افتح التبويب المناسب تلقائيًا.
  useEffect(() => {
    if (loading || tabChosen.current) return
    tabChosen.current = true
    setTab(active.length > 0 ? 'active' : 'available')
  }, [loading, active.length])

  const stats = useMemo(() => {
    const today = delivered.filter((order) => isToday(order.deliveredAt))
    const ratings = delivered.map((order) => order.rating?.stars).filter((stars): stars is number => !!stars)
    return {
      todayCount: today.length,
      todayEarnings: today.reduce((sum, order) => sum + feeOf(order), 0),
      totalEarnings: delivered.reduce((sum, order) => sum + feeOf(order), 0),
      rating: ratings.length ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1) : '—',
    }
  }, [delivered])

  const claim = async (order: Order) => {
    setBusyId(order.id)
    try {
      await api.claimOrder(order.id)
      showToast(`استلمت الطلب #${order.id} — اتجه للمطعم 🛵`)
      setTab('active')
      await load()
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'تعذّر استلام الطلب', 'error')
      await load()
    } finally {
      setBusyId(null)
    }
  }

  const release = async (order: Order) => {
    if (!window.confirm(`متأكد إنك عايز تعتذر عن الطلب #${order.id}؟ هيرجع لقائمة الطلبات المتاحة.`)) return
    setBusyId(order.id)
    try {
      await api.releaseOrder(order.id)
      showToast('تم إرجاع الطلب لقائمة الطلبات المتاحة', 'info')
      await load()
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'تعذّر إرجاع الطلب', 'error')
    } finally {
      setBusyId(null)
    }
  }

  const tabs: { id: Tab; label: string; count: number; Icon: typeof Bike }[] = [
    { id: 'active', label: 'الطلب الحالي', count: active.length, Icon: Navigation },
    { id: 'available', label: 'طلبات متاحة', count: available.length, Icon: PackageCheck },
    { id: 'history', label: 'السجل', count: delivered.length, Icon: History },
  ]

  return (
    <div className="min-h-screen bg-canvas">
      <header className="bg-ink text-white">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-5 py-4">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-indigo text-base font-black">
            {initial(user?.name ?? '')}
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="text-[10px] font-bold text-white/55">Foodie · تطبيق المندوب</div>
            <div className="truncate text-base font-black">{user?.name}</div>
          </div>
          <button
            type="button"
            onClick={() => {
              setOnline((value) => !value)
              showToast(online ? 'أنت الآن غير متاح لاستلام طلبات' : 'أنت الآن متاح لاستلام الطلبات', 'info')
            }}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-black transition ${
              online ? 'bg-positive text-white' : 'bg-white/10 text-white/70'
            }`}
          >
            <Power className="h-3.5 w-3.5" /> {online ? 'متاح' : 'غير متاح'}
          </button>
          <button
            type="button"
            aria-label="تسجيل الخروج"
            onClick={() => {
              logout()
              navigate('/login')
            }}
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 text-white/70 transition hover:text-white"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-2 px-5 pb-5 sm:grid-cols-4">
          {[
            { label: 'توصيلات اليوم', value: String(stats.todayCount), Icon: CheckCircle2 },
            { label: 'أرباح اليوم', value: money(stats.todayEarnings), Icon: Banknote },
            { label: 'إجمالي الأرباح', value: money(stats.totalEarnings), Icon: Wallet },
            { label: 'تقييمك', value: stats.rating, Icon: Star },
          ].map(({ label, value, Icon }) => (
            <div key={label} className="rounded-2xl bg-white/[0.07] px-3.5 py-3">
              <Icon className="mb-1 h-4 w-4 text-primary-container" />
              <div className="text-lg font-black">{value}</div>
              <div className="text-[10px] font-bold text-white/55">{label}</div>
            </div>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-5">
        <div className="mb-4 flex items-center gap-2">
          <div className="no-scrollbar flex flex-1 gap-1 overflow-x-auto rounded-xl border border-line bg-surface-white p-1">
            {tabs.map(({ id, label, count, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-extrabold transition ${
                  tab === id ? 'bg-primary-container text-white' : 'text-muted hover:bg-surface-low hover:text-ink'
                }`}
              >
                <Icon className="hidden h-3.5 w-3.5 sm:block" /> {label}
                {count > 0 && (
                  <span
                    className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] ${
                      tab === id ? 'bg-white text-primary' : 'bg-surface-low'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="تحديث"
            onClick={() => void load()}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-white text-muted transition hover:text-primary"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>

        {loading ? (
          <div className="card h-64 animate-pulse bg-surface-low" />
        ) : tab === 'active' ? (
          active.length === 0 ? (
            <EmptyState
              icon={<Bike className="h-7 w-7" />}
              title="مفيش طلب معاك دلوقتي"
              text="استلم طلب من قائمة الطلبات المتاحة وابدأ التوصيل."
              action={
                <button type="button" onClick={() => setTab('available')} className="btn btn-primary btn-sm">
                  عرض الطلبات المتاحة ({available.length})
                </button>
              }
            />
          ) : (
            <div className="grid gap-4">
              {active.map((order) => (
                <ActiveDelivery
                  key={order.id}
                  order={order}
                  busy={busyId === order.id}
                  onDeliver={() => setDeliverTarget(order)}
                  onRelease={() => void release(order)}
                  onProgress={(next) =>
                    setMine((list) => list.map((entry) => (entry.id === next.id ? { ...entry, ...next } : entry)))
                  }
                />
              ))}
            </div>
          )
        ) : tab === 'available' ? (
          !online ? (
            <EmptyState
              icon={<Power className="h-7 w-7" />}
              title="أنت غير متاح حاليًا"
              text="فعّل حالة «متاح» من الأعلى علشان تشوف الطلبات الجاهزة للاستلام."
              action={
                <button type="button" onClick={() => setOnline(true)} className="btn btn-primary btn-sm">
                  <Power className="h-3.5 w-3.5" /> اجعلني متاحًا
                </button>
              }
            />
          ) : available.length === 0 ? (
            <EmptyState
              icon={<PackageCheck className="h-7 w-7" />}
              title="لا توجد طلبات جاهزة الآن"
              text="أول ما مطعم يجهّز طلب هيظهر هنا تلقائيًا."
            />
          ) : (
            <div className="grid gap-3">
              {active.length > 0 && (
                <p className="rounded-xl bg-warning-soft px-4 py-2.5 text-[11px] font-bold text-warning">
                  معاك طلب في الطريق — سلّمه الأول قبل ما تستلم طلب جديد.
                </p>
              )}
              {available.map((order) => (
                <AvailableCard
                  key={order.id}
                  order={order}
                  disabled={active.length > 0 || busyId !== null}
                  busy={busyId === order.id}
                  onClaim={() => void claim(order)}
                />
              ))}
            </div>
          )
        ) : delivered.length === 0 ? (
          <EmptyState icon={<History className="h-7 w-7" />} title="لسه ما وصّلتش طلبات" text="الطلبات اللي هتسلّمها هتظهر هنا." />
        ) : (
          <div className="card divide-y divide-line">
            {delivered.map((order) => (
              <div key={order.id} className="flex items-center gap-3 px-4 py-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-positive-soft text-positive">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-sm font-black">
                    #{order.id} <span className="truncate text-xs font-bold text-muted">· {order.restaurantName}</span>
                  </div>
                  <div className="truncate text-[11px] font-bold text-muted">
                    {timeLabel(order.deliveredAt)} · {order.address}
                  </div>
                </div>
                <div className="text-end">
                  <div className="text-sm font-black text-positive">+{money(feeOf(order))}</div>
                  {order.rating ? (
                    <StarRating value={order.rating.stars} size="sm" />
                  ) : (
                    <span className="text-[10px] font-bold text-muted">بدون تقييم</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <Link to="/" className="mt-6 block text-center text-[11px] font-extrabold text-muted hover:text-primary">
          العودة للموقع
        </Link>
      </main>

      <DeliverModal
        key={deliverTarget?.id ?? 'none'}
        order={deliverTarget}
        onClose={() => setDeliverTarget(null)}
        onDone={async () => {
          setDeliverTarget(null)
          setTab('history')
          await load()
        }}
      />
    </div>
  )
}

function AvailableCard({
  order,
  disabled,
  busy,
  onClaim,
}: {
  order: Order
  disabled: boolean
  busy: boolean
  onClaim: () => void
}) {
  const itemsCount = order.items.reduce((sum, item) => sum + item.qty, 0)
  return (
    <article className="card animate-rise p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[11px] font-extrabold text-muted">#{order.id} · جاهز {timeLabel(order.readyAt) || 'الآن'}</div>
          <div className="mt-0.5 flex items-center gap-1.5 text-base font-black">
            <Store className="h-4 w-4 text-primary-container" /> {order.restaurantName}
          </div>
        </div>
        <div className="rounded-xl bg-positive-soft px-3 py-1.5 text-center">
          <div className="text-[10px] font-extrabold text-positive">ربحك</div>
          <div className="text-sm font-black text-positive">{money(feeOf(order))}</div>
        </div>
      </div>
      <div className="mt-3 flex items-start gap-1.5 text-xs font-bold text-muted">
        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {order.address}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
        <span className="text-[11px] font-bold text-muted">
          {itemsCount} صنف · تحصيل {money(order.total)} كاش
        </span>
        <button type="button" disabled={disabled} onClick={onClaim} className="btn btn-primary btn-sm">
          <Bike className="h-3.5 w-3.5" /> {busy ? 'جارٍ الاستلام...' : 'استلام الطلب'}
        </button>
      </div>
    </article>
  )
}

/** الطلب الجاري مع محاكاة GPS: كل 3 ثواني يتقدم المندوب ويبعت موقعه للسيرفر. */
function ActiveDelivery({
  order,
  busy,
  onDeliver,
  onRelease,
  onProgress,
}: {
  order: Order
  busy: boolean
  onDeliver: () => void
  onRelease: () => void
  onProgress: (order: Order) => void
}) {
  const { showToast } = useToast()
  const [driving, setDriving] = useState(false)
  const progress = order.courierProgress ?? 0
  const progressRef = useRef(progress)
  const onProgressRef = useRef(onProgress)
  useEffect(() => {
    progressRef.current = progress
    onProgressRef.current = onProgress
  })

  const push = useCallback(
    async (next: number) => {
      try {
        const updated = await api.updateCourierLocation(order.id, { progress: next })
        progressRef.current = updated.courierProgress ?? next
        onProgressRef.current(updated)
      } catch (error) {
        setDriving(false)
        showToast(error instanceof Error ? error.message : 'تعذّر إرسال الموقع', 'error')
      }
    },
    [order.id, showToast],
  )

  useEffect(() => {
    if (!driving) return
    const timer = window.setInterval(() => {
      const next = Math.min(95, progressRef.current + SIM_STEP)
      void push(next)
      if (next >= 95) {
        setDriving(false)
        showToast('وصلت لعنوان العميل 📍 اطلب منه كود التسليم', 'info')
      }
    }, SIM_STEP_MS)
    return () => window.clearInterval(timer)
  }, [driving, push, showToast])

  return (
    <article className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-low/60 px-4 py-3">
        <div className="text-sm font-black">
          #{order.id} <span className="text-xs font-bold text-muted">· استلمته {timeLabel(order.pickedUpAt)}</span>
        </div>
        <span className="pill bg-indigo-soft text-indigo">
          <Bike className="h-3.5 w-3.5" /> في الطريق
        </span>
      </div>

      <DeliveryMap status="onway" progress={progress} className="aspect-[16/8]" />

      <div className="space-y-4 p-4">
        <div>
          <div className="mb-1.5 flex justify-between text-[11px] font-extrabold text-muted">
            <span>{order.restaurantName}</span>
            <span>{progress}%</span>
            <span>العميل</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-surface-low">
            <div
              className="h-full rounded-full bg-gradient-to-l from-indigo to-primary-container transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-surface-low p-3">
            <div className="text-[10px] font-extrabold text-muted">العميل</div>
            <div className="text-sm font-black">{order.customerName}</div>
            <div className="mt-1 flex items-start gap-1 text-[11px] font-bold text-muted">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {order.address}
            </div>
            <a href={`tel:${order.phone}`} className="mt-2 inline-flex items-center gap-1 text-[11px] font-black text-primary" dir="ltr">
              <Phone className="h-3.5 w-3.5" /> {order.phone}
            </a>
          </div>
          <div className="rounded-xl bg-surface-low p-3">
            <div className="text-[10px] font-extrabold text-muted">الأصناف</div>
            <ul className="mt-1 space-y-0.5 text-[11px] font-bold">
              {order.items.map((item, index) => (
                <li key={`${item.name}-${index}`}>
                  <b className="text-primary">{item.qty}×</b> {item.name}
                </li>
              ))}
            </ul>
            <div className="mt-2 text-xs font-black">حصّل كاش: {money(order.total)}</div>
          </div>
        </div>

        {order.note && (
          <p className="rounded-lg bg-warning-soft px-3 py-2 text-[11px] font-bold text-warning">ملاحظة العميل: {order.note}</p>
        )}

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setDriving((value) => !value)}
            className={`btn btn-sm ${driving ? 'btn-dark' : 'btn-ghost'}`}
          >
            {driving ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {driving ? 'إيقاف المحاكاة' : 'ابدأ الرحلة (محاكاة GPS)'}
          </button>
          <button type="button" onClick={onDeliver} disabled={busy} className="btn btn-primary btn-sm">
            <KeyRound className="h-3.5 w-3.5" /> تسليم الطلب
          </button>
          <button
            type="button"
            onClick={onRelease}
            disabled={busy}
            className="btn btn-ghost btn-sm ms-auto text-danger hover:border-danger hover:text-danger"
          >
            <Undo2 className="h-3.5 w-3.5" /> اعتذار عن الطلب
          </button>
        </div>
      </div>
    </article>
  )
}

function DeliverModal({
  order,
  onClose,
  onDone,
}: {
  order: Order | null
  onClose: () => void
  onDone: () => Promise<void>
}) {
  const { showToast } = useToast()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const submit = async () => {
    if (!order) return
    if (!/^\d{4}$/.test(code)) {
      setError('الكود 4 أرقام.')
      return
    }
    setSending(true)
    try {
      await api.deliverOrder(order.id, code)
      showToast(`تم تسليم الطلب #${order.id} — +${money(feeOf(order))} 🎉`)
      await onDone()
    } catch (deliverError) {
      setError(deliverError instanceof Error ? deliverError.message : 'تعذّر تأكيد التسليم.')
    } finally {
      setSending(false)
    }
  }

  return (
    <Modal
      title={`تسليم الطلب #${order?.id ?? ''}`}
      open={Boolean(order)}
      onClose={onClose}
      footer={
        <>
          <button type="button" onClick={() => void submit()} disabled={sending} className="btn btn-primary flex-1">
            <CheckCircle2 className="h-4 w-4" /> {sending ? 'جارٍ التأكيد...' : 'تأكيد التسليم'}
          </button>
          <button type="button" onClick={onClose} className="btn btn-ghost">
            إلغاء
          </button>
        </>
      }
    >
      <p className="text-sm font-semibold text-muted">
        اطلب من العميل كود التسليم المكوّن من 4 أرقام (بيظهر عنده في صفحة تتبع الطلب)، وحصّل{' '}
        <b className="text-ink">{order ? money(order.total) : ''}</b> كاش.
      </p>
      <input
        value={code}
        onChange={(event) => {
          setCode(event.target.value.replace(/\D/g, '').slice(0, 4))
          setError('')
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter') void submit()
        }}
        inputMode="numeric"
        autoFocus
        dir="ltr"
        placeholder="• • • •"
        aria-label="كود التسليم"
        className="input mt-4 text-center text-3xl font-black tracking-[0.6em]"
      />
      {error && <p className="mt-2 rounded-lg bg-danger-soft px-3 py-2 text-[11px] font-bold text-danger">{error}</p>}
    </Modal>
  )
}
