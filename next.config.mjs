import createMDX from "@next/mdx";
import math from "remark-math";
import katex from "rehype-katex";
export default createMDX({
  options: { remarkPlugins: [math], rehypePlugins: [katex] },
})({
  pageExtensions: ["js", "jsx", "ts", "tsx", "mdx"],
  devIndicators: false,
  webpack(config) {
    config.resolve.alias["plotly.js/dist/plotly$"] =
      "plotly.js/dist/plotly.min.js";
    return config;
  },
});
