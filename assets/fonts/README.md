# Fonts

The deck self-hosts fonts through the locally installed Fontsource packages; Vite copies the required WOFF files into the production build. No font service is contacted at runtime.

- Cormorant Garamond, weight 500: `@fontsource/cormorant-garamond`
- Inter, weights 400 and 600: `@fontsource/inter`

Licences are retained in `node_modules/@fontsource/cormorant-garamond/LICENSE` and `node_modules/@fontsource/inter/LICENSE` after dependency installation. Both families are distributed under the SIL Open Font License.
