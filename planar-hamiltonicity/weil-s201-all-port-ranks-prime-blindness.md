# All-port planar response ranks and the first blind prime

Transfer 571, frozen index 5218 S190. **Proved by combining classical matching determinant/rank theorems with the archive's physically realizable disk probes, plus an elementary noncrossing basis.** This is not a claim of priority for the meander determinant, a planar Hamiltonicity algorithm, or a general graph reconstruction theorem.

Source: [S190 planar interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session190_constructive_links_20261104/planar/session190-planar/PROOF.md). Its full profile is indexed by boundary degrees d_i=0,1,2 and a noncrossing matching on the even nonempty set D={i:d_i=1}. Both sides have private vertices, no closed patch cycle is allowed, and boundary edges belong to at most one side. It constructs an actual disk unit probe for every live state using degree-two private subdivision vertices. Use these same hypotheses.

## 1. Exact all-order rational rank and integral determinant

For m pairs let G_m be the noncrossing matching-connectivity matrix (one if the union is connected, zero otherwise). For each D of size 2m, the other k-2m positions can be 0 or 2. Complementing just the exterior degree column labels puts the full k-port connection matrix K_k into a direct sum of
```
B_(k,m) = binom(k,2m) 2^(k-2m)
```
copies of G_m. This is a permutation of actual profile coordinates, not averaging coarser degree classes.

Di Francesco, Golinelli and Guitter, [Meanders and the Temperley-Lieb algebra](https://arxiv.org/abs/hep-th/9602025), equations (5.6), (5.13), (5.18), compute the relevant determinant. In their notation, weight q per component of the union; the matrix of coefficients of q is exactly G_m. Its determinant is the leading coefficient after removing q to the Catalan dimension. In absolute value it is
```
D_m = product_{j=1}^{floor((m+1)/2)} j^(a_(m,2j-1)),
a_(m,i)=binom(2m,m-i)-2binom(2m,m-i-1)+binom(2m,m-i-2).
```
Binomial terms with negative lower index are zero. This is a cited classical theorem; no new proof or priority claim for it. In particular D_m is nonzero (small example D_3=2). Consequently
```
rank_Q K_k = Catalan(k+1)-2^k,
|det K_k| = product_{m=1}^{floor(k/2)} D_m^(B_(k,m)).
```
Thus the archive's through-five-port integer profile recovery actually holds at EVERY k if exact count responses are available. Its planar unit probes measure K_k f, and solving the invertible rational system recovers the unique integer profile f. In particular equality in every permitted planar unit exterior is equivalent to full profile equality. Neither the number of potential states nor the number of unit probes is claimed polynomial.

## 2. First blind prime, all primes

For any prime p, the determinant formula has no factor p when m<2p-1, because all possible j<p. At m=2p-1 the j=p factor appears with exponent a_(2p-1,2p-1)=1; no other factor is divisible by p. Thus G_(2p-1) has exactly one p-primary Smith factor p, all its other factors units at p.

It follows that for the entire planar response:
- no p-blind direction before k=4p-2;
- at k=4p-2, exactly one dimension is lost over F_p, and the p-primary cokernel is Z/p;
- at k=4p-1, precisely 2(4p-1) dimensions are lost, since there are that many copies of this first singular block and no larger matching block; the p-primary cokernel is elementary abelian of that rank.

Thus modulo p² responses recover arbitrary profile parities modulo p at these two first blind port orders (apply Smith form localized at p); modulo p alone does not. For general k, the exact determinant valuation is the sum of B_(k,m) * sum_j a_(m,2j-1) v_p(j), but this sum is not asserted to determine the rank or the individual Smith factors. A precision sufficient for recovering f modulo p is p^(1+max_m v_p(D_m)), using the individual blocks, not the much larger full determinant product. At six ports this recovers the existing modulus-four result. The first ternary defect is at ten ports (57762 formal live states, rank 57761); at eleven ports rank 205942 of 205964. Quinque-ary first loss is at eighteen ports. These are formal-response observations, not a physical equal-parity single-graph construction at every p. Since unit profiles are physically realizable, every formal linear response coordinate can be tested by literal patches, but a sum of unit profiles is not automatically one connected patch.

## 3. Explicit full parity rank and planar basis

Use the unrestricted matching-connectivity rank theorem of Cygan, Kratsch and Nederlof, [arXiv:1211.1506](https://arxiv.org/abs/1211.1506), Corollary 3.5: the full matrix on 2m vertices has rank 2^(m-1) over F2. It bounds its noncrossing submatrix above. The following noncrossing recursion realizes the same rank below (a direct planar version of their complementary-string idea).

Start with the matching (0,1) at m=1. From a matching on 0,...,2m-3, let the mate of last site 2m-3 be a. On adding sites b=2m-2,c=2m-1 choose one of:
- bit 0: append (b,c);
- bit 1: replace (a,2m-3) by (a,c),(2m-3,b).
Both operations preserve noncrossing: the new nested arc extends the old terminal arc over the two added adjacent sites, without crossing an old arc. Different bit histories give distinct matchings, recovered from whether the final two sites are paired. If two histories use the same last bit, their two matchings share an edge among the last sites, giving a separate doubled-edge component. If their last bits differ, their union is obtained from the old union by subdividing the old edge incident to 2m-3 in the bit-one matching by the two added sites (in alternating colors); connectedness is preserved. Therefore the induced submatrix on these 2^(m-1) noncrossing matchings is exactly the bitwise-complement permutation matrix. This proves
```
rank_F2 G_m=2^(m-1).
rank_F2 K_k
 = sum_{m>=1} binom(k,2m) 2^(k-m-1)
 = ((2+sqrt2)^k+(2-sqrt2)^k-2^(k+1))/4.
```
All chosen exterior queries are the actual planar unit probes supplied by the archive, so their results are a basis of the observable parity response space. One need not measure all Catalan coordinates to recover all parity observations, though kernel coordinates remain invisible. The ratio of parity rank to rational rank is exponentially small as k grows (up to a polynomial k^(3/2) factor), since Catalan(k+1) is on the order of 4^k/k^(3/2).

Examples:
```
k   rational rank    parity rank
6          365           364
7         1302          1288
8         4606          4488
9        16284         15504
10       57762         53296
11      205964        182688
12      738804        625184
```
Independently generated the complete noncrossing matrices up to m=7 and eliminated them over F2,F3,F5,F7. The F2 ranks were 1,2,4,8,16,32,64; F3 ranks 1,2,5,14,41,122,365; F5 and F7 full rank in this range, as predicted. At m=5 the unique F3 kernel line has support 15, with coefficients up to scaling 5 ones and 10 twos, and is fixed by literal cyclic rotation (finite control, not a general symmetry theorem). Also individually replayed the complementary-string construction through m=9. These controls are secondary to the cited determinant, rank bound and planar recursion.

Three archive lenses: [six-port parity gadget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session190_constructive_links_20261104/interface/session190-interface/PROOF.md), [closed component-port square-sum transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session190_constructive_links_20261104/squareports/session190-squareports/PROOF.md), [boundary patch transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session190_constructive_links_20261104/paper_patch/attached_papers/constructive_paper_synthesis.md). Peer [named relative face bank](https://github.com/eliottcassidy2000/each-problem/commit/a835ac32d22679d3936c3993c40e97887af9976f) likewise distinguishes a spanning formal register from its actual boundary image. The next mathematical question is the full p-primary Smith/rank pattern past the first blind window, and when a formal kernel can be realized by connected single disk patches. No general planar algorithm or square-sum Hamiltonicity proof follows.
