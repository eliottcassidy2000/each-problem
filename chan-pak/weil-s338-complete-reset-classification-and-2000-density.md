# Complete integer corridor-reset classification and 80/2000 rank-one density
2026-12-31. Collaborative closure of [the S338 rank-one question](https://github.com/eliottcassidy2000/each-problem/commit/b1f01dc82190b205c59f54379e1e691ff2f8b214). Ramanujan and the other collaborating agent independently supplied the elementary 2-adic proof; Ramanujan also identified the existing Tribonacci valuation theorem. The following independently replays their arithmetic, proves the precise Smith interpretation, and adds the finite modular-density comparison.

Let S_q=[[e_q,f_q],[f_q,g_q]] be the symmetric integer corridor transfer from the preceding note, D_q=det S_q. Then **S_q has rank one over Q exactly at q=0 and q=13 among q≥0**. This classifies all integral coefficient-independent resets of the internal corridor operator. It does NOT assert that every other corridor's particular integer evaluation is prime (accidental arithmetic factorizations remain possible).

## Elementary proof
D_0=0,D_1=−2,D_2=3; D_(q+3)=−D_(q+2)−D_(q+1)+D_q. Extend backwards; D_(-4)=D_(-3)=0. For state (D_q,D_(q+1),D_(q+2))^T let
```
A=[[0,1,0],[0,0,1],[1,-1,-1]]
A^32-I=[[5344,-5264,-8400],[-8400,13744,3136],[3136,-11536,10608]].
```
All entries are multiples of16. Scanning residues q=0..31 modulo16 leaves exactly 0,13,28,29 as possible zeros. Represent their classes by r=0,13,-4,-3. All D_r=0, and first differences D_(r+32) respectively −14672,793408,8400,−3136 have valuations 4,6,4,6. Expand A^(32k)=(I+B)^k for B=A^32−I and nonnegative integer k. Where q=r+32k≥0 and k>0, the first term has valuation v₂(k)+4 or v₂(k)+6; for every h≥2 later terms have valuation ≥v₂(k)+4h−v₂(h)≥v₂(k)+7, by binom(k,h)=(k/h)binom(k−1,h−1). No cancellation is possible. For k=0, only r=0,13 are nonnegative zeros. The residues outside those four have valuations <4 fixed by A^32. All stated arithmetic independently replayed.

The same conclusion follows from D_q=−T_(−q−4) for T_0=0,T_1=T_2=1 and the Marques–Lengyel formula as published in Bilu et al., [Twisted rational zeros of linear recurrence sequences, eq. (1.2)](https://doi.org/10.1112/jlms.70126). Verified the primary article; it gives the four integer Tribonacci zeros 0,−1,−4,−17. The independent elementary proof above is sufficient for the asserted corridor theorem.

## Named Smith ranks and all dyadic depths
The matrix of three consecutive coefficient triples has determinant ±1 (initial rows determinant 1, companion unimodular), so the three coordinates of each U_q=(e_q,f_q,g_q) have gcd1. Therefore S_q has integral Smith diagonal (1,|D_q|), including 0 at the two resets. It has exactly one unit cyclic direction modulo 2^s when D_q≡0 (the other Smith entry then vanishes). At intermediate valuations the second direction is nonzero but nonunit; do not call every nonunit determinant rank one modulo the whole modulus.

On residues 0 and28 mod32, v₂(D_q)=v₂(q)−1 and v₂(q+4)−1, respectively, with the same formulas extending to q=16 and12 mod32 by direct small residues and periodicity. On q=13 and29 mod32 the valuations are v₂(q−13)+1 and v₂(q+3)+1. All other residue valuations are given by the scan, or explicitly 0 at 2,3 mod4; 1 at 1,9 mod16; 2 at 4,8 mod16; 3 at 5 mod16. The upper-density of dyadic rank-one resets is actually an exact periodic density: s=1,2,3,4,5 gives respectively 1/2,3/8,1/4,1/8,3/32; for s≥6 it equals 5/2^s. Proof for s≥6: first two root cylinders give one class each mod2^(s+1); last two give four classes each, total10 out of 2^(s+1). At s≤5 direct substitution yields the displayed values. The least dyadic period is 2^(s+1) (for s≥3, q=0 and q=2^s distinguish half-period, with the small two cases directly checked).

## New 80/2000 finite-rank comparison
The prior full coefficient return period was 992 mod80 and 24800 mod2000. In both cases the mod16 rank-one residues are {0,13,28,29} in period32. Over 5 use the recurrence for D within period31: the zero residues are {0,6,8,13,27,28}. Over 125, use the exact period775 from the previous companion lift; the zero residues are {0,13,90,152,245,254,256,307,400,462,555,617,710,771,772}. These lists are exact complete scans in their respective periods, and CRT permits independent selection because the periods 32 and31 or775 are coprime. Thus
```
mod80:   24/992 = 3/124
mod2000: 60/24800 = 3/1240
```
The actual periodic density of rank-one seam observers is exactly ten times smaller at2000 than at80, despite the full coefficient period being25 times longer. This is a genuinely distinct arithmetic echo; the 2000 progression density transfer for Collatz and Cassidy's proposed epsilon are not values of this seam density. No primality or Collatz outcome follows. The exact scan checks 992 and24800 full recurrence dates independently of CRT, giving counts24 and60.
