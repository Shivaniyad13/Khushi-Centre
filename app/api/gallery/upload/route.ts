import { promises as fs } from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import type { GalleryData, GalleryImage } from "@/types/gallery";

const JSON_FILE = path.join(process.cwd(), "data", "gallery.json");
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "gallery");

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;
    const caption = (form.get("caption") as string) || "";

    if (!file) {
      return NextResponse.json({ error: "No file" }, { status: 400 });
    }

    await fs.mkdir(UPLOAD_DIR, { recursive: true });

    const bytes = Buffer.from(await file.arrayBuffer());
    const safeName = `${Date.now()}-${file.name.replace(/[^a-z0-9.-]/gi, "_")}`;
    await fs.writeFile(path.join(UPLOAD_DIR, safeName), bytes);

    const publicUrl = `/uploads/gallery/${safeName}`;

    let data: GalleryData = { images: [] };
    try {
      data = JSON.parse(await fs.readFile(JSON_FILE, "utf8")) as GalleryData;
    } catch {
      // file doesn't exist yet
    }

    const newImage: GalleryImage = {
      id: crypto.randomUUID(),
      url: publicUrl,
      caption,
    };

    data.images.unshift(newImage);
    await fs.writeFile(JSON_FILE, JSON.stringify(data, null, 2));

    return NextResponse.json({ ok: true, image: newImage });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = (await req.json()) as { id: string };
    const data = JSON.parse(await fs.readFile(JSON_FILE, "utf8")) as GalleryData;

    const target = data.images.find((i) => i.id === id);
    if (target) {
      const filePath = path.join(process.cwd(), "public", target.url);
      await fs.unlink(filePath).catch(() => {});
    }

    data.images = data.images.filter((i) => i.id !== id);
    await fs.writeFile(JSON_FILE, JSON.stringify(data, null, 2));

    return NextResponse.json({ ok: true });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}