export const CONFIG = {
  brandName: "SnapCraft Studio",
  brandNameZh: "灵镜工坊",
  version: "1.0.0",
  productCode: "SNAPCRAFT_PRO",
  // Public ECDSA P-256 verification key (injected automatically by Initialize-MerchantKey.ps1).
  // Safe to ship publicly: it can ONLY verify licenses, NEVER generate them.
  publicJwk: { kty: "EC", crv: "P-256", x: "e54b-dn1qnO0uqkxxZiGKc_Tg7T7Q-W88n_j_M765DM", y: "L9TLNLL4-3w_OSlzPLn9oqPWQ7y_I9u2JurZxqJOA6k" },
  pricing: {
    cnPrice: "¥19.9",
    cnOriginal: "¥59",
    globalPrice: "$14.90",
    globalOriginal: "$39.00",
  },
  // Replace these with your own Xianyu / Mianbaoduo / Gumroad / Lemon Squeezy checkout links once listed.
  liveSiteUrl: "https://wzh6149-droid.github.io/snapcraft-studio/",
  repoUrl: "https://github.com/wzh6149-droid/snapcraft-studio",
  extensionDownloadUrl: "https://github.com/wzh6149-droid/snapcraft-studio/releases/latest/download/SnapCraft-Edge-Chrome-Extension-v1.0.0.zip",
  checkoutUrlCN: "https://github.com/wzh6149-droid/snapcraft-studio/issues/new?template=buy-pro.yml&title=%5BPRO+%E8%B4%AD%E4%B9%B0%5D+%E7%94%B3%E8%AF%B7%E7%BB%88%E8%BA%AB%E6%BF%80%E6%B4%BB%E5%8D%A1%E5%AF%86",
  checkoutUrlGlobal: "https://github.com/wzh6149-droid/snapcraft-studio/issues/new?template=buy-pro.yml&title=%5BPRO+Order%5D+Lifetime+License+Key+Request",
  supportContact: "SnapCraft Studio Support",
  storageKeyLicense: "snapcraft_pro_license",
  storageKeyLang: "snapcraft_lang",
};
