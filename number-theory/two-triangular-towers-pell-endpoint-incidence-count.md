# Two triangular towers: exact disjointness and logarithmic endpoint counts

Source [S713](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55365) lists eight endpoint-aligned prefix/suffix families. The [bulk overlap law](https://github.com/eliottcassidy2000/each-problem/commit/c9b67c9c8264c021fa346cd675b211b3f52b92d8) answers generic overlaps. Here count actual coincident physical boundaries, rather than counting the two sides of the same boundary twice.

Work with half-open integer blocks. The three square-shell boundaries are b₀=2n²+n, b₁=2n²+2n+1, b₂=2n²+3n+1. Additive partition boundaries are squares m² and midpoints m²+m+1. Let U=3+2√2.

## Six equations, five unit rays

The complete physical coincidence list is:

1. b₀=m²: Y=4n+1, Y²−8m²=1.
2. b₂=m²: Y=4n+3, Y²−8m²=1.
3. b₁=m²: X=2n+1, X²−2m²=−1.
4. b₁=m²+m+1: X=2m+1, Y=2n+1, X²−2Y²=−1.
5. b₀=m²+m+1: Y=4n+1, X=2m+1, Y²−2X²=7.
6. b₂=m²+m+1: Y=4n+3, X=2m+1, Y²−2X²=7.

The first two are one ray Y+m√8=U^j: Y≡1 or3 mod4 alternates, and n=floor(Y/4), discarding n=0. The third and fourth each give a ray (1+√2)U^j, with n obtained from its rational coefficient X or its √2 coefficient Y respectively by subtracting one and halving. Both coefficients are odd. For the last two equations all positive solutions are exactly

  Y+X√2=(3+√2)U^j or (5+3√2)U^j, j≥0.

Again Y mod4 chooses b₀ or b₂, and n=floor(Y/4). To prove the norm-7 classification, reduce by powers of U into [√7,U√7). There X≥0 and √7≤Y<3√7, so Y=3,4,5,6,7; the only solutions are (Y,X)=(3,1),(5,3). Both lie in the reduction interval, hence distinct. Elementary unit reduction for norm +1 or −1 gives the other rays: the norm-one positive seed is 1, and for norm −1 choose α∈[1,U), then X=(α−α⁻¹)/2<2√2; X²+1=2Y² forces X=Y=1. These reductions are in the integer ring Z[√2] (or Z[√8] for the first), since U and its inverse have integer coefficients.

Thus the physical list is five exponential rays of indices, not eight independent families. Every b₁ incidence corresponds to two original inclusive endpoint equalities, because the two adjacent B-halves meet there; the others contribute one apiece.

## All large rays are pairwise disjoint at the level of n

For n≥4, every additive half touching the full B-shell has length at least n+2, because floor(sqrt(2n²+n))≥n+2. Therefore b₀ and b₁ cannot both be additive boundaries, nor can b₁ and b₂: their gaps are n+1 and n. Also no single additive half in the region has length ≥2n+1 (indeed sqrt(b₂)<2n for n≥2, so its integer index ≤2n−1). But two complete additive halves have total length ≥2n+4>2n+1. Hence b₀ and b₂ cannot both be boundaries either. Every n≥4 has at most one physical coincidence.

The direct first three indices give n=1: b₀ midpoint; n=2: b₁ midpoint; n=3: b₀ midpoint and b₁ square. Thus n=3, the unique exact common block from S712, is the sole multiple-boundary index. Small endpoint equalities are counted as boundaries even if a B-half is longer than a corresponding tiny A-half; we are not silently imposing prefix containment at n=1.

## Asymptotic and checks

Each of the five rays contributes log N/log U + O(1) positive n≤N (its leading positive coefficient grows as U^j). Disjointness except n=3 therefore gives

  #{n≤N with any physical boundary coincidence} = 5 log N/log U+O(1).

Counting inclusive endpoint equalities with multiplicity gives 7 log N/log U+O(1), since each of the two central b₁ rays counts twice. This sharpens the logarithmic exceptional-collar error of the bulk distribution: exact equalities themselves are a sparse logarithmic register with a specified leading coefficient.

Literal check through N=1,000,000:
(b₀ square, b₀ midpoint, b₁ square, b₁ midpoint, b₂ square, b₂ midpoint)=(4,8,8,8,4,8); 40 physical coincidences at 39 distinct indices, sole duplicate n=3. Inclusive endpoint count 56. Integer square-root comparisons covered all three boundaries at every n.

This is not a solution of the raw-sum coincidence cubic or the degree-three figurate tower. Exact Pell seams and equidistributed metric overlaps retain different information. The named prime-power unit and disjointness argument applies to the original two towers, and is not a general theorem about arbitrary polynomial ladders.
