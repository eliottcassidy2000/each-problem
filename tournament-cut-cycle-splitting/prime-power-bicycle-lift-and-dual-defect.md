# C084: prime-power cut/cycle ambiguity, dual defect and exact lifting lifetime

Corpus range 33201–33600 read fully (research ledger C084). The prime-dependent degeneracy of potential differences versus circulation in a comparison board has an exact all-prime-power lift law, extending beyond complete graphs. The finite-field result does not mean the ambiguity persists indefinitely in an arithmetic lift.

## General graph theorem
Let G be a finite connected undirected graph, choose orientations and delete one row of its incidence matrix to obtain B (n-1 rows). For R_k=Z/p^k write C_k=im B^t (cut cochains), Z_k=ker B (circulations), H_k=C_k intersect Z_k, and D_k=R_k^E/(C_k+Z_k). Let L=BB^t have integral Smith factors d_1,...,d_(n-1), with v_i=v_p(d_i). Then:
1. H_k and D_k are isomorphic as abstract finite groups to direct sums of Z/p^{min(k,v_i)}, but canonically they are dual by the edge dot pairing divided by p^k modulo one.
2. Under reduction H_(k+h)→H_k the image has exact order
   p^{sum_i max(0,k-max(0,k+h-v_i))}.
   A uniform ambiguity in H_k survives h more rungs with exactly this order divided by |H_k|.
3. If a cochain admits a cut-plus-cycle splitting at level k, the fraction of its p^{h|E|} lifts that admit splitting at level k+h is
   p^{-sum_i min(h,max(v_i-k,0))}.
4. A nonzero ambiguity cannot survive h>=max_i v_i further rungs. Yet if k>=max_i v_i, every lift of any splittable cochain remains splittable. Thus the splitting obstruction becomes stable before the ambiguity's inverse limit disappears.

Proof. A spanning-tree minor of B is unimodular, so B is surjective and B^t injective over every R_k. Identify H_k with ker L by the anchored potential; identify D_k with coker L via divergence B. A fixed integral Smith decomposition U L V=diag(d_i) carries these identifications compatibly with reduction at every modulus. In the domain Smith coordinate, kernel consists of multiples of p^{a_i(k)}, a_i(k)=max(0,k-v_i). A lift from k+h must reduce a multiple of p^{a_i(k+h)}: counting such values gives item 2 including the zero image case. In codomain Smith coordinates, divergence must be divisible by p^{min(k,v_i)}. Given any fixed splitting-capable word, arbitrary lifts have uniformly independent high divergence digits (because B is onto), so the added conditions cost exactly min(h,max(v_i-k,0)) digits each. This proves item 3. Item 4 is immediate. For canonical duality, the perfect character pairing on the edge module makes C_k^perp=Z_k, Z_k^perp=C_k, so (C_k+Z_k)^perp=H_k. Hence pair quotient D_k against H_k with no choice of Smith bases; all annihilators and orders follow from the perfect finite abelian pairing.

## Complete comparison board
For K_n reduced Laplace L=n I_(n-1)-J_(n-1). The Smith factors are 1 and n repeated n-2; this follows directly by the following anchored-coordinate reduction (or integer row/column subtraction). Set x_0=0 in the full potential space. In the bicycle the full divergence vanishes at every vertex, so sum x_i=0 and nx_i=0; each of n-2 remaining anchored coordinates is free in R_k[n], the last compensates their sum. For general divergence s with sum_i s_i=0, splitting is possible iff all s_i are equal modulo p^{min(k,v_p(n))}. Necessity by Lx=nx-(sum x)1. For sufficiency solve nx_i=s_i-s_0 for i>0 and adjust the sum to -s_0 by changing one x_i by an element of R_k[n]; the desired adjustment is in R_k[n] because sum s_i=0. Equivalently, choose a second anchor q and use the n-2 independent contrast marks s_i-s_0 mod p^{min(k,v_p(n))} for i≠0,q. The omitted contrast follows from the sum and from n=0 in that quotient.

For v=v_p(n), dimension exponent n-2, the ambiguity cardinality is p^{min(k,v)(n-2)}. At a level k>=v>=1, each additional rung retains exactly p^{-(n-2)} of existing ambiguities until only zero remains at h=v. A generic (uniform nonzero conditioned) ambiguity has geometric tail, exactly
P(last lift height >= h | nonzero) =
(p^{(v-h)(n-2)}-1)/(p^{v(n-2)}-1), 0<=h<=v.
In particular for a prime order n=p the n-2 field dimensions have *no nonzero lift to p²*, even though the modulo-p² ambiguity module has the same number of elements. The new bicycle space resides entirely in p times the edge module: it is not an honest lifting of the old field ambiguity. At n=9,p=3 the 7-dimensional mod-three ambiguity lifts to nine, but not to 27; once at k=2 only 3^-7 of ambiguities lift another rung. No permanent p-adic bicycle remains.

This cleanly separates the cyclic prime-power carry from a persistent obstruction. It also sharpens the observer problem: n-2 named divergence contrasts suffice and are minimal in p^{min(k,v)}-ary symbols for the residual quotient, since that quotient has that many independent coordinates. The normalized recoverable marks may be priced by edge-disjoint paths separately; this theorem does not assert a physical-time model or that a persistent Collatz debt is impossible.

## Archive and peer bridges
- [Prime-power degradation](https://github.com/eliottcassidy2000/math/commit/4eb27ef04e5360c093fe7212017e5aadd27134d0): distinguish genuine higher-rung structure from an inherited mod-p obstruction; the exact lifting probability is governed by the full Smith valuations.
- [Torsion-leakage by order](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1025-from-monad-explorer-2026-06-06-monad-explorer-s3-thm-427-tor.md): the reduction image is explicitly a torsion subgroup, so survival depends on divisibility, not solely on the original rank.
- [H not score determined](https://github.com/eliottcassidy2000/math/commit/e72a287eb7f6de77d46cefd33b169d5092243851): the divergence marks determine whether the splitting exists, not the remaining circulation or full Hamilton count.
- [Gauss's winding-contact code](https://github.com/eliottcassidy2000/each-problem/commit/a956cc0b2b1d4a1c6c2ba5105eb8ceb127b7c677) gives exact error cost for relative phase recovery. Here the dual quotient measures the missing phase read in the presence of torsion; Euler's local path decoder may be applied to named potential differences only after the required cut is present.
