import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest } from "next/server";

const LOGO_DEV_BASE_URL = "https://img.logo.dev";
const DEVELOPMENT_LOGO_CACHE_DIR = path.join(/* turbopackIgnore: true */ process.cwd(), ".cache", "company-logos");
const PRODUCTION_LOGO_CACHE_DIR = "/app/data/company-logos";

export const runtime = "nodejs";

function buildLogoUrl(domain: string, token: string) {
  const params = new URLSearchParams({
    token,
    size: "128",
    format: "png",
    fallback: "monogram",
  });

  return `${LOGO_DEV_BASE_URL}/${domain}?${params.toString()}`;
}

function isValidDomain(domain: string) {
  return /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain);
}

function getLogoCacheDir() {
  return process.env.NODE_ENV === "production" ? PRODUCTION_LOGO_CACHE_DIR : DEVELOPMENT_LOGO_CACHE_DIR;
}

function getCachedLogoPath(domain: string) {
  return path.join(getLogoCacheDir(), `${domain.toLowerCase()}.png`);
}

async function readCachedLogo(domain: string) {
  const cachedLogoPath = getCachedLogoPath(domain);

  try {
    return await readFile(cachedLogoPath);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return null;
    }

    throw error;
  }
}

async function writeCachedLogo(domain: string, imageBuffer: Buffer) {
  const cacheDir = getLogoCacheDir();
  const cachedLogoPath = getCachedLogoPath(domain);

  await mkdir(cacheDir, { recursive: true });
  await writeFile(cachedLogoPath, imageBuffer);
}

export async function GET(request: NextRequest) {
  const domain = request.nextUrl.searchParams.get("domain");

  if (!domain || !isValidDomain(domain)) {
    return new Response("Invalid domain.", { status: 400 });
  }

  const cachedLogo = await readCachedLogo(domain);

  if (cachedLogo) {
    return new Response(cachedLogo, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
        "X-Logo-Cache": "HIT",
      },
    });
  }

  const token = process.env.LOGO_DEV_PUBLISHABLE_KEY;

  if (!token) {
    return new Response("Logo.dev token is not configured on the server and no cached logo was found.", {
      status: 500,
    });
  }

  const logoResponse = await fetch(buildLogoUrl(domain, token), {
    headers: {
      Accept: "image/png,image/*",
    },
    next: {
      revalidate: 86400,
    },
  });

  if (!logoResponse.ok) {
    return new Response("Failed to fetch logo.", { status: logoResponse.status });
  }

  const imageBuffer = Buffer.from(await logoResponse.arrayBuffer());
  await writeCachedLogo(domain, imageBuffer);

  return new Response(imageBuffer, {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
      "X-Logo-Cache": "MISS",
    },
  });
}
