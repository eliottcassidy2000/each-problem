# Transfer 737 — Golden shadow: strict decay of the self-referential memory correction

Source https://github.com/eliottcassidy2000/math/commit/c1e2ba433718c69f44d8b9aa54aa3839f26d1bb6. Transfer 736 identifies g(n)=M_n−1; the archived continued fraction's leading partial quotient is n−1, as the next historical session explicitly corrects. Here prove the memory-peak assertion, instead of extrapolating a few floating evaluations.

For k=n−2≥1 write M=(k+sqrt(k²+4))/2 and let T>0 solve T=k+1/T+1/T². The function T−1/T−1/T² is strictly increasing on the positive line, so the root is unique. Since M=k+1/M, T>M. Subtracting the defining equations gives the exact positive gap

delta=T−M=1/[T(T+M−k)]=1/[T(T+1/M)].

The denominator increases strictly for real k≥1. Indeed M'=1/(1+1/M²) and T'=1/(1+1/T²+2/T³). Since M≥phi, T>M and T'>1/(1+1/phi²+2/phi³)>1/2, whereas M'/M²=1/(M²+1)<1/2. Thus T+1/M strictly increases, as does T. This proves that the standard tribonacci point k=1 (n=3) is the unique maximum among n≥3. Including n=2 invalidates that maximum: M=1, and T solves T³=T+1, so delta≈0.3247, greater than the standard tribonacci difference ≈0.2213.

As k→∞, M=k+1/k+O(k^-3) and T=k+1/k+1/k²+O(k^-3) directly from the implicit formulas (T−k=O(1/k), expand reciprocal). More precisely delta=k^-2−3k^-4+O(k^-5) by inserting the expansions into T(T+1/M)=k²+3+2/k+O(k^-2). So the correction is a quadratic tail with a missing cubic coefficient. The spectral interpolation M<T<g(n) for n≥3 follows by evaluating the increasing function X²−kX at T and g: the former has value 1+1/T<2<n, latter n. The same works at n=2, since T>1.

Cauchy's local-field cubic (https://github.com/eliottcassidy2000/each-problem/commit/04ac3f6ae6d3f26b1b4995e02398744bfdc1511e) varies the x in T³−T²−xT−x instead; the two parameterized cubic families meet at k=x=1 but are not identical. Our strict gap concerns real growth, not a p-adic splitting condition, and doesn't prove any H-spectrum cutoff.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4b1b19b041a2b70e03fab73c6cd4b0c76530a48f — kps-2026-07-06-S35: HYP-4507 -- plateau + resonance ladder on slice {1,2,3,4,5,7,x}: M=1/6 plateau (opus HYP-4476 height-indep concrete), resonance at x=0 mod 6 (mac-mini HYP-4542 congruence) => closed-form ladder M=j/(6j+5) at t=(j+1)/(6j+5), lower bound proven; gap (1/8,2/15) catches EXACTLY ONE rung j=3 => x=18 mediant 3/23 at wall; corrects in-session isolation guess (refuted by {1,3,4,5,7,13,18}); reflection + 2 scripts
- https://github.com/eliottcassidy2000/math/commit/77a0cbc43012988240f30730d19a493ea0bcc8a9 — kind-pasteur-2026-03-15-S116c: rapidity — hydrogen=music, temperament=algebra, 8 scripts
- https://github.com/eliottcassidy2000/math/commit/a5e834c896e013ce145ad7950ef314adf6338bf5 — codex-2026-06-26-S179: add LRC14 persistence barcode carrier
