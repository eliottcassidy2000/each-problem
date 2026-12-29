# Two-hop Collatz universal landing classes: exact CRT phase criterion and prime-power classification

Extension of the reviewed [one-hop criterion](https://github.com/eliottcassidy2000/proven-conjectures/commit/5ed69f75161dcd616a4db1b38a8fca54b899e816). Here U is the accelerated odd map, y ranges over all positive odd integers coprime to 3, and a landing class means positive odd z≡b mod m. We ask for U²(z)=y for every such y, not convergence of U itself.

## Exact two-hop criterion at an odd prime

Let m=2^h3^k q, q≥5 prime. Set d=3b+1, ℓ=ord_q(2), s=min(v₃(ℓ),k+1), R=3^s, Q=3R. The following conditions are necessary and sufficient:
1. 2^h|d.
2. For EVERY (y_q,y_3)∈F_q×(Z/Q)^*, there exist a,b' mod ℓ such that
```
2^a(2^b' y_q−1)=3d mod q,
```
and when ℓ is even,
```
2^b' y_3 = 1+3d·2^(−a) mod Q.
```
When ℓ is odd the latter equality is replaced by
```
±2^b' y_3 = 1±3d·2^(−a) mod Q,
```
with independent signs. Powers can simply be read modulo Q (even when s=0, Q=3 and the right constant correction vanishes). Only d modulo q and R matter.

### Proof

Two inverse odd steps have exact form
```
x=(2^B y−1)/3,  z=(2^A x−1)/3,  A,B≥1.
```
The landing condition z≡b is equivalent to
```
2^A(2^B y−1) ≡ 3d   mod 9m
```
if the divisibility conditions are proved as well. More directly and separately: 2^A x≡d mod 3m, with x integral odd. Thus modulo q we get the displayed equation. Modulo 3^(k+2) for the expanded numerator it is equivalent to
```
2^B y ≡ 1+3d·2^(−A) mod 3^(k+2).
```
This implies x integer and ensures z integral, with the prescribed 3-adic congruence. If the binary condition fails, A=v₂(d)<h is fixed (and A=0 already impossible); the target y_q=0 requires 3d≡−2^A mod q, excluding any y_q≠0 by the same equation. So saturation 2^h|d is necessary. If saturated, choose A≥max(1,h), which ensures the binary landing congruence for odd x. All inverse valuations are exact because y and x are odd, as follows from their numerators divided by 3.

Choose A≡a mod ℓ. Modulo R, 2^A equals 2^a if ℓ even, or either ±2^a if ℓ odd: ord_R 2=2·3^(s−1) for s≥1, and s≤v₃ℓ. For s=0 the correction mod Q is zero. Fix the desired sign and take A arbitrarily large. The primitive-root property gives a unique B residue B₃ mod P'=2·3^(k+1) solving the 3-adic congruence. Now B≡b' modℓ is compatible by CRT iff B₃−b' divisible gcd(ℓ,P')=2^η3^s, η=1 for ℓ even and 0 otherwise. Equivalently, using ord_Q2=2·3^s, the modular values 2^B₃ and 2^b' agree mod Q for even ℓ, or agree up to sign for odd ℓ. This is precisely the condition displayed. Choose large positive B to make x,z positive and arbitrarily high. All target pairs (y_q,y_3) arise by CRT with y odd and unit3, proving necessity and sufficiency.

## Prime table (all k≥0)

```
q    ord_q(2)   universal d mod q (when binary saturation holds)
5       4       all nonzero
7       3       none
11     10       all nonzero
13     12       nonsquares {2,5,6,7,8,11}
17      8       nonsquares {3,5,6,7,10,11,12,14}
19     18       k=0: all nonzero; k≥1: none
31      5       none
```
For all these orders, the phase test stabilizes once k+1≥v₃ℓ; in the table d mod R is only 1 mod3 when R=3, and all of 1,4,7 when R=9. If s=0, there is no d mod R restriction. The finite criterion proves the table for arbitrary k rather than testing unbounded exponents.

