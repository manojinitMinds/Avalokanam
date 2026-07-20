import { notFound } from "next/navigation";
import { store } from "@/lib/store";
import { ConsentForm } from "@/components/consent/ConsentForm";

export default async function ConsentPage({
  params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {
  const { type, id } = await params;

  if (type !== "booking" && type !== "intake") notFound();

  let clientName = "Client";

  if (type === "booking") {
    const bookings = await store.bookings.getAll();
    const booking = bookings.find((b) => b.id === id);
    if (!booking || booking.status === "rejected") notFound();
    clientName = booking.clientName;
  } else {
    const intakes = await store.intakes.getAll();
    const intake = intakes.find((i) => i.id === id);
    if (!intake || intake.status === "rejected") notFound();
    clientName = intake.name;
  }

  return (
    <div className="min-h-screen bg-soft-beige/30 pt-[calc(4rem+env(safe-area-inset-top))] section-padding">
      <div className="max-w-lg mx-auto glass-card-solid rounded-2xl p-6 sm:p-10">
        <ConsentForm type={type} id={id} clientName={clientName} />
      </div>
    </div>
  );
}
