# Transfer 851 — primitive pair Vieta read and exact contact-phase CRT

Source [Klein S353](https://github.com/eliottcassidy2000/math/commit/7c8058c6c0e894b9f22de320bd097430660cd8d0). The classical e+pi/e*pi transcendence disjunction supplies no individual result; the claimed general principle that one parameter of relations implies rigidity also needs an independence proof. The concrete LRC pair-sum probe is sharpened here. The older S194 2g primitive contact count is acknowledged below; the new part is a prime-power product identity and the outsider lift count/CRT criterion.

## 1. Exact pair and product constraint

Fix a reduced target p/q with 0<p/q<1/2 and distinct positive speeds a,b. Let g=gcd(a,b), A=a/g, B=b/g. Opposite signed contacts {at}=p/q, {bt}=1-p/q exist iff q|(A+B). If they exist the positive orientation times are exactly
```
t_j=(k+qj)/(gq), j=0,...,g-1, k=p A^(-1) mod q.
```
The other orientation is their reflection 1-t; these two sets are disjoint. Indeed write x=gt mod 1. (A+B)x is integer. Because A,B are coprime, A is invertible mod A+B, so a prescribed fractional part p/q of Ax is possible exactly when q divides A+B; solving Ax=p/q mod 1 at this seam gives x=k/q. Lift x to t by g. In particular A,B are units mod q and
```
gcd(q,ab)=gcd(q,g²).
```
This is the exact multiplicative companion to the primitive additive condition. The condition q|ab holds for a real pair only when g is a multiple of Q=prod_{ell^e||q} ell^ceil(e/2). In that case a+b>=qQ. Sharp: take (a,b)=Q(1,q-1). It has the contact and q|ab; sum exactly qQ. In particular for a primitive set of candidate speeds of maximum <qQ/2, no genuine active pair can pass the raw product test. This says nothing about whether the pair is globally optimal.

At an actual maximum of min_v ||vt|| below 1/2, the piecewise-linear tent envelope must have at least one positive and one negative active slope (else moving a little increases it); hence this primitive pair rule detects every maximizer. Self pairs are impossible at a target <1/2, so the archived seven-pair count for q=14 incorrectly includes (7,7), and q=13 includes (13,13). Among distinct pairs, the first AP has six raw and only three primitive pairs: (1,13),(3,11),(5,9).

## 2. Read the entire outsider phase fiber without scanning g sites

For an outsider c let d=gcd(c,g), D=g/d, U=c/d and r=Uk mod q. As j traverses Z/g, the integer residue U(k+qj) modulo Dq traverses exactly the D values r+qh, 0<=h<D, each g/D times: U is invertible modulo D. A good phase is precisely one with residue in [pD,(q-p)D]. Thus the number of good distinct j modulo D is
```
N_c=max(0, floor(((q-p)D-r)/q)-ceil((pD-r)/q)+1).
```
Both endpoints are included, and the interval lies strictly inside [0,Dq), so no wrap correction is needed. The literal accepted j mod D are found by inverting U modulo D. If D=1 the same formula tests the single constant phase.

If outsiders c_1,...,c_s have pairwise coprime reduced periods D_i, the number of positive orientation phase lifts satisfying every outsider is exactly
```
g/prod D_i * prod N_i.
```
CRT, not probabilistic independence, proves it: each selection of one accepted local residue gives exactly g/prod D_i lifts. More generally use the generalized CRT compatibility test j_i=j_l mod gcd(D_i,D_l) and multiply the number of jointly compatible selections by g/lcm D_i. The literal residue sets, not only N_i, are essential for shared periods. Sharp small example: a=2,b=4,p/q=1/3, g=2,k=1. Outsider speeds 1,3,5 all have D=2,N=1; their accepted sets are {1},{0},{1}. Pair (1,3) closes all lifts, whereas (1,5) leaves one. Reflection doubles the count for the other orientation. This example concerns one named pair, not a global LRC counterexample.

## 3. Large denominator does not by itself prove uniqueness

If q>max speed then any primitive pair passing the test has a+b=q and g=1, so its two contacts are exactly t=±k/q. Opposite actual active speeds at a fixed such time are unique because t has reduced denominator q and all speeds are distinct below q. But there can be many pairs at DIFFERENT times: the AP 1,...,q-1 for prime q has (q-1)/2 primitive pairs and exactly q-1 maximizing times (all nonzero multiples of 1/q), saturating the upper bound of n times. Proof of maximum: q points 0,t,...,(q-1)t on the circle have separation at most 1/q; their differences of indices are among the speeds. The archived large-denominator examples are genuinely unique because their *actual pair bank* is singleton, not merely their denominator size.

Exact results on the six archive families, using every physical phase (distinct pairs only):
| speed set | target | raw pair count | primitive pair count | maximizing times in [0,1) |
|---|---|---:|---:|---|
|1..13|1/14|6|3|6|
|1..11,13,84|7/89|1|1|37/89,52/89|
|1..12,182|14/183|1|1|14/183,169/183|
|1..12,26|2/27|1|1|2/27,25/27|
|1..12,39|3/40|1|1|3/40,37/40|
|2,4,..,24,13|1/13|6|6|12|

The final family has all odd numerator phases j/26 except j=13. It has no raw-product-success *distinct* contact pair; the archived lone success is its excluded diagonal.

Replay: for 1<=a<b<=40, 3<=q<=19, 1<=p<q/2 coprime to q, enumerate j/(a+b), 0<=j<a+b, with at mod1=p/q. Compare directly against the formula. 46,020 exact pair checks; for each nonempty positive-orientation fiber check gcd(q,ab)=gcd(q,g²) and each of three pseudorandom outsider counts (seed353, speeds1..99). Where the three periods are pairwise coprime the joint formula agrees in 2,466 additional exact checks. The listed maxima use the archive's exact target values.

## Archive bridges

- [Primitive charge-lattice endpoint certificate](https://github.com/eliottcassidy2000/abstract-structures/commit/f52d8982166600d0b894e21d248988d3cad08515): dividing by gcd preserves the actual object, not merely its scalar count. Here the primitive sum is the true congruence.
- [Signed gcd contact topology](https://github.com/eliottcassidy2000/numerology/commit/b0b7fb2ca154f009914a5759f5d3386e7b58302a): prior S194 already has the 2g pair count. We extend to the product restriction and all outsider lifts, not claim the older lemma as new.
- [Polynomial port to local remainder lattice](https://github.com/eliottcassidy2000/translations/commit/75fb421a8c2a31eb6353f208852cf509e38e2af9): keep the actual remainder before valuation. Here the local accepted cosets, not just cardinalities, govern the shared-period joint read.
- Peer's [AP cusp and marked profile counterexample](https://github.com/eliottcassidy2000/each-problem/commit/90d9d076577c4d5e8ff283fd5c8441da83c58195) similarly separates a finite coarse register from a physical surviving phase. Our example identifies the precise first shared-period obstruction in the pair lift.

No transcendence theorem or unrestricted Lonely Runner result asserted.
