import { NextResponse } from "next/server";
import { approveIntake, confirmIntakePayment, sendEmail } from "@/lib/email-service";
import { store } from "@/lib/store";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const url = new URL(request.url);
  const action = url.pathname.split("/").pop();

  try {
    if (action === "approve") {
      const result = await approveIntake(id);
      return NextResponse.json(result);
    }

    if (action === "confirm-payment") {
      const result = await confirmIntakePayment(id);
      return NextResponse.json(result);
    }

    if (action === "reject") {
      const body = await request.json().catch(() => ({}));
      const intakes = await store.intakes.getAll();
      const intake = intakes.find((i) => i.id === id);
      if (!intake) throw new Error("Intake not found");

      intake.status = "rejected";
      await store.intakes.save(intakes);

      await sendEmail(
        intake.email,
        "Regarding Your Intake Form — Avalokanam",
        `Dear ${intake.name},\n\nThank you for your intake submission. After careful review, we're unable to proceed at this time.\n\n${body.reason ? `Note: ${body.reason}\n\n` : ""}Please feel free to reach out if you have questions.\n\nWith care,\nW. Yasashree`,
        "rejection"
      );

      return NextResponse.json(intake);
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 404 });
  }
}
