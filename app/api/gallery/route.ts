import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import type { GalleryData } from "@/types/gallery";

const FILE = path.join(process.cwd(), "data", "gallery.json");

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(): Promise<NextResponse<GalleryData>> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return NextResponse.json(JSON.parse(raw) as GalleryData);
  } catch {
    return NextResponse.json({ images: [] });
  }
}