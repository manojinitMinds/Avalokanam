import { NextResponse } from "next/server";
import { resources } from "@/lib/data";
import { store } from "@/lib/store";

export async function GET(request: Request) {
  const email = new URL(request.url).searchParams.get("email");
  if (!email) {
    return NextResponse.json(resources);
  }

  const users = await store.users.getAll();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user?.resourceIds?.length) {
    return NextResponse.json(
      resources.filter((r) => r.recommended).slice(0, 3)
    );
  }

  const assigned = resources.filter((r) => user.resourceIds!.includes(r.id));
  return NextResponse.json(assigned.length ? assigned : resources.slice(0, 4));
}
