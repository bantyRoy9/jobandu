/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    "@jobandu/ui",
    "@jobandu/hooks",
    "@jobandu/utils",
    "@jobandu/i18n",
    "@jobandu/module-home",
    "@jobandu/module-shared",
  ],
};

module.exports = nextConfig;
