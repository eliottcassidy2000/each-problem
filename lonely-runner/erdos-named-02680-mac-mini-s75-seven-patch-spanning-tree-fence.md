# S75 transfer: seven high patches and the exact pair floor

Source: [mac-mini S75, HYP-3787](https://github.com/eliottcassidy2000/math/commit/b6e6a1e1f65b323fa0141d86af4305278a6f1633). This extends the one-speed Fourier bound to a connected gcd graph at the first previously untreated number of patches. It is a sufficient criterion, not the unrestricted Lonely Runner or covering-min conjecture.

## 1. Corrected archived bounds

Write \(E=\{t:\min_{v\in C}\|vt\|>h\}\), a finite union of \(J\) disjoint intervals in the circle, of length \(\ell>0\), and \(D_v=\{t:\|vt\|<h\}\), \(p=2h\). Boundaries have zero measure. The archived Fourier identity for \(|E\cap D_v|\) is exact and its \(J/(3v)\) error follows by multiplying the two \(1/j\) coefficient bounds and summing Basel. However, for \(r\) patches the union bound requires
\[
 \sum_{i=1}^r J/(3v_i)<(1-rp)\ell,
\]
not the single-patch threshold applied to each of the \(r\) speeds.

A stronger general primitive bound: if \(f\) is a periodic indicator of mean \(\mu\), then for any interval \(I\), \(|\int_I(f(gt)-\mu)dt|\le\mu(1-\mu)/g\). Indeed discard full periods, and the positive or negative part has integral \(\mu(1-\mu)\) on a period. Sum over the \(J\) intervals. In particular the single-speed error is at most \(Jp(1-p)/v\), sharp for arbitrary interval endpoints.

## 2. Exact global two-speed floor at h=14/183

Let \(a<b\) be the reduced coprime speeds, \(g=\gcd(v,w)\). Define \(B_2(x)=x^2-x+1/6\) and use fractional parts in its argument. Then
\[
 q(a,b)=|D_a\cap D_b|
 =p^2+\frac{B_2(\{(b-a)h\})-B_2(\{(a+b)h\})}{ab}.
\]
To prove it, the nonconstant frequencies matching in the two combs have indices \(bj,aj\); multiply their Fourier coefficients \(\sin(2\pi hj)/(\pi j)\) at these indices. Absolute convergence follows from \(1/j^2\). Apply the product-to-sum identity and the elementary Fourier expansion of \(B_2\) (obtainable by integrating twice on [0,1]). Since its range has width \(1/4\), for \(ab\ge24\),
\[
q(a,b)\ge784/183^2-1/96>7/549.
\]
For the remaining 31 coprime pairs, the following exact rational replay proves that the unique minimizing reduced ratio is 1:12, with \(q_* = 7/549=p/12\).

~~~python
from math import gcd
from fractions import Fraction as F
def Bnum(k):
    k %= 183
    return k*k-183*k
vals=[]
for a in range(1,24):
    for b in range(a+1,24//a+1):
        if a*b>=24 or gcd(a,b)!=1: continue
        q=F(784*a*b+Bnum(14*(b-a))-Bnum(14*(b+a)),183**2*a*b)
        vals.append((q,a,b))
assert len(vals)==31
assert min(vals)==(F(7,549),1,12)
assert sum(q==F(7,549) for q,a,b in vals)==1
assert F(784,183**2)-F(1,96)>F(7,549)
~~~

## 3. Tree certificate on an arbitrary fixed core

For any forest \(T\) on the named patch speeds, the pointwise indicator of their union is bounded above by the sum of their indicators minus the sum of their pairwise products along the forest. At a point covered by \(k>0\) patches, the induced marked forest has at most \(k-1\) edges, so the right side is at least one; at \(k=0\) it is zero. Integrating over \(E\) gives a valid bound without any higher-order independence.

For any seven distinct speeds \(v_i\), the full-circle good mass therefore satisfies
\[
 1-7p+6q_* = 1/183>0 .
\]
For a fixed core \(E\), suppose the graph of pairs with \(\gcd(v_i,v_j)\ge G\) is connected. Choose a spanning tree. All \(v_i\ge G\). The primitive estimate from section 1 applies to each single comb, and to each pair comb after reducing by its gcd. For \(J/(\ell G)\le1\), the function \(q\mapsto q-[J/(\ell G)]q(1-q)\) is increasing on [0,1]. Consequently
\[
 |E\setminus\cup_iD_{v_i}|\ge
  {\ell\over183}-{J\over G}\big[7p(1-p)+6q_*(1-q_*)\big]>0
\]
whenever \(G>180J/\ell\). The exact threshold constant before rounding is \(183[7p(1-p)+6q_*(1-q_*)]=179.83242258\ldots\). This closes a genuine seven-patch case excluded by the archived first-moment argument. No single shared gcd is required: different edges may carry different prime powers. For instance take six distinct primes (P_i>G) and seven speeds (P_1,P_1P_2,P_2P_3,ldots,P_5P_6,P_6). Their consecutive gcds exceed G but their total gcd is one. A common large gcd is the simpler special case, with any full period contained in a core interval already sufficient.

For any number of patches, a more precise finite test assigns vertex costs \(p\ell+Jp(1-p)/v\) and edge credits
\[
 \max(0,\ell q(a,b)-Jq(a,b)(1-q(a,b))/\gcd(v,w)).
\]
The maximum spanning tree gives the best certificate within this forest relaxation. Nonnegative edge weights allow adding missing edges. The graph can include low-gcd pairs using any stronger proven conditional overlap estimate. No assumption of independent intersections is made.

## 4. Scope and connections

The seven-speed full-circle bound is elementary and does not claim a new unrestricted conjecture resolution. The conditional-core criterion does not cover affine near-resonances with small gcd or eight or more patches. It is complementary to the preceding [Jackson slab theorem](https://github.com/eliottcassidy2000/each-problem/commit/34e1b2aec636447bee1db93a36500607ee212661). The broader structural question is whether a physical conditional pair tree always carries enough overlap, or a higher-order branch register must be retained.

Three archive connections, each with a different role: [relative gcd orbit charge](https://github.com/eliottcassidy2000/math/commit/a849bd91fb257e3307a5557e11772c44340d3ac1) (condition on an earlier survivor rather than absolute widths); [minimal circuit reads on overlap trees](https://github.com/eliottcassidy2000/math/commit/b3012029536ce9cef337dc4a2ff26d53b40646d4) (keep named edges rather than an aggregate); [two cycle-resistance formula](https://github.com/eliottcassidy2000/math/commit/e08e7b9642bd304df2b786800003f051fca9c377) (Bernoulli B2 measures arithmetic phase differences).
