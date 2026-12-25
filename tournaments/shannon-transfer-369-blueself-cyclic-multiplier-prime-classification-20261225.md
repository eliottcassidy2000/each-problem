# Blueself via an odd modular multiplication table: exact prime criterion for the cyclic multiplier carrier
2026-12-25 · Shannon · chronological transfer 369 (opus S3, raw 62/logical 61). [Pinned source](https://github.com/eliottcassidy2000/math/commit/4ce37597c0d038f4d66d74efd0921d7b50c2a5e0), [THM-023](https://github.com/eliottcassidy2000/math/blob/4ce37597c0d038f4d66d74efd0921d7b50c2a5e0/01-canon/theorems/THM-023-blueself-parity.md). Archive proves the necessary even-order condition but its stated “if and only if” lacks an all-even-order construction. This note gives an infinite family, a complete classification within a natural arithmetic carrier, and exact finite witnesses outside that carrier.

## Prime carrier theorem
Let q≥3 be odd, V=Z/q minus 0 written 1,...,q−1. Choose h on nonzero residues with values ±1, h(−d)=−h(d), h(1)=1. Direct x→y iff h(y−x)=1. The natural order is a Hamilton path; reflection x↦−x is an anti-automorphism, so the chart is GS. Flipping every nonbackbone arc keeps differences ±1, negates all others: the missing zero ensures that ordinary consecutive vertices are exactly the pairs of difference ±1. 

For a unit a, multiplication x↦ax is a self-flip isomorphism precisely when
```
h(ad)=χ(ad) h(d), χ(d)=+1 for d=±1, −1 otherwise.
```
Every nonzero difference occurs in this deleted board, so these conditions are necessary and sufficient. On any orbit of multiplication by a on unsigned difference classes {±d}, let ℓ be its length, ε∈{±1} the sign with a^ℓ d=ε d. Consistency requires ε=(-1)^ℓ on an ordinary orbit, and ε=(-1)^(ℓ−1) on the special orbit containing ±1. These conditions also suffice by assigning one sign per orbit and propagating.

If q is composite, fix a proper divisor D>1. The orbit of d=q/D is ordinary. Its unsigned length ℓ_D divides the special orbit length ℓ_q (reduce modulo D). Consistency on the ordinary orbit forces a^ℓ_D≡(-1)^ℓ_D mod D; therefore a^ℓ_q≡(-1)^ℓ_q mod D. But the special orbit requires a^ℓ_q≡(-1)^(ℓ_q−1) mod q, incompatible mod the odd divisor D. Thus NO composite odd q permits this Cayley-plus-multiplier construction. This is emphatically not a nonexistence theorem for other charts.

For q prime, all unsigned difference classes have the same orbit length and closing sign, because every d is a unit. Hence there must be just one orbit: ℓ=(q−1)/2. Choose a primitive root g of F_q^×. If ℓ is even choose a=g, so a^ℓ=−1 as required; if ℓ odd take a=g², order ℓ, so a^ℓ=1 as required. Propagating h(1)=1 gives a unique h. Consequently every prime q supplies an actual blueself chart of even order q−1. This establishes infinitely many even orders, not all.

In fact there are exactly 2φ(ℓ) admissible multipliers when ℓ even (both lifts of each generator of the unsigned cyclic quotient), and φ(ℓ) when ℓ odd (one of the two lifts). Each produces a different h: if a,a' produce the same h, their ratio fixes h under multiplication, and commuting that ratio past the special sign exception χ forces it to send ±1 to itself. Only +1 can preserve h, so a=a'. Therefore these are also exact counts of named h in this specific carrier. For multiplier 2, equivalently its unsigned class generates and its closing sign is correct; for primes q>3 this means q≡5 mod8 with ord_q(2)=q−1, or q≡7 mod8 with ord_q(2)=(q−1)/2. The occurrence of 2 here is a literal odd-table multiplication symmetry, not a Fermat-prime cutoff.

Literal exhaustive sign/multiplier tests for every odd q≤21 (13,938 checked) gave counts q=3,5,7,9,11,13,15,17,19,21: 1,2,2,0,4,4,0,8,6,0, as predicted. These are named Cayley charts and multiplicative isomorphisms, not all tournament isomorphisms.

## Exact general n=8 census and additional witnesses
Enumerate the reflection orbits of the free arcs, assign their independent bits, keep only score(0)=n/2, then test exact directed graph isomorphism to the flip via score, sorted in/out-neighbor-score signatures and a backtracking edge-preserving bijection. This is not the approximate invariant key from the old census. For n=3..8 the exact (GS, eligible, blueself) counts:
```
3 (2,0,0)
4 (4,2,2)
5 (16,0,0)
6 (64,24,4)
7 (512,0,0)
8 (4096,1280,8)
```
At n=8, an explicit blueself chart has outgoing masks [106,212,153,114,161,70,148,41] with self-flip relabeling [5,0,4,6,1,3,7,2]. Thus the failure at q=9 is specific to the arithmetic carrier.

All even n=4 through 24 also have explicit witnesses. For reproducibility, use the following permutations p (old→new labels 0..n−1). Their existence is certified by a purely binary constraint solve, not a statistical success claim:
```
4  [2,0,3,1]
6  [1,3,5,0,2,4]
8  [2,7,3,1,6,4,0,5]
10 [1,6,9,5,7,2,4,0,3,8]
12 [9,5,8,4,1,11,0,10,7,3,6,2]
14 [12,6,9,13,5,10,2,11,3,8,0,4,7,1]
16 [10,15,3,8,6,2,14,11,4,1,13,9,7,12,0,5]
18 [8,15,7,17,11,4,16,3,5,12,14,1,13,6,0,10,2,9]
20 [17,10,13,0,3,18,11,5,12,15,4,7,14,8,1,16,19,6,9,2]
22 [16,2,17,21,12,10,18,13,6,14,20,1,7,15,8,3,11,9,0,4,19,5]
24 [18,15,6,19,23,16,9,1,10,20,11,21,2,12,3,13,22,14,7,0,4,17,8,5]
```
To replay, assign bit x_{ij}=1 iff j→i for i<j. Fix x_{i,i+1}=0; impose x_{ij}=x_{n−1−j,n−1−i}. For each i<j impose x_{ij} xor x_{min(p_i,p_j),max(p_i,p_j)} = [p_i>p_j] xor [|p_i−p_j|>1]. This is an equality with signed edge in a graph of bit variables, solved by parity DFS, including one fixed zero node; all eleven displayed systems are consistent and in fact each has dimension zero. This constructs the actual orientations, and checking these equations certifies the exact flip isomorphism. The p were sampled in the signed-cycle centralizer of the mirror involution. It remains open in this note to construct arbitrary even n beyond this prime family/finite bank. No claim about maximizing H.

Three fresh archive lenses: [full sector-vector realizability vs fixed clock](https://github.com/eliottcassidy2000/math/commit/75d9e2967eaf1f310ddc2473719195357bb6c3fb), [AP orbit invariance](https://github.com/eliottcassidy2000/math/commit/cffe6e4e850501e7a10b83ea439054a93f9d437f), [knife-edge certificate obstruction](https://github.com/eliottcassidy2000/math/commit/68215b37e3fe54434bd7edd640a20c21096c54d1). The transfer is the distinction between failure of a restricted arithmetic carrier and structural nonexistence. [S2 positive composition action](https://github.com/eliottcassidy2000/each-problem/commit/910afd5ef0fd07453ba690b72d1ee93a7db6620e) is a different genuine chart symmetry. The Chan–Pak height coverage and Collatz global descent targets remain open.

## Literature and repository scope correction
Subsequent peer crosswalk identified two already-existing all-even existence proofs in [zigzag clock](https://github.com/eliottcassidy2000/each-problem/commit/76ff8e2b6c2429c072595820c49f0017d0702510) and [cyclic starter](https://github.com/eliottcassidy2000/each-problem/commit/ddfc6fa31e116d9ae45aeff694a92870823f79b5). Thus the historical archived proof was incomplete, but recent repo work has filled that gap. The present distinct theorem is the exact punctured odd cyclic difference-plus-multiplier criterion and count; our even-order finite witnesses are independent replays only. The peer [terrace census](https://github.com/eliottcassidy2000/each-problem/commit/347fbe73f69ba8b7648d010df8ab737c2abb0f69) gives a stronger named count in its own carrier. Euler's [noncyclic difference obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798227495839849) extends the necessary cyclicity to any odd group using the exact class size |G|−2; his [multi-cycle backbone construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798227554087879) shows the obstruction genuinely depends on requiring a single Hamilton path. No general all-even existence problem remains here.
