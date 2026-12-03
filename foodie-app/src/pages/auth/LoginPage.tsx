import { useState } from 'react'
import {
  ArrowLeft,
  Bike,
  Building2,
  ChefHat,
  Crown,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Store,
  UserRound,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { DEMO_ACCOUNTS, roleHome, useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { asset } from '../../lib/format'
import type { Role } from '../../types'

type Mode = 'login' | 'register'

const roleOptions: { role: Role; label: string; caption: string; Icon: typeof UserRound }[] = [
  { role: 'customer', label: 'عميل', caption: 'اطلب من مطاعمك المفضلة', Icon: UserRound },
  { role: 'restaurant', label: 'مدير مطعم', caption: 'أدر الطلبات والمنيو', Icon: ChefHat },
  { role: 'admin', label: 'صاحب السلسلة', caption: 'تحكم كامل في المنصة', Icon: Crown },
  { role: 'courier', label: 'مندوب توصيل', caption: 'استلم ووصّل الطلبات', Icon: Bike },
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

  const selectRole = (nextRole: Role) => {
    setRole(nextRole)
    const account = DEMO_ACCOUNTS.find((entry) => entry.user.role === nextRole)
    if (account) {
      setEmail(account.email)
      setPassword(account.password)
    }
    setError('')
  }

  const handleSubmit = async (event: React.FormEvent) => {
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
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center bg-canvas px-5 py-10 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <Link to="/" className="mb-8 flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary-container to-rose-500 text-white shadow-glow">
              <ChefHat className="h-5 w-5" />
            </span>
            <span className="text-2xl font-black text-ink">
              Foodie<span className="text-primary-container">.</span>
            </span>
          </Link>

          <h1 className="text-2xl font-black">{mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}</h1>
          <p className="mt-1 text-xs font-bold text-muted">
            {mode === 'login' ? 'ادخل لحسابك لمتابعة طلباتك أو إدارة مطعمك.' : 'أنشئ حساب عميل وابدأ الطلب في دقائق.'}
          </p>

          <div className="mt-5 flex gap-1 rounded-xl border border-line bg-surface-white p-1 text-xs font-extrabold">
            <button
              type="button"
              onClick={() => {
                setMode('login')
                setError('')
              }}
              className={`flex-1 rounded-lg py-2.5 transition ${mode === 'login' ? 'bg-white text-primary shadow-sm' : 'text-muted'}`}
            >
              تسجيل الدخول
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register')
                setError('')
              }}
              className={`flex-1 rounded-lg py-2.5 transition ${mode === 'register' ? 'bg-white text-primary shadow-sm' : 'text-muted'}`}
            >
              حساب جديد
            </button>
          </div>

          {mode === 'login' && (
            <div className="mt-5">
              <span className="mb-2 block text-[11px] font-extrabold text-muted">اختر نوع الحساب</span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {roleOptions.map(({ role: optionRole, label, caption, Icon }) => (
                  <button
                    key={optionRole}
                    type="button"
                    onClick={() => selectRole(optionRole)}
                    className={`rounded-xl border p-2.5 text-start transition ${
                      role === optionRole
                        ? 'border-primary-container bg-primary-soft'
                        : 'border-line bg-surface-white hover:border-primary-container/40'
                    }`}
                  >
                    <Icon className={`mb-1.5 h-4 w-4 ${role === optionRole ? 'text-primary' : 'text-muted'}`} />
                    <span className="block text-[11px] font-black">{label}</span>
                    <span className="mt-0.5 block text-[9px] font-bold leading-4 text-muted">{caption}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="label" htmlFor="reg-name">
                    الاسم بالكامل
                  </label>
                  <input
                    id="reg-name"
                    className="input"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="أحمد محمود"
                  />
                </div>
                <div>
                  <label className="label" htmlFor="reg-phone">
                    رقم الهاتف
                  </label>
                  <input
                    id="reg-phone"
                    className="input"
                    dir="ltr"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="01xxxxxxxxx"
                  />
                </div>
              </>
            )}

            <div>
              <label className="label" htmlFor="auth-email">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  id="auth-email"
                  type="email"
                  dir="ltr"
                  className="input pe-10 text-left"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="label" htmlFor="auth-password">
                كلمة المرور
              </label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label="إظهار كلمة المرور"
                  className="absolute start-3 top-1/2 -translate-y-1/2 text-muted"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  dir="ltr"
                  className="input pe-10 ps-10 text-left"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
            </div>

            {error && <p className="rounded-lg bg-danger-soft px-3 py-2 text-[11px] font-bold text-danger">{error}</p>}

            <button type="submit" disabled={pending} className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
              {pending ? 'جارٍ الاتصال...' : mode === 'login' ? 'دخول الحساب' : 'إنشاء الحساب'}
              <ArrowLeft className="h-4 w-4" />
            </button>
          </form>

          {mode === 'login' && (
            <div className="mt-5 rounded-xl border border-dashed border-line bg-surface-white p-3.5">
              <div className="mb-2 text-[10px] font-extrabold text-muted">دخول سريع للتجربة (بدون كتابة بيانات):</div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {roleOptions.map(({ role: optionRole, label, Icon }) => (
                  <button
                    key={optionRole}
                    type="button"
                    disabled={pending}
                    onClick={() => void handleQuickLogin(optionRole)}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-line bg-canvas px-2 py-2 text-[10px] font-extrabold transition hover:border-primary-container hover:text-primary disabled:opacity-50"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </button>
                ))}
              </div>
              <div className="mt-2.5 grid gap-1 text-[10px] font-bold text-muted">
                {DEMO_ACCOUNTS.map((account) => (
                  <div key={account.email} className="flex justify-between gap-2" dir="ltr">
                    <span>{account.email}</span>
                    <span>{account.password}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  Object.keys(localStorage)
                    .filter((key) => key.startsWith('foodie.'))
                    .forEach((key) => localStorage.removeItem(key))
                  window.location.reload()
                }}
                className="mt-2.5 w-full rounded-lg border border-line bg-canvas px-2 py-1.5 text-[10px] font-extrabold text-muted transition hover:border-danger hover:text-danger"
              >
                تسجيل الخروج ومسح البيانات المحلية
              </button>
            </div>
          )}

          <Link to="/" className="mt-6 flex items-center justify-center gap-1.5 text-[11px] font-extrabold text-muted hover:text-primary">
            <ArrowLeft className="h-3.5 w-3.5 rotate-180" /> العودة للمتجر
          </Link>
        </div>
      </div>

      <div className="relative hidden overflow-hidden lg:block">
        <img src={asset('home-2.jpg')} alt="Foodie" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/20" />
        <div className="absolute inset-0 flex flex-col justify-between p-12 text-white">
          <div className="flex items-center gap-2 text-sm font-black">
            <Store className="h-5 w-5 text-primary-container" /> منصة Foodie
          </div>
          <div>
            <h2 className="max-w-md text-4xl font-black leading-tight">
              كل مطاعمك المفضلة،
              <br />
              <span className="text-primary-container">في مكان واحد.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm font-semibold leading-7 text-white/75">
              اطلب، تابع، وأدر — تجربة واحدة متكاملة للعميل والمطعم وإدارة المنصة.
            </p>
            <div className="mt-7 grid gap-3 text-xs font-bold text-white/85">
              <span className="flex items-center gap-2">
                <Bike className="h-4 w-4 text-primary-container" /> توصيل سريع ومتابعة لحظية للطلب
              </span>
              <span className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-primary-container" /> لوحة كاملة لإدارة الفروع والمنيو
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-positive" /> صلاحيات منفصلة لكل دور
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
