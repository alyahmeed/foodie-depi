import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import {
  ArrowLeft,
  Bike,
  ChefHat,
  Clock3,
  Crown,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  Star,
  Store,
  UserRound,
  Zap,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { DeliveryMap } from '../../components/delivery/DeliveryMap'
import { DEMO_ACCOUNTS, roleHome, useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import type { Role } from '../../types'

type Mode = 'login' | 'register'

const roleOptions: { role: Role; label: string; caption: string; Icon: typeof UserRound }[] = [
  { role: 'customer', label: 'عميل', caption: 'اطلب وتابع طلباتك', Icon: UserRound },
  { role: 'restaurant', label: 'مدير مطعم', caption: 'الطلبات والمنيو', Icon: ChefHat },
  { role: 'admin', label: 'صاحب السلسلة', caption: 'إدارة المنصة', Icon: Crown },
  { role: 'courier', label: 'مندوب توصيل', caption: 'استلم ووصّل', Icon: Bike },
]

export function LoginPage() {
  const { login, register, quickLogin } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [mode, setMode] = useState<Mode>('login')
  const [role, setRole] = useState<Role>('customer')
  const [email, setEmail] = useState(DEMO_ACCOUNTS[0].email)
  const [password, setPassword] = useState(DEMO_ACCOUNTS[0].password)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  const switchMode = (next: Mode) => {
    setMode(next)
    setError('')
    if (next === 'register') {
      setEmail('')
      setPassword('')
    } else {
      selectRole(role)
    }
  }

  const selectRole = (nextRole: Role) => {
    setRole(nextRole)
    const account = DEMO_ACCOUNTS.find((entry) => entry.user.role === nextRole)
    if (account) {
      setEmail(account.email)
      setPassword(account.password)
    }
    setError('')
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setPending(true)

    if (mode === 'register') {
      const result = await register(name, email, phone, password)
      setPending(false)
      if (!result.ok) {
        setError(result.error)
        return
      }
      showToast('تم إنشاء حسابك بنجاح، أهلًا بك في Foodie 🎉')
      navigate('/')
      return
    }

    const result = await login(email, password)
    setPending(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    showToast(`أهلًا بعودتك، ${result.user.name}`)
    navigate(roleHome[result.user.role])
  }

  const handleQuickLogin = async (targetRole: Role) => {
    setError('')
    setPending(true)
    try {
      const account = await quickLogin(targetRole)
      showToast(`دخول تجريبي: ${account.name}`)
      navigate(roleHome[account.role])
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'تعذّر تسجيل الدخول.')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="grid min-h-screen bg-canvas lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {/* ===== النموذج ===== */}
      <div className="flex flex-col px-5 py-8 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary-container to-rose-500 text-white shadow-glow">
              <ChefHat className="h-5 w-5" />
            </span>
            <span className="text-2xl font-black text-ink">
              Foodie<span className="text-primary-container">.</span>
            </span>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-1.5 rounded-full border border-line bg-surface-white px-3.5 py-2 text-[11px] font-extrabold text-muted transition hover:border-primary-container hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5 rotate-180" /> العودة للمتجر
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-[430px] py-10">
          <h1 className="text-[28px] font-black leading-tight">
            {mode === 'login' ? 'أهلًا بعودتك 👋' : 'أنشئ حسابك في دقيقة'}
          </h1>
          <p className="mt-1.5 text-sm font-semibold text-muted">
            {mode === 'login'
              ? 'سجّل دخولك لمتابعة طلباتك أو إدارة عملك على Foodie.'
              : 'حساب عميل مجاني — اطلب من أفضل المطاعم وتابع طلبك لحظة بلحظة.'}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-1 rounded-2xl bg-surface-container p-1 text-sm font-extrabold">
            {(['login', 'register'] as Mode[]).map((entry) => (
              <button
                key={entry}
                type="button"
                onClick={() => switchMode(entry)}
                className={`rounded-xl py-2.5 transition ${
                  mode === entry ? 'bg-surface-white text-ink shadow-sm' : 'text-muted hover:text-ink'
                }`}
              >
                {entry === 'login' ? 'تسجيل الدخول' : 'حساب جديد'}
              </button>
            ))}
          </div>

          {mode === 'login' && (
            <fieldset className="mt-6">
              <legend className="mb-2 text-xs font-extrabold text-ink">نوع الحساب</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {roleOptions.map(({ role: optionRole, label, caption, Icon }) => {
                  const active = role === optionRole
                  return (
                    <button
                      key={optionRole}
                      type="button"
                      onClick={() => selectRole(optionRole)}
                      aria-pressed={active}
                      className={`flex flex-col items-center rounded-2xl border px-2 py-3 text-center transition ${
                        active
                          ? 'border-primary-container bg-primary-soft shadow-[0_8px_20px_-12px_rgba(249,115,22,0.8)]'
                          : 'border-line bg-surface-white hover:border-primary-container/50'
                      }`}
                    >
                      <span
                        className={`mb-1.5 grid h-9 w-9 place-items-center rounded-xl ${
                          active ? 'bg-primary-container text-white' : 'bg-surface-low text-muted'
                        }`}
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="text-xs font-black">{label}</span>
                      <span className="mt-0.5 text-[10px] font-bold leading-4 text-muted">{caption}</span>
                    </button>
                  )
                })}
              </div>
            </fieldset>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === 'register' && (
              <>
                <Field label="الاسم بالكامل" htmlFor="reg-name" Icon={UserRound}>
                  <input
                    id="reg-name"
                    autoComplete="name"
                    className="input h-12 pr-11"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="أحمد محمود"
                  />
                </Field>
                <Field label="رقم الهاتف" htmlFor="reg-phone" Icon={Phone} ltr>
                  <input
                    id="reg-phone"
                    dir="ltr"
                    type="tel"
                    autoComplete="tel"
                    className="input h-12 pl-11 text-left"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="01xxxxxxxxx"
                  />
                </Field>
              </>
            )}

            <Field label="البريد الإلكتروني" htmlFor="auth-email" Icon={Mail} ltr>
              <input
                id="auth-email"
                type="email"
                dir="ltr"
                autoComplete="email"
                className="input h-12 pl-11 text-left"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
              />
            </Field>

            <Field label="كلمة المرور" htmlFor="auth-password" Icon={LockKeyhole} ltr>
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                dir="ltr"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                className="input h-12 pl-11 pr-11 text-left"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={mode === 'register' ? '8 أحرف على الأقل' : '••••••••'}
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-muted transition hover:bg-surface-low hover:text-ink"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </Field>

            {error && (
              <p role="alert" className="rounded-xl bg-danger-soft px-3.5 py-2.5 text-xs font-bold text-danger">
                {error}
              </p>
            )}

            <button type="submit" disabled={pending} className="btn btn-primary h-12 w-full text-base">
              {pending ? 'جارٍ الاتصال...' : mode === 'login' ? 'دخول الحساب' : 'إنشاء الحساب'}
              <ArrowLeft className="h-4 w-4" />
            </button>
          </form>

          {mode === 'login' ? (
            <div className="mt-7">
              <div className="flex items-center gap-3 text-[11px] font-extrabold text-muted">
                <span className="h-px flex-1 bg-line" />
                حسابات تجريبية — دخول بضغطة واحدة
                <span className="h-px flex-1 bg-line" />
              </div>
              <div className="mt-3 overflow-hidden rounded-2xl border border-line bg-surface-white">
                {roleOptions.map(({ role: optionRole, label, Icon }) => {
                  const account = DEMO_ACCOUNTS.find((entry) => entry.user.role === optionRole)
                  return (
                    <button
                      key={optionRole}
                      type="button"
                      disabled={pending}
                      onClick={() => void handleQuickLogin(optionRole)}
                      className="group flex w-full items-center gap-3 border-b border-line px-4 py-2.5 text-start transition last:border-b-0 hover:bg-primary-soft disabled:opacity-50"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-muted group-hover:text-primary" />
                      <span className="w-24 shrink-0 text-xs font-black">{label}</span>
                      <span dir="ltr" className="min-w-0 flex-1 truncate text-end text-[11px] font-bold text-muted">
                        {account?.email} · {account?.password}
                      </span>
                      <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-muted transition group-hover:-translate-x-0.5 group-hover:text-primary" />
                    </button>
                  )
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  Object.keys(localStorage)
                    .filter((key) => key.startsWith('foodie.'))
                    .forEach((key) => localStorage.removeItem(key))
                  window.location.reload()
                }}
                className="mx-auto mt-3 block text-[11px] font-bold text-muted underline-offset-4 transition hover:text-danger hover:underline"
              >
                مسح بيانات التجربة المحفوظة على هذا الجهاز
              </button>
            </div>
          ) : (
            <p className="mt-5 text-center text-xs font-semibold text-muted">
              صاحب مطعم؟{' '}
              <Link to="/join" className="font-black text-primary hover:underline">
                انضم كشريك
              </Link>
            </p>
          )}
        </div>
      </div>

      {/* ===== لوحة البراند ===== */}
      <BrandPanel />
    </div>
  )
}

function Field({
  label,
  htmlFor,
  Icon,
  ltr = false,
  children,
}: {
  label: string
  htmlFor: string
  Icon: typeof Mail
  ltr?: boolean
  children: ReactNode
}) {
  return (
    <div>
      <label className="label" htmlFor={htmlFor}>
        {label}
      </label>
      <div className="relative">
        {children}
        <Icon
          className={`pointer-events-none absolute top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted ${
            ltr ? 'left-3.5' : 'right-3.5'
          }`}
        />
      </div>
    </div>
  )
}

/** لوحة بصرية متجهة (بدون صور) — واضحة على أي مقاس شاشة. */
function BrandPanel() {
  return (
    <div className="relative hidden overflow-hidden bg-ink lg:block">
      {/* توهّج ونقاط خلفية */}
      <div className="absolute -start-32 -top-32 h-[420px] w-[420px] rounded-full bg-primary-container/40 blur-[110px]" />
      <div className="absolute -bottom-40 -end-24 h-[460px] w-[460px] rounded-full bg-rose-500/30 blur-[120px]" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />

      <div className="relative flex h-full flex-col justify-between p-12 xl:p-16">
        <div className="flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-extrabold text-white/80 backdrop-blur">
          <span className="h-2 w-2 animate-pulse rounded-full bg-positive" /> +120 مطعم شريك في القاهرة والجيزة
        </div>

        <div className="relative mx-auto w-full max-w-[460px] py-10">
          {/* كارت التتبع */}
          <div className="relative rotate-[-2deg] rounded-[26px] bg-surface-white p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
            <DeliveryMap status="onway" progress={64} className="aspect-[16/9]" />
            <div className="flex items-center gap-3 px-2 pb-1 pt-3.5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-indigo text-sm font-black text-white">م</span>
              <div className="min-w-0 flex-1 leading-tight">
                <div className="text-[11px] font-bold text-muted">طلب #FD-1051 · برجر ستيشن</div>
                <div className="text-sm font-black text-ink">محمد في الطريق إليك</div>
              </div>
              <div className="rounded-xl bg-primary-soft px-3 py-1.5 text-center">
                <div className="text-lg font-black leading-none text-primary">8</div>
                <div className="text-[9px] font-extrabold text-primary">دقائق</div>
              </div>
            </div>
          </div>

          {/* بطاقات عائمة */}
          <div className="absolute -start-8 top-2 flex rotate-[4deg] items-center gap-2 rounded-2xl bg-surface-white px-3.5 py-2.5 shadow-xl">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-positive-soft text-positive">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <div className="text-[10px] font-bold text-muted">كود التسليم</div>
              <div dir="ltr" className="text-sm font-black tracking-[0.3em] text-ink">
                4821
              </div>
            </div>
          </div>
          <div className="absolute -bottom-2 -end-6 flex rotate-[3deg] items-center gap-2 rounded-2xl bg-surface-white px-3.5 py-2.5 shadow-xl">
            <div className="flex" dir="ltr">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-xs font-black text-ink">«وصل سخن وفي ميعاده»</span>
          </div>
        </div>

        <div>
          <h2 className="max-w-md text-[40px] font-black leading-[1.2] text-white">
            كل مطاعمك المفضلة،
            <br />
            <span className="bg-gradient-to-l from-amber-300 to-primary-container bg-clip-text text-transparent">
              لحد باب البيت.
            </span>
          </h2>
          <div className="mt-7 grid max-w-lg grid-cols-3 gap-3">
            {[
              { Icon: Zap, value: '25 د', label: 'متوسط التوصيل' },
              { Icon: Store, value: '+120', label: 'مطعم وسلسلة' },
              { Icon: Clock3, value: 'لحظي', label: 'تتبع الطلب' },
            ].map(({ Icon, value, label }) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur">
                <Icon className="mb-1.5 h-4 w-4 text-primary-container" />
                <div className="text-lg font-black text-white">{value}</div>
                <div className="text-[11px] font-bold text-white/55">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
