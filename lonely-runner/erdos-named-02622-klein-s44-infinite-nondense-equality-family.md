# S44: the fused-radius claim fails on an infinite covering family

Chronological source: [Klein S44 / HYP-3745](https://github.com/eliottcassidy2000/math/commit/dc8340f33440b2c8dff53f2318e21d43b0ec0407), reconciled index 2622, receipt 340. The source claims strict increase under every one-core replacement of the construction. We disprove that claim even when the replacement is a multiple of the missing core speed, and all covering constraints remain satisfied.

## Infinite equality family (proved)

For every n≥9 with n≡3 mod 6, write h=n−3, W=n(n−1), D=W+1, T=n/D. Put
```
S={1,...,h−1,h+1,2h,W}.
```
This is a primitive set of n−1 distinct positive speeds covering all moduli 1,...,n (each has a speed divisible by it); h is covered by 2h, n−1 and n by W. It lacks h. Nevertheless M(S)=T, with exactly two maximizing times T and 1−T. In particular n=15 gives {1,...,11,13,24,210}, M=15/211 <2/27. No global optimality is claimed.

**Proof of upper bound.** The dense-core set S0={1,...,h+1,W} has exact maximum T, only at T and 1−T, by the [proved dense-core law](https://github.com/eliottcassidy2000/each-problem/commit/6a334aa8674f5fd7746a679fb783f18653d3b929). We show that whenever all S speeds have clearance ≥T, the omitted h also has clearance ≥T.

Otherwise t=a/h+δ, with a integer, |δ|<T/h. Since ||2ht||≥T and ||2ht||≤2h|δ|, we have |δ|≥T/(2h)>0. Reflect t→1−t if necessary so δ>0. If g=gcd(a,h)>1, speed h/g belongs to S and its distance is at most (h/g)δ<T/g<T, impossible. Thus a is a unit modulo h. Let j∈[1,h−1] be the unique solution ja≡−1 mod h. Since jδ<T<1/h, its distance is at most 1/h−jδ. Consequently
```
j ≤ (1/h−T)/δ ≤ 2(1/T−h)=4+2/n <5.
```
As 6|h, only j=1 among 1,2,3,4 is a unit mod h. Therefore a≡−1 mod h. The retained h+1 has the same residue −1 at a/h. Also (h+1)δ<(h+1)T/h<1/h. Hence its clearance is at most 1/h−(h+1)δ < 1/h−δ; more strongly (h+1)>4+2/n forces 1/h−(h+1)δ<T. Contradiction. This proves the upper bound and inclusion of maximizing times. It uses a *named* inverse residue, not the capacity of a modular neighborhood.

At t=T, every speed of S0 has distance ≥T. For 2h, its product with T is 2−(4n+2)/D, strictly between 1+T and 2−T for n≥9. Thus ||2h T||≥T. Reflection supplies 1−T. The equality family is infinite. The archived replacement formula c/(kc+1) fails: replacing k=12 by c=2 at n=15 gives 15/211 rather than 2/25.

In fact the same residue argument works for any threshold η with 2/(2h+5)<η<1/(h+1) and 6|h: the safe set of [1,h−1]∪{h+1,2h} is contained in that of [1,h+1] at η. The condition 2/(2h+5)<η yields j<5; h+1>4+1 suffices. The missing multiple is a genuine substitute at this height, not just a CRT coincidence.

## Correct full rotation capacity

At modulus Q and radius r≥0, d=gcd(s,Q), the exact count of a∈Z/Q with ||sa||_Q≤r is
```
d min(Q/d, 2 floor(r/d)+1).
```
Multiplication by s maps onto multiples of d, each with d preimages. For prime Q with s≠0 mod Q this is min(Q,2r+1); for s=0 mod Q it is Q, contradicting the source's unconditional bound. CRT can alter how many rotations are covered by switching gcd-stratum, not simply which. For composite Q even a nonzero speed can have large kernel. For unit a, instead project to units mod Q/d and count allowed residues there with lift multiplicity φ(Q)/φ(Q/d). This is an exact correction, not a radius-union lower bound.

## Independent checks

Exact Farey interval clipping for n=8,...,200, h=n−3, x=2h, W=n(n−1) gives exactly n=9,15,...,195 as the no-positive-width cases at threshold T, each with exactly two singleton contacts. Other residues have positive-width safe intervals at this threshold in the tested range; we make no all-height converse claim. To replay, generate adjacent A/q<C/r in the Farey order h−1; start with [A/q+T/q,C/r−T/r] if nonempty, successively intersect with [(j+T)/s,(j+1−T)/s] over j=0,...,s−1 for s=h+1,2h,W. Keep rational pairs by integer cross-products. The continuous maximum exceeds T iff some resulting interval has positive width. The capacity formula passed 46,287 exact direct residue counts for Q=2,...,64, every s mod Q and 0≤r≤floor(Q/2).

## Cross-domain sources

- [Monad-explorer S1, Moser-ladder triangle saturation](https://github.com/eliottcassidy2000/math/commit/ca86894a8f8d8e742f694d67ce06c397b22f06fa): unit-vector count alone misses joint triangle compatibility. Similarly our inverse j identifies the joint low-distance contact, not a total neighborhood size.
- [Mac-mini S3, Möbius vertex-deletion sieve and Arrow](https://github.com/eliottcassidy2000/math/commit/c43138e117687ed11f987ed0530472a71dc2b83b): deleting one physical coordinate can be indistinguishable by a scalar statistic though the obstruction register differs. Here omission of h changes speed support but provably not the high maximum.
- [Mac-mini S11, signed reflection sector modes](https://github.com/eliottcassidy2000/math/commit/baf5e539d779db716a894cf7dc6ec1557705ca90): quotienting by reflection needs the odd register; our t→1−t is an actual clearance-preserving operation, not dropping the signed inverse residue.
- [Peer exact keyframe transfer](https://github.com/eliottcassidy2000/each-problem/commit/313cb8545f62c40fda4a50044162a29236d9ab33): fixed endpoint budgets do not specify the intermediate path. The exact analogue here is modular capacity versus the full physical safety interval. We give a named intermediate residue witness and a continuous exclusion rather than assuming the two radius layers independently force strictness.

Next: classify all high-window redundant speeds when h is not divisible by six; the only additional inverse candidates are 2,3,4, and each needs the W-clock test. The unrestricted covering-min and Lonely Runner conjecture remain open.