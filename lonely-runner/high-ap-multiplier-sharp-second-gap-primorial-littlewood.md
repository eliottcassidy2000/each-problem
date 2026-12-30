# The archived second-gap floor fails infinitely often; sharp asymptotic gap in the high AP multiplier family

Source [codex S570, HYP-2082](https://github.com/eliottcassidy2000/math/commit/6a4ec27de9f45f51c4dcc779f95b4c8704d2446f) reports a bounded census suggesting every n-runner tuple that is strictly above 1/n has maximum at least 2/(2n−1) (n here includes stationary runner). The [all-high-entry multiplier formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/1351cea23e9b6c64d6b143ff48d774a624608ce4) decisively refutes the extrapolation and gives a sharp shrinking gap along a primorial tower.

For a≥ceil(n/2), let h=n−a and V=AP with a replaced by ca, c≥2. Let B_min be the least padded coprime representative from the earlier theorem. We know
[
M(V)=\max(1/n,c/(ca+B)),\qquad B=B_{min}.
]
At h=2, a≥3, B is the least prime p not dividing a. If p<2c, then the row is strictly loose and
[
M(V)<2/(2n−1)\quad\Longleftrightarrow\quad p>3c/2.
]
Indeed compare c(2n−1) to2[c(n−2)+p]; the inequality reduces to 3c<2p. For example c=3 and a any multiple of6 not divisible by5, a≥6, gives p=5 and M=3/(3n−1). At n=8 this is the published 3/23 example on speeds {1,2,3,4,5,7,18}, explicitly listed by Fan and Sun in [Amending the Lonely Runner Spectrum Conjecture](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v33i1p38), Remark 30 of their revised article. We do not claim priority for this example. The formula proves a whole infinite family, and gives a particularly sharp asymptotic.

## Sharp gap scale over this family

Let g_n be the infimum of positive M(V)−1/n among all the high-entry multiplier swaps at a fixed n. Then
[
\liminf_{n\to\infty} n^2\log n\ g_n=2
]
(natural log). This concerns the specified family, not the global spectrum.

For fixed n,a the loose maximum increases strictly in c, so its smallest positive gap occurs at c0=max(2,floor(B/h)+1), and
[
\Delta=\frac{c_0h−B}{n(c_0a+B)}\ge\frac1{c_0 n^2},
]
since the numerator is a positive integer and B<c0h. If c0=2 it is already above the required asymptotic lower scale. If c0≥3 then B≥2h; the doubled-entry theorem implies a≥2h, so B is the least unit representative in [h,a−1] and every integer in [h,B−1] has a prime divisor in common with a. Every prime in that interval therefore divides a, i.e.
[
\log a\ge \vartheta(B−1)−\vartheta(h−1).
]
Since h≤B/2 and by the classical prime number theorem, uniformly in 2≤h≤B/2 as B→∞ the difference is (B−h)+o(B−h). The case h=1 has B=1,c0=2. It follows c0≤B/h+1≤2+(1+o(1))log(a)/h≤(1/2+o(1))log n whenever c0 grows. Bounded B or bounded c0 is harmless. Hence n² log n Δ≥2−o(1), uniformly in the high-entry family.

For matching upper subsequence take any odd prime p→∞, a equal to the primorial of all primes below p, n=a+2, c=(p+1)/2. Then B=p, c=c0, and c h−B=1. Thus M=c/(cn−1), gap Δ=1/[n(cn−1)]. By PNT log n~p and c~p/2, proving n² log n Δ→2. The arithmetic second-floor gap of order1/n² is therefore separated from an actual infinite family whose strict gap is of order1/(n² log n). This is not a counterexample to LRC itself, only the stronger archived floor.

## Amended spectrum in this family

Write k=n−1 for the number of moving speeds. In any strictly loose high-multiple case below 1/k, B lies strictly between c(h−1) and ch, so
[
 M=c/(ck+d),\qquad d=B−c(h−1)\in\{1,...,c−1\},\quad d≤B≤k.
]
After reducing by the gcd the same bounds hold. This exactly meets the amended spectrum form in the cited paper (allowing additive denominator mark from1 through k) throughout this family. The denominator mark is actually the named coprime seam B, not a speculative universal 2n−1 lattice. Other speed families, including the published n=4 counterexamples to the original Spectrum Conjecture, are outside this theorem.

Three archive bridges: [tight primorial tower](https://github.com/eliottcassidy2000/proven-conjectures/commit/1351cea23e9b6c64d6b143ff48d774a624608ce4), [certified tight-swap density](https://github.com/eliottcassidy2000/proven-conjectures/commit/7a6f9fc4388f1fb8326b6ee6af979d02aa6483bd), and [literal high-multiplier superlevel distribution](https://github.com/eliottcassidy2000/proven-conjectures/commit/6287ee515bee4c7076b090c34295850fd20b4974). The primorial factor is a genuine number-theoretic cutoff connecting the discrete runner speed and continuous phase gap; it does not prove the amended spectrum conjecture globally.