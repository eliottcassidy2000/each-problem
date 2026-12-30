# Every single upward replacement of an arithmetic progression satisfies Lonely Runner

Source [S610, HYP-2174](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68969-L68974), whose near-proof concerned only a=n−2 doubled. Following the [exact all-multiplier theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/1351cea23e9b6c64d6b143ff48d774a624608ce4), we now remove the multiple and high-entry restrictions entirely.

For n≥3, 1≤a≤n−1, and arbitrary b≥n, let V={1,...,n−1} minus a, plus b. Then M(V)≥1/n. If n divides b, then M(V)>1/n. For high a≥n/2 and b not divisible by a the *exact* maximum is 1/a; for high a and b divisible by a the prior multiplier formula is exact. For low a, the exact optimum above the floor can be computed with O(a) named rational candidates, independent of the height of b. In particular this proves every single upward swap of the AP, not just one particular conjectural sporadic pattern. It does not prove two simultaneous swaps or general LRC.

## Proof of all one-swap lower bounds

If n does not divide b, t=1/n is immediately safe to the required threshold. If b=cn for positive integer c, high a≥n/2 is already settled: if a∤b then t=1/a gives 1/a>1/n, since no retained original speed is a multiple of a; if a|b the exact multiplier theorem says n|b forces strictness.

It remains to treat low a<n/2 and b=cn. For a=1 take t=ε slightly above1/(2n). On 1/(2n)<ε<1/n every retained original speed k=2..n−1 has kε>1/n and kε<1−1/n. New phase at the lower endpoint is c/2; if c odd it is already maximally far. If c even it starts at an integer but increases by c/2≥1 over the open interval, so some interior point is strictly safe for the new runner too.

For 2≤a<n/2, write n=qa+j, q≥2, 0≤j<a. Take t=(1+ε)/a with
[
1/(2n)<ε<E:=\min(1/n,(n-a)/(nB)),\qquad B=qa-1=n-j-1.
]
This interval is nonempty because B≤n−1<2(n−a). Every retained original speed is strictly safe: a nonmultiple k has fractional phase (r+kε)/a with r=k mod a, 1≤r<a. Since kε<1, every residue except a−1 is automatically farther than1/n from the upper endpoint and all are farther from the lower endpoint; residue a−1 is handled by k≤B and Bε<(n−a)/n. A retained multiple k=ma has m≥2 and phase mε between1/n and (n−1)/(na)≤1/2, hence safe.

At the lower endpoint ε=1/(2n) the new fractional phase modulo1 is c(2j+1)/(2a). If it is not an integer, its distance is at least1/(2a)>1/n, so continuity gives a strict interior witness. If it is an integer, then 2a divides c(2j+1), hence c≥2a/(2j+1). The total new phase increase from the lower endpoint to E is at least
[
\min\left(\frac{c}{2a},\frac{c(2(n-a)-B)}{2aB}\right)
\ge \min\left(\frac1{2j+1},\frac1B\right)>1/n,
]
because 2(n−a)−B=(q−2)a+2j+1≥2j+1 and both denominators are <n. The new phase therefore reaches strictly more than1/n and less than1/2 after the integer, at an interior ε. This is the required strict witness.

## Exact optimizer and the bounded physical pinch compiler

For any t strictly above1/n, the AP pigeonhole argument forces at=p±ε, 0≤ε≤1/n, and gcd(p,a)=1 (if a≥2); otherwise a/gcd(p,a) is a retained bad speed. By reflection take ε≥0. For each p unit modulo a, let b_- be the unique 1≤b_-<a with p b_-≡−1 mod a, and B the largest speed≤n−1 congruent to b_- (never the deleted a).

For a≥2, the minimum over the retained nonmultiples on this cylinder is *exactly* (1−Bε)/a: the upper endpoint distance for residue −1 gives it, all other residues have distance≥1/a, and smaller representatives of −1 give no smaller value. If a≥n/2 there are no other multiples. Therefore the retained minimum is ≤1/a, with equality at ε=0; if b is not a multiple of a then the new runner has distance≥1/a there, proving the high-entry exact formula. If a<n/2, at least 2a is retained, and the retained multiples give minimum 2ε throughout [0,1/n]: their upper-side distances exceed1/2 since a≥2 and n≥5. Thus the retained minimum is the concave tent g_p(ε)=min(2ε,(1−Bε)/a), peaking at ε0=1/(2a+B) in [0,1/n]. For a=1 use p=0, g(ε)=min(2ε,1−(n−1)ε), ε0=1/(n+1). For high a the retained line is decreasing, so ε0=0.

The new runner f(ε)=||b(p+ε)/a|| is periodic in ε with period a/b. If ε lies more than one period strictly to the left of ε0, translate it forward by a whole number of periods until it is within one period of ε0 but still to the left. The new distance is unchanged and g does not decrease. The right side is analogous. Thus it suffices to test ε in [0,1/n]∩[ε0−a/b,ε0+a/b]. There are at most two periods of f and one breakpoint of g: evaluate all endpoints, tent apices/zeros, the old peak, and crossings of their linear pieces, a constant number per p. These are exact rational points. Take the maximum over all unit p and over the known floor 1/n. This is the full optimum since every time exceeding the floor was in one of those cylinders. Enumerating p and computing the appropriate largest representative by modular inversion takes O(a) integer arithmetic evaluations up to the cost of gcd/inversion. No scan across b-dependent pinches is needed.

This corrects the archived general bounded-pinch ambition: the constant-size window is justified only after conditioning on the actual missing-speed phase and using the exact retained tent. It is not a general LRC finite type reduction. The [two-runner Bernoulli phase](https://github.com/eliottcassidy2000/proven-conjectures/commit/50ca49e7390b53e5b8a3f0f2899e69761384f932), [prime-cover maximum](https://github.com/eliottcassidy2000/proven-conjectures/commit/9042007b9be6a94394d48145821002f8131b90f2), and [finite-residue strictness obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/ebb72edf04078b2b3b0e9c485bc613842cf4328e) emphasize why the named phase and exact speed height matter.