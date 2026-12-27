# Exact two-boundary compatibility for the modular single-apex bank

Take the strong single-apex transitive chain with source mask S on positions 0,...,K−1. Require 0 in S and K−1 not in S. Its two literal boundary words are
```
A=sum_(i in S) 2^i,      B=sum_(i in S) 2^(K−1−i).
```
Write c=(H−1)/2. For any modulus Q≥2 and every sufficiently large fixed chain length K (threshold depending only on Q), the simultaneously attainable triples (A,B,c) mod Q are **exactly** the following:
- If Q is even, A is odd and B is even.
- If 3 divides Q, B≡(−1)^(K−1) A mod 3.
- There is no other condition, and c is arbitrary.

This addresses the two boundary registers of the [compressed single-apex bank](https://github.com/eliottcassidy2000/each-problem/commit/22ceb65dab16ba91c488b5fdbb832d0df9974972). It is congruence compatibility, not equality of integer boundary words: either full word already fixes S and hence c.

## Prescribe the boundary pair

Write Q=2^s M with M odd. Fix the first and last s bits to set A and B mod 2^s; they are disjoint at large length and the two parity conditions are exactly the endpoint conditions. If s=0 still fix a source at 0 and a sink at K−1. Allocate a bounded marker prefix in the middle, well away from either set of boundary bits. If M>1, let p=ord_M(2). Use M−1 optional sites of phase 0 and M−1 optional sites of phase 1 modulo p. For the normalized reverse register R=2^(−(K−1))B mod M, the two phase columns for (A,R) are (1,1) and (2,1/2). Their determinant is −3/2, so the attainable correction pairs are precisely those whose difference lies in 3(Z/M). Indeed solve (3/2)v=deltaA−deltaR, then u=deltaA−2v, and choose u,v optional sites in their respective phase classes, reducing each to [0,M−1]. All previously fixed sites already satisfy the mod-three relation when applicable, so subtracting them does not change compatibility. When M=1 no markers are needed.

## Set the count independently

Between the markers and ending bits place Q−1 blocks. Use two possible pairs at local positions {0,1} and {0,1+D}, with D≥s+1 a positive multiple of p (take p=1 for M=1), common length J=D+s+3. Leave at least s+2 separating zero sites between the entire block bank and all other source sites, and put every varied site outside the first and last s positions. The block choices do not disturb A or R modulo M because their moving source has unchanged phase. They do not disturb A or B modulo 2^s because their varying sites are interior.

For the count use c=sum_(i in S)2^(K−i−2)−sum_(i<j in S)w(j−i), with w(1)=1, w(d)=2^(d−2) for d≥2. Cross-block terms and interactions with the outer markers are constant modulo M, since nonadjacent weights depend only on the signed phase differences. They vanish modulo 2^s by the spacing. The moving linear terms are also invariant modulo M and vanish modulo 2^s. Thus one changed block contributes a fixed unit delta≡1 mod 2^s and delta≡1/2 mod M. Among Q−1 blocks one can choose any change count from zero to Q−1, realizing every c class without changing either boundary register. Slack in K goes into an extra zero guard. The two stated necessary conditions follow immediately from the fixed endpoint bits and 2≡2^−1 mod 3.

This theorem keeps real physical registers attached to a strong carrier; neither their modular values nor the count residue yields exact integer universality.
