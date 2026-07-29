import { MotionHeading } from "@/shared/components/motion-heading";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ASSETS } from "@/shared/constants/assets";
import { ROUTES } from "@/shared/constants/routes";
import { Reveal } from "@/shared/components/reveal";
import { blurProps } from "@/shared/lib/image-blur";
import { pillButton } from "@/shared/ui/pill-button";

export const metadata: Metadata = {
  title: "Our brands",
  description:
    "BYEOKDOL GOPCHANG is Korean-style grilled beef intestine, built into a 27-store franchise with zero closures. The dish, the room, and the brand behind it.",
};

/**
 * Brands — 벽돌곱창 단독 심화 페이지. 현재 브랜드가 1개뿐이라 DESIGN.md
 * 컴포넌트 매핑 표의 지침대로 `brand-card`를 별도 컴포넌트로 승격하지
 * 않고 이 페이지에 직접 쓴다 (브랜드가 늘면 그때 승격).
 *
 * 홈의 브랜드 카드(요약)와 겹치지 않게, 여기서는 간판·메뉴·인테리어까지
 * 깊이 들어간다. 간판(signboard)과 음식 사진 3장(dish-01~03)은 이 사이트에서
 * 처음 쓰는 에셋이다.
 */
export default function BrandsPage() {
  return (
    <>
      {/* 히어로 — 이미지 없이 텍스트로 브랜드를 소개하고, 간판은 다음 밴드에서
          단독으로 보여준다 */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <Reveal immediate>
          <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
            Our brands
          </p>
          <MotionHeading className="text-display-lg sm:text-display-xl lg:text-display-xxl mt-3 max-w-2xl">
            BYEOKDOL GOPCHANG
          </MotionHeading>
          <p className="text-body-lg text-body mt-5 max-w-xl">
            Gopchang is Korean-style grilled beef intestine, served with beef
            and pork belly over charcoal, in a room built to feel like 1990s
            Seoul. Twenty-seven stores have opened. None has closed.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={ROUTES.partnership} className={pillButton("primary")}>
              Global partnership
            </Link>
            <Link href={ROUTES.about} className={pillButton("secondary")}>
              See the numbers
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 메뉴 */}
      <section
        aria-labelledby="dish-heading"
        className="mx-auto max-w-6xl px-5 py-16 md:py-24"
      >
        <Reveal>
          {/* 오른쪽 열에 큰 곱창 팬(`dish-hero`)이 있었는데 홈 브랜드 카드와
              같은 사진이라 뺐다 (DESIGN.md "자산은 한 자리에서만 쓴다").
              사진을 빼고 1열로 두니 오른쪽 절반이 통째로 비어서, 아래에
              깔려 있던 갤러리 3장을 그 자리로 올렸다. 열이 절반으로 묶이므로
              한 칸이 168px에 머물러 밀도(약 0.85x)도 그대로다 */}
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <p className="text-caption text-muted-foreground tracking-eyebrow uppercase">
                The dish
              </p>
              <h2 id="dish-heading" className="text-display-lg mt-3 max-w-md">
                Built around the grill.
              </h2>
              <p className="text-body-md text-body mt-5 max-w-md">
                Gopchang is Korean-style grilled beef small intestine, cooked
                over charcoal at the table. Every store serves it alongside
                grilled beef and pork belly, over the same fire, in every
                location.
              </p>
            </div>

            <ul className="grid grid-cols-3 gap-3">
              {DISH_GALLERY.map((dish, i) => (
                <Reveal
                  as="li"
                  variant="shutter"
                  delayMs={i * 120}
                  key={dish.src}
                >
                  <div className="group bg-muted-softer rounded-xl relative aspect-square w-full overflow-hidden">
                    <Image
                      src={dish.src}
                      alt={dish.alt}
                      fill
                      className="photo-zoom object-cover"
                      sizes="(min-width: 768px) 15vw, 30vw"
                      quality={82}
                      {...blurProps(dish.src)}
                    />
                  </div>
                  <p className="text-body-sm text-body mt-2">{dish.label}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* 인테리어 — 간판이 여기로 왔다. 문단이 "the same signage"를 주장하는
          자리에 근거가 붙는 편이 낫고, 매장 사진 4열 스트립은 홈과 완전히
          겹쳐서 뺐다 (DESIGN.md "자산은 한 자리에서만 쓴다").
          투명 배경 PNG라 검정 위에서 네온 톤이 살아난다 */}
      <section
        aria-labelledby="room-heading"
        className="bg-primary text-primary-foreground"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption tracking-eyebrow uppercase text-white/50">
              The room
            </p>
            <h2 id="room-heading" className="text-display-lg mt-3 max-w-2xl">
              A 1990s Seoul diner, rebuilt in every city.
            </h2>
            <p className="text-body-lg mt-5 max-w-xl text-white/70">
              Every location shares the same retro interior and the same
              signage. A partner opening a new store gets a room that already
              works, as well as the recipes that go in it.
            </p>

            <div className="motion-sign relative mx-auto mt-12 aspect-[856/263] w-full max-w-2xl">
              <Image
                src={ASSETS.signboard}
                alt="BYEOKDOL GOPCHANG storefront signboard, lit in warm amber"
                fill
                className="object-contain"
                sizes="(min-width: 768px) 42vw, 90vw"
                quality={82}
                {...blurProps(ASSETS.signboard)}
              />
            </div>
            <p className="text-body-sm mt-8 text-center text-white/50">
              The same signboard marks all twenty-seven storefronts.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 마감 — 검정 밴드로 풋터 직전을 마감한다 (About/Partnership과 동일한
          리듬) */}
      <section
        aria-labelledby="next-heading"
        className="bg-primary text-primary-foreground"
      >
        <Reveal>
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-caption tracking-eyebrow uppercase text-white/50">
              What&apos;s next
            </p>
            <h2 id="next-heading" className="text-display-lg mt-3 max-w-2xl">
              One brand, fully built. A second is on the way.
            </h2>
            <p className="text-body-md mt-5 max-w-xl text-white/70">
              Thirteen patents and trademarks are registered in Korea, including
              a second concept scheduled to launch in 2027. Until then, every
              resource stays with getting BYEOKDOL GOPCHANG right.
            </p>

            <Link
              href={ROUTES.partnership}
              className={pillButton("onDark", "mt-8")}
            >
              Become a partner
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

const DISH_GALLERY = [
  {
    src: ASSETS.dishes[2],
    label: "Gopchang",
    alt: "Grilled gopchang on a cast-iron pan",
  },
  {
    src: ASSETS.dishes[0],
    label: "Beef",
    alt: "Grilled beef on a cast-iron pan",
  },
  {
    src: ASSETS.dishes[1],
    label: "Pork belly",
    alt: "Grilled pork belly on a cast-iron pan",
  },
] as const;
