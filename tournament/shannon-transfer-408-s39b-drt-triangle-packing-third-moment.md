# S39b: every doubly regular tournament has the same disjoint triple count of directed triangles

Transfer 408. [Archive S39b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67653-L67677) computed triangle pair and trace registers, correcting its invalid order-11 DRT mask. We give a universal formula for the *three-disjoint-triangle* term of the odd-cycle packing polynomial, not for the total three-cycle pack count or H.

Let a DRT have order n, pair triangle multiplicity lambda=(n+1)/4, vertex triangle incidence r=lambda(n−1)/2, pair count P=binom(n,2), and directed triangle count b=P lambda/3. For a specified arc i->j the number of choices j->k->i is lambda, by regularity and the DRT common out-neighbor condition.

Let M be the b by n triangle-vertex incidence and N the b by P triangle-pair incidence, set X=MM^T, Y=NN^T. The reflexive intersection matrix of triangles is O=X−Y+I. Its constant row sum is z=3r−3lambda+1. The complementary adjacency J−O counts disjoint triangle pairs. Hence the number of unordered disjoint triple packs consisting of triangles is
```
D3=(b^3−3b²z+3bz²−tr(O³))/6.
```
The following expressions determine tr(O³) from n alone:
```
tr X²=(3r)²+(n−1)(r−lambda)²
tr X³=(3r)³+(n−1)(r−lambda)³
tr Y²=3b(lambda+2)
tr Y³=27b lambda+6P binom(lambda,3)
tr XY=2P lambda²+3b
tr X²Y=(r−lambda)tr XY+9P lambda³
tr XY²=b(12lambda²+15lambda)
tr O³=tr X³−3tr X²Y+3tr XY²−tr Y³
       +3(tr X²−2tr XY+tr Y²)+b.
```
All are **exact** for every DRT. Thus the third triangle-only packing coefficient cannot distinguish nonisomorphic DRTs of the same order, even though general circulants with identical pair histograms can separate that coefficient.

## Proof
M^TM=(r−lambda)I+lambda J. Its eigenvalues are 3r and r−lambda, yielding X²,X³. Put D=Y−3I, the adjacency of distinct triangles sharing an edge. Its degree is 3(lambda−1). A clique of three distinct such triangles must have a common edge, or consist of three triangles on four vertices. A tournament on four vertices has at most two directed triangles (from the sum of binomial outdegrees), so only the common-edge case occurs. Thus tr D³=6P binom(lambda,3), and expanding Y³ gives the stated formula.

For M^TN the entry at vertex v, pair p is lambda when v belongs to p, otherwise exactly the indicator that their three vertices form a directed triangle. The squared Frobenius norm yields tr XY, and multiplying by M^TM gives tr X²Y since every column of M^TN has sum 3lambda.

For tr XY², compute ||M^TN N^T||_F². Fix a cyclic triple T, whose three column pairs are summed. A vertex inside T contributes 2lambda+1. A vertex outside T contributes 0 if it has uniform contacts, and 1 if it has mixed contacts: around a directed triangle, a nontrivial two-color split has exactly one forward arc of the needed orientation. The sum of all outside contributions is 3(lambda−1), by the pair multiplicity. Squaring therefore gives 3(2lambda+1)²+3(lambda−1)=12lambda²+15lambda per T. Finally expand tr(X−Y+I)³ using cyclic trace, tr X=tr Y=3b. Expanding tr(J−O)³ gives the disjoint triple count, since O has constant row sum z and no disjoint self-pair.

## Exact checks and scope
Literal Paley directed-triangle and three-disjoint-triangle enumeration at orders 3,7,11,19,23 gives respectively D3=0,0,550,650180,5302880; all agree. At n=11 this recovers the 550 triangle-only packing contribution without enumerating Hamilton paths. Mixed triangle/pentagon/etc packs and four-triangle packs may still distinguish DRTs. The archived claim that spectral flatness characterizes the H-maximizer is NOT a consequence.

Three archive lenses: [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355) retains the signed support, [physical disjoint pair onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) separates disjoint triangles from arbitrary overlap, and [difference-set versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) separates uniform incidence from a full invariant. The peer's [marked conflict tariff](https://github.com/eliottcassidy2000/each-problem/commit/cb8ca21e790409ff28149ab1630008d67c762216) and [Petersen strength layer](https://github.com/eliottcassidy2000/each-problem/commit/63c97dd7fb9882d351674a9f847d65e7fb855c77) likewise require actual sites rather than an unmarked abstract overlap graph. DRT third-order rigidity is not unrestricted Chan-Pak.

## Independent side audit: the physical Bott return frame
Read [peer affine stabilizer proof](https://github.com/eliottcassidy2000/each-problem/commit/acd0420bea69e1df0bca88e3f8fb652d43ec989f). The upper-bound character argument passes independently. In the signed Clifford monomial group, (e_0 alpha)^r=e_0e_1...e_(r−1) with no reorder because each alpha power advances the named generator. Conjugation by alpha negates the volume at even r, and e_0 negates it again, so h preserves it. The even-index product has mask in C (L/2 even); alpha shifts it to the odd-index product without wrap, and e_0 commutes with the latter even-length product. Their multiplied sign is (-1)^(L(L−1)/2)=positive since L is divisible by 4. Thus an invariant character sends Omega to +1, as required for extension with chi(h)=1.

There is also an exact count on that character choice: C has dimension L−1, and the elementary abelian signed preimage has dimension L. The fixed subspace under h has dimension exactly 2: its mask must be 0 or the full mask, and both lifts are fixed (as just shown). Hence rank(h−1)=L−2, and the invariant-character space is two-dimensional. The central sign is not in the image; exactly TWO invariant characters have chi(−1)=−1, both kill Omega. Each extends with either sign on h, giving four signed induced character choices before equivalence/gauge identifications. The affine free-cycle proof also checks: f^L(u)−u=N^L u+N^(L−1) cannot vanish modulo N^(L+1), so every orbit has size 2L. This independently audits the upper-bound construction; the prior one-copy lower bound was not rederived in this side audit. No prime-exclusion conclusion.
