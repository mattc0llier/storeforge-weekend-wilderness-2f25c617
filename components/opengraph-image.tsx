import { ImageResponse } from "next/og";
import LogoIcon from "./icons/logo";
import { join } from "path";
import { readFile } from "fs/promises";
import { storefront } from "lib/shopify/fallback-data";

export type Props = {
  title?: string;
};

export default async function OpengraphImage(
  props?: Props,
): Promise<ImageResponse> {
  const { title } = {
    ...{
      title: storefront.name,
    },
    ...props,
  };

  const file = await readFile(join(process.cwd(), "./fonts/Inter-Bold.ttf"));
  const font = Uint8Array.from(file).buffer;

  return new ImageResponse(
    (
      <div
        tw="flex h-full w-full flex-col justify-between px-16 py-14 text-white"
        style={{
          background: "linear-gradient(135deg, #2d5636 0%, #7d4c3a 100%)",
        }}
      >
        <div tw="flex items-start justify-between">
          <div tw="flex items-center">
            <div
              tw="flex h-[104px] w-[104px] items-center justify-center rounded-[28px] border"
              style={{
                borderColor: "rgba(255,255,255,0.2)",
                backgroundColor: "rgba(255,255,255,0.08)",
              }}
            >
              <LogoIcon width="48" height="44" fill="white" />
            </div>
            <div tw="ml-6 flex flex-col">
              <p
                tw="text-lg font-bold uppercase"
                style={{ color: "#7AB8E5", letterSpacing: "0.35em" }}
              >
                {storefront.name}
              </p>
              <p tw="mt-3 text-2xl" style={{ color: "rgba(255,255,255,0.8)" }}>
                {storefront.tagline}
              </p>
            </div>
          </div>
          <div
            tw="h-[150px] w-[150px] rounded-full border"
            style={{
              borderColor: "rgba(255,255,255,0.12)",
              backgroundColor: "rgba(122,184,229,0.12)",
            }}
          />
        </div>
        <div tw="flex flex-col">
          <p tw="max-w-[950px] text-7xl font-bold leading-[1.05]">{title}</p>
          <p
            tw="mt-8 max-w-[860px] text-3xl"
            style={{ color: "rgba(255,255,255,0.82)" }}
          >
            {storefront.subheading}
          </p>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Inter",
          data: font,
          style: "normal",
          weight: 700,
        },
      ],
    },
  );
}
