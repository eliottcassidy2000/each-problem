# Random Steiner orientations: the arc histogram reads the full cycle graph

Transfer 823/5413, index 559, [Opus March 16 S90ck](https://github.com/eliottcassidy2000/math/commit/14af22863de1bee480bf36dc011b1c5238adae25). Exact theorem and finite replay. The old 7,21,42,70 counts are correct as counts of vertices, edges, possible oriented arcs, and their sum; a tournament selects 21 arcs. Four-subset complement pairs number 35, not 70 self-fixed choices. The archived script stops at an unescaped f-string. No inference about Hamilton holes, Bott periodicity, or Klein-quartic embedding follows from these numerical identities.

## One named arc, all Steiner triple systems

Let S be an STS(v). Independently choose either cyclic orientation on each block, with equal probability. This makes a regular tournament, since each point gets one outgoing and one incoming edge per block. Fix distinct a,b and their block {a,b,c}, condition on a→b. Let X count cyclic triples containing that arc. On W=S minus {a,b,c}, the blocks through a and b define two disjoint perfect matchings: a block {a,u,w} pairs u,w. They are disjoint by uniqueness of the block through each pair. Their union is a disjoint union of even cycles of length 2k_i≥4; sum 2k_i=v−3. These are the classical STS cycle graphs used for cycle switching, see [cycle-switching paper](https://oro.open.ac.uk/103302/1/STS19.pdf).

**Theorem.** The exact probability generating polynomial is
```
E[z^X] = z product_i [2^(1−2k_i) sum_{r=0}^{k_i} binom(2k_i,2r) z^r].
```
In each a-matching edge mark the endpoint that points to a; in each b-matching edge mark the endpoint to which b points. Every mark is an independent unbiased endpoint choice, conditional on a→b. Orient matching edges toward the marked endpoint. A vertex makes a cyclic triangle a→b→w→a iff both incident matching edges point to it, i.e. it is a sink. Around an even cycle, encode each edge by clockwise/counterclockwise. The number of sinks is half the number of direction changes. Every even set of 2r changes corresponds to precisely two words; disjoint cycles use disjoint block coins. Add the original block, always cyclic. The conditional law is unchanged if b→a instead.

Consequently X−1 sums half of independent binomial(2k_i,1/2) variables conditioned even. Mean X=(v+1)/4 and variance (v−3)/16: the first two factorial moments of the even-conditioned binomial equal the ordinary ones for 2k_i≥4. (In fact all moments of degree <2k_i agree.) Regularity alone does not force the value of X; its distribution depends on full cycle structure. The probability X=1 is 2^(#cycles − (v−3)).

**Exact inverse:** the histogram determines the multiset of the 2k_i. Write E_k(z)=sum binom(2k,2r)z^r = ((1+sqrt(z))^(2k)+(1−sqrt(z))^(2k))/2. Its negative roots are −tan²((2j+1)π/(4k)), j=0,...,k−1. The smallest magnitude root of the product is −tan²(π/(4K)) for the largest K, and its multiplicity counts exactly the K-factors (all smaller k have larger smallest magnitude). Divide them out and recurse. No approximation needed: compare integer polynomials against k≤(v−3)/2 by exact division, starting with the largest, since E_k cannot divide a product of smaller factors. This is a local histogram inverse, not a global reconstruction of the STS.

## Three named arcs on one projective block

Take the binary projective STS on nonzero vectors of F_2^d, blocks {a,b,a+b}, d≥2. Put c=a+b and orient a→b→c→a. W partitions into h=2^(d−2)−1 cosets of span(a,b), each of size four. On each coset the three matched directions a,b,c are the three perfect matchings of K4. For each base vertex its outgoing endpoints on that coset select one on each of its matching edges. The resulting two-element set is equiprobable over four choices: it is an edge of one of the other two matchings, two choices for each. Complement stays in the same matching.

For each base arc let U_i count its non-base cyclic triples from that coset. For arc a→b, U_ab counts the intersection of the out-set of b with the complement of the out-set of a. It is 1 unless those two sets are equal or complementary. That exceptional event requires both selected pairs to belong to the third matching c. It has probability 1/4, split equally between U_ab=0 and 2. It is incompatible with an exception on either other base arc: a selected pair cannot belong to two distinct matchings. Hence (U_ab,U_bc,U_ca) is (1,1,1) with probability 1/4 and the six one-coordinate ±1 changes each with probability 1/8. Independence of block bits across cosets gives the exact joint law:
```
E[x^X_ab y^X_bc z^X_ca] =
 (xyz)^(h+1) [1/4+(x+x^(-1)+y+y^(-1)+z+z^(-1))/8]^h.
```
Thus the three arc incidences centered at 2^(d−2) form an h-step lazy nearest-neighbor walk on Z³, not three independent one-dimensional walks. Covariance is diagonal although the coordinates of a single step cannot be simultaneously nonzero. In particular the exact probability that all three arc incidences on a specified block meet the doubly-regular target is the constant term of this Laurent polynomial without its initial monomial. For h=1 this is 1/4, versus (3/4)^3 under the false independent model. The full tournament being doubly regular implies this condition for every block, not just one.

By the aperiodic lattice local CLT (or Fourier inversion of the displayed Laurent polynomial), the common-block probability is asymptotic to (2/(π h))^(3/2): the one-step covariance is I/4, and the characteristic function equals 1 only at the origin modulo 2π. For arbitrary STS a marked block gives the same three matching colors on a simple cubic graph, but not necessarily disjoint K4s. The exact joint polynomial is a finite vertex tensor: assign a 0/1 to each incidence of a matching edge, opposite at its two endpoints, uniformly. At a physical site its three bits u_a,u_b,u_c contribute x^((1-u_a)u_b) y^((1-u_b)u_c) z^((1-u_c)u_a). Multiply over sites, sum over the 2^(3(v−3)/2) edge assignments, normalize and multiply xyz. This is a three-color endpoint register with no independence assumption between the three arc counts.

## Reproducible exact checks

The following pseudocode suffices to reproduce the finite census; all histogram counts are integers. Use binary triples {x,y,x XOR y} (x<y<x XOR y) for v=7,15; distinct triples in F3² summing to zero for v=9; for v=13 all translates of {0,1,4} and {0,2,7} mod 13. Confirm every pair occurs exactly once. For each pair a<b:
1. remove its base triple; collect all other blocks meeting a or b. Form the two matchings and get their connected component lengths.
2. enumerate all 2^(v−3) binary assignments to those blocks. In each cyclic block (root,u,w), use one bit to choose root→u→w→root or its reverse. Form A, the set of endpoints pointing toward a, and B, the set pointed to by b; count |A∩B|. Accumulate histogram.
3. independently convolve factors with integer coefficients 2*binom(2k,2r); compare the histogram exactly.

Executed: 512,592 assignments across all pairs. Cycle graph census: v7: 21 of length4; v9: 36 of length6; v13: 39 of length10 and 39 of lengths4+6; v15: 105 of lengths4+4+4. For the triple law, fix base (1,2,3) and coset (4,5,6,7). For each base member x choose the two lines {x,w,w XOR x} using w<w XOR x. Enumerate all 64 signs of the six lines. Counts for (1,1,1) =16, each of (0,1,1),(2,1,1),(1,0,1),(1,2,1),(1,1,0),(1,1,2) =8. No other outcome.

## Connections and scope

- [Fano information/odd sign code](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session85_arithmetic_codes_free_bits_20261028/FANO_PALEY_INFORMATION.md) gives the 128 fixed-line orientations; the new statistic is their named arc or named block histogram, not another classification by H.
- [Hopf–Sierpinski shared incidence](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session40_marked_ports_square_sum_20261023/hopf-incidence/HOPF_SIERPINSKI_SHARED_INCIDENCE.md) retains actual matching endpoints rather than declaring aggregate parity sufficient.
- [Seven/fifteen free bits atlas](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/free_bits_seven_fiftysix_20261028/ATLAS.md) moves from F2³ to F2⁴ with named columns: here the same extension adds two-dimensional affine cosets, each carrying one independent three-coordinate step.
- The recent [paired-orbit missing-difference histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) has an odd-conditioned binomial. Here a closed two-color matching loop enforces even parity, and retaining all three colors over K4 reveals an additional exclusivity invisible to two moments. Compare the published [Fano orientation classification](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/collatz_mod6_20260922_paley_fano_octonion_design.md), where 16 of 128 signs are Paley. The present block test is strictly weaker.

Next: bound the proportion of orientations that pass all marked-block tests, using the actual shared block coins rather than falsely multiplying the one-block probabilities. No Chan–Pak, Collatz, or Gilbreath proof, and no assertion of literature priority.
