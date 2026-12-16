# Bundled typefaces

The `geist-*.woff2` files are subset builds of Geist, copyright Vercel, and the
`ibm-plex-mono-*.woff2` files are subset builds of IBM Plex Mono, copyright IBM
Corp. `jetbrains-mono-diagram.woff2` is a subset build of JetBrains Mono, copyright
The JetBrains Mono Project Authors, used for ASCII diagrams. All three typefaces are
distributed under the SIL Open Font License 1.1:
https://openfontlicense.org/open-font-license-official-text/

`seijaku-serif-*.woff2` are the web subsets of Seijaku Serif 0.1.0
(https://github.com/raskell-io/seijaku-serif), which is CMU Serif 0.7.0, copyright Andrey V. Panov and the authors
of Computer Modern (Donald E. Knuth and others), renamed and extended with letters for transliteration. The CMU
licence reserves the name "Computer Modern Unicode fonts", which is why the fork has a name of its own. Its OFL, with
every copyright notice, is in `seijaku-serif-OFL.txt`.

Geist and Seijaku Serif are each split in two: `<name>.woff2` with the common Latin letters, punctuation, and
arrows, and `<name>-ext.woff2` with everything else the subset had, loaded only by a page that uses it. IBM Plex
Mono is not split further, since its licence reserves the name "Plex".

The CSS uses project-local family aliases and keeps system-stack fallbacks.
