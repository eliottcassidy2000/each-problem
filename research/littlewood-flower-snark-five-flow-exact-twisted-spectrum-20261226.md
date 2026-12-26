# Exact five-flow counts on every flower ring: a quadratic eigenvalue register

Archive pass 748/5413; index 484/raw 485, [Kind-Pasteur S116n21](https://github.com/eliottcassidy2000/math/commit/70ef3bc2c3c1bc50b2b690f30941c1ed15d59b99). The reflection confuses perfect matchings with 2-edge-colorings (a cubic vertex itself needs three distinct edge colors), and nowhere-zero 3-flows with Tait coloring. On a cubic graph a nowhere-zero Z/3 flow has each vertex as source or sink after orienting each nonzero edge with flow 1, hence exists precisely in the bipartite case. Tait coloring instead equals a nowhere-zero F₂² flow, a group of order four. The general five-flow and Fulkerson problems remain separate; the source's arithmetic trichotomy does not prove them.

Here we calculate the **whole sequence of modulo-5 flow counts** on the standard twisted claw ring J_k from the earlier flower transfer, not just a finite 5-flow existence test. This extends the actual 27-word proper coloring transfer to a different 64-word flow palette.

## Exact transfer and count formula

Orient the three strands consistently toward the next claw; orient every spoke toward its center. At a leaf, if the entering strand register is x_i and exiting register y_i, the spoke must carry x_i−y_i in F5. Flow conservation at the center is Σx_i=Σy_i. Every edge must be nonzero, so the local transfer on triples x,y∈{1,2,3,4}³ is
```
A[x,y]=1 iff x_i≠y_i for each i, and sum x=sum y mod5;
A[x,y]=0 otherwise.
```
Every compatible local boundary pair determines all spoke flows uniquely. A flower ring of k modules closes by exchanging the last two strands (matrix R), giving exact count tr(R A^k). This is a count of group-valued flow assignments for fixed edge orientations; no quotient by global multiplication and no equality with the count of integer representatives is implied.

Let L_k=(2+√10)^k+(2−√10)^k, so L_0=2,L_1=4,L_(k+2)=4L_(k+1)+6L_k. For every k≥3 (odd k≥5 is the usual snark family) the exact modulo-5 count is
```
F5(J_k) = 5^k + 6(−3)^k + 5 − 4·2^k + 4 L_k.
```
In particular the counts at odd k=3,5,7,9 are 480, 16200, 455280, 12247320. The dominant exponential base is 2+√10≈5.1623, and F5(J_k)~4(2+√10)^k. The family has nowhere-zero integer 5-flows for every k≥3: already the zero-charge sector gives 5^k+2(−3)^k+1>0. A standard local criterion explains why this is not a general snark theorem: it relies on the three-lane cyclic architecture.

## Proof by four small characteristic polynomials

The sum charge s of the strand word is conserved. There are 12 words at s=0 and 13 at each s≠0. Multiplying every register by a chosen field unit identifies the four nonzero charge blocks. The coordinate swap R commutes with A. Work over Q for counting eigenvalues, separating the R-even and R-odd subspaces. For orbit {x,Rx}, a basis vector is e_x+e_Rx or e_x−e_Rx, with singleton orbits only in the even space. In the corresponding row-value basis, the reduced matrix at representative x and orbit {y,Ry} has entry A[x,y]+ε A[x,Ry] for a two-element orbit and A[x,y] for a singleton. This is an integral matrix. The exact characteristic factors (λ variable) are:
```
s=0, R+ (dim8): λ²(λ−5)(λ−1)(λ+3)²(λ−2)(λ+2)
s=0, R− (dim4): λ²(λ−2)(λ+2)
s=1, R+ (dim8): λ(λ+3)(λ+2)²(λ−1)(λ−2)(λ²−4λ−6)
s=1, R− (dim5): λ(λ−2)²(λ+2)²
```
These are small exact transfer certificates. Taking trace of A^k in the plus space minus trace in the minus space (k≥1 eliminates zero eigenvalues) gives:
```
charge 0:      5^k + 2(−3)^k + 1
each nonzero: L_k + (−3)^k + 1 − 2^k.
```
Sum the first and four times the second to obtain the stated formula. Every root of the quadratic is strictly smaller in modulus than 2+√10 except its larger real root, and 5<2+√10, proving the asymptotic.

To explicitly justify passing from group flow to bounded integer flow, take representatives f_e∈{1,2,3,4} along the fixed orientation, so the integral divergence at each vertex is a multiple of five. The fractional vector f/5 is a feasible solution of the network's incidence constraints with integer divergence and capacities [0,1]. The incidence matrix is totally unimodular (integral flow feasibility), so there is a zero-one solution h with the same divergence. Then f−5h is an integer conserved flow taking only ±1,±2,±3,±4. This establishes existence of an integer nowhere-zero 5-flow, not equality of its counting measure with the modulo-5 count.

## Reproducible certificates

Generate x words in lex order and keep the first word of each R-orbit as representative. Here are the four ordinary characteristic coefficient vectors from highest degree to constant; they can be checked by the integer Newton recurrence c_j=−(Σ_(i=1)^j c_(j−i) tr(M^i))/j, c_0=1:
```
0,+: [1,0,-26,-24,133,96,-180,0,0]
0,-: [1,0,-4,0,0]
1,+: [1,0,-25,-34,102,172,-72,-144,0]
1,-: [1,0,-8,0,16,0]
```
The reduced matrices arise without any spectral numerical fitting. Independently form the full 64×64 integer matrix A, compute its powers directly, and compare Σ_x (A^k)[x,Rx] to the formula for every k=1..25. All 25 agree (k=1,2 are harmless degenerate rings in the transfer model, not claimed simple flower snarks). First nine exact values: 0,180,480,3900,16200,95460,455280,2446380,12247320.

Three archived lenses:
* [Flower strip proper-color boundary transfer](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/05-knowledge/results/boundary_support_20261020_snarks.md): the twisted boundary must remain named. Its 27-state Tait-color register has zero odd count; F5 is genuinely different.
* [Tait/Fano flow counts](https://github.com/eliottcassidy2000/math/blob/ae4f07a1edeffd695099a6b37b7ce1ab37228009/05-knowledge/results/collatz_label_map_paley_snarks_20261001.md): larger group palettes can resolve a color obstruction; here the 5-element group has its own conservation blocks and exact count.
* [Graph audit of flower maximum cuts](https://github.com/eliottcassidy2000/math/blob/ae4f07a1edeffd695099a6b37b7ce1ab37228009/05-knowledge/results/graph_pythagorean_20261018_graph_audit.md): fixed obstruction and scaling density differ. The modulo-5 counts grow exponentially despite the exact zero 4-flow count on all odd rungs.

The [preceding two-center defect theorem](https://github.com/eliottcassidy2000/each-problem/commit/f9b42d6b579420561f8e1adb02d5d05675815d50) concerns near-Tait edge colorings, not F5 flows; the formulas are not interchangeable. Peer comparison: [signed score orbit modes](https://github.com/eliottcassidy2000/each-problem/commit/262e7d8b7e9b13b8a226ac7818958e1ad0cdfde9) separate even and odd spectral sectors before taking a quotient, just as the strand twist subtracts R-odd traces here. Next: can a uniformly sized block decomposition handle **all** q and a full three-strand permutation rather than the one twist? No unrestricted Tutte five-flow conjecture proof.
