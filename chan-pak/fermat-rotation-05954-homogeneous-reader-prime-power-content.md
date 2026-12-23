# Prime-power homogeneous-reader content is a weighted evaluation gcd

Rotation 19 / base 1252. Source: [metagraph flow observers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_flow_observers_20261116/README.md), §3–4. Its matching probes show that for a tournament T of order n, the gcd c(T) of all unchanged homogeneous-reader Hamilton counts is gcd of D_j=(j-1)! Q_j, where Q_j counts ordered covers by j nonempty directed paths. The proof below extends the prime-level support description to every power, and gives an exact ordinal-join law.

Let P_T(t)=sum_{j=1}^n binom(t,j) Q_j be the color-partition polynomial (empty colors allowed). It has integer coefficients by positive odd-cycle packing, although the Newton expansion alone suffices for most statements.

**Theorem.**
```
c(T) = gcd_{1<=j<=n} ((j-1)! P_T(j))
     = gcd_{j>=1} ((j-1)! P_T(j)).
```
Indeed writing w_j=(j-1)! and D_j=w_j Q_j, we have
```
w_j P_T(j) = sum_{i=1}^j binom(j,i)(w_j/w_i) D_i.
```
This is an integer lower unitriangular coordinate change, since w_i|w_j for i<=j. The inverse is also integral. Rows beyond n are integer combinations of the same first n coordinates. So the ideals are exactly equal, not merely equal modulo p.

For any prime p write e_j=v_p((j-1)!). For an ordinal sum T=T_1 -> ... -> T_m, color classes factor over the cut, so P_T(j)=prod_i P_{T_i}(j). We obtain
```
v_p(c(T)) = min_{j>=1} (e_j + sum_i v_p(P_{T_i}(j))).
```
In particular the vector of valuations on the named integer color counts is a min-plus interface, with a common factorial charge, not the individual scalar contents. For repeat T^m the content valuation is the minimum of affine functions e_j+m v_p(P_T(j)); it is nondecreasing and concave in m, and eventually affine. Proof of eventual affine: let r be the minimum valuation over j, which is attained (integer and finite at j=1); let e* be the smallest factorial charge at a j attaining r. For m>e* all slopes >r give bigger results than e*+mr.

## Fixed precision requires only finitely many ports independent of module order

Since j! divides Q_j (permuting ordered nonempty paths is free), every D_j for which
```
v_p((j-1)!j!) >= k
```
vanishes mod p^k universally. Let J be the largest positive j with valuation <k. Then p^k divides c(T) iff for j<=min(n,J),
```
P_T(j) == 0 mod p^(k-e_j).
```
For j<=J, k-e_j>0. The weighted unitriangular change works on the initial segment, while the omitted D coordinates vanish. The source matching probes therefore need at most 2(J-1) exterior vertices for *any* nonpermanent module at this precision, even with unbounded module order. This is a universal upper bound on the needed budget, not a general sharpness proof. For k=1, J=p-1; for k=2, J=p, since v_p(p!)=1 and v_p(p!(p+1)!)=2 (or greater); in both cases e_j=0 throughout the retained range. Thus p² permanence is exactly vanishing of P_T(1),...,P_T(p) mod p² (including values past n is harmless). Higher powers use a descending precision ladder, not a uniform mod-p² shadow.

## An exact family with new permanent powers from individually nonpermanent modules

The two rigid A=H35 and B=H119 from the source replay have disjoint nonzero supports mod7: {±2} and {±3}. Additionally
```
(P_A(1),P_A(2),P_A(3))=(35,676,5649),
(P_B(1),P_B(2),P_B(3))=(119,2576,25191).
```
At j=2 the A valuation is 0 and B valuation exactly 1; at j=3 they are exactly 1 and 0. The factorial charges at both are 0. At every positive j at least one P vanishes mod7 because the mod7 supports are disjoint and both P(0)=0. Hence for any r,s>=1
```
v_7(c(A^r -> B^s)) = min(r,s).
```
Every 7-power up to that exponent is permanent in *all* homogeneous readers; the next power is released by some physical reader. Both components separately have zero 7-content valuation. This gives unbounded exact powers by composition, without an order-seven automorphism in the rigid source modules or any automatic claim of prime output. At most four exterior vertices detect the next power: whichever of j=2 or j=3 attains the minimal valuation, the initial unitriangular matching bank through that index has one output with the exact valuation. Ordinal order can be interleaved arbitrarily without changing this content law.

## Controls
Generated 300 deterministic pseudorandom labeled tournaments at each n=1,...,7. Independent subset Hamilton DP computed all H(S), then ordered-partition DP Q_j(S)=sum_{empty!=U subset S} H(U)Q_{j-1}(S-U), with Q_0(empty)=1. The weighted-coordinate minima agreed for p=2,3,5,7,11 in all 10,500 cases. For 1,000 profile pairs form P_Q(j)P_R(j), recover the Newton coefficients by finite differences, and compare the minima for p=2,3,5,7: 4,000 more checks. These are exact integer controls; no sampling used in the proof.

Three archival mechanisms from the same package: the Session33 fixed-path observer's node/partner distinction; the Klein black/blue involution preserving consecutive frame arcs; the equal-score capacity-transport lemma preserving all bounded circulation counts while losing rooted continuation. Each is a reason not to compress before choosing the next consumer. Hardy's [S210 factorial Smith receiver](https://github.com/eliottcassidy2000/each-problem/commit/a679d5accb7b149a02b825040c97db20a588aa7f) has a parallel parity-Newton basis but different coefficients and a different physical carrier. Here the weighted unitriangular map is **exactly** integral, and the ordinal join implements multiplication on the evaluation register. This provides a local arithmetic observer dictionary for shtuka-style thinking, not a global shtuka or Chan–Pak proof.
