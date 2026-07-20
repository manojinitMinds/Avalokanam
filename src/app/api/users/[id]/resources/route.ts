import { NextResponse } from "next/server";
import { store } from "@/lib/store";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { resourceIds } = await request.json();
  const users = await store.users.getAll();
  const user = users.find((u) => u.id === id);
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }
  user.resourceIds = resourceIds;
  await store.users.save(users);
  return NextResponse.json(user);
}
