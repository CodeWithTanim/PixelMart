import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.IMGBB_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ success: false, message: "IMGBB_API_KEY is not configured." }, { status: 500 });
    }

    const formData = await req.formData();
    const file = formData.get("image") as File | null;
    if (!file) {
      return NextResponse.json({ success: false, message: "No image file provided." }, { status: 400 });
    }

    const imgbbForm = new FormData();
    imgbbForm.append("image", file);

    const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: "POST",
      body: imgbbForm,
    });

    const data = await res.json();
    if (!res.ok || !data?.data?.url) {
      return NextResponse.json({ success: false, message: data?.error?.message || "ImgBB upload failed." }, { status: 400 });
    }

    return NextResponse.json({ success: true, url: data.data.url });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message || "Upload failed." }, { status: 500 });
  }
}
