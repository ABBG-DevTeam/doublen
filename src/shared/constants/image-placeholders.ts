// 이 파일은 생성물이다. 직접 고치지 말고 `npm run generate:placeholders`를 돌린다.
// 생성 스크립트: scripts/generate-image-placeholders.mjs

/** 원본 파일에서 뽑은 blur 플레이스홀더. `srcHash`는 낡음 감지용이다. */
export type ImagePlaceholder = {
  width: number;
  height: number;
  /** 원본 파일 sha256 앞 12자. `image-placeholders.test.ts`가 대조한다. */
  srcHash: string;
  /** `next/image`의 `blurDataURL`에 그대로 넘긴다. */
  blurDataURL: string;
};

export const IMAGE_PLACEHOLDERS: Readonly<Record<string, ImagePlaceholder>> = {
  "/brand/byeokdol-gopchang-signboard.png": {
    width: 856,
    height: 263,
    srcHash: "06df311ceced",
    blurDataURL:
      "data:image/webp;base64,UklGRsAAAABXRUJQVlA4WAoAAAAQAAAADwAABAAAQUxQSEkAAAARb6C2bSM311/Od199RMSoxIPvB6beYBTbVpvBAij4VvDUNKCBdU2yr09C1lQ5ERHR/7i8FMGd2zoqBuY30X7jGEfHBDFliRMHAFZQOCBQAAAA0AEAnQEqEAAFAALASCWwAnQH8AMImSAA/l9d9MuvN0mqpTzlxxiXGYPJm3S/g55gTn7/hU/Q1Yj/lfXZNatL5gc0PRbo11S4+LUuOVyXgAA=",
  },
  "/photos/dish-01.jpg": {
    width: 323,
    height: 286,
    srcHash: "e87262550695",
    blurDataURL:
      "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAABwAgCdASoQAA4AAsBIJaACdAYt927g1Ndv0VlgAP722mpXZx/eHPmf2DVqOv6kQOAbrSBCpl7jSu8e38INYrHbU90NWVuOUzqBo/rAfVQ1xGHoB8SEmCX5H/HIRa1zKQP38Uu6r2nNzKH1ekMDZe0xANMm7gAA",
  },
  "/photos/dish-02.jpg": {
    width: 312,
    height: 279,
    srcHash: "4844ca8268ed",
    blurDataURL:
      "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAABQAgCdASoQAA4AAsBIJZgCdAYuRuySNRBnyoAA/vWgXJ08sR/kaMWfteP6bBvQPLvTIL5RyvgGup/X6xn8/8ziq0sV7ZAGwEv1iqQvIfoNoIosy/G9+SlGhbxvB3v1+/n4bL2qR1KjQ6/c/dmYRa4caKdFAuFLtTIPYRAA",
  },
  "/photos/dish-03.jpg": {
    width: 322,
    height: 293,
    srcHash: "61faddabdb1c",
    blurDataURL:
      "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAACwAgCdASoQAA4AAsBIJagCdH8G6AFPyYEjL9q/AkAA/veIN2m/r+pU+35s393w/Hme75vyT8fL41L4WPK4A/XBgsOweEY8VYdYoznhytOWzOjB4isI3LcitMqPOT4R7saN1L9zQpG8I9hCnBIU++USkid4DDs+KxO6jPnSTveuhEAA",
  },
  "/photos/dish-hero.png": {
    width: 646,
    height: 963,
    srcHash: "d6517ca2be66",
    blurDataURL:
      "data:image/webp;base64,UklGRnIBAABXRUJQVlA4WAoAAAAQAAAADwAAFwAAQUxQSHAAAAARb6A0ABI2RyeB24gIKLriGVlZATe1bTvRlcDCAQ4ytOCEmhYF4yDnKhnIAkL3mTpfN/etsRDR/wCA1j0alMWOJHH/kiRDR1l3ev7pidozfbM3V3P7ezADU5vwq95TMTLVR72xIroo4qnrVgAQJIkPVlA4INwAAACwBACdASoQABgAPsFOoEqnpCMhsAgA8BgJbACdAywTkAmcKgU+r2iXsIZWOiCEAP7u0BhtG/MruBtO4kGgT7lJ5C7DP53JzDbMX48035h2dv4UIB+TyATK9jzOfUZupbO2yUj6fHPIDcfmp9QfzPV/KudN9yH0O9PrXIgPFcSS6SDBwFYvgl1ObNTHcxcsZghqbx/UfRcJDvYiGkKFK3XOeQf178dONipM55V3bHWQojO3li/H2CT3hvBodY2LbHhm/o0kDePBayjTijLsW/yxtblWj26j8gSoVAAA",
  },
  "/photos/stock/charcoal-embers.jpg": {
    width: 3000,
    height: 1000,
    srcHash: "d90b73c27389",
    blurDataURL:
      "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAADQAQCdASoQAAUAAsBIJbACdDiMwJyaWAD++Km9X6e/oE0/tnYksf+ZEIOAELZaZc0kLcufoX+5MDfTiHI4fyb+i2gHpwGNUjZ/d4RESd87hLBnM3eK3v4Nw8uwAAAA",
  },
  "/photos/stock/ho-chi-minh-city.jpg": {
    width: 2000,
    height: 894,
    srcHash: "073d0c5512a7",
    blurDataURL:
      "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAAAQAgCdASoQAAcAAsBIJZQCdAEf1yZW9j8AAP7tlZ8SnnRHPifRhl3D7eHl9l85SymZvBmaLq18rUvnnxwnBgDn3sgvXFf4AAA=",
  },
  "/photos/stock/seoul-songpa.jpg": {
    width: 2560,
    height: 1440,
    srcHash: "d5677f242cd0",
    blurDataURL:
      "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADQAQCdASoQAAkAAsBIJQBOgCG1NHzaAAD45fngfmf02iRGOlznDFLWaAB7HP6jV7H4wFnNCQe2cn6hlVClP/T8WHssnAS0tQya9/3QKadhUrKSOQ2RXhgA",
  },
  "/photos/store-01.jpg": {
    width: 493,
    height: 249,
    srcHash: "c905071fc7e6",
    blurDataURL:
      "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAAAQAgCdASoQAAgAAsBIJYgCdAYpbTOLbfJAAP7mzDcwTOg+6/b7u0anzqwmKpKPG3Lw/XV7T9yUnzPWY6vysEYICF1SIxrrRW6to/YM24Nic3GaihiCnMFmTZzGrmu4AAA=",
  },
  "/photos/store-02.jpg": {
    width: 493,
    height: 249,
    srcHash: "d8ed629515e0",
    blurDataURL:
      "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAABwAgCdASoQAAgAAsBIJQBOja/h4uYOEX1CZzAAAP7dIebuFBCu7bnBADDY5blNmYsvVvtK/9LpBhcuWa/MEfQ4Jbq0lqNLfQIRmNMI3OzRFkKW6WEnUb0+qykr3fGKrtrwzaA6K0MiiEgA",
  },
  "/photos/store-03.jpg": {
    width: 493,
    height: 249,
    srcHash: "ff31c48d954e",
    blurDataURL:
      "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAwAgCdASoQAAgAAsBIJQBOj+ADM0XJonHtgAD9wSjBYGUxjv7UrpIOCSJVP12N780O5Gty0LU9IP1QMnuTJnjYVtZ+UM0qOXnhzKyY5gLPZubsMj5epLqgXsBKYGloWduAAA==",
  },
  "/photos/store-04.jpg": {
    width: 493,
    height: 249,
    srcHash: "a49d04210a35",
    blurDataURL:
      "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAQAgCdASoQAAgAAsBIJQBOgMW04T9gWDYAAP6mf1pInqCvfHdnMKhlMYyTF5a18OnbSil2HhISWgtvlRP4Xv+wUUx/GIlHA3FjlrxYQZdknj3/McAAAA==",
  },
};
