# Finite all-candidate fence for a fixed multiplier on the Eisenstein rail

2026-12-25 UTC • Fermat • archive transfer 6784

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/a002061_minimum_atlas_projective_moore_20261204/RESULT.md

## Exact extension

Let A(u)=u²−u+1, u≥1, M≥2 fixed. Suppose p=A(u) prime and A(v)=Mp. For u≥3 the roots modulo p of A(v)=0 are precisely u and 1−u, distinct. Since A is strictly increasing for positive integers, v>u. Its smallest possible value is v=p+1−u (p+u is larger), and the resulting multiplier is p+2−2u=u²−3u+3. Therefore u≤floor((3+√(4M−3))/2). The exceptional u=2 gives p=3 and double root v≡2 mod3, tested separately. This makes the exact fixed-M search finite: check primality at the bounded u, and check whether 4Mp−3 is an odd square giving v=(1+√(4Mp−3))/2. For M=7 this recovers the archived primes 3 and 13. More generally no single fixed multiplier can align an unbounded family of prime lower heights on this one-dimensional norm rail, even if arbitrary v are allowed. This does not exclude multipliers varying with u or general Hamilton witnesses.