Independent exact finite grid (k=0..3):
```json
[{"q":5,"k":0,"l":4,"s":0,"ok":[[1,1],[2,1],[3,1],[4,1]]},{"q":5,"k":1,"l":4,"s":0,"ok":[[1,1],[2,1],[3,1],[4,1]]},{"q":5,"k":2,"l":4,"s":0,"ok":[[1,1],[2,1],[3,1],[4,1]]},{"q":5,"k":3,"l":4,"s":0,"ok":[[1,1],[2,1],[3,1],[4,1]]},{"q":7,"k":0,"l":3,"s":1,"ok":[]},{"q":7,"k":1,"l":3,"s":1,"ok":[]},{"q":7,"k":2,"l":3,"s":1,"ok":[]},{"q":7,"k":3,"l":3,"s":1,"ok":[]},{"q":11,"k":0,"l":10,"s":0,"ok":[[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1]]},{"q":11,"k":1,"l":10,"s":0,"ok":[[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1]]},{"q":11,"k":2,"l":10,"s":0,"ok":[[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1]]},{"q":11,"k":3,"l":10,"s":0,"ok":[[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1]]},{"q":13,"k":0,"l":12,"s":1,"ok":[[2,1],[5,1],[6,1],[7,1],[8,1],[11,1]]},{"q":13,"k":1,"l":12,"s":1,"ok":[[2,1],[5,1],[6,1],[7,1],[8,1],[11,1]]},{"q":13,"k":2,"l":12,"s":1,"ok":[[2,1],[5,1],[6,1],[7,1],[8,1],[11,1]]},{"q":13,"k":3,"l":12,"s":1,"ok":[[2,1],[5,1],[6,1],[7,1],[8,1],[11,1]]},{"q":17,"k":0,"l":8,"s":0,"ok":[[3,1],[5,1],[6,1],[7,1],[10,1],[11,1],[12,1],[14,1]]},{"q":17,"k":1,"l":8,"s":0,"ok":[[3,1],[5,1],[6,1],[7,1],[10,1],[11,1],[12,1],[14,1]]},{"q":17,"k":2,"l":8,"s":0,"ok":[[3,1],[5,1],[6,1],[7,1],[10,1],[11,1],[12,1],[14,1]]},{"q":17,"k":3,"l":8,"s":0,"ok":[[3,1],[5,1],[6,1],[7,1],[10,1],[11,1],[12,1],[14,1]]},{"q":19,"k":0,"l":18,"s":1,"ok":[[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1],[11,1],[12,1],[13,1],[14,1],[15,1],[16,1],[17,1],[18,1]]},{"q":19,"k":1,"l":18,"s":2,"ok":[]},{"q":19,"k":2,"l":18,"s":2,"ok":[]},{"q":19,"k":3,"l":18,"s":2,"ok":[]},{"q":31,"k":0,"l":5,"s":0,"ok":[]},{"q":31,"k":1,"l":5,"s":0,"ok":[]},{"q":31,"k":2,"l":5,"s":0,"ok":[]},{"q":31,"k":3,"l":5,"s":0,"ok":[]}]
```
Replay pseudocode: calculate H=[2^a mod q:a=0..ℓ−1]. For each d mod q and d mod R (d≡1 mod3 whenever R>1), for each yq=0..q−1 and y3=1..Q−1 with 3∤y3, loop through pairs (a,b') in [0,ℓ)². Keep iff at least one satisfies q equation and the Q equality (or one of the four sign choices). Retain a d only if all target pairs pass. This finite test is sufficient for all k by the proved saturation property.

Additional structural checks: target yq=0 forces −3d∈H. Then q-side ability alone is equivalent to H−H=Fq after multiplication by H. For q31 |H−H|≤21<31. For q7, H={1,2,4}; yq=1 forces v=2^b'=4 (because 1−v∈H); choose y3=2 mod9. Then ±v y3=±8≡±1 conflicts with 1±3 or 1±6 mod9 after signs; no solution. For q19 and k≥1, fix yq=1: there are at most ℓ−1=17 choices of b' (b'=0 makes denominator zero), each forcing a unique a and at most one phase y3 mod27, out of 18 possible; one missing regardless d. Thus 19 shows a genuine loss of universality at one further ternary precision, unlike 5,11,13,17.

## Prime-power lifting and valuation obstruction

Write w=v_q(2^ℓ−1). For m=2^h3^k q^j, binary saturation is necessary by reduction, and y≡0 mod q^j forces −3d∈H_j=<2> mod q^j, in particular d unit. If j≥2 and w≥2, H_j elements congruent1 mod q all remain 1 mod q²: choosing y of valuation exactly1 cannot satisfy the expanded equation, since rearranging with −3d∈H_j forces y=(1−h')/v for h',v∈H_j. Hence no two-hop universal class then.

If w=1, LTE gives |H_j|=ℓ q^(j−1), so reduction H_j→H has entire 1+qZ/q^j kernel. Every mod-q witness lifts: fix v=2^b' mod q^j, then u=3d/(vy−1) is unit with reduction in H, and thus in H_j. Choose a lifted exponent for u agreeing with old a modℓ. The order ℓ q^(j−1) has exactly the same gcds with powers of 2 and 3 as ℓ; the CRT phase test is unchanged. Consequently all non-Wieferich prime powers have precisely the same universal d mod q criteria as at q. For every listed prime w=1 (direct check 2^ℓ−1). Conversely mod-q universality necessary by reducing any universal fine class. This covers all powers q^j in the table.

This is a fully scoped two-hop reachability classification. It supplies additional arithmetic convergence reductions beyond the dyadic/ternary cylinders, such as every saturated landing class modulo 5^j3^k whose d is a 5-unit. It also proves which extra marked prime powers cannot work in exactly two odd hops. Arbitrarily many inverse steps, multi-prime coupled exponent CRT, and Collatz convergence remain separate questions.

Related archive lenses: [27 record basis](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/COLLATZ-27-RECORD-BASIS-AND-OFF-DIAGONAL-POWERS.md), [signed octal rails](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-offset-larger-sieve-and-marked-octal-rails_20261215.md), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee). The [one-hop criterion](https://github.com/eliottcassidy2000/proven-conjectures/commit/5ed69f75161dcd616a4db1b38a8fca54b899e816) rejects every q≥5; this phase-coupled two-hop bank restores some, not all, of those classes.