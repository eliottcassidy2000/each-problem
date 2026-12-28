# Ternary Moore shear: exact Petersen count and conditional degree-57 Smith parameter

Conversation passage 68 introduces a two-dimensional Petersen shear over F3 using the Moore adjacency relation. The actual multiplicity of such sectors and their integral lift are a separate question. Here they have an explicit local rank certificate. Degree 57 is conditional throughout.

Write A for the adjacency, n=d²+1, W for the zero-sum vertex module. The identity A²+A=(d−1)I+J gives the square-zero operator N=A−I on W over F3 for d≡0 mod3. In both cases d=3 and d=57, n≡1 mod3, so the constant line splits integrally over Z3. Put t=rank_F3(N|W); the modular Jordan form on W has t blocks of size two and n−1−2t singletons. Consequently A on W has 3^(n−1−t) fixed vectors and (3^(n−1)−3^(n−1−t))/3 nontrivial orbits of size three.

## Petersen: exact full shear count

Use the ten pairs of a five-element set as vertices and point-pair incidence matrix B. Then A=J+I−B^T B. On W, N=−B^T B. The image of B on W is the four-dimensional zero-sum point space: differences of pair indicators sharing one point give every point difference. B^T is injective over F3 (if u_i+u_j=0 for every pair, all coordinates vanish). Thus t=4. The full W has 4 independent shears and one trivial line, not just a single marked shear; 243 fixed vectors and 6480 three-cycles. For C5 the irreducible polynomial t²+t−1 on W gives two irreducible F9 sectors, and hence 10 eight-cycles on its 80 nonzero vectors.

## Degree 57: integral gluing

On the Z3 lattice L=W, N has eigenvalues 6 and −9 with rational multiplicities 1729 and 1520 (from trace zero and the Moore polynomial). Let L_+,L_- be the intersections of L with their rational eigenspaces. The quotient L/(L_+⊕L_-) is killed by 3, because the spectral projectors have denominator 15. Mapping 3l to either eigensummand modulo 3 is injective on this quotient: if one component lies in 3L_+, subtract its divided vector from l, leaving an element of L_-. The two images have the same dimension t' and define an isomorphism between subspaces of L_+/3 and L_-/3. Choose bases in both modules so that these subspaces are paired coordinate lines. The enlarged lattice has basis consisting of (p_i+q_i)/3 and q_i for each paired line, and unchanged separate eigenlines elsewhere. In a paired basis N has matrix [[6,0],[-5,−9]], whose off-diagonal entry is a unit. Each pair therefore contributes Smith valuations (0,3) and rank one modulo 3. Unpaired 6 and −9 contribute valuation 1 and 2 respectively. This proves t'=t and the exact conditional Smith law on W:

    (Z/3)^ (1729−t) × (Z/9)^ (1520−t) × (Z/27)^t,

with t unit entries omitted. The valuation sum is 4769 regardless of t. This is the cokernel of A−I on W, NOT the Laplacian critical group. The residue rank controls all local Smith entries, but the spectrum alone does not determine that rank.

## A rooted triple lower bound

At a marked root of a diameter-two Moore graph, the d neighbors are independent, and the h=d−1 leaves of each branch are independent. Between any two distinct leaf branches there is a perfect matching: each leaf must be distance two from the other branch center, via a unique leaf there, and no triangles or 4-cycles are allowed. Select any three branches and take a principal submatrix of N on all d neighbors plus their three sets of leaves. Eliminate the invertible neighbor block −I. The Schur complement has diagonal blocks J_h−I and cross blocks matching permutations. Relabel along two matches to make them identity, leaving permutation P on the third match. P has no fixed point by triangle-freeness.

For d=57, h=56 is 2 modulo3; constant and sum-zero blocks in each leaf shore split. The constant part of the Schur complement is the 3×3 all-ones matrix, rank one. On each 55-dimensional sum-zero shore diagonal is −I. Eliminate the first shore, giving two diagonal-zero blocks and cross P+I and (P+I)^T. The nullity of P+I is e(P), the number of even cycles of P, and is the same on the sum-zero space because every alternating vector has zero sum. Thus the full selected principal rank is

    57 + 55 + 2(55−e(P)) + 1 = 223−2e(P).

The constant line of full N has rank one and W has rank t. Therefore for every rooted branch triple,

    222−2e(P) <= t <= 1520.

In particular t>=166 (at most 28 even cycles), so any degree57 graph has at least 166 independent ternary shear sectors and that many Z/27 factors in this shifted adjacency cokernel. This does not force existence or nonexistence. For Petersen the same formula with d=3,h=2,e=1 gives full rank5, attaining the exact W rank4 just proved.

## Replay and archive sources

Direct F3 elimination of the Petersen shifted adjacency gives rank5. Independently constructed seven Schur complements for matching cycle profiles [2], [56], [28,28], [3,53], [2,54], [2 repeated28], [5,7,44]; the ranks were respectively 2,164,162,166,162,110,164, exactly 3h−2−2e. These latter matrices test the local formula, not a fabricated Moore57 graph.

- [Signed matching residual 3-adic factor](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hadamard-moore57-matching-residual-binary-rank-3adic-factor-20261223.md): different compressed adjacency, separate actual rank from spectral multiplicity.
- [27-to-125 spectral gluing](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/cauchy-moore-27-125-fermat-pollock-cube-comparison.md): quotient of eigenlattices, rather than only their rational direct sum.
- [Named edge-grid plaquette recovery](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/moore57-edge-grid-discriminant-pairing-plaquette-recovery.md): retaining marked permutations strengthens the scalar Smith list.

Next test: exploit simultaneous branch triples or matching contacts to constrain the unknown t, and compare their integral linking marks to the paired eigenspace defect. No global Moore, Chan–Pak, Collatz or absolute-shtuka result is claimed.
