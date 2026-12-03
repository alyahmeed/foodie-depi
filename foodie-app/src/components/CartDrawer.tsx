import { useEffect } from 'react'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { money } from '../lib/format'
import { EmptyState } from './EmptyState'

export function CartDrawer() {
  const { items, isOpen, closeCart, setQty, subtotal, deliveryFee, total, count } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [isOpen])

  if (!isOpen) return null

  const goCheckout = () => {
    closeCart()
    navigate('/checkout')
  }

  return (
    <div className="fixed inset-0 z-[240]">
      <button
        type="button"
        aria-label="إغلاق السلة"
        onClick={closeCart}
        className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
      />
      <aside className="animate-slide-in absolute inset-y-0 left-0 flex w-full max-w-md flex-col bg-surface-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-primary-container" />
            <h2 className="text-lg font-black">سلة الطلب</h2>
            {count > 0 && (
              <span className="pill bg-primary-soft text-primary">{count} عنصر</span>
            )}
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition hover:border-primary-container hover:text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="py-8">
              <EmptyState
                icon={<ShoppingBag className="h-7 w-7" />}
                title="سلتك فارغة"
                text="تصفّح المطاعم وأضف ما يشتهيك."
                action={
                  <button type="button" onClick={closeCart} className="btn btn-primary btn-sm">
                    تصفّح المطاعم
                  </button>
                }
              />
            </div>
          ) : (
            items.map((line) => (
              <div key={line.id} className="flex items-center gap-3 border-b border-line py-3.5 last:border-0">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface-container">
                  <span className="absolute inset-0 grid place-items-center text-xl">{line.emoji}</span>
                  {line.image && (
                    <img src={line.image} alt="" className="relative h-full w-full object-cover" loading="lazy" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-extrabold">{line.name}</div>
                  <div className="mt-1 text-xs font-bold text-muted">
                    {money(line.price)} × {line.qty} = <b className="text-ink">{money(line.price * line.qty)}</b>
                  </div>
                </div>
                <div className="flex items-center gap-1 rounded-lg bg-primary-soft p-1">
                  <button
                    type="button"
                    onClick={() => setQty(line.id, line.qty - 1)}
                    aria-label="تقليل الكمية"
                    className="grid h-7 w-7 place-items-center rounded-md bg-white text-primary shadow-sm"
                  >
                    {line.qty === 1 ? <Trash2 className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
                  </button>
                  <span className="w-5 text-center text-xs font-black">{line.qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty(line.id, line.qty + 1)}
                    aria-label="زيادة الكمية"
                    className="grid h-7 w-7 place-items-center rounded-md bg-white text-primary shadow-sm"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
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
            <button type="button" onClick={goCheckout} className="btn btn-primary w-full">
              إتمام الطلب
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
