export const siteUrl = "https://sencergok.com" as const

/** App Store geliştirici profili — yayınlanan tüm uygulamalar */
export const appStoreDeveloperUrl =
  "https://apps.apple.com/us/developer/sencer-gok/id1777568061" as const

export const siteConfig = {
  url: siteUrl,
  name: "Sencer Gök",
  titleTemplate: "%s · Sencer Gök",
  defaultDescription:
    "Web ve mobil uygulama geliştirici. Next.js, Java Spring Boot ve SwiftUI ile ölçeklenebilir arayüzler; App Store'da yayınlanan iOS ürünleri.",
  locale: "tr_TR",
  twitterHandle: "@sencerdev",
  appStoreDeveloperUrl,
} as const
