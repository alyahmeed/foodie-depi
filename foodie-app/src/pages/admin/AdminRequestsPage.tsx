import { Check, Clock3, Inbox, Phone, X } from 'lucide-react'
import { PageHeader } from '../../components/DashboardLayout'
import { EmptyState } from '../../components/EmptyState'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'

export function AdminRequestsPage() {
  const { joinRequests, approveJoinRequest, rejectJoinRequest } = useData()
  const { showToast } = useToast()

  return (
    <div>
      <PageHeader
        title="طلبات الانضمام"
        subtitle={`${joinRequests.length} طلب بانتظار المراجعة`}
      />

      {joinRequests.length === 0 ? (
        <EmptyState
          icon={<Inbox className="h-7 w-7" />}
          title="لا توجد طلبات انضمام"
          text="كل الطلبات تمت مراجعتها. أي طلب جديد سيظهر هنا."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {joinRequests.map((request) => (
            <article key={request.id} className="card p-5">
              <div className="flex items-start gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-indigo-soft text-2xl">
                  {request.emoji}
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-base font-black">{request.name}</h3>
                  <p className="text-[11px] font-bold text-muted">{request.type}</p>
                </div>
              </div>
              <div className="mt-4 space-y-2 rounded-xl bg-surface-low p-3 text-[11px] font-bold text-muted">
                <div className="flex justify-between gap-2">
                  <span>مقدم الطلب</span>
                  <b className="text-ink">{request.owner}</b>
                </div>
                {request.phone && (
                  <div className="flex justify-between gap-2">
                    <span className="flex items-center gap-1">
                      <Phone className="h-3 w-3" /> التواصل
                    </span>
                    <b className="text-ink" dir="ltr">
                      {request.phone}
                    </b>
                  </div>
                )}
                <div className="flex justify-between gap-2">
                  <span>تاريخ التقديم</span>
                  <b className="text-ink">{request.date}</b>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1">
                    <Clock3 className="h-3 w-3" /> الحالة
                  </span>
                  <b className="text-warning">بانتظار المراجعة</b>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    approveJoinRequest(request.id)
                    showToast(`تمت الموافقة على «${request.name}» وإضافته للمنصة`)
                  }}
                  className="btn btn-primary btn-sm flex-1"
                >
                  <Check className="h-3.5 w-3.5" /> موافقة
                </button>
                <button
                  type="button"
                  onClick={() => {
                    rejectJoinRequest(request.id)
                    showToast(`تم رفض طلب «${request.name}»`, 'info')
                  }}
                  className="btn btn-ghost btn-sm flex-1 text-danger hover:border-danger"
                >
                  <X className="h-3.5 w-3.5" /> رفض
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
