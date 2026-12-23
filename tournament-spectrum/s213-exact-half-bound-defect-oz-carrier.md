# S213: complete half-bound defect classification on the one-exit transitive-remainder carrier

Source [endpoint half-bound equality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/EQUALITY.md). The source proves equality H=2e_a+1 forces a specific near-transitive structure. Keep its intermediate condition, a has a sole exit r and T-{a,r} is transitive, but allow r arbitrarily many exits. We obtain exact defects, including their first positive rungs, and an all-depth inverse.

Let X=(y0,...,y_(L-1)) be the transitive remainder, t_i=1 iff r->y_i, and F=sum_i t_i 2^(L-1-i). Define Q(0)=0, Q(2z)=Q(z), Q(2z+1)=Q(z)+z+(z mod2), as in S205. Then the EXACT pair is
```
e_a=F-Q(F),  H=2F-Q(F)+1,
H-2e_a=1+Q(F).
```
This is a new identification of the half-bound slack with the O/Z digit-pair statistic. No assumption of strongness needed. For every nonnegative c and odd d>=1 the pair (e_a,H)=(c,2c+d) is realizable in this carrier iff
```
Q(c+d-1)=d-1.
```
For positive c the unique integer F=c+d-1 gives a canonical chain word. Padding with leading zeros in its binary expansion does not alter the values; trailing zeros scale F and preserve Q. This is an exact arithmetic inverse for the carrier, NOT for every tournament of small defect.

Proof. Every path ending r has final a,r, and the rest is the entire unique chain, giving one. Every path not ending at a or r contains the forced consecutive a,r followed by a nonempty increasing chain segment Qpath; before a there is an arbitrary increasing complement P. If Qpath starts at y_i, one needs t_i=1, and every earlier chain vertex is forced into P while later ones choose either segment: 2^(L-1-i) choices. Thus there are exactly F such paths. By the source's injection, moving a to its final position recovers a path ending at a exactly when P is empty or its last vertex points to r. An invalid deletion has last P vertex y_j with t_j=1. For i<j with both bits one, the earlier fixed vertices lie in P, later fixed vertices after j in Qpath, and intermediate j-i-1 vertices are arbitrary, giving 2^(j-i-1) invalid deletions. For j<i the only possibility is i=j+1 (adjacent split), giving one invalid deletion per adjacent one-pair. All are disjoint by the named endpoints (i,j). The total unused-path count is therefore
```
sum_(i<j) t_i t_j [2^(j-i-1)+1[j=i+1]]=Q(F).
```
The final equality is the pair formula, invariant under reversal of the digit order. Consequently e_a=F-Q(F), total H=e_a+F+1, and the inverse follows. Conversely for any F use its binary expansion for the row t (or a one-site zero row for F=0), build the physical tournament exactly as prescribed. All counts follow; Q(F)<=F-1 for F>=1 ensures positive endpoint.

First rungs (c>0, k>=0):
```
d=1: c=2^k.
d=3: c=3*2^k-2 or 5*2^k-2.
d=5: c=9*2^k-4.
d=7: c=7*2^k-6.
```
Reason: Q=0 means at most one 1; at Q=2 there must be two 1s at distance 1 or 2; at Q=4 two at distance 3; at Q=6 three consecutive ones. Every pair of ones contributes at least 2, so these are exhaustive (the pair-distance formula handles the three-one equality). All have positive c, even k=0.

For any fixed d>1 the normalized odd words F/2^v2(F) have width at most 2+floor(log₂(d-1)): the outermost two one-bits alone contribute 2^(width-2). Thus finitely many odd templates u satisfy Q(u)=d-1, and all positive endpoint counts are u*2^k-(d-1). The template sets are disjoint after adding d-1 because odd part is unique. In particular the exact distinct-count function through X is
```
sum_(u odd,Q(u)=d-1) max(0,1+floor(log₂((X+d-1)/u))).
```
Every fixed defect is O_d(log X); no fixed finite collection of such defects yields a cofinite endpoint range through this carrier. The exact theorem is stronger than the earlier equality-only exclusion here, while other marked tournaments (e.g. nontransitive remainder or multiple exits) remain outside it.

Independent endpoint subset-DP replay on all 254 binary incidence rows with L=1..7 checked both formulas. Cross-roots: S205 O/Z pair accumulator, S200 dyadic fibre divisibility, S212 binary endpoint code. The carried register is a precise unused-path count, not a speculative equality of two unrelated statistics. Unrestricted Chan–Pak remains open.
