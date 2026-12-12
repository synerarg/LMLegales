import { redirect } from "next/navigation"
import PaymentStatusCard from "@/components/sections/payment/PaymentStatusCard"
import { getPaymentStatus } from "@/services/payment-service"

// Mercado Pago vuelve aca con ?payment_id=... Antes de decir "pago exitoso" se
// consulta el pago con Mercado Pago; nunca se confia en los parametros de la URL.
export default async function PaymentSuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { locale } = await params
  const query = await searchParams
  const rawId = query.payment_id ?? query.collection_id
  const paymentId = typeof rawId === "string" ? rawId : undefined

  const status = paymentId ? await getPaymentStatus(paymentId) : null

  if (status === "approved") {
    return <PaymentStatusCard status="success" />
  }

  // Se redirige (en vez de mostrar otro mensaje en esta URL) para que una visita
  // sin pago aprobado no cuente como conversion en Tag Manager.
  if (status === "pending" || status === "in_process" || status === "authorized") {
    redirect(`/${locale}/payment/pending`)
  }

  redirect(`/${locale}/payment/failure`)
}
