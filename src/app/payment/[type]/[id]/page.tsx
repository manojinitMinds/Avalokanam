import { notFound } from "next/navigation";
import { store } from "@/lib/store";
import { PaymentForm } from "@/components/payment/PaymentForm";
import type { Booking, IntakeForm } from "@/lib/types";

export default async function PaymentPage({
  params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {
  const { type, id } = await params;

  if (type !== "booking" && type !== "intake") notFound();

  let record: Booking | IntakeForm | undefined;

  if (type === "booking") {
    const bookings = await store.bookings.getAll();
    record = bookings.find((b) => b.id === id);
    if (!record || record.status === "rejected" || record.status === "pending") notFound();
  } else {
    const intakes = await store.intakes.getAll();
    record = intakes.find((i) => i.id === id);
    if (!record || record.status === "rejected" || record.status === "pending") notFound();
  }

  return (
    <div className="min-h-screen bg-soft-beige/30 pt-[calc(4rem+env(safe-area-inset-top))] section-padding">
      <div className="max-w-lg mx-auto glass-card-solid rounded-2xl p-6 sm:p-10">
        <PaymentForm type={type} id={id} record={record} />
      </div>
    </div>
  );
}
