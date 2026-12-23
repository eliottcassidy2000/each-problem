# Projective marked-cycle deficit: unique simultaneous repair through the square-root regime

Archive 5906. [Source projective odd-cycle caps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/projective_odd_cycle_caps_and_deficit_20261208/README.md) proves saturation at k²−k+1 and the unique deficit-one repair. The following proves arbitrary small deficits via a rank-t *positive comparison matrix* rather than repeated individual repairs.

**Theorem.** In a linear intersecting family of b=k²−k+1−t distinct k-sets with no point in all the blocks, if 1≤t and k≥t² (and k≥3), its used support necessarily has N=k²−k+1 points, and there is exactly one completion by t new blocks to a projective plane of order k−1. The deficit-two case is also true at k3. If k is odd and the old blocks mark directed spanning cycles in a tournament, this completion can be physically realized by at most t arc reversals, none touching any old marked arc. More exactly the minimum number of reversals required for the unique incidence completion is the number of new blocks whose induced tournament is not strong.

This extends deficit-one to all t≤√k. It does not assert that such near-full designs exist at prohibited projective orders, or that a tournament with such a marking has small Hamilton count.

## 1. Counting forces the correct support and a large supply of unit deficits
Let v be the size of the used support, deg(x)≤k as in the source, δ(x)=k−deg(x). Every old block E satisfies Σ_(x∈E)δ(x)=t because it intersects all other blocks exactly once. Hence 0≤δ≤t, and setting h=v−b gives
```
Σ δ=kh,
Σ δ²=k²h−tb.
```
The second identity sums the per-block deficit equation, using deg(x)=k−δ(x). Comparing δ≤δ²≤tδ for nonnegative integer deficits gives
```
t − t(t−1)/(k(k−1)) ≤ h ≤ t + t(t−1)(k−1)/(k(k−t)).
```
For t=1 the conclusion h=1 is immediate, with k>1; for t≥2, k≥t² makes the left bound >t−1 and the right bound <t+1. Hence h=t, v=N. (When k=3,t=2 the bounds give h=2 or3. If h=3 the identities force four δ2 vertices and one δ1 vertex; four blocks contain a δ2 point, but the fifth must have two δ1 vertices, impossible. Thus h=2 also there.)

Now Σδ=tk and Σ δ(δ−1)=t(t−1). It follows Σ_(δ≥2)δ≤t(t−1); there are at least t(k−t+1) points with δ=1. This is strictly greater than (t−1)k when k>t(t−1), as holds in the stated regime. The δ=1 case has enough individually marked directions to span the whole missing rank.

## 2. PSD gluing, completed exactly
Write B for the old b×N incidence matrix. Because rows have weight k and distinct rows meet exactly once,
```
BBᵀ=(k−1)I_b+J_b.
F=(k−1)I_N+J_N.
F⁻¹=(I_N−J_N/k²)/(k−1).
BF⁻¹Bᵀ=I_b.
```
Therefore D=F−BᵀB is positive semidefinite of rank N−b=t: conjugation by F^(−1/2) gives the orthogonal complement of a rank-b projection. The diagonal is δ(x); off-diagonal entries are 0 or1, the indicator of an as-yet uncovered point pair. In particular D is a Gram matrix of vectors w_x in R^t.

Every δ1 point has a unit vector. Two such vectors have inner product either0 or1, so either orthogonal or identical. Group identical unit vectors. Each group has at most k points, because a point of δ1 is missing exactly k−1 other pairs (it is on k−1 old blocks with disjoint other vertices). There are > (t−1)k δ1 points, so at least t groups. Rank t implies exactly t mutually orthogonal unit directions, forming a basis.

For every other vector w_x, its inner product with each representative unit vector is a zero-or-one entry of D. Thus all points have binary coordinates on that basis, with δ(x) equal to the number of ones. Let E_i be the support of coordinate i. Its size is exactly k: the sum of the row of D at its δ1 representative is k (one diagonal plus k−1 uncovered pairs), and equals the number of ones in that coordinate. Distinct points have inner product at most1 so any pair belongs to at most one E_i; pairs of new blocks meet at most once. Since Σ C(δ(x),2)=C(t,2), every pair of new blocks meets exactly once. Every old block contains at most one point of each E_i (the new blocks consist of uncovered pairs); Σδ=t on each old block forces exactly one of each. Every uncovered point pair belongs to exactly one E_i, directly by D_x,y=1. Thus the result is the required projective plane. All the E_i are forced by the δ1 representative and its uncovered neighbors, so uniqueness is intrinsic to the marked design. This is a physical gluing theorem, not just feasibility of its scalar pair counts.

## 3. Tournament repair
Each new block has no pair lying together in an old block. Distinct new blocks intersect once, so no arc belongs to two of them. If the induced tournament on E_i is strong, a directed Hamilton cycle is already present. If not, use Rédei's Hamilton path and reverse its extreme arc to close it (if it already points backward the cycle exists). That reversal is entirely internal to E_i, changes no old marked arc and cannot affect any other new block. Conversely any nonstrong block requires at least one reversal within that block; since their pairs are disjoint, the minima add. This proves the stated exact repair count.

## 4. Exact constructive replay on Fano and PG(2,4)
Delete t=1 or2 lines from explicit Fano and order-four projective planes, compute δ and recover each missing block as a δ1 point plus its uncovered neighbors. All 7+21 Fano and 21+210 order-four deletion patterns recover the exact missing blocks. The proof includes all sufficiently small deficits at arbitrary q, whether Desarguesian or not.

The bound k≥t² is sufficient, not claimed optimal. Beyond it the support count may no longer force N and the missing Gram space might lack t unit directions. An investigation of those rank-deficient cases is the natural next move.

## Archive connections
[Higher integral overlap circuit](../absolute-shtuka/hadamard-archive-5903-higher-integral-overlap-homology.md) showed how actual marked rows detect a derived defect invisible to scalar levels; here unit-deficit vectors form an exact orthogonal basis of the missing PSD space. [Marked 7/21 Frobenius repairs](../pollock-conjectures/hadamard-archive-5898-frobenius-marked-plane-repair.md) are a different incidence-lift condition; [Klein packet Levi girth](../moore-degree-57/hadamard-archive-5895-klein-packet-levi-girth.md) distinguishes triangle packets and the additional cycles. Peer Heraclitus's global cocycle/Rado selector for Erdős151 shows the gain from quotienting by all physical triangle relations before repairing; the PSD comparison here simultaneously completes t missing blocks instead of guessing independent local repairs. This does not transfer directly to an arbitrary Erdős graph or prove Chan–Pak. It does give a sharp local repair law for projective marked-cycle families, with the actual missing directions explicitly recovered.
