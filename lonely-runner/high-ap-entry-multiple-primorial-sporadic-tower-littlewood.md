# All single upward multiples of the high AP entries; the primorial sporadic tower

Archive [S609, HYP-2169](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68963-L68968) identifies n=14's (n−2)→2(n−2) example and asks about higher powers of three. The [complete doubling theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/9042007b9be6a94394d48145821002f8131b90f2) extends to every integer multiple c≥2 with no extra geometric case.

For n≥3, ceil(n/2)≤a≤n−1, c≥2, let V={1,...,n−1} minus a, plus ca. Set h=n−a and B_min=min_{1≤b<a,gcd(b,a)=1}(b+a·1[b<h]). Then the exact optimum is
[
M(V)=\max\left(\frac1n,\frac{c}{ca+B_{min}}\right).
]
In particular this whole family satisfies the Lonely Runner bound, and is tight iff B_min≥ch.

Proof. A strict time forces at=p±ε, 0≤ε≤1/n, gcd(p,a)=1 by the AP pigeonhole and retained divisor obstruction. By reflection assume ε≥0. As in the doubling proof, the largest retained negative residue B=b+a·1[b<h] is the only constraint that can be below 1/a: every other residue has distance≥1/a or, for smaller negative representative, distance at least (1−Bε)/a. Thus any strict time has minimum ≤min(cε,(1−Bε)/a), where ||ca t||≤cε regardless of wrapping. The two affine lines intersect at ε=1/(ca+B), and their common value c/(ca+B) increases as B decreases. When B_min<ch, take ε=1/(ca+B_min), p the negative inverse of b. Since ca≥n and cε<1/a≤1/2, ε≤1/n and the new runner's true distance is cε; the retained negative representative B_min attains the same minimum, all other retained distances are at least this. When B_min≥ch the strict upper bound is at most1/n, so strict safety is impossible. But B_min≤n−1; if n divides ca, then n divides ch (because ca=c(n−h)), hence ch≥n, contradicting B_min≥ch. Thus in the tight case no speed is divisible by n (including the new ca), and t=1/n is a weak witness. This proves the formula even in n=3 and cases where t=1/n does not work.

## Exact answer to the archived sporadic tower

Let a=n−2 (h=2), n≥5. Then B_min is the smallest prime p not dividing a: the least coprime integer >1 is necessarily prime, it is ≤a−1 since a−1 is coprime (a≥3), and b=1 pads to a+1. Therefore
[
M(V)=\max(1/n,c/[c(n-2)+p]),\qquad
M(V)=1/n\iff\prod_{\ell\text{ prime},\ell<2c}\ell\mid(n-2).
]
The cutoff prime is the **primorial below 2c**, not a power of 3. For c=2 the condition is 6|(n−2). The archived n≡2 mod3 is correct *on even n* but not all n (n=5,11,... are strict). For c=3 the modulus becomes30, c=4 and5 modulus210, c=6 modulus2310. The tower adds a new prime exactly when the moving boundary 2c passes it. Higher powers of existing primes do not matter. For n=4,a=2 direct B_min=3 still gives the exact formula, no tight c≥2.

For general h, the exact geometric boundary is the first unpadded/padded unit among the retained negative residues; the retained arithmetic prime cover enters only through B_min. This gives the [S608 doubling classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/9042007b9be6a94394d48145821002f8131b90f2) and the next multiplier tower, while [S607's general residue collision](https://github.com/eliottcassidy2000/proven-conjectures/commit/ebb72edf04078b2b3b0e9c485bc613842cf4328e) shows why this exact finite prime read cannot be exported to unrestricted tuples. No claim about arbitrary non-multiple swaps, low deleted entries, or all Lonely Runner instances.