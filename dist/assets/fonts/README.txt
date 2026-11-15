Self-hosted fonts - Altamira Brasil

manrope-var.woff2      Manrope variable (wght 200-800), subset latin + latin-ext. License: Manrope-OFL.txt
newsreader-text.woff2  Newsreader static roman instance, opsz 36 / wght 400, subset latin + latin-ext. License: Newsreader-OFL.txt

Sources (google/fonts on GitHub):
  ofl/manrope/Manrope[wght].ttf
  ofl/newsreader/Newsreader[opsz,wght].ttf and ofl/newsreader/OFL.txt

Commands (fontTools):
  fonttools varLib.instancer "Newsreader[opsz,wght].ttf" opsz=36 wght=400 -o nr-36-400.ttf
  U="U+0000-00FF,U+0100-024F,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+FEFF,U+FFFD"
  pyftsubset nr-36-400.ttf --unicodes="$U" --layout-features='kern,liga,lnum,pnum' --flavor=woff2 --output-file=newsreader-text.woff2
  pyftsubset "Manrope[wght].ttf" --unicodes="$U" --layout-features='kern,liga,lnum,pnum,tnum' --flavor=woff2 --output-file=manrope-var.woff2
