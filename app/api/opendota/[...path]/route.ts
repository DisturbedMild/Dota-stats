import { NextResponse } from "next/server";

import { findOpenDotaRoute } from "@/common/api/routes";
import { fetchOpenDota, UpstreamError } from "@/common/api/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path: segments } = await params;
  const path = segments.join("/");
  const route = findOpenDotaRoute(path);

  if (!route) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const data = await fetchOpenDota(path, new URL(request.url).searchParams);
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": `public, s-maxage=${route.revalidate}, stale-while-revalidate=${route.revalidate}`,
      },
    });
  } catch (error) {
    const status = error instanceof UpstreamError ? error.status : 500;
    console.error(error);
    return NextResponse.json(
      { error: "Failed to load data from OpenDota" },
      { status: status >= 400 && status < 600 ? status : 502 },
    );
  }
}
