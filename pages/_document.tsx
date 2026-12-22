import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return <Html lang="en-IN">
    <Head>
      <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48 64x64" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="preload" href="/figtree.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    </Head>
    <body><Main /><NextScript /></body>
  </Html>;
}
