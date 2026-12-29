# Equal-clock Collatz steering: the sublinear switch compiler at every fixed p≥5

This extends the [linear all-moduli switch bank](https://github.com/eliottcassidy2000/each-problem/commit/9e48eef9d5754e05d9b04b7a6d4f10e5cb296c98), the peer's binary-popcount carry compilation at 5, and [its p-adic height refinement](https://github.com/eliottcassidy2000/each-problem/commit/375bb28bfa4dca5337702aaa0b01548ad9fc6124). The novelty is to handle arbitrary fixed prime p≥5 including anomalous initial lifting depths, without assuming the primitive slope has first valuation one.

Take F=(9h+19)/8, G=(27h+65)/16. FG and GF have common slope S=243/128 and unit difference δ=−9/8 modulo p. Put d=ord_p S and U=S^d, w=v_p(U−1)≥1. A d-slot superblock has slope U; choosing one marked switch changes its intercept by a fixed p-unit, independent of the other superblocks. Also choose fixed F^e blocks with V=(9/8)^e, e=ord_p(9/8), so V≡1 mod p.

## Steering at every precision

For a target p-adic digit r write r=tw+b with 0≤b<w. Let L=p^b+1 and form the polynomial
P_r(X)=(1+X+...+X^(p^b−1)) ∏_(i=0)^(t−1)(1−X^(L·2^i)).
Its coefficients belong to {−1,0,1}, because the signed binary translates of the short interval of length p^b have disjoint supports. Degree < L·2^t. Thus its positive and negative coefficients prescribe two physical switch selections in a chunk of length L·2^t (leave zero slots at their reference choice). Their intercept difference is a p-unit times P_r(U), even after translation of the chunk and passage through all later fixed blocks. Odd-prime lifting gives v_p(Σ_(j=0)^(p^b−1) U^j)=b, and v_p(1−U^(L2^i))=w, because p∤L2^i. Hence the difference has *exactly* valuation r.

Use p−1 disjoint chunks per r=0,...,a−1. Their reduced nonzero increments mod p have all subset sums (each nonempty proper subset grows under a unit translate); choose the current digit greedily, ascending in r so later changes preserve earlier digits. This programs every intercept modulo M=p^a using a common number of U superblocks
N_0≤(p−1)Σ_(r<a)(p^(r mod w)+1)2^floor(r/w)=O_p(2^(a/w)).
This generalizes the Prouhet two-pattern construction to the non-Wieferich and Wieferich-type branches without dropping any digit. Thirty exact replay cases at p=5,7,11,13,17,19,23,29,31,37, r=0,1,2 pass the valuation formula.

## Positive slope-neutral padding

The relation lattice Λ={(x,y)∈Z²:U^x V^y=1 mod M} has index ≤p^(a−1). U,V are multiplicatively independent over Q: S=3^5/2^7 and 9/8=3²/2³ have exponent determinant −1 (up to orientation), and positive powers preserve independence. For any nonzero lattice vector, clearing integer denominators in U^x V^y−1 gives a nonzero multiple of M of size at most exp(C_p(|x|+|y|)), so the shortest vector is Ω_p(log M). The shortest primitive lattice vector extends to a basis; reducing the projection of the second onto it to half its length bounds the covering radius by O(length+det/length). Elementary 2D pigeonhole gives length=O(√M). Hence covering radius O_p(M/log M). Choose a lattice point near (N_0+R,R) with R larger than that radius; it has x≥N_0,y≥0 and both O_p(M/log M+2^(a/w)). Use x U-superblocks, then y fixed V-blocks. All choice words have exactly the same positive duration, odd-step count and exponent sum; their mod-M affine multiplier is 1 and every intercept is possible. Since p≥5, 2^(a/w)=o(M/log M). All words use O_p(p^a/a) original F,G calls, rather than O(p^a). No claim of uniform constants in p is made.

As in the peer's Yu refinement at p5, an applicable fixed-p quantitative p-adic logarithm bound would improve padding to a power saving; the elementary proof above does not require such a theorem. Each word defines a physical dyadic cylinder, freely ranging mod M by CRT, but different words can still have different cylinders. No physical prescribed-seed height bound or descent claim follows.

Three archive lenses: [binary boundary carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/power_windows/PROOF.md), [finite-place linkage](https://github.com/eliottcassidy2000/math/commit/ef1273692569589709360016eaa399de71634447), [named doubling pairs](https://github.com/eliottcassidy2000/math/commit/2914e7115b3bb834cea938cf4c082999d2dc2d61). The peer [split-prime clock](https://github.com/eliottcassidy2000/each-problem/commit/b786ad91105eacdbf902e55f01fc85d3a1bca337) similarly reads the full lifting depth rather than assuming a primitive base step.
