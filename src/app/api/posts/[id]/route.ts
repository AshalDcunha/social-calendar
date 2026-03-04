import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";

// PUT - update a post
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession();

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const { platform, caption, scheduledAt, status, imageUrl, hashtags, notes } =
    await request.json();

  const post = await prisma.post.updateMany({
    where: { id: params.id, userId: user.id },
    data: {
      platform,
      caption,
      scheduledAt: new Date(scheduledAt),
      status,
      imageUrl,
      hashtags,
      notes,
    },
  });

  return NextResponse.json(post);
}

// DELETE - delete a post
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession();

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  await prisma.post.deleteMany({
    where: { id: params.id, userId: user.id },
  });

  return NextResponse.json({ message: "Post deleted" });
}