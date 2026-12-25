# Transfer 571 — crossing binary Möbius coefficients and the four-site gradient

Historical source: [Opus S71n](https://github.com/eliottcassidy2000/math/commit/52de3481853823abd0c4da011319d4e7244d4679), HYP-1450–1461. The Segre coordinate change is invertible, but a Boolean product is not one Walsh character: for x_e=(1−w_e)/2, product x_e=2^{−|S|} sum_{R⊆S}(−1)^{|R|} product_{e∈R}w_e. The archived HYP-1450 formula fails already for two coordinates. Here we correct the all-powers-of-two extrapolation (HYP-1453) and close HYP-1456 algebraically.

## Crossing formula

Start with the transitive tournament 0<...<n−1 (forward arcs increasing), and flip e=(a,c), f=(b,d), where a<b<c<d. Write A=b−a−1, B=c−b−1, C=d−c−1. The mixed Boolean coefficient of H at the transitive base is

    c_{ef} = H({e,f})−H({e})−H({f})+1
           = 2^{A+C+1} 3^B − 1_{A=0} 2^C − 1_{C=0} 2^A.

The strip before a or after d does not enter.

Proof. Use the known Rédei–Berge odd-cycle collection evaluation H=sum_D 2^{|D|}, where D is a vertex-disjoint collection of simple directed odd cycles of length at least three. The identity and its weighted vacancy specialization are in [this archive proof](https://github.com/eliottcassidy2000/math/commit/3d68b788071edd21bc461bdbad21e7cb36fb627d).

Every nontrivial directed cycle must use a reversed edge. A cycle using only e stays in [a,c], so never uses the old forward f (d lies outside); likewise for f. Thus these single-edge cycles cancel exactly in the mixed difference. The remaining collections are either two odd cycles each using one of the returns, or one odd cycle using both.

For separate cycles, each of A left interior sites is absent or assigned to e; each of C right sites is absent or assigned to f; each of B shared interior sites is absent, assigned to e, or assigned to f. Endpoints of both returns are reserved. Within each cycle the increasing run is uniquely determined. Both assigned cardinalities must be odd. Their generating function is P(x,y)=(1+x)^A(1+x+y)^B(1+y)^C. Therefore four times the number is P(1,1)−P(−1,1)−P(1,−1)+P(−1,−1).

For a single cycle using both returns, the unique cyclic order is c→a→(increasing run)→d→b→(increasing run)→c. The left and right sites can go only in the first run; a shared interior site may go in either run or be absent. The total number of optional sites used must be odd since the endpoints contribute four. Its polynomial is P(z,z), and twice the number is P(1,1)−P(−1,−1). Sum the two weighted counts. P(1,1)=2^{A+C}3^B, P(−1,1)=1_{A=0}2^C and P(1,−1)=1_{C=0}2^A. This establishes the formula.

In particular on six sites take (a,b,c,d)=(0,1,3,5). The four H reads are (1,5,9,23), giving c_{ef}=10, odd part 5. Two choices A,C>0 give c_{ef}=2^{A+C+1}3^B, so the odd part is unbounded with overlap B. The first failure of the universal binary-coefficient claim is n=6: exhaustive exact Boolean Möbius transforms of all 33,864 tournaments on sizes 3–6 give no nonzero non-power-of-two coefficient at sizes 3–5, and at size 6 give two quadratic and 24 cubic non-power-of-two coefficients. For example the cubic coefficient of flip set {(0,2),(0,5),(1,4)} is −6. This is about Boolean coefficients at the transitive vertex, not Walsh coefficients.

## Four-site gradient

Let S be skew adjacency with S_ij=1 when i beats j, and s=S1. For a flip ij, the change in t3 is S_ij(s_i−s_j−2S_ij)/2: the other vertices with distinct edge orientations toward i,j are exactly those for which cyclic status can change, and the signed difference telescopes. Consequently the squared flip differences of Q=1+2t3 sum to

    sum_{i<j} (s_i−s_j−2S_ij)^2
    = (n−4)||s||²+4 binom(n,2),

using sum s_i=0 and sum_{i<j} S_ij(s_i−s_j)=||s||². At n=4 H=Q exactly since no longer odd cycles or two disjoint odd cycles can exist. The gradient energy is identically 24. For larger n the formula is the gradient of Q, not of H.

## Archive connections and peer

- [S28 disjoint tile coefficient analysis](https://github.com/eliottcassidy2000/math/commit/bbbe62c225c246b29020058eddc58e4b226facf2) explicitly leaves overlapping ranges dependent on position; the three interval lengths are the exact crossing chart.
- [Signed inverse ternary legality allocation](https://github.com/eliottcassidy2000/math/commit/fee96c8ee2bcc60a7ff1f2dddc350a8216b085e2) counts three residual choices per unassigned ternary digit; here ternary choices are actual allocation to two returns or neither, and Walsh parity projection removes the forbidden even cycles. No Collatz equivalence is implied.
- [Vacancy powers via odd cycle collections](https://github.com/eliottcassidy2000/math/commit/3d68b788071edd21bc461bdbad21e7cb36fb627d) distinguishes a single five-cycle from two triangles sharing a power; the crossing formula keeps both populations until their parity cancellation.
- [Gauss's named Rédei–Berge observer](https://github.com/eliottcassidy2000/each-problem/commit/55931b60a034bc32495f65dc676be091baaa07d6) says named induced Hamilton counts retain exactly the cyclic triples. The gradient identity is consistent with that observer, but the Boolean mixed coefficient requires the *four counterfactual* triangle decks, not merely the observed scalar H.

Replay: use subset/endpoint DP D[{v},v]=1, D[S∪{w},w]+=D[S,v] whenever v→w. Evaluate H=sum_v D[V,v]. Enumerate all a<b<c<d for n=4,...,10 (462 checks). Compare to the closed formula. For n=3,...,6 enumerate every edge mask, subtract the value at mask with e removed for each e in succession (Boolean Möbius transform); test each nonzero integer for power-of-two magnitude. For all 64 n=4 masks compute each of six flip differences and compare squares to (s_i−s_j−2S_ij)^2, total 24. All checks pass. Scope: crossing disjoint marked edges and four-site energy; no general classification of higher Boolean coefficients or Hamilton-extremality claim.
