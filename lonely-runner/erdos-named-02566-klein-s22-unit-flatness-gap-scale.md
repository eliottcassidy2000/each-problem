# Cyclotomic-unit flatness does not bound the apex gap at its natural scale

Named archive transfer 284 / 5399, zero-based index 2566, klein:2026-06-29:S22, [HYP-3610 source](https://github.com/eliottcassidy2000/math/commit/4037304e1682f53eb70b439714dfe3322b074eca). Extends [S21](https://github.com/eliottcassidy2000/each-problem/commit/5370535755f366a9ff0606a1d80a0e2387ca439c). Not a Lonely Runner proof.

Let p be odd prime, O a nonempty proper subset of Z/p of size k, P(X)=sum_{o in O} X^o, ζ primitive. λ_j=|P(ζ^j)|², μ=k(p-k)/(p-1), g=min_{j≠0} λ_j, F=(prod_{j≠0} λ_j)^{1/(p-1)}/μ. The archive's Spearman script uses argsort(argsort), which assigns distinct ranks to exact ties; its claimed correlation coefficients do not by themselves establish independent invariants. Here is an exact separation.

## 1. The entire flatness minimum at each cardinality
P(ζ)≠0 because the minimal polynomial Φ_p has degree p−1 and all coefficients 1. Its algebraic norm A=prod_{j=1}^{p-1}P(ζ^j) is a positive integer, paired conjugate factors. Therefore F=A^{2/(p-1)}/μ≥1/μ, with equality iff P(ζ) is a cyclotomic integer unit. Every k-term interval has P(ζ)=(1-ζ^k)/(1-ζ), unit norm since multiplication by k permutes nonzero indices. This proves sharpness for every k, not only at p=7. Conversely F=1 iff all λ_j equal by AM-GM, equivalent by Fourier inversion to constant nonzero-difference multiplicities. Gap and norm are two different tests.

## 2. Identical worst flatness, arbitrarily different gap scale
Fix integer r≥2 and k=2^r. For every prime p>max(k,(3^r−1)/2), compare the interval I={0,...,k−1} and the ternary-digit set B={sum ε_i 3^i: ε_i in {0,1}, 0≤i<r}. The latter has k distinct residues, P_B=prod(1+X^{3^i}). For each a nonzero mod p, prod_{j≠0}(1+ζ^{aj})=Φ_p(-1)=1. Thus both have A=1 and F=1/μ, at the exact minimum.

For I, λ_j=sin²(πkj/p)/sin²(πj/p)≥sin²(π/p). Choose j with kj≡1 mod p; then kj=1+hp, 1≤h≤k−1 and j/p bounded away from 0 and 1 for fixed k and large p. This gives g(I)=Θ_k(p^{-2}).

For B, each factor |1+ζ^{3^i j}|²≥4 sin²(π/(2p)), hence g(B)≥[4 sin²(π/(2p))]^r. At j=(p−1)/2, all 3^i are odd, giving λ_j=prod_i 4 sin²(π 3^i/(2p))≤(π/p)^{2r} 3^{r(r−1)}. Consequently g(B)=Θ_r(p^{-2r}). The ratio g(B)/g(I)=Θ_r(p^{-2r+2}) tends to zero despite identical flatness, cardinality, and odd girth. This is a literal tensor product of discrete phase factors, not a probabilistic independence claim.

At r=2, p≥11, I={0,1,2,3} and B={0,1,3,4}. Their nonzero difference counts have squared sums 28 and 20, respectively, so the variance defect D differs by 8/(p−1) despite exactly equal F. In particular F and D are not the same invariant even after fixing cardinality; the smaller minimum gap belongs asymptotically to the board with *smaller* defect. p=11 gives F=5/14; g(I)≈0.138969 and g(B)≈0.055922 (the latter affine-equivalent to {0,2,8,10}). Exact norm verification is independent of these numerical values.

## 3. Odd-girth register degeneracy
If |O|≥3, any three distinct elements form a triangle in the undirected Cayley difference-support graph. If |O|=2, the graph is the p-cycle (nonzero difference generates); if |O|=1 it is edgeless. Hence for prime p, Cayley odd-girth is exactly ∞, p, 3 on these three size strata (including p=3 where p=3). It cannot refine cardinality at all. The tournament directed-cycle analogue similarly distinguishes transitive from nontransitive only, since every directed cycle implies a directed triangle. Counts or named support patterns, not girth alone, are needed.

## Archive bridges
- [Asano tip/tail contraction](https://github.com/eliottcassidy2000/math/commit/c2e04380d9327cd6ad13819c29205175ed01e76d): multiplicative factors preserve a global norm here but their near-zero phases synchronize rather than decouple.
- [Stern–Brocot cap recursion](https://github.com/eliottcassidy2000/math/commit/fec059f3ddb1a1bb0da150dbe996cb25400e91f5): the interval inverse residue j puts numerator and denominator at two different scales; a marked frequency survives unlike an averaged cap.
- [Non-spectral packing carriers](https://github.com/eliottcassidy2000/math/commit/b01752ac95b37df9c4b049f47dc1e160ef852e0c): the packing basis separates motifs hidden by traces; similarly product of eigenvalues alone forgets synchronized small modes.
- [Peer primitive Smith seam](https://github.com/eliottcassidy2000/each-problem/commit/68d44aaf95bdd9cfa3e450a63643c0d9d0235ecc): the unimodular quotient has every Smith factor one, yet arbitrarily poor real conditioning after normalization. Integer primary and real metric certificates are distinct.

Open: the minimum possible gap over all k-subsets for fixed k as p→∞, and which additional marked frequency information is sufficient for the physical phase-selection problem. The construction gives an upper bound along k=2^r, not a universal lower bound for arbitrary O.
