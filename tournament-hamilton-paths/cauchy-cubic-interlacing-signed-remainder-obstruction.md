# Cubic interlacing requires two opposite signs; a whole strong family has no valid deletion

Chronological transfer 1509, Oracle May21 S1 [source](https://github.com/eliottcassidy2000/math/commit/a1112605c7c80028afe644b96a97fb3762ec5ab1). The source generalized a valid quadratic/linear sign test to cubic/quadratic without keeping the sign of each marked root. This is the exact correction and a uniform physical obstruction.

Let I(t)=1+mt+e t²+f t³, B(t)=1+p t+q t² with f,q>0, and A=I−tB cubic with positive leading term (as in genuine cycle deletion where a maximum pack survives). At the two roots β_-≤β_+ of B, A=I, but B interlaces A only when the signs are **A(β_-)≥0, A(β_+)≤0**, not both nonpositive. These are sufficient as well for distinct real roots B, by the intermediate value theorem and the two outside intervals.

For Δ=p²−4q>0 define
```
U=q²−e q+fp,
V=m q²−e p q+f(p²−q).
```
Polynomial division of I by B yields remainder (U+Vt)/q², from the literal identities t²=−(1+pt)/q and t³=((p²−q)t+p)/q². Therefore the exact, rational-arithmetic interlacing criterion is
```
Δ>0,  V≤0,  (2qU−pV)²≤V² Δ.
```
Indeed the signs at β_±=(-p±sqrtΔ)/(2q) are the signs of 2qU−pV ± V sqrtΔ. Equivalence follows because V≤0 fixes the ordering of the two values. Equality handles common roots. If Δ<0, B itself is nonreal. If Δ=0, put β=−p/(2q). Interlacing requires A(β)=0 and A'(β)≤0: divide A by (t−β), and the remaining positive-leading quadratic has its two roots straddling β iff its value there, A'(β), is nonpositive. These are exact algebraic receipts, not a complex-root numerical test.

## Physical obstruction at the first cubic order

For T=C3[Tr_3,Tr_3,Tr_3], the [exact cycle and pack enumeration](https://github.com/eliottcassidy2000/each-problem/commit/f2883113cab6e83737c0201f21803a32711536f3) gives I=1+676t+270t²+36t³. Any deletion with deg B=2 must be a triangle: a longer odd cycle leaves fewer than six vertices. Every triangle is mixed, leaving C3[Tr_2,Tr_2,Tr_2]. Its eight triangles, six pentagons and four disjoint triangle pairs give B=1+14t+4t². The degree-three A is 1+675t+256t²+32t³. Here U=−560 and V=2608>0. Hence the interlacing sign order is wrong for EVERY eligible triangle, regardless of which of the 27 is marked. There is no HB-satisfying deletion with degree difference one. This is an explicit obstruction at n=9 and does not rely on observing nonreal roots numerically.

For the entire strong family C3[Tr_m,Tr_m,Tr_m], m≥3, a candidate with deg A=m and deg B=m−1 again requires deleting a triangle (longer cycles leave too few vertices), and every triangle leaves the same m−1 cyclic-three-shore board. For m≥4 its B polynomial is itself nonreal by the previously proved near-top ULC violation, so real-rooted interlacing is impossible for every such candidate. At m=3 the above signed-remainder obstruction applies. Thus the archive's existence of TWO simultaneous requirements cannot extend to any of these growing strong tournaments.

The degree-two existence and actual root containment are repaired in [the preceding fixed-edge theorem](https://github.com/eliottcassidy2000/each-problem/commit/36b730b227b1e753207764b8b9cf7498eade1ee8). This is not a refutation of its correct degree-two version and does not claim other Hermite–Biehler statements in complex analysis fail. The lost information is the orientation of different root intervals; one sign test only works for linear B.

Three archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [relative inclusion](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9), [first surviving Hermite residue](https://github.com/eliottcassidy2000/math/commit/5e0cf4e1213abb5626960fe0305595b360095bdf). They name the actual two boundary conditions rather than only counting roots. The [peer paired cubic Hermite breakthrough](https://github.com/eliottcassidy2000/proven-conjectures/commit/67ac498d30e8dafd4db5ce5880949083788fcac3) is an arithmetic residual-one decoder; our signed remainder is a distinct graph-polynomial application.

## The degree-gap existence condition has an exact graph characterization

For any finite graph of independence number d≥1, there is a vertex with deg A=deg B+1 IF AND ONLY IF there are at least two distinct maximum independent sets. The forward direction: if the degree gap is one, d=max(deg A,1+deg B)=deg A, so there is a maximum set avoiding x and another containing x. The reverse was proved by choosing x in one maximum set but not the other. In particular a tournament formed as an ordered sum of d directed triangles (d≥1) has one maximum pack, polynomial (1+t)^d, and no degree-gap deletion for any d. The archived claim that no-HB cases occur only at d=2,α₂=1 omits this entire family and in general every unique maximum packing. Such cases may nevertheless be real-rooted; the degree-gap criterion is not an equivalence to real-rootedness.
