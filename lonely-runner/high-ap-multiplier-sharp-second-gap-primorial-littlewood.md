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

Independent Fermat audit confirmed the PNT uniformity, primorial attainment and published Fan–Sun Remark30 example. In fact their stronger proposed mark d≤k/2 (Conjecture29) also holds in this high family: for h≥2, B=d+c(h−1)>h d since c>d, so d<B/h≤k/2; for h=1 the mark is1≤k/2. Reducing numerator and additive mark by their gcd only decreases d.

## Low deletions have a uniform stronger margin, for all n≥10

Let θ=1/n+δ/n² with δ=1/100. For low a<n/2, arbitrary b≥n, we claim the one-swap maximum is at least θ. Suppose not. For a≥2 each unit-p retained θ-safe open window from the [one-swap tent](https://github.com/eliottcassidy2000/proven-conjectures/commit/3595b1ac7cfeb61ac1d9d2cad969ae5df4f0235d) is (θ/2,(1−aθ)/B_p). It is nonempty since θ<1/(n−1)≤2/(2a+B_p); it lies within [0,1/n] because B_p≥n−a. As in the exact equality classification, compare all lower endpoint phases; 2θ<1/a implies their differences vanish mod1, so a|2b. Write d=2b/a>4, B=min B_p and D=2(n−a)−B≥3 (same integer argument as the equality proof). The longest window must be contained in a single closed bad interval of length2θ. This implies d(2−θ(2a+B))≤8Bθ, so d≤8B(1+δ/n)/(D−2δ)<3n. If d even, the phase at the lower endpoint is dθ/4<.751; it cannot be θ-close to1 and closeness to0 would force d≤4, impossible. Thus d odd, a even, all p odd. Lower endpoint phase is 1/2+dθ/4, so closeness to1 forces d∈{2n−3,2n−1,2n+1,2n+3}, because 2/θ lies strictly between2n−.02 and2n. The same bad interval must contain the upper endpoint, giving d(1−aθ)≤B(1+2θ), equivalently
\[
d(n-a)-B(n+2)\le \delta(da+2B)/n < .014n.
\]
For d≥2n−1, D≥3, the left side is at least [3(2n−1)−5(n−1)]/2=(n+2)/2. For d=2n−3 and D≥4 it is at least [4(2n−3)−7(n−1)]/2=(n−5)/2≥n/4. Both contradict the upper bound. The D=3 low-deletion configurations are precisely (n,a)=(5,2),(6,2), as already proved from B_min in the full equality classification, so cannot occur at n≥10. For a=1, the retained window (θ/2,(1−θ)/(n−1)) has length >2θ/b for n≥10,b≥n (e.g. θ≤1.1/n gives length≥.438/n, while 2θ/b≤.22/n). It cannot be covered by one open danger component of the new runner. This proves the margin.

Consequently the liminf theorem is actually valid over **all** single upward AP swaps: low-entry deletions have gap≥1/(100n²) for n≥10; high nonmultiple replacements have M=1/a≥1/(n−1) by the exact one-swap theorem; high multiples have the earlier sharp log-shrinking gap. Only the primorial family can achieve the stated liminf in this analysis. This is a sharp asymptotic within the entire one-swap family, not the unrestricted spectrum.
